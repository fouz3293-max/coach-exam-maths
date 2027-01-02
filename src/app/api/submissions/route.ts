import { after, NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getClassroomLevel, getThemeLevel } from '@/domain/types';
import { getDataStore } from '@/lib/storage';
import {
  getFreeArchetypeIdForLevel,
  hasStudentFullAccess,
} from '@/lib/billing/access';
import { requireStudent, jsonError } from '@/lib/api/guards';
import {
  enqueueSubmissionForGrading,
  processGradingJob,
  QuotaExceededError,
} from '@/lib/grading/queue';
import { getGradingProvider } from '@/lib/grading/providers';

const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const MAX_DATA_URL_LEN = Math.ceil((MAX_PHOTO_BYTES * 4) / 3) + 128;

const SubmissionBodySchema = z.object({
  exerciseId: z.string().min(1),
  unitId: z.string().min(1).optional(),
  assignmentId: z.string().min(1).optional(),
  mode: z.enum(['step_by_step', 'bac_blanc']),
  modality: z.enum(['online', 'paper_photo']),
  onlineAnswer: z.string().max(20000).optional(),
  photoDataUrls: z.array(z.string().max(MAX_DATA_URL_LEN)).max(4).optional(),
  photoUrls: z.array(z.string().max(300)).max(4).optional(),
  hintsUsedCount: z.number().int().min(0).max(10).default(0),
  scaffoldUsed: z.boolean().default(false),
  durationSeconds: z.number().int().min(0).max(14400).optional(),
  sync: z.boolean().optional(),
});

function parseDataUrl(dataUrl: string): { buffer: Buffer; mimeType: string } | null {
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,(.+)$/i);
  if (!match) return null;
  return {
    mimeType:
      match[1].toLowerCase() === 'image/jpg'
        ? 'image/jpeg'
        : match[1].toLowerCase(),
    buffer: Buffer.from(match[2], 'base64'),
  };
}

function isOwnedPhotoUrl(photoUrl: string, studentId: string): boolean {
  const safeId = studentId.replace(/[^a-zA-Z0-9_-]/g, '');
  const escaped = safeId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const localPattern = new RegExp(
    `^/api/uploads/${escaped}_\\d+_[a-f0-9]+\\.(?:jpg|png|webp)$`,
  );
  const supaPattern = new RegExp(
    `^supabase://copies/${escaped}/\\d+_[a-f0-9]+\\.(?:jpg|png|webp)$`,
  );
  return localPattern.test(photoUrl) || supaPattern.test(photoUrl);
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = SubmissionBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données de soumission invalides.',
      400,
    );
  }

  const input = parsed.data;
  const store = getDataStore();
  const { studentId, classId } = auth.session;

  const [targetExercise, studentClass, student, allArchetypes] = await Promise.all([
    store.getExerciseById(input.exerciseId),
    store.getClassById(classId),
    store.getStudentById(studentId),
    store.listArchetypes(),
  ]);
  if (!targetExercise) {
    return jsonError('Exercice introuvable.', 404);
  }
  const studentLevel = getClassroomLevel(studentClass);
  if (getThemeLevel(targetExercise.theme) !== studentLevel) {
    return jsonError(
      'Accès interdit : cet exercice ne correspond pas au niveau de votre classe.',
      403,
    );
  }

  const teacher = studentClass ? await store.getTeacherById(studentClass.teacherId) : null;
  const school = teacher?.schoolId ? await store.getSchoolById(teacher.schoolId) : null;
  const fullAccess = hasStudentFullAccess(student, teacher, school);
  if (!fullAccess) {
    const levelArchetypes = allArchetypes.filter(
      (a) => getThemeLevel(a.theme) === studentLevel,
    );
    const freeArchetypeId = getFreeArchetypeIdForLevel(studentLevel, levelArchetypes);
    const targetUnit = input.unitId
      ? targetExercise.units.find((u) => u.id === input.unitId)
      : targetExercise.units[0];
    const allowed =
      Boolean(freeArchetypeId) && targetUnit?.primaryArchetypeId === freeArchetypeId;
    if (!allowed) {
      return jsonError(
        'Essai gratuit limité au 1er archétype. Passe à l’abonnement sur /tarifs ou connecte-toi avec le code de ton établissement.',
        402,
      );
    }
  }

  if (input.modality === 'online' && !input.onlineAnswer?.trim()) {
    return jsonError('Merci de rédiger une réponse avant de soumettre.', 400);
  }
  if (
    input.modality === 'paper_photo' &&
    !(input.photoDataUrls?.length || input.photoUrls?.length)
  ) {
    return jsonError('Merci d’ajouter au moins une photo de ta copie.', 400);
  }

  // CRITICAL: prevent cross-student IDOR via photoUrls
  if (input.photoUrls?.length) {
    for (const url of input.photoUrls) {
      if (!isOwnedPhotoUrl(url, studentId)) {
        return jsonError(
          'Accès interdit : cette photo n’appartient pas à ta session élève.',
          403,
        );
      }
    }
  }

  // Enforce homework assignment target, deadline, and single-attempt rule (except unreadable/error retries)
  let isLate = false;
  if (input.assignmentId) {
    const assignment = await store.getAssignmentById(input.assignmentId);
    if (!assignment || assignment.classId !== classId) {
      return jsonError('Devoir introuvable pour ta classe.', 404);
    }
    if (
      assignment.studentIds.length > 0 &&
      !assignment.studentIds.includes(studentId)
    ) {
      return jsonError(
        'Tu ne fais pas partie des élèves assignés à ce devoir.',
        403,
      );
    }

    // Verify submitted exercise/unit/mode matches assignment specification
    if (input.mode !== assignment.mode) {
      return jsonError(
        'Le mode de réponse ne correspond pas à celui exigé pour ce devoir.',
        400,
      );
    }
    if (assignment.targetType === 'exercise') {
      if (assignment.exerciseId && input.exerciseId !== assignment.exerciseId) {
        return jsonError(
          'Cet exercice ne correspond pas au devoir sélectionné.',
          400,
        );
      }
    } else if (assignment.targetUnitIds.length > 0) {
      if (!input.unitId || !assignment.targetUnitIds.includes(input.unitId)) {
        return jsonError(
          'Cette question ne fait pas partie des questions assignées dans ce devoir.',
          400,
        );
      }
    }

    const now = Date.now();
    const dueTs = Date.parse(assignment.dueAt);
    if (!Number.isNaN(dueTs) && now > dueTs) {
      if (assignment.blockAfterDueDate) {
        return jsonError(
          'La date limite de ce devoir est dépassée et les envois tardifs sont bloqués.',
          403,
        );
      }
      isLate = true;
    }

    const existing = await store.listAttemptsByStudent(studentId);
    const alreadySubmitted = existing.some(
      (a) =>
        a.assignmentId === assignment.id &&
        (a.unitId ?? '') === (input.unitId ?? '') &&
        a.status !== 'unreadable' &&
        a.status !== 'error',
    );
    if (alreadySubmitted) {
      return jsonError(
        'Tu as déjà rendu une copie officielle pour cette question du devoir.',
        409,
      );
    }
  }

  const savedPhotoUrls: string[] = [...(input.photoUrls ?? [])];
  if (input.photoDataUrls?.length) {
    for (const dataUrl of input.photoDataUrls.slice(0, 4)) {
      const decoded = parseDataUrl(dataUrl);
      if (!decoded) {
        return jsonError(
          'Format d’image invalide (JPEG, PNG ou WebP requis).',
          400,
        );
      }
      if (decoded.buffer.byteLength > MAX_PHOTO_BYTES) {
        return jsonError('Image trop volumineuse (max 8 Mo par page).', 400);
      }
      const savedUrl = await store.saveCopyPhoto({
        studentId,
        buffer: decoded.buffer,
        mimeType: decoded.mimeType,
      });
      savedPhotoUrls.push(savedUrl);
    }
  }

  const allowSync = Boolean(input.sync) && process.env.NODE_ENV !== 'production';

  try {
    const { attempt, jobId } = await enqueueSubmissionForGrading(
      store,
      {
        studentId,
        classId,
        exerciseId: input.exerciseId,
        unitId: input.unitId,
        assignmentId: input.assignmentId,
        mode: input.mode,
        modality: input.modality,
        onlineAnswer: input.onlineAnswer,
        photoUrls: savedPhotoUrls,
        hintsUsedCount: input.mode === 'bac_blanc' ? 0 : input.hintsUsedCount,
        scaffoldUsed: input.mode === 'bac_blanc' ? false : input.scaffoldUsed,
        durationSeconds: input.durationSeconds,
        isLate,
      },
      { autoProcess: false },
    );

    if (allowSync) {
      const processed = await processGradingJob(
        store,
        getGradingProvider(),
        jobId,
      );
      return NextResponse.json({ attempt: processed, jobId }, { status: 201 });
    }

    // Use Next.js after() so Vercel serverless keeps the worker alive after 201 response
    const runBg = () => {
      void processGradingJob(store, getGradingProvider(), jobId).catch((err) => {
        console.error('[submissions] background grading error:', err);
      });
    };
    try {
      after(runBg);
    } catch {
      // Outside Next.js request lifecycle (e.g. unit tests calling route directly)
      runBg();
    }

    return NextResponse.json({ attempt, jobId }, { status: 201 });
  } catch (err) {
    if (err instanceof QuotaExceededError) {
      return jsonError(err.message, 429);
    }
    console.error('[submissions] unexpected error:', err);
    return jsonError('Impossible de soumettre la copie.', 500);
  }
}

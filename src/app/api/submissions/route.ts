import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { requireStudent, jsonError } from '@/lib/api/guards';
import {
  enqueueSubmissionForGrading,
  processGradingJob,
  QuotaExceededError,
} from '@/lib/grading/queue';
import { getGradingProvider } from '@/lib/grading/providers';

const SubmissionBodySchema = z.object({
  exerciseId: z.string().min(1),
  unitId: z.string().min(1).optional(),
  assignmentId: z.string().min(1).optional(),
  mode: z.enum(['step_by_step', 'bac_blanc']),
  modality: z.enum(['online', 'paper_photo']),
  onlineAnswer: z.string().max(20000).optional(),
  photoDataUrls: z.array(z.string()).max(4).optional(),
  photoUrls: z.array(z.string()).max(4).optional(),
  hintsUsedCount: z.number().int().min(0).max(10).default(0),
  scaffoldUsed: z.boolean().default(false),
  durationSeconds: z.number().int().min(0).max(14400).optional(),
  sync: z.boolean().optional(),
});

function parseDataUrl(dataUrl: string): { buffer: Buffer; mimeType: string } | null {
  const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,(.+)$/i);
  if (!match) return null;
  return {
    mimeType: match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase(),
    buffer: Buffer.from(match[2], 'base64'),
  };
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

  if (input.modality === 'online' && !input.onlineAnswer?.trim()) {
    return jsonError('Merci de rédiger une réponse avant de soumettre.', 400);
  }
  if (
    input.modality === 'paper_photo' &&
    !(input.photoDataUrls?.length || input.photoUrls?.length)
  ) {
    return jsonError('Merci d’ajouter au moins une photo de ta copie.', 400);
  }

  // Enforce homework assignment deadline & single-attempt rule (except unreadable retries)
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
      return jsonError('Tu ne fais pas partie des élèves assignés à ce devoir.', 403);
    }

    const now = Date.now();
    const dueTs = new Date(assignment.dueAt).getTime();
    if (now > dueTs) {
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
        return jsonError('Format d’image invalide (JPEG, PNG ou WebP requis).', 400);
      }
      if (decoded.buffer.byteLength > 8 * 1024 * 1024) {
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
      { autoProcess: !input.sync },
    );

    if (input.sync) {
      const processed = await processGradingJob(
        store,
        getGradingProvider(),
        jobId,
      );
      return NextResponse.json({ attempt: processed, jobId }, { status: 201 });
    }

    return NextResponse.json({ attempt, jobId }, { status: 201 });
  } catch (err) {
    if (err instanceof QuotaExceededError) {
      return jsonError(err.message, 429);
    }
    return jsonError(
      err instanceof Error ? err.message : 'Impossible de soumettre la copie.',
      500,
    );
  }
}

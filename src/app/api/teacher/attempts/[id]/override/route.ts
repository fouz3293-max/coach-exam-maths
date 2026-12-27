import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { evaluateRemediationUpdate } from '@/domain/remediation';
import { CriterionVerdictSchema } from '@/lib/grading/schema';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

const OverrideUnitSchema = z.object({
  unitId: z.string().min(1),
  unitLabel: z.string().min(1),
  archetypeId: z.string().min(1),
  scorePoints: z.number().min(0),
  maxPoints: z.number().positive(),
  scorePercent: z.number().min(0).max(100).optional(),
  criteriaVerdicts: z.array(CriterionVerdictSchema),
  errorCodes: z.array(z.string()),
  feedback: z.string(),
});

const OverrideBodySchema = z.object({
  comment: z.string().max(4000).default(''),
  unitEvaluations: z.array(OverrideUnitSchema).min(1),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const { id: attemptId } = await context.params;
  const store = getDataStore();
  const attempt = await store.getAttemptById(attemptId);
  if (!attempt) return jsonError('Copie introuvable.', 404);

  const cls = await store.getClassById(attempt.classId);
  if (!cls || cls.teacherId !== auth.session.teacherId) {
    return jsonError('Accès interdit à cette copie.', 403);
  }

  const body = await req.json().catch(() => null);
  const parsed = OverrideBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données de retouche invalides.',
      400,
    );
  }

  // Clamp scorePoints and recompute scorePercent per unit server-side
  const normalizedUnits = parsed.data.unitEvaluations.map((u) => {
    const clampedPoints = Number(
      Math.max(0, Math.min(u.maxPoints, u.scorePoints)).toFixed(2),
    );
    const scorePercent = Math.round((clampedPoints / u.maxPoints) * 100);
    return {
      ...u,
      scorePoints: clampedPoints,
      scorePercent,
    };
  });

  const totalMaxPoints = normalizedUnits.reduce((sum, u) => sum + u.maxPoints, 0);
  const totalScorePoints = Number(
    normalizedUnits.reduce((sum, u) => sum + u.scorePoints, 0).toFixed(2),
  );
  const scorePercent =
    totalMaxPoints > 0 ? Math.round((totalScorePoints / totalMaxPoints) * 100) : 0;

  const updated = await store.applyTeacherOverride(attemptId, {
    teacherId: auth.session.teacherId,
    updatedAt: new Date().toISOString(),
    totalScorePoints,
    totalMaxPoints,
    scorePercent,
    comment: parsed.data.comment,
    unitEvaluations: normalizedUnits,
  });

  // Reconcile adaptive remediation queue with the teacher's authoritative evaluation
  if (updated) {
    const [allExercises, studentAttempts, existingQueue] = await Promise.all([
      store.listExercises(),
      store.listAttemptsByStudent(updated.studentId),
      store.listRemediationByStudent(updated.studentId),
    ]);
    const now = new Date();
    const remUpdate = evaluateRemediationUpdate({
      attempt: updated,
      allExercises,
      studentAttempts,
      existingQueue,
      now,
    });
    await store.completeRemediationItems(
      remUpdate.toCompleteIds,
      now.toISOString(),
    );
    await store.addRemediationItems([
      ...remUpdate.toAdd,
      ...remUpdate.spacedReviewsToSchedule,
    ]);
  }

  return NextResponse.json({ attempt: updated });
}

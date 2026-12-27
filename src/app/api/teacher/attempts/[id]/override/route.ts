import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { UnitEvaluationSchema } from '@/lib/grading/schema';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

const OverrideBodySchema = z.object({
  comment: z.string().max(4000).default(''),
  unitEvaluations: z.array(UnitEvaluationSchema).min(1),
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

  const totalMaxPoints = parsed.data.unitEvaluations.reduce(
    (sum, u) => sum + u.maxPoints,
    0,
  );
  const totalScorePoints = Number(
    parsed.data.unitEvaluations
      .reduce((sum, u) => sum + Math.min(u.scorePoints, u.maxPoints), 0)
      .toFixed(2),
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
    unitEvaluations: parsed.data.unitEvaluations,
  });

  return NextResponse.json({ attempt: updated });
}

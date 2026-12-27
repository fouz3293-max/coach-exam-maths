import { NextRequest, NextResponse } from 'next/server';
import { computeStudentStats } from '@/domain/mastery';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const { id: studentId } = await context.params;
  const store = getDataStore();
  const student = await store.getStudentById(studentId);
  if (!student) return jsonError('Élève introuvable.', 404);

  const cls = await store.getClassById(student.classId);
  if (!cls || cls.teacherId !== auth.session.teacherId) {
    return jsonError('Accès interdit à cet élève.', 403);
  }

  const [attempts, archetypes, remediation, exercises] = await Promise.all([
    store.listAttemptsByStudent(studentId),
    store.listArchetypes(),
    store.listRemediationByStudent(studentId),
    store.listExercises(),
  ]);

  const stats = computeStudentStats(studentId, attempts, archetypes);
  const exerciseTitleById = new Map(exercises.map((e) => [e.id, e.title]));

  return NextResponse.json({
    student,
    classroom: cls,
    stats,
    archetypes,
    remediation,
    attempts: attempts.map((a) => ({
      ...a,
      exerciseTitle: exerciseTitleById.get(a.exerciseId) ?? a.exerciseId,
    })),
  });
}

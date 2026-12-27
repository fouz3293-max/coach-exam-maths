import { NextRequest, NextResponse } from 'next/server';
import { computeStudentStats } from '@/domain/mastery';
import { getDataStore } from '@/lib/storage';
import { requireStudent } from '@/lib/api/guards';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const { studentId, classId } = auth.session;

  const [student, cls, attempts, archetypes, exercises, remediation, allAssignments] =
    await Promise.all([
      store.getStudentById(studentId),
      store.getClassById(classId),
      store.listAttemptsByStudent(studentId),
      store.listArchetypes(),
      store.listExercises(),
      store.listRemediationByStudent(studentId),
      store.listAssignmentsByClass(classId),
    ]);

  const stats = computeStudentStats(studentId, attempts, archetypes);
  const now = Date.now();

  const myAssignments = allAssignments
    .filter((a) => a.studentIds.length === 0 || a.studentIds.includes(studentId))
    .map((a) => {
      const done = attempts.some(
        (att) =>
          att.assignmentId === a.id &&
          (att.status === 'graded' ||
            att.status === 'pending' ||
            att.status === 'processing'),
      );
      return { ...a, completed: done };
    });

  const openRemediation = remediation
    .filter((r) => !r.completedAt)
    .sort((a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime())
    .map((r) => ({
      ...r,
      isDueNow: new Date(r.dueAt).getTime() <= now,
    }));

  return NextResponse.json({
    student: student
      ? {
          id: student.id,
          displayName: student.displayName,
          identifier: student.identifier,
          className: cls?.name ?? 'Classe',
          classCode: cls?.code ?? '',
        }
      : null,
    stats,
    archetypes,
    exercises,
    remediationQueue: openRemediation,
    assignments: myAssignments,
    recentAttempts: attempts.slice(0, 15),
  });
}

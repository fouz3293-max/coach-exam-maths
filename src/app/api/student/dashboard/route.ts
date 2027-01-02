import { NextRequest, NextResponse } from 'next/server';
import { computeStudentStats } from '@/domain/mastery';
import { getClassroomLevel, getThemeLevel } from '@/domain/types';
import { getDataStore } from '@/lib/storage';
import { requireStudent } from '@/lib/api/guards';
import {
  getFreeArchetypeIdForLevel,
  hasStudentFullAccess,
} from '@/lib/billing/access';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const { studentId, classId } = auth.session;

  const [student, cls, attempts, allArchetypes, allExercises, remediation, allAssignments] =
    await Promise.all([
      store.getStudentById(studentId),
      store.getClassById(classId),
      store.listAttemptsByStudent(studentId),
      store.listArchetypes(),
      store.listExercises(),
      store.listRemediationByStudent(studentId),
      store.listAssignmentsByClass(classId),
    ]);

  const studentLevel = getClassroomLevel(cls);
  const teacher = cls ? await store.getTeacherById(cls.teacherId) : null;
  const school = teacher?.schoolId ? await store.getSchoolById(teacher.schoolId) : null;
  const fullAccess = hasStudentFullAccess(student, teacher, school);
  const archetypes = allArchetypes.filter(
    (a) => getThemeLevel(a.theme) === studentLevel,
  );
  const freeArchetypeId = getFreeArchetypeIdForLevel(studentLevel, archetypes);
  const exercises = allExercises.filter(
    (ex) => getThemeLevel(ex.theme) === studentLevel,
  );

  const stats = computeStudentStats(studentId, attempts, archetypes);
  const now = Date.now();

  const myAssignments = allAssignments
    .filter((a) => a.studentIds.length === 0 || a.studentIds.includes(studentId))
    .map((a) => {
      const relevantAtts = attempts.filter(
        (att) =>
          att.assignmentId === a.id &&
          (att.status === 'graded' ||
            att.status === 'pending' ||
            att.status === 'processing'),
      );
      const completedUnitIds = relevantAtts
        .map((att) => att.unitId)
        .filter((u): u is string => Boolean(u));
      const done =
        a.targetType === 'archetypes' && a.targetUnitIds.length > 0
          ? a.targetUnitIds.every((uid) => completedUnitIds.includes(uid))
          : relevantAtts.length > 0;
      const nextUnitId =
        a.targetType === 'archetypes'
          ? a.targetUnitIds.find((uid) => !completedUnitIds.includes(uid)) ??
            a.targetUnitIds[0]
          : undefined;
      return { ...a, completed: done, nextUnitId };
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
          level: studentLevel,
          mustChangePassword: Boolean(student.mustChangePassword),
        }
      : null,
    stats,
    archetypes,
    exercises,
    remediationQueue: openRemediation,
    assignments: myAssignments,
    recentAttempts: attempts.slice(0, 15),
    billing: {
      hasFullAccess: fullAccess,
      freeArchetypeId,
      billingType: student?.billingType ?? 'school',
      subscriptionStatus: student?.subscriptionStatus ?? 'none',
    },
  });
}

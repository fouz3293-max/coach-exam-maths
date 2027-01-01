import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

const CreateAssignmentSchema = z.object({
  classId: z.string().min(1),
  title: z.string().min(2).max(160),
  targetType: z.enum(['exercise', 'archetypes']),
  exerciseId: z.string().optional(),
  mode: z.enum(['step_by_step', 'bac_blanc']),
  archetypeIds: z.array(z.string()).default([]),
  targetUnitIds: z.array(z.string()).default([]),
  studentIds: z.array(z.string()).default([]),
  dueAt: z
    .string()
    .refine((v) => !Number.isNaN(Date.parse(v)), 'Date limite invalide.'),
  blockAfterDueDate: z.boolean().default(false),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const classes = await store.listClassesByTeacher(auth.session.teacherId);
  if (classes.length === 0) {
    return NextResponse.json({
      classes: [],
      selectedClass: null,
      students: [],
      assignments: [],
    });
  }
  const requestedClassId = req.nextUrl.searchParams.get('classId');
  const cls =
    (requestedClassId
      ? classes.find((c) => c.id === requestedClassId)
      : undefined) ?? classes[0];

  const [assignments, students, attempts] = await Promise.all([
    store.listAssignmentsByClass(cls.id),
    store.listStudentsByClass(cls.id),
    store.listAttemptsByClass(cls.id),
  ]);

  const enriched = assignments.map((asg) => {
    const targetStudents =
      asg.studentIds.length > 0
        ? students.filter((s) => asg.studentIds.includes(s.id))
        : students;
    const progress = targetStudents.map((s) => {
      const stuAtts = attempts.filter(
        (a) => a.assignmentId === asg.id && a.studentId === s.id,
      );
      const gradedAtts = stuAtts.filter((a) => a.status === 'graded');
      const requiredUnits =
        asg.targetType === 'archetypes' && asg.targetUnitIds.length > 0
          ? asg.targetUnitIds
          : [];
      const completed =
        requiredUnits.length > 0
          ? requiredUnits.every((uid) =>
              gradedAtts.some((a) => a.unitId === uid),
            )
          : gradedAtts.length > 0;
      const late = stuAtts.some((a) => a.isLate);
      const avgScore =
        gradedAtts.length > 0
          ? Math.round(
              gradedAtts.reduce(
                (sum, g) =>
                  sum +
                  (g.teacherOverride?.scorePercent ??
                    g.aiEvaluation?.scorePercent ??
                    0),
                0,
              ) / gradedAtts.length,
            )
          : null;
      return {
        studentId: s.id,
        displayName: s.displayName,
        status: completed
          ? 'completed'
          : stuAtts.length > 0
            ? 'in_progress'
            : 'not_started',
        scorePercent: avgScore,
        isLate: late,
      };
    });
    return { ...asg, progress };
  });

  return NextResponse.json({ classes, selectedClass: cls, students, assignments: enriched });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = CreateAssignmentSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Paramètres de devoir invalides.',
      400,
    );
  }

  const store = getDataStore();
  const cls = await store.getClassById(parsed.data.classId);
  if (!cls || cls.teacherId !== auth.session.teacherId) {
    return jsonError('Classe introuvable.', 404);
  }

  // Resolve target units automatically if teacher selected archetypes without manual unit IDs
  let targetUnitIds = parsed.data.targetUnitIds;
  if (
    parsed.data.targetType === 'archetypes' &&
    targetUnitIds.length === 0 &&
    parsed.data.archetypeIds.length > 0
  ) {
    const exercises = await store.listExercises();
    const picked: string[] = [];
    for (const archId of parsed.data.archetypeIds) {
      const match = exercises
        .flatMap((e) => e.units)
        .find((u) => u.primaryArchetypeId === archId && !picked.includes(u.id));
      if (match) picked.push(match.id);
    }
    targetUnitIds = picked;
  }

  const created = await store.createAssignment({
    teacherId: auth.session.teacherId,
    classId: parsed.data.classId,
    title: parsed.data.title,
    targetType: parsed.data.targetType,
    exerciseId: parsed.data.exerciseId,
    mode: parsed.data.mode,
    archetypeIds: parsed.data.archetypeIds,
    targetUnitIds,
    studentIds: parsed.data.studentIds,
    dueAt: parsed.data.dueAt,
    blockAfterDueDate: parsed.data.blockAfterDueDate,
  });

  return NextResponse.json({ assignment: created }, { status: 201 });
}

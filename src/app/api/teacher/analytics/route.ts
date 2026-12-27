import { NextRequest, NextResponse } from 'next/server';
import { computeStudentStats } from '@/domain/mastery';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

function escapeCsvCell(value: string | number | null): string {
  const raw = value === null ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",;\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const classes = await store.listClassesByTeacher(auth.session.teacherId);
  const requestedClassId = req.nextUrl.searchParams.get('classId');
  const format = req.nextUrl.searchParams.get('format');

  const selectedClass = requestedClassId
    ? classes.find((c) => c.id === requestedClassId)
    : classes[0];

  if (!selectedClass) {
    return NextResponse.json({
      classes: [],
      selectedClass: null,
      archetypes: await store.listArchetypes(),
      students: [],
      topErrors: [],
      engagement: {
        totalAttempts: 0,
        paperRatioPercent: 0,
        averageEstimatedBac: null,
        activeStudentsLast7d: 0,
      },
      recentAttempts: [],
    });
  }

  const [students, attempts, archetypes] = await Promise.all([
    store.listStudentsByClass(selectedClass.id),
    store.listAttemptsByClass(selectedClass.id),
    store.listArchetypes(),
  ]);

  const studentRows = students.map((student) => {
    const stuAttempts = attempts.filter((a) => a.studentId === student.id);
    const stats = computeStudentStats(student.id, stuAttempts, archetypes);
    return {
      student: {
        id: student.id,
        identifier: student.identifier,
        displayName: student.displayName,
        pin: student.pin,
      },
      stats,
    };
  });

  // Aggregate class-wide recurring errors over last 30 days
  const errorMap = new Map<
    string,
    { code: string; label: string; reminder: string; archetypeId: string; count: number; studentIds: Set<string> }
  >();
  for (const row of studentRows) {
    for (const err of row.stats.recurringErrors) {
      const key = `${err.archetypeId}::${err.code}`;
      const existing = errorMap.get(key);
      if (existing) {
        existing.count += err.count;
        existing.studentIds.add(row.student.id);
      } else {
        errorMap.set(key, {
          ...err,
          studentIds: new Set([row.student.id]),
        });
      }
    }
  }

  const topErrors = Array.from(errorMap.values())
    .map((e) => ({
      code: e.code,
      label: e.label,
      reminder: e.reminder,
      archetypeId: e.archetypeId,
      count: e.count,
      affectedStudentsCount: e.studentIds.size,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const gradedAttempts = attempts.filter((a) => a.status === 'graded');
  const paperCount = gradedAttempts.filter((a) => a.modality === 'paper_photo').length;
  const paperRatioPercent =
    gradedAttempts.length > 0
      ? Math.round((paperCount / gradedAttempts.length) * 100)
      : 0;

  const scores = studentRows
    .map((r) => r.stats.estimatedBacScore)
    .filter((s): s is number => s !== null);
  const averageEstimatedBac =
    scores.length > 0
      ? Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1))
      : null;

  const activeStudentsLast7d = studentRows.filter(
    (r) => r.stats.weeklySessions > 0,
  ).length;

  if (format === 'csv') {
    const header = [
      'Eleve',
      'Identifiant',
      'Estimation Bac /20',
      'Archetypes evalues',
      'Suites %',
      'Analyse %',
      'Probabilites %',
      'Espace %',
      'Tentatives corrigees',
    ];
    const lines = [header.join(';')];
    for (const row of studentRows) {
      lines.push(
        [
          row.student.displayName,
          row.student.identifier,
          row.stats.estimatedBacScore,
          `${row.stats.coveredArchetypesCount}/${row.stats.totalArchetypesCount}`,
          row.stats.themeAverages.suites,
          row.stats.themeAverages.analyse,
          row.stats.themeAverages.probabilites,
          row.stats.themeAverages.espace,
          row.stats.totalGradedAttempts,
        ]
          .map(escapeCsvCell)
          .join(';'),
      );
    }
    return new NextResponse(lines.join('\n'), {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="stats-${selectedClass.code}.csv"`,
      },
    });
  }

  const studentNameById = new Map(students.map((s) => [s.id, s.displayName]));
  const recentAttempts = attempts.slice(0, 20).map((a) => ({
    ...a,
    studentDisplayName: studentNameById.get(a.studentId) ?? 'Élève',
  }));

  return NextResponse.json({
    classes,
    selectedClass,
    archetypes,
    students: studentRows,
    topErrors,
    engagement: {
      totalAttempts: gradedAttempts.length,
      paperRatioPercent,
      averageEstimatedBac,
      activeStudentsLast7d,
    },
    recentAttempts,
  });
}

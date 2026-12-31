import { describe, expect, it } from 'vitest';
import {
  computeArchetypeMastery,
  computeStudentStats,
  getEffectiveScorePercent,
} from '@/domain/mastery';
import { DEFAULT_ARCHETYPES } from '@/domain/archetypes';
import type { Attempt, CriterionVerdict } from '@/domain/types';

function makeAttempt(overrides: Partial<Attempt> & {
  archetypeId?: string;
  unitId?: string;
  scorePercent?: number;
  errorCodes?: string[];
  verdicts?: CriterionVerdict[];
}): Attempt {
  const archetypeId = overrides.archetypeId ?? 'suites_rec_type3';
  const unitId = overrides.unitId ?? 'u1';
  const scorePercent = overrides.scorePercent ?? 90;
  const maxPoints = 2;
  const scorePoints = Number(((scorePercent / 100) * maxPoints).toFixed(2));
  return {
    id: overrides.id ?? `att-${Math.random().toString(36).slice(2)}`,
    studentId: overrides.studentId ?? 'stu-1',
    classId: overrides.classId ?? 'cls-1',
    exerciseId: overrides.exerciseId ?? 'ex-1',
    unitId,
    mode: overrides.mode ?? 'step_by_step',
    modality: overrides.modality ?? 'online',
    photoUrls: overrides.photoUrls ?? [],
    hintsUsedCount: overrides.hintsUsedCount ?? 0,
    scaffoldUsed: overrides.scaffoldUsed ?? false,
    isLate: overrides.isLate ?? false,
    status: overrides.status ?? 'graded',
    unitSnapshots: [],
    aiEvaluation:
      overrides.status === 'graded' || overrides.status === undefined
        ? {
            legibility: 'clear',
            transcription: 'ok',
            totalScorePoints: scorePoints,
            totalMaxPoints: maxPoints,
            scorePercent,
            overallFeedback: 'Bien',
            modelUsed: 'mock',
            gradedAt: overrides.createdAt ?? '2026-12-27T10:00:00.000Z',
            unitEvaluations: [
              {
                unitId,
                unitLabel: 'Q1',
                archetypeId,
                scorePoints,
                maxPoints,
                scorePercent,
                criteriaVerdicts: overrides.verdicts ?? [
                  {
                    criterionId: 'c2',
                    label: 'Initialisation',
                    met: true,
                    blocking: true,
                    comment: 'ok',
                  },
                ],
                errorCodes: overrides.errorCodes ?? [],
                feedback: 'Bien',
              },
            ],
          }
        : undefined,
    teacherOverride: overrides.teacherOverride,
    createdAt: overrides.createdAt ?? '2026-12-27T10:00:00.000Z',
    updatedAt: overrides.updatedAt ?? '2026-12-27T10:00:00.000Z',
  };
}

describe('Mastery Engine (Review Focus #2)', () => {
  it('caps hint-assisted step-by-step attempts at 75% and boosts bac_blanc weight by 1.2', () => {
    const hinted = makeAttempt({
      mode: 'step_by_step',
      hintsUsedCount: 1,
      scorePercent: 95,
    });
    expect(getEffectiveScorePercent(hinted)).toBe(75);

    const bacBlanc = makeAttempt({
      id: 'a-bac',
      unitId: 'u2',
      mode: 'bac_blanc',
      scorePercent: 100,
      createdAt: '2026-12-27T12:00:00.000Z',
    });
    const stepOld = makeAttempt({
      id: 'a-step',
      unitId: 'u1',
      mode: 'step_by_step',
      scorePercent: 50,
      createdAt: '2026-12-20T12:00:00.000Z',
    });
    const m = computeArchetypeMastery('suites_rec_type3', [stepOld, bacBlanc]);
    // Newest bac_blanc (w=1.2) vs older step_by_step (w=0.75 * 1.0)
    const expected = Math.round((100 * 1.2 + 50 * 0.75) / (1.2 + 0.75));
    expect(m.scorePercent).toBe(expected);
  });

  it('does NOT grant mastered when retrying the exact same exerciseUnitId twice after viewing solution', () => {
    const a1 = makeAttempt({
      id: 'a1',
      unitId: 'same-unit',
      scorePercent: 95,
      createdAt: '2026-12-26T10:00:00.000Z',
    });
    const a2 = makeAttempt({
      id: 'a2',
      unitId: 'same-unit',
      scorePercent: 100,
      createdAt: '2026-12-27T10:00:00.000Z',
    });
    const m = computeArchetypeMastery('suites_rec_type3', [a1, a2]);
    expect(m.distinctUnitsCount).toBe(1);
    expect(m.scorePercent).toBeGreaterThanOrEqual(80);
    expect(m.status).toBe('in_progress');
  });

  it('grants mastered at >= 80% across 2 distinct exerciseUnitIds with at least 1 no-hint attempt', () => {
    const a1 = makeAttempt({
      id: 'a1',
      unitId: 'unit-1',
      hintsUsedCount: 1,
      scorePercent: 90,
      createdAt: '2026-12-26T10:00:00.000Z',
    });
    const a2 = makeAttempt({
      id: 'a2',
      unitId: 'unit-2',
      hintsUsedCount: 0,
      scorePercent: 95,
      createdAt: '2026-12-27T10:00:00.000Z',
    });
    const m = computeArchetypeMastery('suites_rec_type3', [a1, a2]);
    expect(m.distinctUnitsCount).toBe(2);
    expect(m.autonomousPassCount).toBeGreaterThanOrEqual(1);
    expect(m.status).toBe('mastered');
  });

  it('ignores unreadable, pending, and error attempts so they never lower mastery', () => {
    const good = makeAttempt({ id: 'g1', unitId: 'u1', scorePercent: 88 });
    const unreadable = makeAttempt({ id: 'u1', unitId: 'u2', status: 'unreadable' });
    const pending = makeAttempt({ id: 'p1', unitId: 'u3', status: 'pending' });
    const errored = makeAttempt({ id: 'e1', unitId: 'u4', status: 'error' });

    const m = computeArchetypeMastery('suites_rec_type3', [
      good,
      unreadable,
      pending,
      errored,
    ]);
    expect(m.attemptsCount).toBe(1);
    expect(m.scorePercent).toBe(88);
  });

  it('uses teacherOverride score immediately when present', () => {
    const overridden = makeAttempt({
      id: 'ov1',
      unitId: 'u1',
      scorePercent: 40,
      teacherOverride: {
        teacherId: 't-1',
        updatedAt: '2026-12-27T14:00:00.000Z',
        totalScorePoints: 1.8,
        totalMaxPoints: 2,
        scorePercent: 90,
        comment: 'Rédaction tout à fait correcte',
        unitEvaluations: [
          {
            unitId: 'u1',
            unitLabel: 'Q1',
            archetypeId: 'suites_rec_type3',
            scorePoints: 1.8,
            maxPoints: 2,
            scorePercent: 90,
            criteriaVerdicts: [],
            errorCodes: [],
            feedback: 'Corrigé par le prof',
          },
        ],
      },
    });
    expect(getEffectiveScorePercent(overridden)).toBe(90);
    const m = computeArchetypeMastery('suites_rec_type3', [overridden]);
    expect(m.scorePercent).toBe(90);
  });

  it('computes estimated Bac score /20 weighted 25/35/20/20 alongside coverage count', () => {
    const attempts = [
      makeAttempt({ archetypeId: 'suites_rec_type1', unitId: 's1', scorePercent: 80 }),
      makeAttempt({ archetypeId: 'analyse_tvi', unitId: 'a1', scorePercent: 60 }),
      makeAttempt({ archetypeId: 'proba_bayes', unitId: 'p1', scorePercent: 100 }),
      makeAttempt({ archetypeId: 'espace_equation_plan', unitId: 'e1', scorePercent: 50 }),
    ];
    const stats = computeStudentStats('stu-1', attempts, DEFAULT_ARCHETYPES, new Date('2026-12-27T15:00:00.000Z'));
    // (80*25 + 60*35 + 100*20 + 50*20) / 100 = 71% -> 14.2 / 20
    expect(stats.coveredArchetypesCount).toBe(4);
    expect(stats.totalArchetypesCount).toBe(56);
    expect(stats.estimatedBacScore).toBe(14.2);
  });
});

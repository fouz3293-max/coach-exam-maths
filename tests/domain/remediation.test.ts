import { describe, expect, it } from 'vitest';
import { evaluateRemediationUpdate } from '@/domain/remediation';
import { SEED_EXERCISES } from '@/lib/generic/seed-bank';
import type { Attempt, RemediationItem } from '@/domain/types';

function makeUnitAttempt(params: {
  unitId: string;
  exerciseId: string;
  archetypeId: string;
  scorePercent: number;
  blockingFailed?: boolean;
  hintsUsedCount?: number;
  status?: Attempt['status'];
}): Attempt {
  return {
    id: `att-${Math.random().toString(36).slice(2)}`,
    studentId: 'stu-1',
    classId: 'cls-1',
    exerciseId: params.exerciseId,
    unitId: params.unitId,
    mode: 'step_by_step',
    modality: 'online',
    photoUrls: [],
    hintsUsedCount: params.hintsUsedCount ?? 0,
    scaffoldUsed: false,
    isLate: false,
    status: params.status ?? 'graded',
    unitSnapshots: [],
    aiEvaluation:
      (params.status ?? 'graded') === 'graded'
        ? {
            legibility: 'clear',
            transcription: 'ok',
            totalScorePoints: params.scorePercent / 50,
            totalMaxPoints: 2,
            scorePercent: params.scorePercent,
            overallFeedback: 'ok',
            modelUsed: 'mock',
            gradedAt: '2026-12-27T12:00:00.000Z',
            unitEvaluations: [
              {
                unitId: params.unitId,
                unitLabel: 'Q1',
                archetypeId: params.archetypeId,
                scorePoints: params.scorePercent / 50,
                maxPoints: 2,
                scorePercent: params.scorePercent,
                criteriaVerdicts: [
                  {
                    criterionId: 'c4',
                    label: 'Monotonie de f',
                    met: !(params.blockingFailed ?? false),
                    blocking: true,
                    comment: params.blockingFailed ? 'Manquant' : 'OK',
                  },
                ],
                errorCodes: params.blockingFailed ? ['REC_MISSING_MONOTONY_F'] : [],
                feedback: 'ok',
              },
            ],
          }
        : undefined,
    createdAt: '2026-12-27T12:00:00.000Z',
    updatedAt: '2026-12-27T12:00:00.000Z',
  };
}

describe('Adaptive Remediation & Spaced Review Engine', () => {
  it('triggers remediation with up to 2 distinct unmastered Annales units when score < 60% or blocking criterion fails', () => {
    const failed = makeUnitAttempt({
      exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
      unitId: 'generic-2024-ce-j1-ex1-u1',
      archetypeId: 'suites_rec_type3',
      scorePercent: 70,
      blockingFailed: true,
    });

    const result = evaluateRemediationUpdate({
      attempt: failed,
      allExercises: SEED_EXERCISES,
      studentAttempts: [failed],
      existingQueue: [],
      now: new Date('2026-12-27T12:00:00.000Z'),
    });

    expect(result.toAdd.length).toBeGreaterThanOrEqual(1);
    expect(result.toAdd.length).toBeLessThanOrEqual(2);
    expect(result.toAdd[0].archetypeId).toBe('suites_rec_type3');
    expect(result.toAdd[0].unitId).not.toBe('generic-2024-ce-j1-ex1-u1');
    expect(result.toAdd[0].reason).toBe('blocking_criterion');
  });

  it('schedules spaced review at J+5 on first autonomous pass (>= 75% no hints) and J+14 on second pass', () => {
    const now = new Date('2026-12-27T12:00:00.000Z');
    const existingRemediation: RemediationItem = {
      id: 'rem-1',
      studentId: 'stu-1',
      archetypeId: 'suites_rec_type3',
      exerciseId: 'generic-2023-polynesie-j1-ex2',
      unitId: 'generic-2023-poly-j1-ex2-u1',
      reason: 'failed_score',
      reviewStage: 0,
      dueAt: '2026-12-27T10:00:00.000Z',
      createdAt: '2026-12-27T10:00:00.000Z',
    };

    const passed = makeUnitAttempt({
      exerciseId: 'generic-2023-polynesie-j1-ex2',
      unitId: 'generic-2023-poly-j1-ex2-u1',
      archetypeId: 'suites_rec_type3',
      scorePercent: 85,
      hintsUsedCount: 0,
    });

    const firstPass = evaluateRemediationUpdate({
      attempt: passed,
      allExercises: SEED_EXERCISES,
      studentAttempts: [passed],
      existingQueue: [existingRemediation],
      now,
    });

    expect(firstPass.toCompleteIds).toContain('rem-1');
    expect(firstPass.spacedReviewsToSchedule).toHaveLength(1);
    expect(firstPass.spacedReviewsToSchedule[0].reviewStage).toBe(1);
    const diffDays1 =
      (new Date(firstPass.spacedReviewsToSchedule[0].dueAt).getTime() - now.getTime()) /
      (1000 * 60 * 60 * 24);
    expect(Math.round(diffDays1)).toBe(5);

    // Second pass (from stage 1 -> stage 2 at J+14)
    const stage1Item: RemediationItem = {
      ...existingRemediation,
      id: 'rem-2',
      reason: 'spaced_review',
      reviewStage: 1,
    };
    const secondPass = evaluateRemediationUpdate({
      attempt: passed,
      allExercises: SEED_EXERCISES,
      studentAttempts: [passed],
      existingQueue: [stage1Item],
      now,
    });
    expect(secondPass.spacedReviewsToSchedule).toHaveLength(1);
    expect(secondPass.spacedReviewsToSchedule[0].reviewStage).toBe(2);
    const diffDays2 =
      (new Date(secondPass.spacedReviewsToSchedule[0].dueAt).getTime() - now.getTime()) /
      (1000 * 60 * 60 * 24);
    expect(Math.round(diffDays2)).toBe(14);
  });

  it('does not enqueue remediation on unreadable photo attempts', () => {
    const unreadable = makeUnitAttempt({
      exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
      unitId: 'generic-2024-ce-j1-ex1-u1',
      archetypeId: 'suites_rec_type3',
      scorePercent: 0,
      status: 'unreadable',
    });

    const result = evaluateRemediationUpdate({
      attempt: unreadable,
      allExercises: SEED_EXERCISES,
      studentAttempts: [unreadable],
      existingQueue: [],
      now: new Date('2026-12-27T12:00:00.000Z'),
    });

    expect(result.toAdd).toHaveLength(0);
    expect(result.toCompleteIds).toHaveLength(0);
    expect(result.spacedReviewsToSchedule).toHaveLength(0);
  });
});

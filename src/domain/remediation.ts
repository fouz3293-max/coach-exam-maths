import { getEffectiveUnitEvaluations } from './mastery';
import type {
  Attempt,
  Exercise,
  RemediationItem,
  RemediationReason,
} from './types';

export interface RemediationUpdateInput {
  readonly attempt: Attempt;
  readonly allExercises: readonly Exercise[];
  readonly studentAttempts: readonly Attempt[];
  readonly existingQueue: readonly RemediationItem[];
  readonly now: Date;
}

export interface RemediationUpdateResult {
  readonly toAdd: readonly Omit<RemediationItem, 'id'>[];
  readonly toCompleteIds: readonly string[];
  readonly spacedReviewsToSchedule: readonly Omit<RemediationItem, 'id'>[];
}

function addDays(base: Date, days: number): string {
  return new Date(base.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
}

export function evaluateRemediationUpdate(
  input: RemediationUpdateInput,
): RemediationUpdateResult {
  const { attempt, allExercises, studentAttempts, existingQueue, now } = input;

  if (attempt.status !== 'graded') {
    return { toAdd: [], toCompleteIds: [], spacedReviewsToSchedule: [] };
  }

  const evaluations = getEffectiveUnitEvaluations(attempt);
  const toAdd: Omit<RemediationItem, 'id'>[] = [];
  const toCompleteIds: string[] = [];
  const spacedReviewsToSchedule: Omit<RemediationItem, 'id'>[] = [];

  const autonomous =
    attempt.mode === 'bac_blanc' ||
    (attempt.hintsUsedCount === 0 && !attempt.scaffoldUsed);

  // Units already passed autonomously (>= 75%) by this student
  const passedUnitIds = new Set<string>();
  for (const prev of studentAttempts) {
    if (prev.status !== 'graded') continue;
    const prevAuto =
      prev.mode === 'bac_blanc' ||
      (prev.hintsUsedCount === 0 && !prev.scaffoldUsed);
    if (!prevAuto) continue;
    for (const ue of getEffectiveUnitEvaluations(prev)) {
      if (ue.scorePercent >= 75) {
        passedUnitIds.add(ue.unitId);
      }
    }
  }

  const openQueuedUnits = new Set(
    existingQueue.filter((item) => !item.completedAt).map((item) => item.unitId),
  );

  for (const unitEval of evaluations) {
    const blockingFailed = unitEval.criteriaVerdicts.some(
      (c) => c.blocking && !c.met,
    );
    const needsRemediation = unitEval.scorePercent < 60 || blockingFailed;

    if (needsRemediation) {
      const reason: RemediationReason = blockingFailed
        ? 'blocking_criterion'
        : 'failed_score';

      // Find up to 2 distinct unmastered Annales units of the same archetype (different from current unit)
      const candidates = allExercises.flatMap((ex) =>
        ex.units
          .filter(
            (u) =>
              u.primaryArchetypeId === unitEval.archetypeId &&
              u.id !== unitEval.unitId &&
              !openQueuedUnits.has(u.id) &&
              !passedUnitIds.has(u.id),
          )
          .map((u) => ({ exerciseId: ex.id, unitId: u.id })),
      );

      // Fallback: if student already passed all other units, still allow another distinct unit of same archetype
      const fallbackCandidates =
        candidates.length > 0
          ? candidates
          : allExercises.flatMap((ex) =>
              ex.units
                .filter(
                  (u) =>
                    u.primaryArchetypeId === unitEval.archetypeId &&
                    u.id !== unitEval.unitId &&
                    !openQueuedUnits.has(u.id),
                )
                .map((u) => ({ exerciseId: ex.id, unitId: u.id })),
            );

      for (const candidate of fallbackCandidates.slice(0, 2)) {
        openQueuedUnits.add(candidate.unitId);
        toAdd.push({
          studentId: attempt.studentId,
          archetypeId: unitEval.archetypeId,
          exerciseId: candidate.exerciseId,
          unitId: candidate.unitId,
          reason,
          reviewStage: 0,
          dueAt: now.toISOString(),
          createdAt: now.toISOString(),
        });
      }
      continue;
    }

    // Autonomous pass (>= 75% without hints): complete open remediation items & schedule J+5 / J+14 spaced review
    if (autonomous && unitEval.scorePercent >= 75) {
      const matchingOpenByUnit = existingQueue.filter(
        (item) => !item.completedAt && item.unitId === unitEval.unitId,
      );
      const matchingOpenRemediationByArchetype = existingQueue.filter(
        (item) =>
          !item.completedAt &&
          item.archetypeId === unitEval.archetypeId &&
          item.reason !== 'spaced_review',
      );

      for (const item of matchingOpenRemediationByArchetype) {
        if (!toCompleteIds.includes(item.id)) {
          toCompleteIds.push(item.id);
        }
      }

      if (matchingOpenByUnit.length > 0) {
        for (const item of matchingOpenByUnit) {
          if (!toCompleteIds.includes(item.id)) {
            toCompleteIds.push(item.id);
          }
          if (item.reviewStage === 0) {
            spacedReviewsToSchedule.push({
              studentId: attempt.studentId,
              archetypeId: unitEval.archetypeId,
              exerciseId: item.exerciseId,
              unitId: item.unitId,
              reason: 'spaced_review',
              reviewStage: 1,
              dueAt: addDays(now, 5),
              createdAt: now.toISOString(),
            });
          } else if (item.reviewStage === 1) {
            spacedReviewsToSchedule.push({
              studentId: attempt.studentId,
              archetypeId: unitEval.archetypeId,
              exerciseId: item.exerciseId,
              unitId: item.unitId,
              reason: 'spaced_review',
              reviewStage: 2,
              dueAt: addDays(now, 14),
              createdAt: now.toISOString(),
            });
          }
        }
      } else {
        // First autonomous pass in free training: schedule J+5 spaced review if none already open for this unit
        const hasOpenSpaced = existingQueue.some(
          (item) =>
            !item.completedAt &&
            item.unitId === unitEval.unitId &&
            item.reason === 'spaced_review',
        );
        if (!hasOpenSpaced) {
          spacedReviewsToSchedule.push({
            studentId: attempt.studentId,
            archetypeId: unitEval.archetypeId,
            exerciseId: attempt.exerciseId,
            unitId: unitEval.unitId,
            reason: 'spaced_review',
            reviewStage: 1,
            dueAt: addDays(now, 5),
            createdAt: now.toISOString(),
          });
        }
      }
    }
  }

  return {
    toAdd,
    toCompleteIds,
    spacedReviewsToSchedule,
  };
}

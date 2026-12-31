import {
  THEME_WEIGHTS,
  type Archetype,
  type ArchetypeMastery,
  type Attempt,
  type MasteryStatus,
  type RecurringErrorSummary,
  type StudentStats,
  type ThemeId,
  type UnitEvaluation,
} from './types';

const HINT_SCORE_CAP = 75;
const RECENCY_DECAY = 0.75;
const BAC_BLANC_WEIGHT = 1.2;
const STEP_BY_STEP_WEIGHT = 1.0;

export function getEffectiveUnitEvaluations(attempt: Attempt): readonly UnitEvaluation[] {
  if (attempt.status !== 'graded') {
    return [];
  }
  if (attempt.teacherOverride) {
    return attempt.teacherOverride.unitEvaluations;
  }
  return attempt.aiEvaluation?.unitEvaluations ?? [];
}

function applyHintCap(rawScore: number, attempt: Attempt): number {
  const clamped = Math.max(0, Math.min(100, rawScore));
  if (
    attempt.mode === 'step_by_step' &&
    (attempt.hintsUsedCount > 0 || attempt.scaffoldUsed) &&
    !attempt.teacherOverride
  ) {
    return Math.min(clamped, HINT_SCORE_CAP);
  }
  return clamped;
}

export function getEffectiveScorePercent(attempt: Attempt): number | null {
  if (attempt.status !== 'graded') {
    return null;
  }
  const raw = attempt.teacherOverride
    ? attempt.teacherOverride.scorePercent
    : attempt.aiEvaluation?.scorePercent;
  if (raw === undefined || Number.isNaN(raw)) {
    return null;
  }
  return applyHintCap(raw, attempt);
}

interface ArchetypeObservation {
  readonly unitId: string;
  readonly scorePercent: number;
  readonly mode: Attempt['mode'];
  readonly autonomous: boolean;
  readonly createdAt: string;
}

export function computeArchetypeMastery(
  archetypeId: string,
  attempts: readonly Attempt[],
): ArchetypeMastery {
  const observations: ArchetypeObservation[] = [];

  for (const attempt of attempts) {
    if (attempt.status !== 'graded') continue;
    const evals = getEffectiveUnitEvaluations(attempt);
    for (const unitEval of evals) {
      if (unitEval.archetypeId !== archetypeId) continue;
      const effectiveScore = applyHintCap(unitEval.scorePercent, attempt);
      const autonomous =
        attempt.mode === 'bac_blanc' ||
        (attempt.hintsUsedCount === 0 && !attempt.scaffoldUsed);
      observations.push({
        unitId: unitEval.unitId,
        scorePercent: effectiveScore,
        mode: attempt.mode,
        autonomous,
        createdAt: attempt.createdAt,
      });
    }
  }

  if (observations.length === 0) {
    return {
      archetypeId,
      scorePercent: 0,
      status: 'not_started',
      attemptsCount: 0,
      distinctUnitsCount: 0,
      autonomousPassCount: 0,
    };
  }

  // Sort newest first for exponential recency decay
  const sorted = [...observations].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  let weightedSum = 0;
  let totalWeight = 0;
  const distinctUnits = new Set<string>();
  let autonomousPassCount = 0;

  sorted.forEach((obs, ageIndex) => {
    const modeWeight =
      obs.mode === 'bac_blanc' ? BAC_BLANC_WEIGHT : STEP_BY_STEP_WEIGHT;
    const weight = Math.pow(RECENCY_DECAY, ageIndex) * modeWeight;
    weightedSum += obs.scorePercent * weight;
    totalWeight += weight;
    distinctUnits.add(obs.unitId);
    if (obs.autonomous && obs.scorePercent >= 75) {
      autonomousPassCount += 1;
    }
  });

  const scorePercent = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
  const distinctUnitsCount = distinctUnits.size;

  let status: MasteryStatus;
  if (scorePercent < 50) {
    status = 'to_review';
  } else if (scorePercent >= 80 && distinctUnitsCount >= 2 && autonomousPassCount >= 1) {
    status = 'mastered';
  } else {
    status = 'in_progress';
  }

  return {
    archetypeId,
    scorePercent,
    status,
    attemptsCount: sorted.length,
    distinctUnitsCount,
    autonomousPassCount,
    lastAttemptAt: sorted[0].createdAt,
  };
}

export function computeStudentStats(
  studentId: string,
  attempts: readonly Attempt[],
  archetypes: readonly Archetype[],
  now: Date = new Date(),
): StudentStats {
  const masteryByArchetype: Record<string, ArchetypeMastery> = {};
  const archetypeById = new Map<string, Archetype>();
  for (const arch of archetypes) {
    archetypeById.set(arch.id, arch);
    masteryByArchetype[arch.id] = computeArchetypeMastery(arch.id, attempts);
  }

  const coveredArchetypes = Object.values(masteryByArchetype).filter(
    (m) => m.attemptsCount > 0,
  );

  const themes: ThemeId[] = [
    'suites',
    'analyse',
    'probabilites',
    'espace',
    'nombres',
    'donnees_fonctions',
    'geometrie',
    'algo',
  ];
  const themeAverages: Record<ThemeId, number | null> = {
    suites: null,
    analyse: null,
    probabilites: null,
    espace: null,
    nombres: null,
    donnees_fonctions: null,
    geometrie: null,
    algo: null,
  };

  let weightedThemeSum = 0;
  let activeThemeWeight = 0;

  for (const theme of themes) {
    const themeArchetypes = archetypes.filter((a) => a.theme === theme);
    const evaluated = themeArchetypes
      .map((a) => masteryByArchetype[a.id])
      .filter((m) => m && m.attemptsCount > 0);
    if (evaluated.length > 0) {
      const avg =
        evaluated.reduce((sum, m) => sum + m.scorePercent, 0) / evaluated.length;
      themeAverages[theme] = Math.round(avg);
      weightedThemeSum += avg * THEME_WEIGHTS[theme];
      activeThemeWeight += THEME_WEIGHTS[theme];
    }
  }

  const estimatedBacScore =
    activeThemeWeight > 0
      ? Number(((weightedThemeSum / activeThemeWeight) * 0.2).toFixed(1))
      : null;

  // Aggregate recurring error codes over last 30 days
  const thirtyDaysAgo = now.getTime() - 30 * 24 * 60 * 60 * 1000;
  const sevenDaysAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;

  const errorCounts = new Map<
    string,
    { code: string; archetypeId: string; count: number }
  >();
  const weeklyDays = new Set<string>();
  let totalGradedAttempts = 0;

  for (const attempt of attempts) {
    if (attempt.status !== 'graded') continue;
    totalGradedAttempts += 1;
    const ts = new Date(attempt.createdAt).getTime();
    if (ts >= sevenDaysAgo) {
      weeklyDays.add(attempt.createdAt.slice(0, 10));
    }
    if (ts >= thirtyDaysAgo) {
      for (const unitEval of getEffectiveUnitEvaluations(attempt)) {
        for (const code of unitEval.errorCodes) {
          const key = `${unitEval.archetypeId}::${code}`;
          const prev = errorCounts.get(key);
          errorCounts.set(key, {
            code,
            archetypeId: unitEval.archetypeId,
            count: (prev?.count ?? 0) + 1,
          });
        }
      }
    }
  }

  const recurringErrors: RecurringErrorSummary[] = Array.from(errorCounts.values())
    .sort((a, b) => b.count - a.count)
    .map((item) => {
      const arch = archetypeById.get(item.archetypeId);
      const def = arch?.errorCodes.find((e) => e.code === item.code);
      return {
        code: item.code,
        label: def?.label ?? item.code,
        reminder:
          def?.reminder ?? 'Relis la méthode attendue au Bac pour cette étape.',
        archetypeId: item.archetypeId,
        count: item.count,
      };
    });

  return {
    studentId,
    estimatedBacScore,
    coveredArchetypesCount: coveredArchetypes.length,
    totalArchetypesCount: archetypes.length,
    masteryByArchetype,
    themeAverages,
    recurringErrors,
    weeklySessions: weeklyDays.size,
    totalGradedAttempts,
  };
}

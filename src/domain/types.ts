export type ThemeId = 'suites' | 'analyse' | 'probabilites' | 'espace';

export const THEME_WEIGHTS: Record<ThemeId, number> = {
  suites: 25,
  analyse: 35,
  probabilites: 20,
  espace: 20,
};

export const THEME_LABELS: Record<ThemeId, string> = {
  suites: 'Suites numériques',
  analyse: 'Fonctions & Analyse',
  probabilites: 'Probabilités & Dénombrement',
  espace: "Géométrie dans l'espace",
};

export interface RubricCriterion {
  readonly id: string;
  readonly label: string;
  readonly weight: number;
  readonly blocking: boolean;
}

export interface ErrorCodeDef {
  readonly code: string;
  readonly label: string;
  readonly reminder: string;
}

export interface Archetype {
  readonly id: string;
  readonly theme: ThemeId;
  readonly title: string;
  readonly shortTitle: string;
  readonly typicalPoints: number;
  readonly description: string;
  readonly scaffoldTemplate: string;
  readonly criteria: readonly RubricCriterion[];
  readonly errorCodes: readonly ErrorCodeDef[];
}

export interface ExerciseUnit {
  readonly id: string;
  readonly exerciseId: string;
  readonly orderIndex: number;
  readonly label: string;
  readonly prompt: string;
  readonly admittedPrerequisites: string;
  readonly primaryArchetypeId: string;
  readonly secondaryArchetypeId?: string;
  readonly maxPoints: number;
  readonly hints: readonly string[];
  readonly officialSolution: string;
  readonly figureUrls?: readonly string[];
}

export interface Exercise {
  readonly id: string;
  readonly title: string;
  readonly year: number;
  readonly center: string;
  readonly day: string;
  readonly exerciseNumber: number;
  readonly theme: ThemeId;
  readonly totalPoints: number;
  readonly recommendedMinutes: number;
  readonly apmepSourceLabel: string;
  readonly apmepUrl: string;
  readonly context: string;
  readonly figureUrls?: readonly string[];
  readonly units: readonly ExerciseUnit[];
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type ExerciseMode = 'step_by_step' | 'bac_blanc';
export type SubmissionModality = 'online' | 'paper_photo';
export type GradingStatus = 'pending' | 'processing' | 'graded' | 'unreadable' | 'error';

export interface CriterionVerdict {
  readonly criterionId: string;
  readonly label: string;
  readonly met: boolean;
  readonly blocking: boolean;
  readonly comment: string;
}

export interface UnitEvaluation {
  readonly unitId: string;
  readonly unitLabel: string;
  readonly archetypeId: string;
  readonly scorePoints: number;
  readonly maxPoints: number;
  readonly scorePercent: number;
  readonly criteriaVerdicts: readonly CriterionVerdict[];
  readonly errorCodes: readonly string[];
  readonly feedback: string;
}

export interface AiEvaluation {
  readonly legibility: 'clear' | 'partial' | 'unreadable';
  readonly transcription: string;
  readonly totalScorePoints: number;
  readonly totalMaxPoints: number;
  readonly scorePercent: number;
  readonly overallFeedback: string;
  readonly unitEvaluations: readonly UnitEvaluation[];
  readonly modelUsed: string;
  readonly gradedAt: string;
}

export interface TeacherOverride {
  readonly teacherId: string;
  readonly updatedAt: string;
  readonly totalScorePoints: number;
  readonly totalMaxPoints: number;
  readonly scorePercent: number;
  readonly comment: string;
  readonly unitEvaluations: readonly UnitEvaluation[];
}

export interface UnitSnapshot {
  readonly unitId: string;
  readonly label: string;
  readonly prompt: string;
  readonly maxPoints: number;
  readonly primaryArchetypeId: string;
  readonly officialSolution: string;
}

export interface Attempt {
  readonly id: string;
  readonly studentId: string;
  readonly classId: string;
  readonly exerciseId: string;
  readonly unitId?: string;
  readonly assignmentId?: string;
  readonly mode: ExerciseMode;
  readonly modality: SubmissionModality;
  readonly onlineAnswer?: string;
  readonly photoUrls: readonly string[];
  readonly hintsUsedCount: number;
  readonly scaffoldUsed: boolean;
  readonly durationSeconds?: number;
  readonly isLate: boolean;
  readonly status: GradingStatus;
  readonly errorMessage?: string;
  readonly unitSnapshots: readonly UnitSnapshot[];
  readonly aiEvaluation?: AiEvaluation;
  readonly teacherOverride?: TeacherOverride;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface GradingJob {
  readonly id: string;
  readonly attemptId: string;
  readonly studentId: string;
  readonly status: GradingStatus;
  readonly attemptsCount: number;
  readonly lastError?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type RemediationReason = 'failed_score' | 'blocking_criterion' | 'spaced_review';

export interface RemediationItem {
  readonly id: string;
  readonly studentId: string;
  readonly archetypeId: string;
  readonly exerciseId: string;
  readonly unitId: string;
  readonly reason: RemediationReason;
  readonly reviewStage: 0 | 1 | 2;
  readonly dueAt: string;
  readonly completedAt?: string;
  readonly createdAt: string;
}

export interface Assignment {
  readonly id: string;
  readonly teacherId: string;
  readonly classId: string;
  readonly title: string;
  readonly targetType: 'exercise' | 'archetypes';
  readonly exerciseId?: string;
  readonly mode: ExerciseMode;
  readonly archetypeIds: readonly string[];
  readonly targetUnitIds: readonly string[];
  readonly studentIds: readonly string[];
  readonly dueAt: string;
  readonly blockAfterDueDate: boolean;
  readonly createdAt: string;
}

export interface Teacher {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly passwordHash: string;
  readonly createdAt: string;
}

export interface Classroom {
  readonly id: string;
  readonly teacherId: string;
  readonly name: string;
  readonly code: string;
  readonly hourlyQuotaPerStudent: number;
  readonly createdAt: string;
}

export interface Student {
  readonly id: string;
  readonly classId: string;
  readonly identifier: string;
  readonly displayName: string;
  readonly pin: string;
  readonly createdAt: string;
}

export interface QrUploadToken {
  readonly token: string;
  readonly studentId: string;
  readonly classId: string;
  readonly exerciseId: string;
  readonly unitId?: string;
  readonly mode: ExerciseMode;
  readonly maxPages: number;
  readonly uploadedPhotoUrls: readonly string[];
  readonly consumed: boolean;
  readonly expiresAt: string;
  readonly createdAt: string;
}

export type MasteryStatus = 'not_started' | 'to_review' | 'in_progress' | 'mastered';

export interface ArchetypeMastery {
  readonly archetypeId: string;
  readonly scorePercent: number;
  readonly status: MasteryStatus;
  readonly attemptsCount: number;
  readonly distinctUnitsCount: number;
  readonly autonomousPassCount: number;
  readonly lastAttemptAt?: string;
}

export interface RecurringErrorSummary {
  readonly code: string;
  readonly label: string;
  readonly reminder: string;
  readonly archetypeId: string;
  readonly count: number;
}

export interface StudentStats {
  readonly studentId: string;
  readonly estimatedBacScore: number | null;
  readonly coveredArchetypesCount: number;
  readonly totalArchetypesCount: number;
  readonly masteryByArchetype: Record<string, ArchetypeMastery>;
  readonly themeAverages: Record<ThemeId, number | null>;
  readonly recurringErrors: readonly RecurringErrorSummary[];
  readonly weeklySessions: number;
  readonly totalGradedAttempts: number;
}

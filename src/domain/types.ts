export type ExamLevel = 'bac' | 'premiere_gen' | 'premiere_techno' | 'brevet';

export type BacThemeId = 'suites' | 'analyse' | 'probabilites' | 'espace';
export type PremiereGenThemeId =
  | 'pgen_automatismes'
  | 'pgen_suites'
  | 'pgen_analyse'
  | 'pgen_probas'
  | 'pgen_trigo_geo';
export type PremiereTechnoThemeId =
  | 'ptech_automatismes'
  | 'ptech_suites'
  | 'ptech_analyse'
  | 'ptech_probas';
export type BrevetThemeId = 'nombres' | 'donnees_fonctions' | 'geometrie' | 'algo';
export type ThemeId =
  | BacThemeId
  | PremiereGenThemeId
  | PremiereTechnoThemeId
  | BrevetThemeId;

export const BAC_THEMES: readonly BacThemeId[] = [
  'suites',
  'analyse',
  'probabilites',
  'espace',
];

export const PREMIERE_GEN_THEMES: readonly PremiereGenThemeId[] = [
  'pgen_automatismes',
  'pgen_suites',
  'pgen_analyse',
  'pgen_probas',
  'pgen_trigo_geo',
];

export const PREMIERE_TECHNO_THEMES: readonly PremiereTechnoThemeId[] = [
  'ptech_automatismes',
  'ptech_suites',
  'ptech_analyse',
  'ptech_probas',
];

export const BREVET_THEMES: readonly BrevetThemeId[] = [
  'nombres',
  'donnees_fonctions',
  'geometrie',
  'algo',
];

export const ALL_THEMES: readonly ThemeId[] = [
  ...BAC_THEMES,
  ...PREMIERE_GEN_THEMES,
  ...PREMIERE_TECHNO_THEMES,
  ...BREVET_THEMES,
];

export const THEME_WEIGHTS: Record<ThemeId, number> = {
  suites: 25,
  analyse: 35,
  probabilites: 20,
  espace: 20,
  pgen_automatismes: 30,
  pgen_suites: 20,
  pgen_analyse: 25,
  pgen_probas: 15,
  pgen_trigo_geo: 10,
  ptech_automatismes: 30,
  ptech_suites: 25,
  ptech_analyse: 25,
  ptech_probas: 20,
  nombres: 25,
  donnees_fonctions: 25,
  geometrie: 30,
  algo: 20,
};

export const THEME_LABELS: Record<ThemeId, string> = {
  suites: 'Suites numériques (Term Spé)',
  analyse: 'Fonctions & Analyse (Term Spé)',
  probabilites: 'Probabilités & Dénombrement (Term Spé)',
  espace: "Géométrie dans l'espace (Term Spé)",
  pgen_automatismes: 'Automatismes sans calculatrice (1ère G)',
  pgen_suites: 'Suites & Évolutions (1ère G)',
  pgen_analyse: 'Dérivation & Second degré (1ère G)',
  pgen_probas: 'Probabilités & Variables aléatoires (1ère G)',
  pgen_trigo_geo: 'Trigonométrie & Produit scalaire (1ère G)',
  ptech_automatismes: 'Automatismes & Proportions (1ère Techno)',
  ptech_suites: 'Suites arithmétiques & géométriques (1ère Techno)',
  ptech_analyse: 'Fonctions & Dérivation (1ère Techno)',
  ptech_probas: 'Probabilités & Statistiques (1ère Techno)',
  nombres: 'Nombres & Calculs (3e)',
  donnees_fonctions: 'Données, Probas & Fonctions (3e)',
  geometrie: 'Géométrie & Grandeurs (3e)',
  algo: 'Scratch & Automatismes (3e)',
};

export function getThemeLevel(theme: ThemeId): ExamLevel {
  if (BREVET_THEMES.includes(theme as BrevetThemeId)) return 'brevet';
  if (PREMIERE_GEN_THEMES.includes(theme as PremiereGenThemeId)) return 'premiere_gen';
  if (PREMIERE_TECHNO_THEMES.includes(theme as PremiereTechnoThemeId)) {
    return 'premiere_techno';
  }
  return 'bac';
}

export function getClassroomLevel(
  cls?: { code?: string; name?: string; level?: ExamLevel } | null,
): ExamLevel {
  if (
    cls?.level === 'bac' ||
    cls?.level === 'premiere_gen' ||
    cls?.level === 'premiere_techno' ||
    cls?.level === 'brevet'
  ) {
    return cls.level;
  }
  const code = (cls?.code ?? '').trim();
  const name = (cls?.name ?? '').trim();
  const combined = `${code} ${name}`;
  if (
    /^(3E|3ÈME|BREVET|DNB)/i.test(code) ||
    /\b(3e|3ème|troisi[eè]me|brevet|dnb)\b/i.test(combined)
  ) {
    return 'brevet';
  }
  if (
    /^(1T|1TECH|1STMG|1STI|1ST2S|1STL)/i.test(code) ||
    /\b(premi[eè]re\s*tech|stmg|sti2d|st2s|stl|1[eè]re\s*t)\b/i.test(combined)
  ) {
    return 'premiere_techno';
  }
  if (
    /^(1G|1GEN|1SPE|PREM)/i.test(code) ||
    /\b(premi[eè]re|1[eè]re)\b/i.test(combined)
  ) {
    return 'premiere_gen';
  }
  return 'bac';
}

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
  readonly genericSourceLabel: string;
  readonly genericUrl: string;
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

export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled' | 'none';
export type BillingPlan =
  | 'student_monthly'
  | 'student_yearly'
  | 'teacher_monthly'
  | 'school_license';

export interface School {
  readonly id: string;
  readonly name: string;
  readonly city: string;
  readonly rne?: string;
  readonly contactEmail: string;
  readonly inviteCode: string;
  readonly licenseStatus: SubscriptionStatus;
  readonly maxStudents: number;
  readonly maxTeachers: number;
  readonly expiresAt?: string;
  readonly createdAt: string;
}

export interface SchoolQuoteRequest {
  readonly id: string;
  readonly schoolName: string;
  readonly contactName: string;
  readonly contactEmail: string;
  readonly phone?: string;
  readonly studentCount: number;
  readonly notes?: string;
  readonly status: 'new' | 'contacted' | 'activated';
  readonly createdAt: string;
}

export interface Teacher {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly passwordHash: string;
  readonly schoolId?: string;
  readonly isSchoolAdmin?: boolean;
  readonly subscriptionStatus?: SubscriptionStatus;
  readonly plan?: BillingPlan;
  readonly stripeCustomerId?: string;
  readonly stripeSubscriptionId?: string;
  readonly currentPeriodEnd?: string;
  readonly createdAt: string;
}

export interface Admin {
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
  readonly passwordHash?: string;
  readonly mustChangePassword?: boolean;
  readonly billingType?: 'school' | 'individual' | 'free_trial';
  readonly subscriptionStatus?: SubscriptionStatus;
  readonly plan?: BillingPlan;
  readonly email?: string;
  readonly level?: ExamLevel;
  readonly stripeCustomerId?: string;
  readonly stripeSubscriptionId?: string;
  readonly currentPeriodEnd?: string;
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

export type JepCategory =
  | 'cours_non_su'
  | 'erreur_calcul'
  | 'redaction_theoreme'
  | 'lecture_enonce'
  | 'methode_inadaptee'
  | 'gestion_temps';

export const JEP_CATEGORIES: Record<
  JepCategory,
  { label: string; defaultAction: string; icon: string }
> = {
  cours_non_su: {
    label: 'Cours non su / Formule oubliée',
    defaultAction: 'Apprendre et réciter la définition/propriété du cours par écrit avant de refaire.',
    icon: 'BookOpen',
  },
  erreur_calcul: {
    label: 'Erreur de calcul / signe',
    defaultAction: 'Poser les étapes intermédiaires au brouillon et vérifier la cohérence des signes.',
    icon: 'Calculator',
  },
  redaction_theoreme: {
    label: 'Rédaction du théorème incomplète (hypothèses manquantes)',
    defaultAction: 'Écrire la checklist obligatoire du théorème (ex: continue, strictement monotone...).',
    icon: 'CheckSquare',
  },
  lecture_enonce: {
    label: 'Mauvaise lecture de l’énoncé',
    defaultAction: 'Surligner les données clés (valeurs, intervalles, sens de variation) dès la 1ère lecture.',
    icon: 'Eye',
  },
  methode_inadaptee: {
    label: 'Méthode inadaptée ou hésitation',
    defaultAction: 'Mémoriser le schéma de résolution propre à cet archétype du Bac.',
    icon: 'Compass',
  },
  gestion_temps: {
    label: 'Gestion du temps / Rendu incomplet',
    defaultAction: 'Chronométrer à 12-15 minutes par exercice et passer si je bloque plus de 4 minutes.',
    icon: 'Clock',
  },
};

export interface JepEntry {
  readonly id: string;
  readonly studentId: string;
  readonly date: string;
  readonly exerciseId?: string;
  readonly unitId?: string;
  readonly unitLabel?: string;
  readonly archetypeId?: string;
  readonly category: JepCategory;
  readonly errorDescription: string;
  readonly actionPlan: string;
  readonly resolved: boolean;
  readonly resolvedAt?: string;
  readonly createdAt: string;
}

export interface BadgeDefinition {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly category: 'rigueur' | 'progression' | 'vitesse' | 'perseverance';
  readonly requirement: string;
}

export interface StudentBadge {
  readonly badgeId: string;
  readonly unlockedAt: string;
  readonly progressPercent: number;
}


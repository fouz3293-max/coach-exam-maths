import {
  getThemeLevel,
  type Archetype,
  type ExamLevel,
  type Exercise,
  type School,
  type Student,
  type SubscriptionStatus,
  type Teacher,
} from '@/domain/types';

export interface PlanCatalogItem {
  readonly id: 'student_monthly' | 'student_yearly' | 'teacher_monthly';
  readonly audience: 'student' | 'teacher';
  readonly name: string;
  readonly priceLabel: string;
  readonly periodLabel: string;
  readonly amountCents: number;
  readonly interval: 'month' | 'year';
  readonly description: string;
  readonly highlights: readonly string[];
}

export const PLAN_CATALOG: readonly PlanCatalogItem[] = [
  {
    id: 'student_monthly',
    audience: 'student',
    name: 'Élève — Mensuel',
    priceLabel: '9,90 €',
    periodLabel: '/ mois',
    amountCents: 990,
    interval: 'month',
    description: 'Accès complet à ton niveau (3ème, 1ère G, 1ère Techno ou Terminale Spé).',
    highlights: [
      'Tous les archétypes et exercices annales de ton niveau',
      'Correction IA détaillée (copie écrite ou photo QR)',
      'Détecteur d’erreurs & file de révision ciblée',
    ],
  },
  {
    id: 'student_yearly',
    audience: 'student',
    name: 'Élève — Annuel',
    priceLabel: '69 €',
    periodLabel: '/ an',
    amountCents: 6900,
    interval: 'year',
    description: 'Toute l’année scolaire jusqu’aux épreuves (-42 % par rapport au mensuel).',
    highlights: [
      'Accès illimité pendant 12 mois à tout ton niveau',
      'Mode examen blanc & suivi de progression',
      'Identifiant & code PIN envoyés par email',
    ],
  },
  {
    id: 'teacher_monthly',
    audience: 'teacher',
    name: 'Enseignant — Individuel',
    priceLabel: '19 €',
    periodLabel: '/ mois',
    amountCents: 1900,
    interval: 'month',
    description: 'Pilotez vos classes sur les 4 niveaux sans attendre une licence établissement.',
    highlights: [
      'Classes & élèves illimités avec codes d’accès automatiques',
      'Matrice thermique Élèves × Archétypes & devoirs ciblés',
      'Accès complet offert à tous les élèves de vos classes',
    ],
  },
];

export function isSubscriptionActive(
  status?: SubscriptionStatus,
  currentPeriodEnd?: string,
): boolean {
  if (status !== 'active' && status !== 'trialing') return false;
  if (!currentPeriodEnd) return true;
  const expiry = new Date(currentPeriodEnd).getTime();
  return Number.isNaN(expiry) ? true : expiry > Date.now();
}

export function isSchoolLicenseActive(school?: School | null): boolean {
  if (!school) return false;
  return isSubscriptionActive(school.licenseStatus, school.expiresAt);
}

export function hasTeacherFullAccess(
  teacher?: Teacher | null,
  school?: School | null,
): boolean {
  if (!teacher) return false;
  if (isSubscriptionActive(teacher.subscriptionStatus, teacher.currentPeriodEnd)) {
    return true;
  }
  return isSchoolLicenseActive(school);
}

export function hasStudentFullAccess(
  student?: Student | null,
  teacher?: Teacher | null,
  school?: School | null,
): boolean {
  if (!student) return false;
  // Individual paid student subscription
  if (isSubscriptionActive(student.subscriptionStatus, student.currentPeriodEnd)) {
    return true;
  }
  // School or teacher-sponsored class access
  if (student.billingType !== 'individual') {
    if (isSchoolLicenseActive(school)) return true;
    if (teacher && isSubscriptionActive(teacher.subscriptionStatus, teacher.currentPeriodEnd)) {
      return true;
    }
  }
  return false;
}

/**
 * Returns the single free-trial archetype ID for a given exam level
 * (the 1st archetype in catalog order for that level).
 */
export function getFreeArchetypeIdForLevel(
  level: ExamLevel,
  archetypes: readonly Archetype[],
): string | null {
  const first = archetypes.find((a) => getThemeLevel(a.theme) === level);
  return first?.id ?? null;
}

export function isArchetypeUnlockedForStudent(
  archetypeId: string,
  level: ExamLevel,
  archetypes: readonly Archetype[],
  fullAccess: boolean,
): boolean {
  if (fullAccess) return true;
  const freeId = getFreeArchetypeIdForLevel(level, archetypes);
  return freeId === archetypeId;
}

export function isExerciseUnlockedForStudent(
  exercise: Exercise,
  level: ExamLevel,
  archetypes: readonly Archetype[],
  fullAccess: boolean,
): boolean {
  if (fullAccess) return true;
  const freeId = getFreeArchetypeIdForLevel(level, archetypes);
  if (!freeId) return false;
  return exercise.units.some((u) => u.primaryArchetypeId === freeId);
}

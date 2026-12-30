import type {
  Attempt,
  BadgeDefinition,
  StudentBadge,
  ArchetypeMastery,
  StudentStats,
} from '@/domain/types';

export const ALL_BADGES: readonly BadgeDefinition[] = [
  {
    id: 'premier_pas',
    title: 'Premier Pas Annales',
    description: 'Avoir soumis sa première copie ou question d’annale.',
    icon: 'Footprints',
    category: 'progression',
    requirement: '1 copie soumise',
  },
  {
    id: 'theoreme_blinde',
    title: 'Théorème Blindé',
    description: 'Avoir validé 3 questions d’analyse avec continuité et stricte monotonie sans faute.',
    icon: 'ShieldCheck',
    category: 'rigueur',
    requirement: '3 questions d’analyse validées ≥ 80%',
  },
  {
    id: 'maitre_arbres',
    title: 'Maître des Arbres',
    description: 'Arbre pondéré et probabilités totales menés avec succès sur 3 exercices.',
    icon: 'GitBranch',
    category: 'rigueur',
    requirement: '3 exercices de probabilités avec arbre validés',
  },
  {
    id: 'reflexe_bernoulli',
    title: 'Réflexe Bernoulli',
    description: 'Conditions d’épreuves indépendantes et loi binomiale énoncées sans oubli.',
    icon: 'Sparkles',
    category: 'rigueur',
    requirement: '2 questions de loi binomiale validées',
  },
  {
    id: 'coplanarite_zero_doute',
    title: 'Coplanarité Zéro Doute',
    description: 'Produit scalaire, vecteur normal et équation de plan résolus sans blocage.',
    icon: 'Box',
    category: 'rigueur',
    requirement: '2 exercices de géométrie dans l’espace validés',
  },
  {
    id: 'tour_du_monde',
    title: 'Tour du Monde Annales',
    description: 'Avoir résolu des sujets issus d’au moins 3 centres d’examen différents.',
    icon: 'Compass',
    category: 'progression',
    requirement: '3 centres d’examen différents explorés',
  },
  {
    id: 'serie_recurrence',
    title: 'Chasseur de Récurrence',
    description: 'Avoir enchaîné au moins 3 exercices sur la récurrence liée à une fonction.',
    icon: 'Layers',
    category: 'perseverance',
    requirement: '3 questions sur l’archétype Suites Récurrence',
  },
  {
    id: 'jep_consciencieux',
    title: 'Rédacteur Consciencieux',
    description: 'Avoir noté et analysé au moins une erreur dans son Journal d’Erreurs et de Progrès.',
    icon: 'BookMarked',
    category: 'perseverance',
    requirement: '1 entrée enregistrée dans le JEP',
  },
  {
    id: 'metronome_bac',
    title: 'Métronome du Bac',
    description: 'Avoir complété un exercice complet en mode Bac Blanc en moins de 50 minutes.',
    icon: 'Flame',
    category: 'vitesse',
    requirement: '1 exercice en mode Bac blanc réussi',
  },
];

export function computeBadges(
  attempts: readonly Attempt[],
  jepCount: number = 0,
): StudentBadge[] {
  const gradedAttempts = attempts.filter((a) => a.status === 'graded');
  const badges: StudentBadge[] = [];

  for (const b of ALL_BADGES) {
    let unlocked = false;
    let progress = 0;

    switch (b.id) {
      case 'premier_pas': {
        progress = Math.min(100, (attempts.length / 1) * 100);
        unlocked = attempts.length >= 1;
        break;
      }
      case 'theoreme_blinde': {
        const analyseGood = gradedAttempts.filter(
          (a) =>
            (a.aiEvaluation?.scorePercent ?? 0) >= 80 &&
            a.unitSnapshots.some((u) => u.primaryArchetypeId.startsWith('analyse_')),
        ).length;
        progress = Math.min(100, Math.round((analyseGood / 3) * 100));
        unlocked = analyseGood >= 3;
        break;
      }
      case 'maitre_arbres': {
        const probaGood = gradedAttempts.filter(
          (a) =>
            (a.aiEvaluation?.scorePercent ?? 0) >= 70 &&
            a.unitSnapshots.some((u) => u.primaryArchetypeId.includes('arbre')),
        ).length;
        progress = Math.min(100, Math.round((probaGood / 3) * 100));
        unlocked = probaGood >= 3;
        break;
      }
      case 'reflexe_bernoulli': {
        const binomialGood = gradedAttempts.filter(
          (a) =>
            (a.aiEvaluation?.scorePercent ?? 0) >= 70 &&
            a.unitSnapshots.some((u) => u.primaryArchetypeId.includes('binomiale')),
        ).length;
        progress = Math.min(100, Math.round((binomialGood / 2) * 100));
        unlocked = binomialGood >= 2;
        break;
      }
      case 'coplanarite_zero_doute': {
        const espaceGood = gradedAttempts.filter(
          (a) =>
            (a.aiEvaluation?.scorePercent ?? 0) >= 70 &&
            a.unitSnapshots.some((u) => u.primaryArchetypeId.startsWith('espace_')),
        ).length;
        progress = Math.min(100, Math.round((espaceGood / 2) * 100));
        unlocked = espaceGood >= 2;
        break;
      }
      case 'tour_du_monde': {
        // Find centers through exercise IDs or snapshots
        const centers = new Set(
          attempts.map((a) => {
            const exId = a.exerciseId;
            if (exId.includes('poly')) return 'Polynésie';
            if (exId.includes('asie')) return 'Asie';
            if (exId.includes('met') || exId.includes('metro')) return 'Métropole';
            if (exId.includes('ce') || exId.includes('centre')) return 'Centres Étrangers';
            if (exId.includes('ag') || exId.includes('antille')) return 'Antilles';
            if (exId.includes('reu')) return 'Réunion';
            return 'Autre';
          }),
        );
        progress = Math.min(100, Math.round((centers.size / 3) * 100));
        unlocked = centers.size >= 3;
        break;
      }
      case 'serie_recurrence': {
        const recUnits = gradedAttempts.filter((a) =>
          a.unitSnapshots.some((u) => u.primaryArchetypeId === 'suites_rec_type3'),
        ).length;
        progress = Math.min(100, Math.round((recUnits / 3) * 100));
        unlocked = recUnits >= 3;
        break;
      }
      case 'jep_consciencieux': {
        progress = jepCount >= 1 ? 100 : 0;
        unlocked = jepCount >= 1;
        break;
      }
      case 'metronome_bac': {
        const bacBlancDone = gradedAttempts.some(
          (a) => a.mode === 'bac_blanc' && (a.aiEvaluation?.scorePercent ?? 0) >= 50,
        );
        progress = bacBlancDone ? 100 : 0;
        unlocked = bacBlancDone;
        break;
      }
      default:
        progress = 0;
    }

    if (unlocked || progress > 0) {
      badges.push({
        badgeId: b.id,
        unlockedAt: unlocked ? new Date().toISOString() : '',
        progressPercent: progress,
      });
    }
  }

  return badges;
}

export function computeBacScorePotential(
  stats: StudentStats,
): {
  currentScore: number;
  potentialScore: number;
  gainPoints: number;
  priorityArchetypesToWork: { archetypeId: string; gain: number }[];
} {
  const current = stats.estimatedBacScore ?? 6.0;
  // Compute how many unmastered archetypes exist and potential points
  let potentialGain = 0;
  const priorities: { archetypeId: string; gain: number }[] = [];

  for (const [archId, mastery] of Object.entries(stats.masteryByArchetype)) {
    if (mastery.status !== 'mastered') {
      const weight = 0.5; // average weight of an archetype on the 20 pts scale
      priorities.push({ archetypeId: archId, gain: weight });
      potentialGain += weight;
    }
  }

  const cappedGain = Math.min(20 - current, Math.round(potentialGain * 10) / 10);
  const potentialScore = Math.min(20, Math.round((current + cappedGain) * 10) / 10);

  return {
    currentScore: current,
    potentialScore,
    gainPoints: Math.round(cappedGain * 10) / 10,
    priorityArchetypesToWork: priorities.slice(0, 3),
  };
}

import type { Exercise } from '@/domain/types';

const CREATED = '2026-01-15T08:00:00.000Z';

export const ANNALES_2025: readonly Exercise[] = [
  // 2025-1: Métropole J2 — Suites (Récurrence type 3 + Convergence monotone + Seuil)
  {
    id: 'generic-2025-metropole-j2-ex1',
    title: 'Métropole 2025 (Jour 2) — Exercice 1 : Suite récurrente, convergence monotone et seuil',
    year: 2025,
    center: 'Métropole',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Soit $f$ la fonction croissante sur $[0\\,;\\,+\\infty[$ définie par $f(x) = \\sqrt{2x + 3}$, et $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = f(u_n)$.',
    units: [
      {
        id: 'generic-2025-met-j2-ex1-u1',
        exerciseId: 'generic-2025-metropole-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Récurrence fonctionnelle — Type 3)',
        prompt: 'Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le u_{n+1} \\le 3$.',
        admittedPrerequisites: '$f(x) = \\sqrt{2x + 3}$ strictement croissante sur $[0;+\\infty[$, $u_0 = 0$, $f(3) = 3$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.5,
        hints: ['Initialisation : $u_0 = 0$ et $u_1 = \\sqrt{3} \\approx 1{,}73$. Hérédité : applique $f$ croissante.'],
        officialSolution:
          'Initialisation : $0 \\le u_0 = 0 \\le u_1 = \\sqrt{3} \\le 3$. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le u_{k+1} \\le 3$. Par croissance de $f$ sur $[0;+\\infty[$, $f(0) \\le f(u_k) \\le f(u_{k+1}) \\le f(3)$, soit $\\sqrt{3} \\le u_{k+1} \\le u_{k+2} \\le 3$, donc $0 \\le u_{k+1} \\le u_{k+2} \\le 3$. Conclusion : vraie pour tout $n \\in \\mathbb{N}$.',
      },
      {
        id: 'generic-2025-met-j2-ex1-u2',
        exerciseId: 'generic-2025-metropole-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Convergence monotone et équation $f(\\ell) = \\ell$)',
        prompt: 'Justifier que $(u_n)$ converge vers une limite $\\ell$ et déterminer sa valeur exacte.',
        admittedPrerequisites: '$(u_n)$ croissante et majorée par $3$, $f$ continue sur $[0;+\\infty[$.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.5,
        hints: ['Résous $\\sqrt{2\\ell + 3} = \\ell \\iff \\ell^2 - 2\\ell - 3 = 0$ avec $\\ell \\ge 0$.'],
        officialSolution:
          '$(u_n)$ est croissante et majorée par $3$, donc elle converge vers $\\ell \\in [0;3]$ par le théorème de convergence monotone. Par continuité de $f$, $f(\\ell) = \\ell \\iff \\ell^2 - 2\\ell - 3 = 0 \\iff (\\ell - 3)(\\ell + 1) = 0$. Comme $\\ell \\ge 0$, $\\ell = 3$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2025-2: Polynésie J1 — Analyse (Variations, TVI, Convexité, Primitives)
  {
    id: 'generic-2025-polynesie-j1-ex2',
    title: 'Polynésie 2025 (Jour 1) — Exercice 2 : Fonction exponentielle, TVI et intégrale',
    year: 2025,
    center: 'Polynésie',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 6,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, mai 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère $f(x) = (x - 2)e^{x} + 1$ sur $\\mathbb{R}$.',
    units: [
      {
        id: 'generic-2025-poly-j1-ex2-u1',
        exerciseId: 'generic-2025-polynesie-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations)',
        prompt: 'Déterminer les limites en $-\\infty$ et $+\\infty$, puis dresser le tableau de variations de $f$.',
        admittedPrerequisites: '$f(x) = (x - 2)e^x + 1$ dérivable sur $\\mathbb{R}$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.0,
        hints: ['En $-\\infty$, $\\lim x e^x = 0$ par croissances comparées. $f\'(x) = (x - 1)e^x$.'],
        officialSolution:
          'En $-\\infty$, par croissances comparées $\\lim_{x\\to-\\infty} x e^x = 0$, donc $\\lim_{x\\to-\\infty} f(x) = 1$. En $+\\infty$, $\\lim_{x\\to+\\infty} f(x) = +\\infty$. $f\'(x) = e^x + (x-2)e^x = (x-1)e^x$ : $f$ décroît sur $]-\\infty;1]$ et croît sur $[1;+\\infty[$, minimum $f(1) = 1 - e < 0$.',
      },
      {
        id: 'generic-2025-poly-j1-ex2-u2',
        exerciseId: 'generic-2025-polynesie-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Corollaire du TVI)',
        prompt: 'Montrer que $f(x) = 0$ admet une unique solution $\\alpha$ sur $[1\\,;\\,+\\infty[$ et que $1 < \\alpha < 2$.',
        admittedPrerequisites: '$f$ continue et strictement croissante sur $[1;+\\infty[$, $f(1) = 1 - e < 0$.',
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 2.0,
        hints: ['Vérifie $f(1) < 0$ et $f(2) = 1 > 0$.'],
        officialSolution:
          'Sur $[1;+\\infty[$, $f$ est continue et strictement croissante, $f(1) = 1 - e < 0$ et $\\lim_{x\\to+\\infty} f(x) = +\\infty$. D’après le corollaire du TVI, $f(x) = 0$ admet une unique solution $\\alpha \\in [1;+\\infty[$. Comme $f(1) < 0 < f(2) = 1$, on a $1 < \\alpha < 2$.',
      },
      {
        id: 'generic-2025-poly-j1-ex2-u3',
        exerciseId: 'generic-2025-polynesie-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Primitive et intégrale)',
        prompt: 'Vérifier que $F(x) = (x - 3)e^x + x$ est une primitive de $f$ et calculer $\\int_0^2 f(x)\\,\\mathrm{d}x$.',
        admittedPrerequisites: '$f(x) = (x - 2)e^x + 1$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 2.0,
        hints: ['Dérive $F$ puis calcule $F(2) - F(0)$.'],
        officialSolution:
          '$F\'(x) = e^x + (x - 3)e^x + 1 = (x - 2)e^x + 1 = f(x)$. Donc $\\int_0^2 f(x)\\,\\mathrm{d}x = F(2) - F(0) = (-e^2 + 2) - (-3) = 5 - e^2$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2025-3: Asie J1 — Probabilités (Arbre, Bayes, Seuil binomiale)
  {
    id: 'generic-2025-asie-j1-ex3',
    title: 'Asie 2025 (Jour 1) — Exercice 3 : Arbre pondéré, Bayes et seuil binomial',
    year: 2025,
    center: 'Asie',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Un test médical dépiste une maladie touchant 4 % de la population ($M$). Si la personne est malade, le test est positif ($T$) dans 95 % des cas ; si elle ne l’est pas, il est positif dans 3 % des cas.',
    units: [
      {
        id: 'generic-2025-asie-j1-ex3-u1',
        exerciseId: 'generic-2025-asie-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Probabilités totales)',
        prompt: 'Calculer $P(T)$.',
        admittedPrerequisites: '$P(M) = 0{,}04$, $P_M(T) = 0{,}95$, $P_{\\overline{M}}(T) = 0{,}03$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 1.5,
        hints: ['$P(T) = P(M)P_M(T) + P(\\overline{M})P_{\\overline{M}}(T)$.'],
        officialSolution:
          '$P(T) = 0{,}04 \\times 0{,}95 + 0{,}96 \\times 0{,}03 = 0{,}038 + 0{,}0288 = 0{,}0668$.',
      },
      {
        id: 'generic-2025-asie-j1-ex3-u2',
        exerciseId: 'generic-2025-asie-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Formule de Bayes)',
        prompt: 'Sachant que le test est positif, quelle est la probabilité que la personne soit réellement malade ?',
        admittedPrerequisites: 'On admet $P(T) = 0{,}0668$.',
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 1.5,
        hints: ['$P_T(M) = \\frac{P(M \\cap T)}{P(T)}$.'],
        officialSolution:
          '$P_T(M) = \\frac{0{,}038}{0{,}0668} \\approx 0{,}569$.',
      },
      {
        id: 'generic-2025-asie-j1-ex3-u3',
        exerciseId: 'generic-2025-asie-j1-ex3',
        orderIndex: 2,
        label: 'Question 3 (Seuil loi binomiale)',
        prompt: 'On teste $n$ personnes indépendamment ($p = 0{,}0668$). Trouver le plus petit $n$ tel que $P(X \\ge 1) \\ge 0{,}99$.',
        admittedPrerequisites: '$X \\sim \\mathcal{B}(n; 0{,}0668)$.',
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 2.0,
        hints: ['$1 - (1 - 0{,}0668)^n \\ge 0{,}99 \\iff 0{,}9332^n \\le 0{,}01$.'],
        officialSolution:
          '$0{,}9332^n \\le 0{,}01 \\iff n \\ge \\frac{\\ln(0{,}01)}{\\ln(0{,}9332)} \\approx 66{,}6$. Le plus petit entier est $n = 67$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2025-4: La Réunion J1 — Espace (Plan, Droite, Projeté, Volume)
  {
    id: 'generic-2025-reunion-j1-ex4',
    title: 'La Réunion 2025 (Jour 1) — Exercice 4 : Plan, intersection droite-plan et volume de tétraèdre',
    year: 2025,
    center: 'La Réunion',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, mai 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On donne $A(2;0;0)$, $B(0;2;0)$, $C(0;0;2)$ et $S(2;2;2)$ dans un repère orthonormé.',
    units: [
      {
        id: 'generic-2025-reu-j1-ex4-u1',
        exerciseId: 'generic-2025-reunion-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Équation cartésienne du plan)',
        prompt: 'Montrer que $\\vec{n}(1;1;1)$ est normal à $(ABC)$ et déterminer une équation cartésienne de $(ABC)$.',
        admittedPrerequisites: '$\\overrightarrow{AB}(-2;2;0)$ et $\\overrightarrow{AC}(-2;0;2)$ non colinéaires.',
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 2.0,
        hints: ['Vérifie les deux produits scalaires puis substitue $A(2;0;0)$ dans $x + y + z + d = 0$.'],
        officialSolution:
          '$\\vec{n}\\cdot\\overrightarrow{AB} = 0$ et $\\vec{n}\\cdot\\overrightarrow{AC} = 0$, donc $\\vec{n}$ est normal à $(ABC)$. Avec $A(2;0;0)$, $2 + d = 0 \\iff d = -2$, d’où $(ABC) : x + y + z - 2 = 0$.',
      },
      {
        id: 'generic-2025-reu-j1-ex4-u2',
        exerciseId: 'generic-2025-reunion-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Intersection droite-plan et distance)',
        prompt: 'Déterminer le projeté orthogonal $H$ de $S(2;2;2)$ sur $(ABC)$ puis la distance $SH$.',
        admittedPrerequisites: '$(ABC) : x + y + z - 2 = 0$, $\\vec{n}(1;1;1)$.',
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 1.5,
        hints: ['$(SH) : (2+t, 2+t, 2+t)$ injecté dans $x + y + z - 2 = 0$.'],
        officialSolution:
          '$3(2+t) - 2 = 0 \\iff 3t = -4 \\iff t = -\\frac{4}{3}$, donc $H\\left(\\frac{2}{3};\\frac{2}{3};\\frac{2}{3}\\right)$ et $SH = \\frac{4\\sqrt{3}}{3}$.',
      },
      {
        id: 'generic-2025-reu-j1-ex4-u3',
        exerciseId: 'generic-2025-reunion-j1-ex4',
        orderIndex: 2,
        label: 'Question 3 (Volume du tétraèdre)',
        prompt: 'Sachant que l’aire du triangle équilatéral $ABC$ vaut $2\\sqrt{3}$, calculer le volume du tétraèdre $SABC$.',
        admittedPrerequisites: '$SH = \\frac{4\\sqrt{3}}{3}$ et $\\text{Aire}(ABC) = 2\\sqrt{3}$.',
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 1.5,
        hints: ['$V = \\frac{1}{3} \\times \\text{Base} \\times \\text{Hauteur}$.'],
        officialSolution:
          '$V = \\frac{1}{3} \\times 2\\sqrt{3} \\times \\frac{4\\sqrt{3}}{3} = \\frac{8 \\times 3}{9} = \\frac{8}{3}$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

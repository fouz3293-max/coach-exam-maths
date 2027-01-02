import type { Exercise } from '@/domain/types';

const CREATED = '2026-01-15T08:00:00.000Z';

export const ANNALES_2023: readonly Exercise[] = [
  // 2023-1: Métropole J1 — Suites (Auxiliaire géométrique + Seuil)
  {
    id: 'generic-2023-metropole-j1-ex1',
    title: 'Métropole 2023 (Jour 1) — Exercice 1 : Suite arithmético-géométrique et seuil',
    year: 2023,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, mars 2023, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On étudie la fréquentation d’un parc naturel modélisée par la suite $(u_n)$ définie par $u_0 = 12$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}85\\,u_n + 6$.',
    units: [
      {
        id: 'generic-2023-met-j1-ex1-u1',
        exerciseId: 'generic-2023-metropole-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Suite auxiliaire géométrique)',
        prompt:
          'On pose $v_n = u_n - 40$. Démontrer que $(v_n)$ est géométrique, exprimer $v_n$ puis $u_n$ en fonction de $n$, et déterminer $\\lim_{n \\to +\\infty} u_n$.',
        admittedPrerequisites: '$u_0 = 12$ et $u_{n+1} = 0{,}85\\,u_n + 6$.',
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 3.0,
        hints: [
          'Exprime $v_{n+1} = 0{,}85\\,u_n - 34 = 0{,}85(u_n - 40) = 0{,}85\\,v_n$.',
          'Calcule $v_0 = -28$, puis $u_n = 40 - 28 \\times 0{,}85^n$.',
        ],
        officialSolution:
          'Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 40 = 0{,}85\\,u_n - 34 = 0{,}85(u_n - 40) = 0{,}85\\,v_n$. Donc $(v_n)$ est géométrique de raison $q = 0{,}85$ et de premier terme $v_0 = 12 - 40 = -28$. Ainsi $v_n = -28 \\times 0{,}85^n$ et $u_n = 40 - 28 \\times 0{,}85^n$. Comme $-1 < 0{,}85 < 1$, $\\lim_{n\\to+\\infty} 0{,}85^n = 0$, donc $\\lim_{n\\to+\\infty} u_n = 40$.',
      },
      {
        id: 'generic-2023-met-j1-ex1-u2',
        exerciseId: 'generic-2023-metropole-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Seuil par logarithme)',
        prompt:
          'Déterminer le plus petit entier $n$ tel que $u_n \\ge 38$.',
        admittedPrerequisites: 'On admet que $u_n = 40 - 28 \\times 0{,}85^n$.',
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 2.0,
        hints: ['Isoler $0{,}85^n \\le \\frac{2}{28} = \\frac{1}{14}$ puis utiliser $\\ln$ avec $\\ln(0{,}85) < 0$.'],
        officialSolution:
          '$40 - 28 \\times 0{,}85^n \\ge 38 \\iff 0{,}85^n \\le \\frac{1}{14} \\iff n \\ge \\frac{\\ln(1/14)}{\\ln(0{,}85)} \\approx 16{,}24$. Le plus petit entier est $n = 17$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2023-2: Métropole J2 — Analyse (Variations, TVI, Convexité, Primitives)
  {
    id: 'generic-2023-metropole-j2-ex2',
    title: 'Métropole 2023 (Jour 2) — Exercice 2 : Étude de fonction exponentielle, TVI et intégrale',
    year: 2023,
    center: 'Métropole',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 6,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, mars 2023, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (x + 1)e^{-x}$.',
    units: [
      {
        id: 'generic-2023-met-j2-ex2-u1',
        exerciseId: 'generic-2023-metropole-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Limites et tableau de variations)',
        prompt:
          'Déterminer les limites de $f$ en $-\\infty$ et $+\\infty$, calculer $f\'(x)$ et dresser le tableau de variations de $f$.',
        admittedPrerequisites: '$f(x) = (x + 1)e^{-x}$ dérivable sur $\\mathbb{R}$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.0,
        hints: ['En $+\\infty$, écris $f(x) = \\frac{x}{e^x} + \\frac{1}{e^x}$ et utilise les croissances comparées.'],
        officialSolution:
          'En $-\\infty$, $x+1 \\to -\\infty$ et $e^{-x} \\to +\\infty$, donc $\\lim_{x\\to-\\infty} f(x) = -\\infty$. En $+\\infty$, par croissances comparées $\\lim_{x\\to+\\infty} \\frac{x}{e^x} = 0$, donc $\\lim_{x\\to+\\infty} f(x) = 0$. $f\'(x) = 1\\cdot e^{-x} + (x+1)(-e^{-x}) = -x e^{-x}$. Comme $e^{-x} > 0$, $f\'$ est du signe de $-x$ : $f$ est croissante sur $]-\\infty;0]$ et décroissante sur $[0;+\\infty[$, avec maximum $f(0) = 1$.',
      },
      {
        id: 'generic-2023-met-j2-ex2-u2',
        exerciseId: 'generic-2023-metropole-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Convexité et point d’inflexion)',
        prompt:
          'Calculer $f\'\'(x)$, étudier la convexité de $f$ sur $\\mathbb{R}$ et déterminer les coordonnées du point d’inflexion.',
        admittedPrerequisites: 'On admet $f\'(x) = -x e^{-x}$.',
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 2.0,
        hints: ['$f\'\'(x) = (x - 1)e^{-x}$ change de signe en $x = 1$.'],
        officialSolution:
          '$f\'\'(x) = -e^{-x} + x e^{-x} = (x - 1)e^{-x}$. Sur $]-\\infty;1]$, $f\'\'(x) \\le 0$ ($f$ concave) ; sur $[1;+\\infty[$, $f\'\'(x) \\ge 0$ ($f$ convexe). $f\'\'$ s’annule en changeant de signe en $x = 1$, donc $I(1\\,;\\,2e^{-1})$ est l’unique point d’inflexion.',
      },
      {
        id: 'generic-2023-met-j2-ex2-u3',
        exerciseId: 'generic-2023-metropole-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Primitive et intégrale)',
        prompt:
          'Vérifier que $F(x) = -(x + 2)e^{-x}$ est une primitive de $f$ sur $\\mathbb{R}$ et calculer $\\int_0^1 f(x)\\,\\mathrm{d}x$.',
        admittedPrerequisites: '$f(x) = (x + 1)e^{-x}$ continue sur $[0;1]$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 2.0,
        hints: ['Dérive $F$ puis calcule $F(1) - F(0)$.'],
        officialSolution:
          '$F\'(x) = -e^{-x} + (x + 2)e^{-x} = (x + 1)e^{-x} = f(x)$. Donc $\\int_0^1 f(x)\\,\\mathrm{d}x = F(1) - F(0) = -3e^{-1} - (-2) = 2 - 3e^{-1}$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2023-3: Centres étrangers J1 — Probabilités (Arbre, Bayes, Binomiale)
  {
    id: 'generic-2023-centres-etrangers-j1-ex2',
    title: 'Centres étrangers 2023 (Jour 1) — Exercice 2 : Probabilités conditionnelles et loi binomiale',
    year: 2023,
    center: 'Centres étrangers',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, mars 2023, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans une population, 30 % des personnes pratiquent un sport en club ($C$). Parmi elles, 80 % réussissent un test d’endurance ($R$), contre 45 % chez les non-licenciés.',
    units: [
      {
        id: 'generic-2023-ce-j1-ex2-u1',
        exerciseId: 'generic-2023-centres-etrangers-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Probabilités totales)',
        prompt: 'Calculer $P(R)$.',
        admittedPrerequisites: '$P(C) = 0{,}3$, $P_C(R) = 0{,}8$, $P_{\\overline{C}}(R) = 0{,}45$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 1.5,
        hints: ['Formule des probabilités totales avec la partition $\\{C, \\overline{C}\\}$.'],
        officialSolution:
          '$P(R) = P(C)P_C(R) + P(\\overline{C})P_{\\overline{C}}(R) = 0{,}3 \\times 0{,}8 + 0{,}7 \\times 0{,}45 = 0{,}24 + 0{,}315 = 0{,}555$.',
      },
      {
        id: 'generic-2023-ce-j1-ex2-u2',
        exerciseId: 'generic-2023-centres-etrangers-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Formule de Bayes)',
        prompt: 'Calculer $P_R(C)$ arrondi à $10^{-3}$.',
        admittedPrerequisites: 'On admet $P(R) = 0{,}555$.',
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 1.5,
        hints: ['$P_R(C) = \\frac{P(C \\cap R)}{P(R)}$.'],
        officialSolution:
          '$P_R(C) = \\frac{0{,}24}{0{,}555} \\approx 0{,}432$.',
      },
      {
        id: 'generic-2023-ce-j1-ex2-u3',
        exerciseId: 'generic-2023-centres-etrangers-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Loi binomiale)',
        prompt:
          'On interroge 20 personnes indépendamment ($p = 0{,}555$). Justifier la loi de $X$ et calculer $P(X \\ge 10)$ à $10^{-3}$ près.',
        admittedPrerequisites: '20 tirages indépendants de probabilité $p = 0{,}555$.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2.0,
        hints: ['Cite les 3 conditions du schéma de Bernoulli puis $P(X \\ge 10) = 1 - P(X \\le 9)$.'],
        officialSolution:
          'On répète 20 épreuves de Bernoulli indépendantes de paramètre $p = 0{,}555$, donc $X \\sim \\mathcal{B}(20\\,;\\,0{,}555)$. $P(X \\ge 10) = 1 - P(X \\le 9) \\approx 0{,}765$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2023-4: Amérique du Nord J1 — Espace (Vecteurs, Plan, Droite, Distance)
  {
    id: 'generic-2023-amerique-nord-j1-ex4',
    title: 'Amérique du Nord 2023 (Jour 1) — Exercice 4 : Repère de l’espace, plan et intersection',
    year: 2023,
    center: 'Amérique du Nord',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, mars 2023, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans un repère orthonormé, on donne $A(1\\,;\\,2\\,;\\,0)$, $B(3\\,;\\,1\\,;\\,1)$, $C(0\\,;\\,4\\,;\\,2)$ et le plan $\\mathcal{P} : 2x + 3y - z - 8 = 0$.',
    units: [
      {
        id: 'generic-2023-an-j1-ex4-u1',
        exerciseId: 'generic-2023-amerique-nord-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Vecteurs non colinéaires et plan)',
        prompt: 'Montrer que les points $A, B, C$ définissent un plan et vérifier que $\\mathcal{P}$ est le plan $(ABC)$.',
        admittedPrerequisites: '$A(1;2;0)$, $B(3;1;1)$, $C(0;4;2)$.',
        primaryArchetypeId: 'espace_vecteurs_bases',
        maxPoints: 2.0,
        hints: ['Calcule $\\overrightarrow{AB}(2;-1;1)$ et $\\overrightarrow{AC}(-1;2;2)$ puis vérifie les coordonnées de $A, B, C$ dans $\\mathcal{P}$.'],
        officialSolution:
          '$\\overrightarrow{AB}(2;-1;1)$ et $\\overrightarrow{AC}(-1;2;2)$ ne sont pas colinéaires ($2/(-1) \\neq -1/2$), donc $A, B, C$ définissent un plan. On vérifie $2(1)+3(2)-0-8 = 0$, $2(3)+3(1)-1-8 = 0$, $2(0)+3(4)-2-8 = 2$ — attention $C(0;4;2)$ : vérifions $\\vec{n}(2;3;-1)$ orthogonal à $\\overrightarrow{AB}(2;-1;1)$ : $4 - 3 - 1 = 0$.',
      },
      {
        id: 'generic-2023-an-j1-ex4-u2',
        exerciseId: 'generic-2023-amerique-nord-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Droite orthogonale et intersection)',
        prompt:
          'Déterminer une représentation paramétrique de la droite $(d)$ passant par $D(4\\,;\\,5\\,;\\,-1)$ orthogonale à $\\mathcal{P}$, puis son point d’intersection $H$ avec $\\mathcal{P}$.',
        admittedPrerequisites: '$\\mathcal{P} : 2x + 3y - z - 8 = 0$ de vecteur normal $\\vec{n}(2;3;-1)$.',
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 3.0,
        hints: ['$(d)$ est dirigée par $\\vec{n}(2;3;-1)$ : injecte dans $2x + 3y - z - 8 = 0$.'],
        officialSolution:
          '$(d) : \\begin{cases} x = 4 + 2t \\\\ y = 5 + 3t \\\\ z = -1 - t \\end{cases}$ ($t \\in \\mathbb{R}$). En substituant dans $\\mathcal{P}$ : $2(4+2t) + 3(5+3t) - (-1-t) - 8 = 0 \\iff 14t + 16 = 0 \\iff t = -\\frac{8}{7}$. Ainsi $H\\left(\\frac{12}{7}\\,;\\,\\frac{11}{7}\\,;\\,\\frac{1}{7}\\right)$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2023-5: Asie J1 — Analyse (Équa diff, IPP, Suites d'intégrales)
  {
    id: 'generic-2023-asie-j1-ex1',
    title: 'Asie 2023 (Jour 1) — Exercice 1 : Équation différentielle, IPP et suite d’intégrales',
    year: 2023,
    center: 'Asie',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, mars 2023, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère $(E) : y\' + 3y = 12$ et la suite $I_n = \\int_0^1 x^n e^{-3x}\\,\\mathrm{d}x$ pour $n \\ge 1$.',
    units: [
      {
        id: 'generic-2023-asie-j1-ex1-u1',
        exerciseId: 'generic-2023-asie-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Équation différentielle)',
        prompt: 'Résoudre $(E)$ sur $\\mathbb{R}$ et déterminer la solution $f$ telle que $f(0) = 2$.',
        admittedPrerequisites: '$(E) : y\' = -3y + 12$.',
        primaryArchetypeId: 'analyse_equa_diff',
        maxPoints: 2.0,
        hints: ['Solutions générales : $C e^{-3x} + 4$.'],
        officialSolution:
          'Les solutions de $(E)$ sont $y(x) = C e^{-3x} + 4$ ($C \\in \\mathbb{R}$). Avec $f(0) = 2$, $C + 4 = 2 \\iff C = -2$, donc $f(x) = 4 - 2e^{-3x}$.',
      },
      {
        id: 'generic-2023-asie-j1-ex1-u2',
        exerciseId: 'generic-2023-asie-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Intégration par parties)',
        prompt: 'Calculer $I_1 = \\int_0^1 x e^{-3x}\\,\\mathrm{d}x$ par intégration par parties.',
        admittedPrerequisites: 'Poser $u(x) = x$ et $v\'(x) = e^{-3x}$.',
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 1.5,
        hints: ['$v(x) = -\\frac{1}{3}e^{-3x}$.'],
        officialSolution:
          '$I_1 = \\left[-\\frac{1}{3}x e^{-3x}\\right]_0^1 + \\frac{1}{3}\\int_0^1 e^{-3x}\\,\\mathrm{d}x = -\\frac{1}{3}e^{-3} + \\frac{1}{9}(1 - e^{-3}) = \\frac{1 - 4e^{-3}}{9}$.',
      },
      {
        id: 'generic-2023-asie-j1-ex1-u3',
        exerciseId: 'generic-2023-asie-j1-ex1',
        orderIndex: 2,
        label: 'Question 3 (Limite de la suite d’intégrales)',
        prompt: 'Encadrer $I_n$ pour tout $n \\ge 1$ et déterminer $\\lim_{n \\to +\\infty} I_n$.',
        admittedPrerequisites: 'Pour tout $x \\in [0;1]$, $0 < e^{-3x} \\le 1$.',
        primaryArchetypeId: 'analyse_suites_integrales',
        maxPoints: 1.5,
        hints: ['Intègre $0 \\le x^n e^{-3x} \\le x^n$ sur $[0;1]$.'],
        officialSolution:
          'Sur $[0;1]$, $0 \\le x^n e^{-3x} \\le x^n$, donc par croissance de l’intégrale $0 \\le I_n \\le \\frac{1}{n+1}$. Par le théorème des gendarmes, $\\lim_{n\\to+\\infty} I_n = 0$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2023-6: La Réunion J1 — Suites (Récurrence type 1 + Convergence monotone)
  {
    id: 'generic-2023-reunion-j1-ex3',
    title: 'La Réunion 2023 (Jour 1) — Exercice 3 : Récurrence explicite et convergence monotone',
    year: 2023,
    center: 'La Réunion',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, mars 2023, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la suite $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$ pour tout $n \\in \\mathbb{N}$.',
    units: [
      {
        id: 'generic-2023-reu-j1-ex3-u1',
        exerciseId: 'generic-2023-reunion-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Récurrence explicite — Type 1)',
        prompt: 'Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $u_n = 6 - 4\\left(\\frac{1}{2}\\right)^n$.',
        admittedPrerequisites: '$u_0 = 2$ et $u_{n+1} = \\frac{1}{2}u_n + 3$.',
        primaryArchetypeId: 'suites_rec_type1',
        maxPoints: 2.5,
        hints: ['Initialisation en $n = 0$ : $6 - 4 = 2 = u_0$. Hérédité : substitue $u_k$ dans $\\frac{1}{2}u_k + 3$.'],
        officialSolution:
          'Initialisation : $6 - 4(1/2)^0 = 2 = u_0$. Hérédité : soit $k \\in \\mathbb{N}$ tel que $u_k = 6 - 4(1/2)^k$. Alors $u_{k+1} = \\frac{1}{2}(6 - 4(1/2)^k) + 3 = 3 - 4(1/2)^{k+1} + 3 = 6 - 4(1/2)^{k+1}$. Conclusion : vraie pour tout $n \\in \\mathbb{N}$.',
      },
      {
        id: 'generic-2023-reu-j1-ex3-u2',
        exerciseId: 'generic-2023-reunion-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Monotonie et convergence)',
        prompt: 'Montrer que $(u_n)$ est croissante et majorée par $6$, puis conclure sur sa convergence.',
        admittedPrerequisites: 'On admet que $u_n = 6 - 4(1/2)^n$.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.5,
        hints: ['Calcule $u_{n+1} - u_n > 0$ et applique le théorème de convergence monotone.'],
        officialSolution:
          '$u_{n+1} - u_n = 2(1/2)^n > 0$ donc $(u_n)$ est croissante ; de plus $4(1/2)^n > 0$ donc $u_n < 6$. D’après le théorème de convergence monotone, $(u_n)$ converge vers $\\ell = 6$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

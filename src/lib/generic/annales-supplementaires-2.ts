import type { Exercise } from '@/domain/types';

const CREATED = '2026-01-15T08:00:00.000Z';

export const ANNALES_SUPPLEMENTAIRES_2: readonly Exercise[] = [
  // E1: 2026 Centres étrangers J2 ex4 — Suites (type3 + type2 + convergence)
  {
    id: 'generic-sup2026-centres-etrangers-j2-ex4',
    title: 'Centres étrangers 2026 (Jour 2) — Exercice 4 : Suite uₙ₊₁ = (uₙ + 1)/2 décroissante',
    year: 2026,
    center: 'Centres étrangers',
    day: 'Jour 2',
    exerciseNumber: 4,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2026, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 4$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n + 1}{2}$ (taux de rétention d'un stock de pièces, en milliers). On note $f(x) = \\dfrac{x + 1}{2}$.",
    units: [
      {
        id: 'generic-sup2026-ce-j2-ex4-u1',
        exerciseId: 'generic-sup2026-centres-etrangers-j2-ex4',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 4$.",
        admittedPrerequisites: '$u_0 = 4$, $u_{n+1} = f(u_n)$ avec $f(x) = \\frac{x+1}{2}$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: [
          "$f$ est croissante (linéaire de coefficient $\\frac{1}{2} > 0$) ; vérifie $f(0) = \\frac{1}{2}$ et $f(4) = \\frac{5}{2}$.",
        ],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 4 \\le 4$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le 4$. La fonction $f(x) = \\frac{x+1}{2}$ est croissante sur $[0;4]$ (linéaire de coefficient $\\frac{1}{2} > 0$), donc en appliquant $f$ à $0 \\le u_k \\le 4$ : $f(0) \\le f(u_k) \\le f(4)$, soit $\\frac{1}{2} \\le u_{k+1} \\le \\frac{5}{2}$, en particulier $0 \\le u_{k+1} \\le 4$. P(k+1) vraie. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 4$.",
      },
      {
        id: 'generic-sup2026-ce-j2-ex4-u2',
        exerciseId: 'generic-sup2026-centres-etrangers-j2-ex4',
        orderIndex: 1,
        label: 'Question 2 (Majoration par 1 puis monotonie)',
        prompt:
          'Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $u_n \\ge 1$, puis en déduire que $(u_n)$ est décroissante.',
        admittedPrerequisites: '$u_0 = 4$ ; $u_{n+1} = \\frac{u_n+1}{2}$ et $u_{n+1} - u_n = \\frac{1 - u_n}{2}$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 2.0,
        hints: ["Si $u_k \\ge 1$ alors $u_{k+1} = \\frac{u_k+1}{2} \\ge \\frac{2}{2} = 1$."],
        officialSolution:
          "Par récurrence : P(0) : $u_0 = 4 \\ge 1$ ✓. Hérédité : si $u_k \\ge 1$ alors $u_{k+1} = \\dfrac{u_k + 1}{2} \\ge \\dfrac{1 + 1}{2} = 1$. Donc pour tout $n$, $u_n \\ge 1$. D'où $u_{n+1} - u_n = \\dfrac{1 - u_n}{2} \\le 0$ : la suite est décroissante.",
      },
      {
        id: 'generic-sup2026-ce-j2-ex4-u3',
        exerciseId: 'generic-sup2026-centres-etrangers-j2-ex4',
        orderIndex: 2,
        label: 'Question 3 (Convergence et point fixe)',
        prompt:
          "Démontrer que $(u_n)$ converge et que sa limite vaut $\\ell = 1$.",
        admittedPrerequisites: '$(u_n)$ est décroissante et minorée par $1$ ; $f$ est continue.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.0,
        hints: ['$\\ell = \\frac{\\ell+1}{2} \\iff \\ell = 1$.'],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ décroissante et minorée converge vers $\\ell \\ge 1$. $f$ étant continue, $\\ell = f(\\ell) = \\dfrac{\\ell + 1}{2}$, soit $\\ell = 1$. La suite converge donc vers $1$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E2: 2026 La Réunion J1 ex1 — Suites (type3 + aux géométrique + convergence)
  {
    id: 'generic-sup2026-la-reunion-j1-ex1',
    title: 'La Réunion 2026 (Jour 1) — Exercice 1 : Suite uₙ₊₁ = (uₙ + 2)/(uₙ + 1), auxiliaire géométrique',
    year: 2026,
    center: 'La Réunion',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, mars 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n + 2}{u_n + 1}$. On note $\\ell = \\sqrt{2}$ et $f(x) = \\dfrac{x + 2}{x + 1}$ sur $[0;2]$ ; puis $v_n = \\dfrac{u_n - \\sqrt{2}}{u_n + \\sqrt{2}}$.",
    units: [
      {
        id: 'generic-sup2026-reu-j1-ex1-u1',
        exerciseId: 'generic-sup2026-la-reunion-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $1 \\le u_n \\le 2$ (et donc en particulier $0 < u_n \\le 2$).",
        admittedPrerequisites: '$u_0 = 2$, $u_{n+1} = f(u_n)$ avec $f(x) = \\frac{x+2}{x+1}$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: [
          "$f'(x) = \\frac{-1}{(x+1)^2} < 0$ : $f$ est décroissante sur $[0;2]$ ; calcule $f(0) = 2$ et $f(2) = \\frac{4}{3}$.",
          "Pour une fonction décroissante : $0 < u_k \\le 2$ entraîne $f(0) > f(u_k) \\ge f(2)$.",
        ],
        officialSolution:
          "Initialisation : $0 < u_0 = 2 \\le 2$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 < u_k \\le 2$. Comme $f'(x) = \\frac{(x+1) - (x+2)}{(x+1)^2} = \\dfrac{-1}{(x+1)^2} < 0$, $f$ est décroissante sur $[0;2]$. En appliquant $f$ à l'encadrement (sens inversé) : $f(0) \\ge f(u_k) \\ge f(2)$, soit $2 \\ge u_{k+1} \\ge \\dfrac{4}{3}$, en particulier $0 < u_{k+1} \\le 2$. P(k+1) vraie. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 < u_n \\le 2$.",
      },
      {
        id: 'generic-sup2026-reu-j1-ex1-u2',
        exerciseId: 'generic-sup2026-la-reunion-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Suite auxiliaire géométrique)',
        prompt:
          "On pose $v_n = \\dfrac{u_n - \\sqrt{2}}{u_n + \\sqrt{2}}$. Démontrer que $(v_n)$ est géométrique, donner sa raison $q$ et son premier terme $v_0$, puis exprimer $u_n$ en fonction de $n$.",
        admittedPrerequisites: "$0 < u_n \\le 2$ et $\\sqrt{2}$ est point fixe de $f$ (car $\\sqrt{2} = \\frac{\\sqrt{2}+2}{\\sqrt{2}+1}$).",
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 2.0,
        hints: [
          '$v_{n+1} = \\dfrac{u_{n+1}-\\sqrt{2}}{u_{n+1}+\\sqrt{2}} = \\dfrac{(1-\\sqrt{2})u_n + (2-\\sqrt{2})}{(1+\\sqrt{2})u_n + (2+\\sqrt{2})} = \\dfrac{1-\\sqrt{2}}{1+\\sqrt{2}}\\,v_n$.',
          "$v_0 = \\dfrac{2-\\sqrt{2}}{2+\\sqrt{2}} = 3 - 2\\sqrt{2}$.",
        ],
        officialSolution:
          "$v_{n+1} = \\dfrac{u_{n+1} - \\sqrt{2}}{u_{n+1} + \\sqrt{2}} = \\dfrac{\\frac{u_n+2}{u_n+1} - \\sqrt{2}}{\\frac{u_n+2}{u_n+1} + \\sqrt{2}} = \\dfrac{(u_n+2) - \\sqrt{2}(u_n+1)}{(u_n+2) + \\sqrt{2}(u_n+1)} = \\dfrac{(1-\\sqrt{2})\\,u_n + (2-\\sqrt{2})}{(1+\\sqrt{2})\\,u_n + (2+\\sqrt{2})}$. En factorisant : numérateur $= (1-\\sqrt{2})(u_n - \\sqrt{2})$ et dénominateur $= (1+\\sqrt{2})(u_n + \\sqrt{2})$. D'où $v_{n+1} = \\dfrac{1-\\sqrt{2}}{1+\\sqrt{2}}\\,v_n = -(3 - 2\\sqrt{2})\\,v_n = (2\\sqrt{2} - 3)\\,v_n$. La suite $(v_n)$ est donc géométrique de raison $q = 2\\sqrt{2} - 3 \\approx -0{,}17$ et de premier terme $v_0 = \\dfrac{2-\\sqrt{2}}{2+\\sqrt{2}} = 3 - 2\\sqrt{2}$. Ainsi $v_n = v_0\\,q^n$ et $u_n = \\sqrt{2}\\,\\dfrac{1 + v_n}{1 - v_n}$.",
      },
      {
        id: 'generic-sup2026-reu-j1-ex1-u3',
        exerciseId: 'generic-sup2026-la-reunion-j1-ex1',
        orderIndex: 2,
        label: 'Question 3 (Limite)',
        prompt:
          "Démontrer que $\\lim_{n \\to +\\infty} u_n = \\sqrt{2}$.",
        admittedPrerequisites: "$v_n = (3-2\\sqrt{2})^{n+1}$ et $u_n = \\sqrt{2}\\,\\frac{1+v_n}{1-v_n}$.",
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.0,
        hints: ['Comme $0 < 3 - 2\\sqrt{2} < 1$, $v_n \\to 0$ ; $u_n = \\sqrt{2}\\cdot\\frac{1+v_n}{1-v_n} \\to \\sqrt{2}$.'],
        officialSolution:
          "Comme $0 < q = 3 - 2\\sqrt{2} < 1$, $\\lim_{n \\to +\\infty} v_n = 0$. Par continuité de $t \\mapsto \\sqrt{2}\\,\\dfrac{1+t}{1-t}$ en $0$, $\\lim_{n \\to +\\infty} u_n = \\sqrt{2}\\,\\dfrac{1+0}{1-0} = \\sqrt{2}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E3: 2026 Polynésie J2 ex1 — Probabilités (binomiale + Tchebychev)
  {
    id: 'generic-sup2026-polynesie-j2-ex1',
    title: 'Polynésie 2026 (Jour 2) — Exercice 1 : Loi binomiale, espérance et inégalité de Tchebychev',
    year: 2026,
    center: 'Polynésie',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, juin 2026, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Une pièce produite par une machine est défectueuse avec la probabilité $p = 0{,}1$. On contrôle $80$ pièces indépendamment. La variable $X$ compte les pièces défectueuses du lot.",
    units: [
      {
        id: 'generic-sup2026-poly-j2-ex1-u1',
        exerciseId: 'generic-sup2026-polynesie-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Loi binomiale, espérance et écart-type)',
        prompt:
          "Identifier la loi de $X$, puis calculer $E(X)$ et $\\sigma(X)$ (arrondi au centième).",
        admittedPrerequisites: 'Épreuves de Bernoulli indépendantes, $n = 80$, $p = 0{,}1$.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2.0,
        hints: ['$X \\sim \\mathcal{B}(80;\\,0{,}1)$ ; $E(X) = np$ ; $\\sigma(X) = \\sqrt{np(1-p)}$.'],
        officialSolution:
          "$X$ suit la loi binomiale $\\mathcal{B}(80\\,;\\,0{,}1)$. $E(X) = np = 80 \\times 0{,}1 = 8$. $\\sigma(X) = \\sqrt{np(1-p)} = \\sqrt{80 \\times 0{,}1 \\times 0{,}9} = \\sqrt{7{,}2} \\approx 2{,}68$.",
      },
      {
        id: 'generic-sup2026-poly-j2-ex1-u2',
        exerciseId: 'generic-sup2026-polynesie-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Inégalité de Tchebychev)',
        prompt:
          "Démontrer que $P(2{,}6 \\le X \\le 13{,}4) \\ge \\dfrac{3}{4}$.",
        admittedPrerequisites: '$E(X) = 8$ et $\\sigma(X) = \\sqrt{7{,}2}$ ; inégalité de Bienaymé-Tchebychev : $P(|X - E(X)| < k\\,\\sigma(X)) \\ge 1 - \\frac{1}{k^2}$.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 2.0,
        hints: ["Appliquer l'inégalité de Tchebychev avec $k = 2$ : $2\\sigma(X) = 2\\sqrt{7{,}2} \\approx 5{,}37$."],
        officialSolution:
          "D'après l'inégalité de Bienaymé-Tchebychev, pour tout entier $k \\ge 1$ : $P\\!\\left(|X - E(X)| < k\\,\\sigma(X)\\right) \\ge 1 - \\dfrac{1}{k^2}$. En choisissant $k = 2$ : $P\\!\\left(|X - 8| < 2\\sqrt{7{,}2}\\right) \\ge 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$. L'inégalité $|X - 8| < 2\\sqrt{7{,}2}$ avec $2\\sqrt{7{,}2} \\approx 5{,}37$ s'écrit $8 - 5{,}37 < X < 8 + 5{,}37$, soit $2{,}63 < X < 13{,}37$. Comme $[2{,}63\\,;\\,13{,}37] \\subset [2{,}6\\,;\\,13{,}4]$, l'événement ${2{,}63 < X < 13{,}37}$ entraîne ${2{,}6 \\le X \\le 13{,}4}$. Par croissance des probabilités : $P(2{,}6 \\le X \\le 13{,}4) \\ge P(2{,}63 < X < 13{,}37) \\ge \\dfrac{3}{4}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E4: 2026 Asie J2 ex4 — Suites (type3 : encadrement + monotonie via exp)
  {
    id: 'generic-sup2026-asie-j2-ex4',
    title: 'Asie 2026 (Jour 2) — Exercice 4 : Suite uₙ₊₁ = ln(uₙ + 1) qui tend vers 0',
    year: 2026,
    center: 'Asie',
    day: 'Jour 2',
    exerciseNumber: 4,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2026, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\ln(u_n + 1)$ (erreur résiduelle d'une simulation numérique, sans dimension).",
    units: [
      {
        id: 'generic-sup2026-asie-j2-ex4-u1',
        exerciseId: 'generic-sup2026-asie-j2-ex4',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
        admittedPrerequisites: '$u_0 = 1$, $u_{n+1} = f(u_n)$ avec $f(x) = \\ln(x+1)$ croissante sur $[0;1]$ ; $\\ln 2 < 1$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: ['Comme $\\ln$ est croissante et $\\ln 2 \\approx 0{,}69 < 1$ : appliquer $f$ à $0 \\le u_k \\le 1$ donne $0 \\le f(u_k) \\le \\ln 2 < 1$.'],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 1 \\le 1$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le 1$. Comme $f(x) = \\ln(x+1)$ est croissante sur $[0;1]$ et que $f(0) = \\ln 1 = 0$ et $f(1) = \\ln 2 < 1$ (car $e > 2$), en appliquant $f$ à l'encadrement : $0 = f(0) \\le f(u_k) \\le f(1) = \\ln 2 < 1$, donc $0 \\le u_{k+1} \\le 1$. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
      },
      {
        id: 'generic-sup2026-asie-j2-ex4-u2',
        exerciseId: 'generic-sup2026-asie-j2-ex4',
        orderIndex: 1,
        label: 'Question 2 (Monotonie et convergence vers 0)',
        prompt:
          'À l’aide du fait que $e^x \\ge 1 + x$ pour tout $x \\in \\mathbb{R}$, démontrer que $(u_n)$ est décroissante et qu’elle converge vers $0$.',
        admittedPrerequisites: "Pour tout $n$, $0 \\le u_n \\le 1$ ; $e^{u_n} \\ge 1 + u_n$.",
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: [
          '$u_{n+1} \\le u_n \\iff \\ln(1 + u_n) \\le u_n \\iff 1 + u_n \\le e^{u_n}$ (la fonction exp est croissante et $u_n \\ge 0$).',
          'Point fixe : $\\ell = \\ln(1+\\ell)$ admet une solution unique $\\ell = 0$.',
        ],
        officialSolution:
          "Puisque $\\ln$ est croissante et $u_n \\ge 0$ : $u_{n+1} \\le u_n \\iff \\ln(1 + u_n) \\le u_n \\iff 1 + u_n \\le e^{u_n}$. Or $e^{u_n} \\ge 1 + u_n$ (fait admissible), donc $u_{n+1} \\le u_n$ : la suite est décroissante et minorée par $0$, elle converge vers $\\ell \\ge 0$. $\\ln$ étant continue, $\\ell = \\ln(1 + \\ell)$ ; la fonction $g(x) = \\ln(1+x) - x$ vérifie $g(0) = 0$ et $g'(x) = \\frac{1}{1+x} - 1 \\le 0$ (nulle en $0$ seule) sur $[0;+\\infty[$, donc $g(x) \\le 0$ avec égalité si et seulement si $x = 0$ : $\\ell = 0$ est l'unique point fixe. Ainsi $\\lim_{n \\to +\\infty} u_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E5: 2025 La Réunion J2 ex3 — Analyse (x ln x : variations, convexité, intégrale)
  {
    id: 'generic-sup2025-la-reunion-j2-ex3',
    title: 'La Réunion 2025 (Jour 2) — Exercice 3 : Étude de f(x) = x ln x sur ]0 ; +∞[',
    year: 2025,
    center: 'La Réunion',
    day: 'Jour 2',
    exerciseNumber: 3,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context: "La fonction $f$ est définie sur $]0\\,;\\,+\\infty[$ par $f(x) = x \\ln x$ ; $C_f$ est sa courbe représentative.",
    units: [
      {
        id: 'generic-sup2025-reu-j2-ex3-u1',
        exerciseId: 'generic-sup2025-la-reunion-j2-ex3',
        orderIndex: 0,
        label: 'Question 1 (Limites et tableau de variations)',
        prompt:
          "Calcule les limites de $f$ en $0^{+}$ et en $+\\infty$, $f'(x)$, puis dresse le tableau de variations de $f$ sur $]0\\,;\\,+\\infty[$.",
        admittedPrerequisites: '$f(x) = x\\ln x$ dérivable sur $]0;+\\infty[$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.0,
        hints: ["En $0^{+}$, écris $f(x) = \\frac{\\ln x}{1/x}$ et utilise les croissances comparées."],
        officialSolution:
          "En $+\\infty$ : $x \\to +\\infty$ et $\\ln x \\to +\\infty$, donc $f(x) \\to +\\infty$. En $0^{+}$ : par croissances comparées, $\\lim_{x \\to 0^{+}} x\\ln x = 0$ (puissance l'emporte sur le logarithme). $f'(x) = \\ln x + 1$ s'annule en $x = e^{-1} \\approx 0{,}37$ et y change de signe de $-$ vers $+$ : $f$ est décroissante sur $]0\\,;\\,e^{-1}]$ et croissante sur $[e^{-1}\\,;\\,+\\infty[$, avec minimum $f(e^{-1}) = -\\dfrac{1}{e} \\approx -0{,}37$.",
      },
      {
        id: 'generic-sup2025-reu-j2-ex3-u2',
        exerciseId: 'generic-sup2025-la-reunion-j2-ex3',
        orderIndex: 1,
        label: 'Question 2 (Convexité)',
        prompt:
          "Démontre que la courbe $C_f$ est convexe sur $]0\\,;\\,+\\infty[$.",
        admittedPrerequisites: "$f'(x) = \\ln x + 1$.",
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 1.5,
        hints: ['$f\'\'(x) = \\frac{1}{x} > 0$ sur $]0;+\\infty[$.'],
        officialSolution:
          "$f''(x) = \\dfrac{1}{x}$ est strictement positive sur $]0\\,;\\,+\\infty[$ (car $x > 0$) : la courbe $C_f$ est donc convexe sur $]0\\,;\\,+\\infty[$.",
      },
      {
        id: 'generic-sup2025-reu-j2-ex3-u3',
        exerciseId: 'generic-sup2025-la-reunion-j2-ex3',
        orderIndex: 2,
        label: 'Question 3 (Primitive et intégrale)',
        prompt:
          "Vérifier que $F(x) = \\dfrac{x^2}{2}\\ln x - \\dfrac{x^2}{4}$ est une primitive de $f$ sur $]0\\,;\\,+\\infty[$, puis calculer $\\displaystyle\\int_1^e x\\ln x\\,\\mathrm{d}x$.",
        admittedPrerequisites: '$f$ est continue sur $[1;e]$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 1.5,
        hints: ["$F'(x) = x\\ln x + \\frac{x}{2} - \\frac{x}{2} = x\\ln x$ ; $\\int_1^e = F(e) - F(1)$."],
        officialSolution:
          "$F'(x) = x\\ln x + x \\cdot \\dfrac{1}{x} - \\dfrac{x}{2} = x\\ln x + \\dfrac{x}{2} - \\dfrac{x}{2} = x\\ln x = f(x)$ : $F$ est bien une primitive de $f$. $\\displaystyle\\int_1^e x\\ln x\\,\\mathrm{d}x = F(e) - F(1) = \\left(\\dfrac{e^2}{2} - \\dfrac{e^2}{4}\\right) - \\left(0 - \\dfrac{1}{4}\\right) = \\dfrac{e^2 + 1}{4}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E6: 2025 Centres étrangers J2 ex2 — Espace (plan (OAB), droite, intersection, distance)
  {
    id: 'generic-sup2025-centres-etrangers-j2-ex2',
    title: 'Centres étrangers 2025 (Jour 2) — Exercice 2 : Plan (OAB), droite et distance',
    year: 2025,
    center: 'Centres étrangers',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans l’espace muni du repère orthonormé $(O\\,;\\,\\vec{i}\\,;\\,\\vec{j}\\,;\\,\\vec{k})$ : $A(0\\,;\\,1\\,;\\,1)$, $B(1\\,;\\,1\\,;\\,0)$, $M(2\\,;\\,0\\,;\\,0)$ ; la droite $d$ a pour paramétrage $\\begin{cases}x = 1 + t \\\\ y = 1 + 2t \\\\ z = 2 - t\\end{cases}$.",
    units: [
      {
        id: 'generic-sup2025-ce-j2-ex2-u1',
        exerciseId: 'generic-sup2025-centres-etrangers-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Équation du plan (OAB))',
        prompt:
          "Démontrer que le plan $\\mathcal{P} = (OAB)$ admet pour équation cartésienne $x - y + z = 0$.",
        admittedPrerequisites: '$O(0;0;0)$, $A(0;1;1)$, $B(1;1;0)$.',
        primaryArchetypeId: 'espace_equation_plan',
        secondaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 1.5,
        hints: [
          "Soit $\\vec{n}(a;\\,b;\\,c)$ normal à $\\mathcal{P}$ : $\\vec{n} \\cdot \\overrightarrow{OA} = 0$ et $\\vec{n} \\cdot \\overrightarrow{OB} = 0$ ; $\\vec{n}(1;-1;1)$ convient.",
        ],
        officialSolution:
          "$\\overrightarrow{OA} = (0\\,;\\,1\\,;\\,1)$ et $\\overrightarrow{OB} = (1\\,;\\,1\\,;\\,0)$. Soit $\\vec{n}(1\\,;\\,-1\\,;\\,1)$ : $\\vec{n} \\cdot \\overrightarrow{OA} = -1 + 1 = 0$ ✓ et $\\vec{n} \\cdot \\overrightarrow{OB} = 1 - 1 + 0 = 0$ ✓ : $\\vec{n}$ est orthogonal au plan. Comme $O \\in \\mathcal{P}$, les plans de normal $\\vec{n}$ passant par $O$ ont pour équation $x - y + z = 0$ : c'est l'équation de $\\mathcal{P}$.",
      },
      {
        id: 'generic-sup2025-ce-j2-ex2-u2',
        exerciseId: 'generic-sup2025-centres-etrangers-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Intersection de d avec le plan)',
        prompt:
          "Démontrer que la droite $d$ coupe le plan $\\mathcal{P}$ en un point unique $I$ de coordonnées $(2\\,;\\,3\\,;\\,1)$.",
        admittedPrerequisites: "$\\mathcal{P} : x - y + z = 0$ ; $d$ : $(1+t\\,;\\,1+2t\\,;\\,2-t)$, vecteur directeur $\\vec{u}(1;\\,2;\\,-1)$.",
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 2.0,
        hints: [
          "Comme $\\vec{n} \\cdot \\vec{u} = 1 - 2 - 1 = -2 \\neq 0$, $d$ n'est pas parallèle à $\\mathcal{P}$ : une intersection unique existe.",
          "Remplace les coordonnées paramétrées dans $x - y + z = 0$.",
        ],
        officialSolution:
          "Un point de $d$ est $P(t)(1 + t\\,;\\,1 + 2t\\,;\\,2 - t)$ ; $P(t) \\in \\mathcal{P}$ s'il vérifie $x - y + z = 0$ : $(1+t) - (1+2t) + (2-t) = 2 - 2t = 0$, soit $t = 1$. Le vecteur directeur de $d$, $\\vec{u}(1;\\,2;\\,-1)$, n'est pas orthogonal à $\\vec{n}(1;\\,-1;\\,1)$ ($\\vec{n} \\cdot \\vec{u} = 1 - 2 - 1 = -2 \\neq 0$) : $d$ n'est pas parallèle à $\\mathcal{P}$, et l'intersection est le point unique $I = P(1) = (2\\,;\\,3\\,;\\,1)$ (vérification : $2 - 3 + 1 = 0$ ✓).",
      },
      {
        id: 'generic-sup2025-ce-j2-ex2-u3',
        exerciseId: 'generic-sup2025-centres-etrangers-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Distance de M au plan)',
        prompt:
          "Calculer la distance du point $M(2\\,;\\,0\\,;\\,0)$ au plan $\\mathcal{P}$, puis donner les coordonnées de son projeté $M'$.  ",
        admittedPrerequisites: "$\\mathcal{P} : x - y + z = 0$, $\\vec{n}(1;-1;1)$, $\\|\\vec{n}\\|^2 = 3$.",
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 1.5,
        hints: ["$M' = M - \\dfrac{x_M - y_M + z_M}{\\|\\vec{n}\\|^2}\\,\\vec{n}$ ; distance $= \\dfrac{|x_M - y_M + z_M|}{\\|\\vec{n}\\|}$."],
        officialSolution:
          "Comme $x_M - y_M + z_M = 2 \\neq 0$, $M \\notin \\mathcal{P}$. Le projeté est $M' = M - \\dfrac{2}{3}\\,\\vec{n} = \\left(2 - \\dfrac{2}{3}\\,;\\,0 + \\dfrac{2}{3}\\,;\\,0 - \\dfrac{2}{3}\\right) = \\left(\\dfrac{4}{3}\\,;\\,\\dfrac{2}{3}\\,;\\,-\\dfrac{2}{3}\\right)$ (vérification : $\\frac{4}{3} - \\frac{2}{3} - \\frac{2}{3} = 0$ ✓). La distance vaut $d(M,\\,\\mathcal{P}) = \\dfrac{|2|}{\\sqrt{3}} = \\dfrac{2\\sqrt{3}}{3} \\approx 1{,}15$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E7: 2025 Amérique du Nord J2 ex4 — Suites (linéaire : aux géométrique + seuil algorithme)
  {
    id: 'generic-sup2025-amerique-nord-j2-ex4',
    title: 'Amérique du Nord 2025 (Jour 2) — Exercice 4 : Population, suite auxiliaire et seuil (algorithme)',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'Jour 2',
    exerciseNumber: 4,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La population (en milliers) d'une espèce menacée suit $u_0 = 100$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}95\\,u_n + 2$ ; l'objectif est de stabiliser la population au-dessus de $45$ milliers, puis de déterminer quand elle passe en dessous.",
    units: [
      {
        id: 'generic-sup2025-an-j2-ex4-u1',
        exerciseId: 'generic-sup2025-amerique-nord-j2-ex4',
        orderIndex: 0,
        label: 'Question 1 (Suite auxiliaire géométrique)',
        prompt:
          "On pose $v_n = u_n - 40$. Démontrer que $(v_n)$ est géométrique, exprimer $u_n$ en fonction de $n$ et déterminer $\\lim_{n \\to +\\infty} u_n$.",
        admittedPrerequisites: '$u_0 = 100$, $u_{n+1} = 0{,}95u_n + 2$.',
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 2.0,
        hints: ['$v_{n+1} = 0{,}95\\,v_n$ avec $v_0 = 60$ ; $u_n = 40 + 60 \\times 0{,}95^n$ ; $\\lim = 40$.'],
        officialSolution:
          "$v_{n+1} = u_{n+1} - 40 = 0{,}95\\,u_n - 38 = 0{,}95(u_n - 40) = 0{,}95\\,v_n$ : $(v_n)$ est géométrique de raison $q = 0{,}95$ et de premier terme $v_0 = 100 - 40 = 60$. Donc $v_n = 60 \\times 0{,}95^n$ et $u_n = 40 + 60 \\times 0{,}95^n$. Comme $-1 < 0{,}95 < 1$, $\\lim_{n \\to +\\infty} u_n = 40$ (milliers).",
      },
      {
        id: 'generic-sup2025-an-j2-ex4-u2',
        exerciseId: 'generic-sup2025-amerique-nord-j2-ex4',
        orderIndex: 1,
        label: 'Question 2 (Seuil : algorithme en boucle while)',
        prompt:
          "On propose l'algorithme suivant : \\[ A \\leftarrow 100\\,;\\, N \\leftarrow 0 \\] \\[\\textbf{ Tant que } A > 45\\,:\\ \\text{revenir à } A \\leftarrow 0{,}95\\,A + 2\\,;\\ N \\leftarrow N + 1\\ \\text{fin Tant que}\\] Démontrer que l'algorithme s'arrête, et que la valeur affichée de $N$ est le plus petit entier $n$ tel que $u_n \\le 45$. Donner cette valeur.",
        admittedPrerequisites: "On admet $u_n = 40 + 60 \\times 0{,}95^n$.",
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 2.0,
        hints: [
          "$u_n \\le 45 \\iff 0{,}95^n \\le \\frac{1}{12} \\iff n \\ge \\frac{\\ln(1/12)}{\\ln(0{,}95)} \\approx 48{,}5$ (avec $\\ln(0{,}95) < 0$).",
        ],
        officialSolution:
          "La suite $(u_n)$ est géométriquement décroissante vers $40 < 45$ (car $v_n = 60 \\times 0{,}95^n$ tend vers $0$ et $u_n - 45 = 60 \\times 0{,}95^n - 5$ devient $\\le 0$ dès que $0{,}95^n \\le \\frac{1}{12}$) : la boucle s'arrête. La valeur de $N$ au moment de la sortie est le plus petit $n$ tel que $u_n \\le 45$, soit $0{,}95^n \\le \\dfrac{1}{12}$, c'est-à-dire $n \\ge \\dfrac{\\ln(1/12)}{\\ln(0{,}95)} \\approx \\dfrac{-2{,}485}{-0{,}0513} \\approx 48{,}5$. L'algorithme affiche $N = 49$ : la population passe sous $45$ milliers au 49ᵉ pas.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E8: 2026 Métropole J2 ex1 — Analyse (e⁻ˣ² : variations, inflexion, primitive)
  {
    id: 'generic-sup2026-metropole-j2-ex1',
    title: 'Métropole 2026 (Jour 2) — Exercice 1 : Étude de f(x) = e⁻ˣ² (courbe de Gauss)',
    year: 2026,
    center: 'Métropole',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2026, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context: "La fonction $f$ est définie sur $\\mathbb{R}$ par $f(x) = e^{-x^2}$ (densité centrée non normalisée d'un modèle de probabilités) ; $C_f$ est sa courbe représentative.",
    units: [
      {
        id: 'generic-sup2026-met-j2-ex1-u1',
        exerciseId: 'generic-sup2026-metropole-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations)',
        prompt:
          "Calcule les limites de $f$ en $-\\infty$ et $+\\infty$, $f'(x)$, puis dresse le tableau de variations de $f$ sur $\\mathbb{R}$. Justifie que $f$ admet un maximum en $0$.",
        admittedPrerequisites: '$f(x) = e^{-x^2}$ dérivable sur $\\mathbb{R}$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 1.5,
        hints: ['$f\'(x) = -2x\\,e^{-x^2}$ : signe de $-x$ (car $e^{-x^2} > 0$) ; maximum $f(0) = 1$.'],
        officialSolution:
          "Comme $-x^2 \\to -\\infty$ aux deux bornes, $\\lim_{x \\to \\pm\\infty} f(x) = \\lim_{X \\to +\\infty} e^{-X} = 0$. $f'(x) = -2x \\cdot e^{-x^2}$ : comme $e^{-x^2} > 0$, $f'$ est du signe de $-x$ : $f$ est croissante sur $]-\\infty;0]$ et décroissante sur $[0;+\\infty[$. $f$ admet donc un maximum en $0$ : $f(0) = 1$.",
      },
      {
        id: 'generic-sup2026-met-j2-ex1-u2',
        exerciseId: 'generic-sup2026-metropole-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Points d’inflexion)',
        prompt:
          "On admet que $f''(x) = (4x^2 - 2)\\,e^{-x^2}$. Détermine les abscisses des points d'inflexion de $C_f$ et étudie la convexité de $f$.",
        admittedPrerequisites: "$f''(x) = (4x^2 - 2)\\,e^{-x^2}$.",
        primaryArchetypeId: 'analyse_ipp',
        secondaryArchetypeId: 'analyse_convexite',
        maxPoints: 2.0,
        hints: ['$4x^2 - 2 = 0 \\iff x = \\pm\\dfrac{\\sqrt{2}}{2} \\approx \\pm 0{,}71$ ; signe de $4x^2 - 2$ (parabole).'],
        officialSolution:
          "$f''(x) = 0 \\iff 4x^2 - 2 = 0 \\iff x = \\pm \\dfrac{\\sqrt{2}}{2}$. Comme $4x^2 - 2$ est une parabole (racines $\\pm \\frac{\\sqrt{2}}{2}$) : $f'' > 0$ sur $\\left]-\\infty\\,;\\,-\\dfrac{\\sqrt{2}}{2}\\right[ \\cup \\left] \\dfrac{\\sqrt{2}}{2}\\,;\\,+\\infty\\right[$ (convexe) et $f'' < 0$ sur $\\left]-\\dfrac{\\sqrt{2}}{2}\\,;\\,\\dfrac{\\sqrt{2}}{2}\\right[$ (concave). $f''$ s'annule en changeant de signe en $\\pm \\dfrac{\\sqrt{2}}{2}$ : $C_f$ admet deux points d'inflexion $\\left(-\\dfrac{\\sqrt{2}}{2}\\,;\\,e^{-1/2}\\right)$ et $\\left(\\dfrac{\\sqrt{2}}{2}\\,;\\,e^{-1/2}\\right)$, d'ordonnée commune $e^{-1/2} \\approx 0{,}61$.",
      },
      {
        id: 'generic-sup2026-met-j2-ex1-u3',
        exerciseId: 'generic-sup2026-metropole-j2-ex1',
        orderIndex: 2,
        label: 'Question 3 (Primitive et intégrale)',
        prompt:
          "Vérifier que $G(x) = -\\dfrac{1}{2}e^{-x^2}$ est une primitive de $x \\mapsto x\\,e^{-x^2}$ sur $\\mathbb{R}$, puis calculer $\\displaystyle\\int_0^1 x\\,e^{-x^2}\\,\\mathrm{d}x$.",
        admittedPrerequisites: '$x \\mapsto x\\,e^{-x^2}$ est continue sur $[0;1]$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 1.5,
        hints: ['$G\'(x) = -e^{-x^2}\\cdot(-2x) = x\\,e^{-x^2}$ ; $\\int_0^1 = G(1) - G(0)$.'],
        officialSolution:
          "$G'(x) = -\\dfrac{1}{2} \\cdot (-2x)\\,e^{-x^2} = x\\,e^{-x^2}$ : $G$ est bien une primitive de $x \\mapsto x\\,e^{-x^2}$. $\\displaystyle\\int_0^1 x\\,e^{-x^2}\\,\\mathrm{d}x = G(1) - G(0) = \\left(-\\dfrac{e^{-1}}{2}\\right) - \\left(-\\dfrac{1}{2}\\right) = \\dfrac{1 - e^{-1}}{2} \\approx 0{,}316$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E9: 2024 La Réunion J2 ex2 — Probabilités (arbre + Bayes + binomiale)
  {
    id: 'generic-sup2024-la-reunion-j2-ex2',
    title: 'La Réunion 2024 (Jour 2) — Exercice 2 : Deux machines, pièces défectueuses et lot de 100',
    year: 2024,
    center: 'La Réunion',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Un lot est produit par deux machines : $40\\,\\%$ par la machine A (taux de défaut $2\\,\\%$) et $60\\,\\%$ par la machine B (taux de défaut $5\\,\\%$). La production est mélangée ; on note $D$ l'événement « pièce défectueuse ».",
    units: [
      {
        id: 'generic-sup2024-reu-j2-ex2-u1',
        exerciseId: 'generic-sup2024-la-reunion-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Arbre et probabilité totale)',
        prompt:
          "Dresser l'arbre pondéré de la situation, puis calculer la probabilité $P(D)$ qu'une pièce tirée au hasard soit défectueuse.",
        admittedPrerequisites: '$P(A) = 0{,}4$, $P(B) = 0{,}6$ ; $P(D|A) = 0{,}02$ ; $P(D|B) = 0{,}05$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 2.0,
        hints: ['$P(D) = P(A)P(D|A) + P(B)P(D|B)$.'],
        officialSolution:
          "$P(D) = P(A)P(D|A) + P(B)P(D|B) = 0{,}4 \\times 0{,}02 + 0{,}6 \\times 0{,}05 = 0{,}008 + 0{,}03 = 0{,}038$. Dans $3{,}8\\,\\%$ des cas, la pièce est défectueuse.",
      },
      {
        id: 'generic-sup2024-reu-j2-ex2-u2',
        exerciseId: 'generic-sup2024-la-reunion-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Probabilité bayésienne)',
        prompt:
          "Une pièce défectueuse est contrôlée. Quelle est la probabilité qu'elle ait été produite par la machine A ? (Arrondi au centième.)",
        admittedPrerequisites: '$P(D) = 0{,}038$.',
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 1.5,
        hints: ['$P(A|D) = \\dfrac{P(A)P(D|A)}{P(D)}$.'],
        officialSolution:
          "$P(A|D) = \\dfrac{P(A)P(D|A)}{P(D)} = \\dfrac{0{,}008}{0{,}038} = \\dfrac{4}{19} \\approx 0{,}21$. Même si A défectue moins, la pièce défectueuse provient d'A dans seulement $21\\,\\%$ des cas (B produit davantage de pièces).",
      },
      {
        id: 'generic-sup2024-reu-j2-ex2-u3',
        exerciseId: 'generic-sup2024-la-reunion-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Loi binomiale sur un lot de 100)',
        prompt:
          "On prélève $100$ pièces au hasard. La variable $X$ compte les pièces défectueuses. Identifier la loi de $X$ (justifier le tirage avec remise ou la population suffisamment grande), puis calculer $P(X = 0)$ et $P(X \\ge 1)$ (arrondis au millième).",
        admittedPrerequisites: "$P(D) = 0{,}038$ ; $X \\sim \\mathcal{B}(100\\,;\\,0{,}038)$ ; $P(X \\ge 1) = 1 - P(X = 0)$.  ",
        primaryArchetypeId: 'proba_binomiale',
        secondaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 1.5,
        hints: ['$P(X = 0) = 0{,}962^{100}$ (calculatrice).'],
        officialSolution:
          "$X$ suit la loi binomiale $\\mathcal{B}(100\\,;\\,0{,}038)$ (tirages indépendants de même probabilité de succès $0{,}038$). $P(X = 0) = 0{,}962^{100} \\approx 0{,}021$ (2,1 %) : dans $2{,}1\\,\\%$ des lots, aucune pièce n'est défectueuse. $P(X \\ge 1) = 1 - P(X = 0) \\approx 0{,}979$ : dans $97{,}9\\,\\%$ des cas, au moins une pièce est défectueuse.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E10: 2024 Polynésie J2 ex1 — Suites (type3 + aux géométrique + convergence)
  {
    id: 'generic-sup2024-polynesie-j2-ex1',
    title: 'Polynésie 2024 (Jour 2) — Exercice 1 : Suite uₙ₊₁ = (uₙ + 4)/(2uₙ + 1) et auxiliaire',
    year: 2024,
    center: 'Polynésie',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n + 4}{2u_n + 1}$. On note $f(x) = \\dfrac{x + 4}{2x + 1}$ sur $[0;2]$ et $\\ell = \\sqrt{2}$ ; puis $v_n = \\dfrac{u_n - \\sqrt{2}}{u_n + \\sqrt{2}}$.",
    units: [
      {
        id: 'generic-sup2024-poly-j2-ex1-u1',
        exerciseId: 'generic-sup2024-polynesie-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 < u_n \\le 2$.",
        admittedPrerequisites: '$u_0 = 2$, $u_{n+1} = f(u_n)$ avec $f(x) = \\frac{x+4}{2x+1}$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: [
          "$f'(x) = \\frac{-7}{(2x+1)^2} < 0$ : $f$ est décroissante sur $[1;2]$ ; $f(1) = \\frac{5}{3} \\le 2$ et $f(2) = \\frac{6}{5} \\ge 1$.",
        ],
        officialSolution:
          "Initialisation : pour $n = 0$, $u_0 = 2 \\in [1; 2]$, la propriété est vérifiée. Hérédité : soit $k \\in \\mathbb{N}$ tel que $1 \\le u_k \\le 2$. Comme $f'(x) = \\dfrac{(2x+1) - 2(x+4)}{(2x+1)^2} = \\dfrac{-7}{(2x+1)^2} < 0$, la fonction $f$ est strictement décroissante sur $[1; 2]$. En appliquant $f$ à l'encadrement $1 \\le u_k \\le 2$ (sens inversé) : $f(2) \\le f(u_k) \\le f(1)$, soit $\\dfrac{6}{5} \\le u_{k+1} \\le \dfrac{5}{3}$. Comme $1 \\le \dfrac{6}{5}$ et $\\dfrac{5}{3} \\le 2$, on a bien $1 \\le u_{k+1} \\le 2$. La propriété est héréditaire. Conclusion : par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $1 \\le u_n \\le 2$ (et donc en particulier $0 < u_n \\le 2$).",
      },
      {
        id: 'generic-sup2024-poly-j2-ex1-u2',
        exerciseId: 'generic-sup2024-polynesie-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Suite auxiliaire géométrique)',
        prompt:
          "On pose $v_n = \\dfrac{u_n - \\sqrt{2}}{u_n + \\sqrt{2}}$. Démontrer que $(v_n)$ est géométrique, en donnant sa raison $q$ (à deux décimales) et son premier terme $v_0$.  ",
        admittedPrerequisites: "$\\sqrt{2}$ est point fixe de $f$ ; $v_0 = \\dfrac{2-\\sqrt{2}}{2+\\sqrt{2}} = 3 - 2\\sqrt{2} \\approx 0{,}17$.  ",
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 2.0,
        hints: [
          '$v_{n+1} = \\dfrac{f(u_n) - \\sqrt{2}}{f(u_n) + \\sqrt{2}} = \\dfrac{(2\\sqrt{2}-1)(\\sqrt{2}-u_n)}{(2\\sqrt{2}+1)(u_n+\\sqrt{2})} = q\\,v_n$ avec $q = \\left(\\dfrac{2\\sqrt{2}-1}{2\\sqrt{2}+1}\\right)^2 = (3-2\\sqrt{2})^2 \\approx 0{,}03$.  ',
        ],
        officialSolution:
          "$v_{n+1} = \\dfrac{\\frac{u_n+4}{2u_n+1} - \\sqrt{2}}{\\frac{u_n+4}{2u_n+1} + \\sqrt{2}} = \\dfrac{(u_n + 4) - \\sqrt{2}(2u_n + 1)}{(u_n + 4) + \\sqrt{2}(2u_n + 1)} = \\dfrac{(1 - 2\\sqrt{2})u_n + (4 - \\sqrt{2})}{(1 + 2\\sqrt{2})u_n + (4 + \\sqrt{2})}$. Comme $4 - \\sqrt{2} = \\sqrt{2}(2\\sqrt{2} - 1)$ et $4 + \\sqrt{2} = \\sqrt{2}(2\\sqrt{2} + 1)$ : numérateur $= (2\\sqrt{2}-1)(\\sqrt{2} - u_n)$ et dénominateur $= (2\\sqrt{2}+1)(u_n + \\sqrt{2})$. D'où $v_{n+1} = \\dfrac{2\\sqrt{2}-1}{2\\sqrt{2}+1} \\cdot \\dfrac{\\sqrt{2}-u_n}{u_n+\\sqrt{2}} = \\left(\\dfrac{2\\sqrt{2}-1}{2\\sqrt{2}+1}\\right)\\cdot\\left(\\dfrac{2\\sqrt{2}-1}{2\\sqrt{2}+1}\\right)\\cdot(-v_n)\\cdot(-1) = \\left(\\dfrac{2\\sqrt{2}-1}{2\\sqrt{2}+1}\\right)^2 v_n = (3 - 2\\sqrt{2})^2\\,v_n$. La raison est $q = (3-2\\sqrt{2})^2 = 17 - 12\\sqrt{2} \\approx 0{,}029$ et $v_0 = \\dfrac{2 - \\sqrt{2}}{2 + \\sqrt{2}} = 3 - 2\\sqrt{2} \\approx 0{,}17$. Donc $v_n = v_0\\,q^n$.",
      },
      {
        id: 'generic-sup2024-poly-j2-ex1-u3',
        exerciseId: 'generic-sup2024-polynesie-j2-ex1',
        orderIndex: 2,
        label: 'Question 3 (Limite)',
        prompt:
          "Démontrer que $\\lim_{n \\to +\\infty} u_n = \\sqrt{2}$.",
        admittedPrerequisites: "$v_n = v_0\\,q^n$ avec $0 < q = (3-2\\sqrt{2})^2 < 1$ ; $u_n = \\sqrt{2}\\,\\dfrac{1+v_n}{1-v_n}$.  ",
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.0,
        hints: ['$v_n \\to 0$ puis $u_n = \\sqrt{2}\\cdot\\frac{1+v_n}{1-v_n} \\to \\sqrt{2}$ (fonction continue en $0$, car $1 - v_n \\to 1 \\neq 0$).'],
        officialSolution:
          "Comme $0 < q < 1$, $\\lim_{n \\to +\\infty} v_n = 0$. Comme $u_n = \\sqrt{2}\\,\\dfrac{1+v_n}{1-v_n}$ et que $t \\mapsto \\sqrt{2}\\,\\dfrac{1+t}{1-t}$ est continue en $0$ (car $v_n \\to 0$ donc $1 - v_n \\to 1$) : $\\lim_{n \\to +\\infty} u_n = \\sqrt{2}\\,\\dfrac{1}{1} = \\sqrt{2} \\approx 1{,}41$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E11: 2026 Métropole J1 ex3 — Espace (plan (ABC), droite, intersection, distance)
  {
    id: 'generic-sup2026-metropole-j1-ex3',
    title: 'Métropole 2026 (Jour 1) — Exercice 3 : Plan (ABC), droite passant par A, distance de O',
    year: 2026,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, mars 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans l’espace muni du repère orthonormé direct $(O\\,;\\,\\vec{I}\\,;\\,\\vec{J}\\,;\\,\\vec{K})$ : $A(1\\,;\\,0\\,;\\,2)$, $B(0\\,;\\,1\\,;\\,2)$, $C(2\\,;\\,2\\,;\\,0)$ ; la droite $d$ passe par $E(1\\,;\\,1\\,;\\,1)$ et a pour vecteur directeur $\\vec{u}(0\\,;\\,1\\,;\\,-1)$.",
    units: [
      {
        id: 'generic-sup2026-met-j1-ex3-u1',
        exerciseId: 'generic-sup2026-metropole-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Vecteur normal et équation du plan (ABC))',
        prompt:
          "Démontrer que le vecteur $\\vec{n}(2\\,;\\,2\\,;\\,3)$ est un vecteur normal au plan $\\mathcal{P} = (ABC)$, et que $\\mathcal{P}$ admet pour équation cartésienne $2x + 2y + 3z - 8 = 0$.",
        admittedPrerequisites: '$A(1;0;2)$, $B(0;1;2)$, $C(2;2;0)$.',
        primaryArchetypeId: 'espace_equation_plan',
        secondaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 2.0,
        hints: [
          "$\\overrightarrow{AB} = (-1;1;0)$, $\\overrightarrow{AC} = (1;2;-2)$ ; vérifie $\\vec{n} \\cdot \\overrightarrow{AB} = 2 - 2 + 0 = 0$ et $\\vec{n} \\cdot \\overrightarrow{AC} = 2 + 4 - 6 = 0$.",
          "Équation $2x + 2y + 3z = d$ : reporte $A$ pour trouver $d = 8$.",
        ],
        officialSolution:
          "$\\overrightarrow{AB} = (-1\\,;\\,1\\,;\\,0)$ et $\\overrightarrow{AC} = (1\\,;\\,2\\,;\\,-2)$ sont non colinéaires et engendrent $\\mathcal{P}$. $\\vec{n} \\cdot \\overrightarrow{AB} = -2 + 2 + 0 = 0$ ✓ et $\\vec{n} \\cdot \\overrightarrow{AC} = 2 + 4 - 6 = 0$ ✓ : $\\vec{n}$ est un vecteur normal. Les plans de normal $\\vec{n}$ ont pour équations $2x + 2y + 3z = d$ ; comme $A \\in \\mathcal{P}$ : $2 + 0 + 6 = 8$, donc $\\mathcal{P} : 2x + 2y + 3z - 8 = 0$ (vérifications : $B : 0 + 2 + 6 - 8 = 0$ ✓ ; $C : 4 + 4 + 0 - 8 = 0$ ✓).",
      },
      {
        id: 'generic-sup2026-met-j1-ex3-u2',
        exerciseId: 'generic-sup2026-metropole-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Paramétrage de d et intersection avec le plan)',
        prompt:
          "Donner un paramétrage de $d$, puis démontrer que $d$ coupe $\\mathcal{P}$ au point $A(1\\,;\\,0\\,;\\,2)$.",
        admittedPrerequisites: "$d$ passe par $E(1;1;1)$, vecteur directeur $\\vec{u}(0;1;-1)$ ; $\\mathcal{P} : 2x + 2y + 3z - 8 = 0$.",
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 2.0,
        hints: [
          "$d : (1\\,;\\,1+t\\,;\\,1-t)$ ; remplace dans l'équation du plan : $2(1) + 2(1+t) + 3(1-t) - 8 = -t - 1 = 0$.",
        ],
        officialSolution:
          "Paramétrage de $d$ : $\\begin{cases}x = 1 \\\\ y = 1 + t \\\\ z = 1 - t\\end{cases}$ (avec $t \\in \\mathbb{R}$). Un point de $d$ est $P(t)(1\\,;\\,1 + t\\,;\\,1 - t)$ ; $P(t) \\in \\mathcal{P}$ s'il vérifie $2(1) + 2(1+t) + 3(1-t) - 8 = 7 - t - 8 = -t - 1 = 0$, soit $t = -1$. Le vecteur directeur de $d$ n'est pas orthogonal à $\\vec{n}$ ($\\vec{n} \\cdot \\vec{u} = 0 + 2 - 3 = -1 \\neq 0$) : $d$ n'est pas parallèle à $\\mathcal{P}$, l'intersection est le point unique $I = P(-1) = (1\\,;\\,0\\,;\\,2) = A$ (vérification : $A \\in \\mathcal{P}$ d'après la question 1 ✓).✓).",
      },
      {
        id: 'generic-sup2026-met-j1-ex3-u3',
        exerciseId: 'generic-sup2026-metropole-j1-ex3',
        orderIndex: 2,
        label: 'Question 3 (Distance de l’origine au plan)',
        prompt:
          "Calculer la distance de l'origine $O$ au plan $\\mathcal{P}$, et donner les coordonnées du projeté $O'$ de $O$ sur $\\mathcal{P}$.  ",
        admittedPrerequisites: "$\\mathcal{P} : 2x + 2y + 3z - 8 = 0$, $\\vec{n}(2;2;3)$, $\\|\\vec{n}\\| = \\sqrt{17}$.  ",
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 1.0,
        hints: [
          "$O' = O - \\dfrac{-8}{\\|\\vec{n}\\|^2}\\,\\vec{n} = O + \\dfrac{8}{17}\\,\\vec{n}$ ; distance $= \\dfrac{8}{\\sqrt{17}} = \\dfrac{8\\sqrt{17}}{17}$.  ",
        ],
        officialSolution:
          "Distance de $O$ à $\\mathcal{P}$ : $d(O,\\,\\mathcal{P}) = \\dfrac{|2(0) + 2(0) + 3(0) - 8|}{\\|\\vec{n}\\|} = \\dfrac{8}{\\sqrt{17}} = \\dfrac{8\\sqrt{17}}{17} \\approx 1{,}94$. Le projeté est $O' = O + \\dfrac{8}{17}\\,\\vec{n} = \\left(\\dfrac{16}{17}\\,;\\,\\dfrac{16}{17}\\,;\\,\\dfrac{24}{17}\\right)$ (vérification : $\\frac{32}{17} + \\frac{32}{17} + \\frac{72}{17} - 8 = \\frac{136}{17} - 8 = 0$ ✓).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E12: 2026 Centres étrangers J1 ex3 — Suites (type2 + gendarmes)
  {
    id: 'generic-sup2026-centres-etrangers-j1-ex3',
    title: 'Centres étrangers 2026 (Jour 1) — Exercice 3 : Suite uₙ₊₁ = uₙ²/4 qui tend vers 0 (gendarmes)',
    year: 2026,
    center: 'Centres étrangers',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 35,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 0{,}5$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n^2}{4}$ (dégradation d'un signal, sans dimension).",
    units: [
      {
        id: 'generic-sup2026-ce-j1-ex3-u1',
        exerciseId: 'generic-sup2026-centres-etrangers-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
        admittedPrerequisites: '$u_0 = 0{,}5$, $u_{n+1} = \\frac{u_n^2}{4}$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: ["Si $0 \\le u_k \\le 1$ alors $0 \\le u_{k+1} = \\frac{u_k^2}{4} \\le \\frac{1}{4} < 1$."],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 0{,}5 \\le 1$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le 1$. Alors $u_k^2 \\ge 0$ et $u_k^2 \\le u_k \\le 1$ (car $u_k \\le 1$), donc $0 \\le u_{k+1} = \\dfrac{u_k^2}{4} \\le \\dfrac{1}{4} < 1$. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
      },
      {
        id: 'generic-sup2026-ce-j1-ex3-u2',
        exerciseId: 'generic-sup2026-centres-etrangers-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Gendarmes : limite 0)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $u_n \\le \\dfrac{1}{2 \\times 4^n}$, puis en déduire $\\lim_{n \\to +\\infty} u_n$ à l'aide du théorème des gendarmes.",
        admittedPrerequisites: "Pour tout $n$, $0 \\le u_n \\le 1$ et $u_{n+1} = \\frac{u_n^2}{4} \\le \\frac{u_n}{4}$.  ",
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 2.5,
        hints: ["Enchaîne les majorations : $u_n \\le \\dfrac{u_0}{4^n} = \\dfrac{0{,}5}{4^n} = \\dfrac{1}{2 \\times 4^n}$."],
        officialSolution:
          "Par récurrence : P(0) : $u_0 = 0{,}5 = \\dfrac{1}{2 \\times 4^0}$ ✓. Hérédité : si $u_k \\le \\dfrac{1}{2 \\times 4^k}$, alors $u_{k+1} = \\dfrac{u_k^2}{4} \\le \\dfrac{u_k}{4}$ (car $u_k \\le 1$) $\\le \\dfrac{1}{2 \\times 4^{k+1}}$. Donc pour tout $n$, $0 \\le u_n \\le \\dfrac{1}{2 \\times 4^n}$. Comme $\\lim_{n \\to +\\infty} \\dfrac{1}{2 \\times 4^n} = 0$, d'après le théorème des gendarmes, $\\lim_{n \\to +\\infty} u_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E13: 2025 Polynésie J2 ex2 — Probabilités (binomiale + seuil + dénombrement)
  {
    id: 'generic-sup2025-polynesie-j2-ex2',
    title: 'Polynésie 2025 (Jour 2) — Exercice 2 : Tirages et loi binomiale — $n = 10$, $p = 0{,}2$',
    year: 2025,
    center: 'Polynésie',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'probabilites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Un distributeur de tickets a un taux de gain $p = 0{,}2$. Un joueur fait $10$ tirages indépendants ; la variable $X$ compte le nombre de tickets gagnants.",
    units: [
      {
        id: 'generic-sup2025-poly-j2-ex2-u1',
        exerciseId: 'generic-sup2025-polynesie-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Loi binomiale et P(X = 3))',
        prompt:
          "Identifier la loi de $X$, donner $E(X)$, puis calculer $P(X = 3)$ (arrondi au millième).",
        admittedPrerequisites: 'Épreuves de Bernoulli indépendantes, $n = 10$, $p = 0{,}2$.  ',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2.0,
        hints: ['$P(X = 3) = \\binom{10}{3}\\,0{,}2^3\\,0{,}8^7$ avec $\\binom{10}{3} = 120$.  ', '$0{,}8^7 \\approx 0{,}210$ (calculatrice).  '],
        officialSolution:
          "$X$ suit la loi binomiale $\\mathcal{B}(10\\,;\\,0{,}2)$ et $E(X) = np = 2$. $P(X = 3) = \\binom{10}{3} \\times 0{,}2^3 \\times 0{,}8^7 = 120 \\times 0{,}008 \\times 0{,}2097 \\approx 0{,}201$ (20,1 %).",
      },
      {
        id: 'generic-sup2025-poly-j2-ex2-u2',
        exerciseId: 'generic-sup2025-polynesie-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Seuils : au moins un gain, au plus deux gains)',
        prompt:
          "Calculer $P(X \\ge 1)$ et $P(X \\le 2)$ (arrondies au centième).",
        admittedPrerequisites: "$X \\sim \\mathcal{B}(10\\,;\\,0{,}2)$ ; $P(X \\ge 1) = 1 - P(X = 0)$ ; $P(X \\le 2) = P(X=0) + P(X=1) + P(X=2)$.  ",
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 1.5,
        hints: [
          '$0{,}8^{10} \\approx 0{,}107$ ; $10 \\times 0{,}2 \\times 0{,}8^9 \\approx 0{,}268$ ; $45 \\times 0{,}2^2 \\times 0{,}8^8 \\approx 0{,}302$.  ',
        ],
        officialSolution:
          "$P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}8^{10} \\approx 1 - 0{,}107 = 0{,}893$ (89,3 %). $P(X \\le 2) = 0{,}8^{10} + 10 \\times 0{,}2 \\times 0{,}8^9 + \\binom{10}{2} \\times 0{,}2^2 \\times 0{,}8^8 \\approx 0{,}107 + 0{,}268 + 0{,}302 = 0{,}677$ (67,7 %) : dans les deux tiers des cas, le joueur gagne au plus deux tickets.",
      },
      {
        id: 'generic-sup2025-poly-j2-ex2-u3',
        exerciseId: 'generic-sup2025-polynesie-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Dénombrement : 3 gains sur 10)',
        prompt:
          "Combien de tirages (séquences ordonnées de 10 tirs) donnent exactement $3$ tickets gagnants ? (Calculer $\\binom{10}{3}$.  )",
        admittedPrerequisites: "Chaque tirage est indépendant ; « gain » ou « perte » : $2^{10}$ suites possibles.",
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 0.5,
        hints: ['$\\binom{10}{3} = \\dfrac{10!}{3!\\,7!} = \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1}$.  '],
        officialSolution:
          "$\\binom{10}{3} = \\dfrac{10!}{3!\\,7!} = \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$. Sur les $2^{10} = 1\\,024$ suites possibles de gains et de pertes, $120$ donnent exactement $3$ gagnants : cohérent avec $P(X = 3) = \\dfrac{120 \\times 0{,}2^3 \\times 0{,}8^7}{1}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E14: 2025 Asie J1 ex4 — Suites (type2 + convergence monotone)
  {
    id: 'generic-sup2025-asie-j1-ex4',
    title: 'Asie 2025 (Jour 1) — Exercice 4 : Suite uₙ₊₁ = uₙ − uₙ² qui converge vers 0',
    year: 2025,
    center: 'Asie',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 0{,}2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = u_n - u_n^2$ (taux de perte d'une maladie, sans dimension).",
    units: [
      {
        id: 'generic-sup2025-asie-j1-ex4-u1',
        exerciseId: 'generic-sup2025-asie-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Encadrement et monotonie par récurrence)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 < u_n < 1$, puis en déduire que $(u_n)$ est strictement décroissante.",
        admittedPrerequisites: '$u_0 = 0{,}2$, $u_{n+1} = u_n(1 - u_n)$ ; $u_{n+1} - u_n = -u_n^2$.  ',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 2.0,
        hints: [
          "Si $0 < u_k < 1$ alors $u_k(1 - u_k) \\in (0\\,;\\,u_k)$ (produit de deux positifs, et $1 - u_k < 1$).",
        ],
        officialSolution:
          "Initialisation : $0 < u_0 = 0{,}2 < 1$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 < u_k < 1$. Alors $u_k > 0$ et $1 - u_k > 0$, donc $u_{k+1} = u_k(1 - u_k) > 0$ ; et comme $1 - u_k < 1$ : $u_{k+1} < u_k < 1$. P(k+1) vraie. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 < u_n < 1$. De plus $u_{n+1} - u_n = -u_n^2 < 0$ : $(u_n)$ est strictement décroissante.",
      },
      {
        id: 'generic-sup2025-asie-j1-ex4-u2',
        exerciseId: 'generic-sup2025-asie-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Convergence et point fixe)',
        prompt:
          "Démontrer que $(u_n)$ converge vers $0$.",
        admittedPrerequisites: '$(u_n)$ est décroissante et minorée par $0$ ; $f(x) = x - x^2$ continue.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.0,
        hints: ["$\\ell = \\ell - \\ell^2 \\iff \\ell^2 = 0 \\iff \\ell = 0$.  "],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ décroissante et minorée par $0$ converge vers une limite $\\ell \\ge 0$. $f$ étant continue, $\\ell = \\ell - \\ell^2$, soit $\\ell^2 = 0$ : $\\ell = 0$. Ainsi $\\lim_{n \\to +\\infty} u_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E15: 2024 Centres étrangers J2 ex3 — Analyse (x − ln x : variations, TVI, intégrale)
  {
    id: 'generic-sup2024-centres-etrangers-j2-ex3',
    title: 'Centres étrangers 2024 (Jour 2) — Exercice 3 : f(x) = x − ln x sur ]0 ; +∞[',
    year: 2024,
    center: 'Centres étrangers',
    day: 'Jour 2',
    exerciseNumber: 3,
    theme: 'analyse',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context: "La fonction $f$ est définie sur $]0\\,;\\,+\\infty[$ par $f(x) = x - \\ln x$ ; $C_f$ est sa courbe représentative.",
    units: [
      {
        id: 'generic-sup2024-ce-j2-ex3-u1',
        exerciseId: 'generic-sup2024-centres-etrangers-j2-ex3',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations)',
        prompt:
          "Calcule les limites de $f$ en $0^{+}$ et en $+\\infty$, $f'(x)$, puis dresse le tableau de variations de $f$ sur $]0\\,;\\,+\\infty[$ et donne son minimum.",
        admittedPrerequisites: '$f(x) = x - \\ln x$ dérivable sur $]0;+\\infty[$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 1.5,
        hints: ["En $0^{+}$ : $-\\ln x \\to +\\infty$ ; $f'(x) = 1 - \\dfrac{1}{x} = \\dfrac{x-1}{x}$."],
        officialSolution:
          "En $0^{+}$ : $x \\to 0^{+}$ et $-\\ln x \\to +\\infty$, donc $\\lim_{x \\to 0^{+}} f(x) = +\\infty$. En $+\\infty$ : $\\ln x = o(x)$ (croissances comparées), donc $f(x) \\to +\\infty$. $f'(x) = 1 - \\dfrac{1}{x} = \\dfrac{x - 1}{x}$ s'annule en $x = 1$ et y change de signe de $-$ vers $+$ (car $x > 0$) : $f$ est décroissante sur $]0\\,;\\,1]$ et croissante sur $[1\\,;\\,+\\infty[$, avec minimum $f(1) = 1 - 0 = 1$.",
      },
      {
        id: 'generic-sup2024-ce-j2-ex3-u2',
        exerciseId: 'generic-sup2024-centres-etrangers-j2-ex3',
        orderIndex: 1,
        label: 'Question 2 (Inégalité : ln x ≤ x − 1)',
        prompt:
          "À l'aide du minimum de $f$, démontre que, pour tout $x > 0$, $\\ln x \\le x - 1$, avec égalité si et seulement si $x = 1$.",
        admittedPrerequisites: "$f(x) = x - \\ln x \\ge 1$ sur $]0;+\\infty[$ (minimum atteint en $x = 1$).",
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 1.5,
        hints: ['$x - \\ln x \\ge 1 \\iff \\ln x \\le x - 1$ (on déplace les termes).'],
        officialSolution:
          "Comme $f$ admet son minimum en $1$ : $f(x) \\ge f(1) = 1$ pour tout $x > 0$, c'est-à-dire $x - \\ln x \\ge 1$, soit $\\ln x \\le x - 1$. L'égalité $f(x) = 1$ n'est atteinte qu'en $x = 1$ : $\\ln x = x - 1$ si et seulement si $x = 1$ (inégalité classique, souvent utilisée en intégrales et en probabilités).",
      },
      {
        id: 'generic-sup2024-ce-j2-ex3-u3',
        exerciseId: 'generic-sup2024-centres-etrangers-j2-ex3',
        orderIndex: 2,
        label: 'Question 3 (Primitive de ln x et intégrale)',
        prompt:
          "Vérifier que $F(x) = x\\ln x - x$ est une primitive de $x \\mapsto \\ln x$ sur $]0\\,;\\,+\\infty[$, puis calculer $\\displaystyle\\int_1^e \\ln x\\,\\mathrm{d}x$.",
        admittedPrerequisites: '$\\ln$ est continue sur $[1;e]$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 1.0,
        hints: ['$F\'(x) = \\ln x + 1 - 1 = \\ln x$ ; $\\int_1^e = F(e) - F(1)$.'],
        officialSolution:
          "$F'(x) = \\ln x + x \\cdot \\dfrac{1}{x} - 1 = \\ln x$ : $F$ est bien une primitive de $\\ln$. $\\displaystyle\\int_1^e \\ln x\\,\\mathrm{d}x = F(e) - F(1) = (e \\cdot 1 - e) - (1 \\cdot 0 - 1) = 0 - (-1) = 1$ (aire sous la courbe de $\\ln$ entre $1$ et $e$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // E16: 2025 Antilles-Guyane J2 ex1 — Analyse (x − ln x − 1 : TVI + intégrale)
  {
    id: 'generic-sup2025-antilles-guyane-j2-ex1',
    title: 'Antilles-Guyane 2025 (Jour 2) — Exercice 1 : Inégalité ln x ≤ x − 1 et aire',
    year: 2025,
    center: 'Antilles-Guyane',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La fonction $h$ est définie sur $]0\\,;\\,+\\infty[$ par $h(x) = x - \\ln x - 1$ ; $C_h$ est sa courbe représentative.",
    units: [
      {
        id: 'generic-sup2025-ag-j2-ex1-u1',
        exerciseId: 'generic-sup2025-antilles-guyane-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations de h)',
        prompt:
          "Calcule les limites de $h$ en $0^{+}$ et en $+\\infty$, $h'(x)$, puis dresse le tableau de variations de $h$ sur $]0\\,;\\,+\\infty[$.",
        admittedPrerequisites: '$h(x) = x - \\ln x - 1$ dérivable sur $]0;+\\infty[$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 1.5,
        hints: ["$h'(x) = 1 - \\frac{1}{x} = \\frac{x-1}{x}$ : $h$ décroissante sur $]0;1]$, croissante sur $[1;+\\infty[$, minimum $h(1) = 0$."],
        officialSolution:
          "En $0^{+}$ : $-\\ln x \\to +\\infty$ donc $h(x) \\to +\\infty$ ; en $+\\infty$ : $h(x) = x - \\ln x - 1 \\to +\\infty$. $h'(x) = 1 - \\dfrac{1}{x} = \\dfrac{x - 1}{x}$ s'annule en $1$ et y change de signe de $-$ vers $+$ : $h$ est décroissante sur $]0\\,;\\,1]$ et croissante sur $[1\\,;\\,+\\infty[$, avec minimum $h(1) = 1 - 0 - 1 = 0$.",
      },
      {
        id: 'generic-sup2025-ag-j2-ex1-u2',
        exerciseId: 'generic-sup2025-antilles-guyane-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (TVI : démontrer ln x ≤ x − 1)',
        prompt:
          "Démontre que, pour tout $x > 0$, $\\ln x \\le x - 1$, avec égalité si et seulement si $x = 1$ (interprétation géométrique : $C_h$ est au-dessus de l'axe des abscisses).",
        admittedPrerequisites: "$h(x) \\ge h(1) = 0$ sur $]0;+\\infty[$.",
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 1.5,
        hints: ['$h(x) \\ge 0 \\iff x - \\ln x - 1 \\ge 0 \\iff \\ln x \\le x - 1$.'],
        officialSolution:
          "Comme $h$ admet son minimum $h(1) = 0$ en $1$ : $h(x) \\ge 0$ pour tout $x > 0$, c'est-à-dire $x - \\ln x - 1 \\ge 0$ soit $\\ln x \\le x - 1$. L'égalité $h(x) = 0$ n'est atteinte qu'en $x = 1$ : $\\ln x = x - 1 \\iff x = 1$. Géométriquement : $C_h$ est au-dessus de l'axe des abscisses, avec contact en $(1;\\,0)$ : la courbe $\\ln x$ est toujours en dessous de sa tangente $x - 1$ (concavité de $\\ln$).",
      },
      {
        id: 'generic-sup2025-ag-j2-ex1-u3',
        exerciseId: 'generic-sup2025-antilles-guyane-j2-ex1',
        orderIndex: 2,
        label: 'Question 3 (Primitive et intégrale de ln)',
        prompt:
          "En utilisant la primitive $F(x) = x\\ln x - x$ de $\\ln$, calcule $\\displaystyle\\int_1^e \\ln x\\,\\mathrm{d}x$ et interprète le résultat.",
        admittedPrerequisites: '$F(x) = x\\ln x - x$ primitive de $\\ln$ sur $]0;+\\infty[$ ; $\\ln$ continue sur $[1;e]$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 1.0,
        hints: ['$\\int_1^e \\ln x\\,\\mathrm{d}x = F(e) - F(1) = (e - e) - (0 - 1) = 1$ (unités d\'aire).'],
        officialSolution:
          "$\\displaystyle\\int_1^e \\ln x\\,\\mathrm{d}x = F(e) - F(1) = (e \\cdot 1 - e) - (1 \\cdot 0 - 1) = 0 + 1 = 1$ unité d'aire. Interprétation : l'aire comprise entre la courbe $C_{\\ln}$, l'axe des abscisses et les droites d'abscisses $1$ et $e$ vaut $1$ (cohérence : comme $\\ln$ est concave, sa courbe est au-dessus de la corde reliant $(1;\\,0)$ à $(e;\\,1)$ ; l'aire du trapèze sous cette corde vaut $\\dfrac{1 + 0}{2} \\times (e - 1) \\approx 0{,}86 < 1$ ✓).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

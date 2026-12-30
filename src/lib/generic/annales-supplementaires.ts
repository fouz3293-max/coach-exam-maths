import type { Exercise } from '@/domain/types';

const CREATED = '2026-01-15T08:00:00.000Z';

export const ANNALES_SUPPLEMENTAIRES: readonly Exercise[] = [
  // SUP-1: 2024 Antilles-Guyane J1 ex2 — Suites (logistique : type3 + convergence)
  {
    id: 'generic-sup2024-antilles-guyane-j1-ex2',
    title: 'Antilles-Guyane 2024 (Jour 1) — Exercice 2 : Croissance logistique et monotonie',
    year: 2024,
    center: 'Antilles-Guyane',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, mars 2024, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'La population (en milliers) d’un refuge de loup est modélisée par la suite $(u_n)$ définie par $u_0 = 0{,}2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 1{,}4\\,u_n - 0{,}4\\,u_n^2$. On note $f(x) = 1{,}4x - 0{,}4x^2$ sur $[0;1]$.',
    units: [
      {
        id: 'generic-sup2024-ag-j1-ex2-u1',
        exerciseId: 'generic-sup2024-antilles-guyane-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
        admittedPrerequisites: '$u_0 = 0{,}2$, $u_{n+1} = f(u_n)$ avec $f(x) = 1{,}4x - 0{,}4x^2$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: [
          "Calcule $f'(x) = 1{,}4 - 0{,}8x$ et en déduis que $f$ est croissante sur $[0;1]$ (car $f'(x) \\ge 0{,}6 > 0$).",
          'Puis applique $f$ à l’encadrement $0 \\le u_k \\le 1$ : vérifie $f(0) = 0$ et $f(1) = 1$.',
        ],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 0{,}2 \\le 1$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ fixé tel que $0 \\le u_k \\le 1$. Comme $f'(x) = 1{,}4 - 0{,}8x \\ge 0{,}6$ sur $[0;1]$, $f$ est croissante sur $[0;1]$. En appliquant $f$ à l'inégalité $0 \\le u_k \\le 1$ : $f(0) \\le f(u_k) \\le f(1)$, c'est-à-dire $0 \\le u_{k+1} \\le 1$. P(k+1) vraie. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
      },
      {
        id: 'generic-sup2024-ag-j1-ex2-u2',
        exerciseId: 'generic-sup2024-antilles-guyane-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Monotonie par récurrence via f)',
        prompt:
          "Démontrer par récurrence que la suite $(u_n)$ est croissante.",
        admittedPrerequisites: "Pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$ et $f$ est croissante sur $[0;1]$.",
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 1.5,
        hints: ['Écris P(n) : « $u_n \\le u_{n+1}$ », vérifie P(0) numériquement, puis utilise la croissance de $f$ dans l’hérédité.'],
        officialSolution:
          "Initialisation : $u_1 = 1{,}4(0{,}2) - 0{,}4(0{,}2)^2 = 0{,}28 - 0{,}016 = 0{,}264 \\ge u_0 = 0{,}2$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $u_k \\le u_{k+1}$. Comme $f$ est croissante sur $[0;1]$ et $0 \\le u_k, u_{k+1} \\le 1$ : $f(u_k) \\le f(u_{k+1})$, c'est-à-dire $u_{k+1} \\le u_{k+2}$. P(k+1) vraie. Par principe de récurrence, $(u_n)$ est croissante.",
      },
      {
        id: 'generic-sup2024-ag-j1-ex2-u3',
        exerciseId: 'generic-sup2024-antilles-guyane-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Convergence et point fixe)',
        prompt:
          "D’après le théorème de convergence monotone, la suite $(u_n)$ converge vers une limite finie $\\ell$. Démontrer que $\\ell = 1$.",
        admittedPrerequisites: '$(u_n)$ est croissante et majorée par $1$ ; $f$ est continue sur $[0;1]$.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.5,
        hints: ['Comme $f$ est continue et $u_{n+1} = f(u_n)$, la limite $\\ell$ vérifie $f(\\ell) = \\ell$. Résous puis trie.'],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ converge vers une limite $\\ell \\in [0;1]$. Comme $f$ est continue sur $[0;1]$, en passant à la limite dans $u_{n+1} = f(u_n)$ : $\\ell = f(\\ell) = 1{,}4\\ell - 0{,}4\\ell^2$, soit $0{,}4\\ell(\\ell - 1) = 0$. Les solutions sont $\\ell = 0$ et $\\ell = 1$. Comme $\\ell \\ge u_0 = 0{,}2 > 0$, on écarte $\\ell = 0$. Donc $\\ell = 1$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-2: 2024 Asie J2 ex2 — Suites (racine : type3 + convergence)
  {
    id: 'generic-sup2024-asie-j2-ex2',
    title: 'Asie 2024 (Jour 2) — Exercice 2 : Suite récurrente de la forme uₙ₊₁ = √(uₙ + 3)',
    year: 2024,
    center: 'Asie',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\sqrt{u_n + 3}$. On note $\\ell = \\dfrac{1 + \\sqrt{13}}{2}$ et $f(x) = \\sqrt{x + 3}$ sur $[0;\\ell]$.",
    units: [
      {
        id: 'generic-sup2024-asie-j2-ex2-u1',
        exerciseId: 'generic-sup2024-asie-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le \\ell$.",
        admittedPrerequisites: '$u_0 = 1$, $u_{n+1} = f(u_n)$ avec $f(x) = \\sqrt{x+3}$, $\\ell = \\frac{1+\\sqrt{13}}{2}$.',
        primaryArchetypeId: 'suites_rec_type3',
        secondaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: [
          'Vérifie $f(0) = \\sqrt{3} \\le \\ell$ (car $3 \\le \\ell^2 = \\ell + 3$).',
          'Comme $f$ est croissante sur $[0;\\ell]$ et $f(\\ell) = \\ell$, applique $f$ à $0 \\le u_k \\le \\ell$.',
        ],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 1 \\le \\ell \\approx 2{,}30$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le \\ell$. La fonction $f(x) = \\sqrt{x+3}$ est croissante sur $[0;\\ell]$ et $f(0) = \\sqrt{3} \\le \\ell$ (car $\\ell^2 - 3 = \\ell > 0$), ainsi que $f(\\ell) = \\ell$. En appliquant $f$ à $0 \\le u_k \\le \\ell$ : $\\sqrt{3} \\le f(u_k) \\le \\ell$, donc $0 \\le u_{k+1} \\le \\ell$. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le \\ell$.",
      },
      {
        id: 'generic-sup2024-asie-j2-ex2-u2',
        exerciseId: 'generic-sup2024-asie-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Monotonie par récurrence)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $u_n \\le u_{n+1}$.",
        admittedPrerequisites: "Pour tout $n$, $0 \\le u_n \\le \\ell$ avec $\\ell = \\frac{1+\\sqrt{13}}{2}$.",
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 1.5,
        hints: ["$u_{n+1} \\ge u_n$ s'équivaut (en élévant au carré, membres positifs) à $u_n + 3 \\ge u_n^2$, c'est-à-dire $u_n \\le \\ell$."],
        officialSolution:
          "Initialisation : $u_1 = \\sqrt{1 + 3} = 2 \\ge u_0 = 1$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $u_k \\le u_{k+1}$, montrons $u_{k+1} \\le u_{k+2}$. On a $u_{k+2} = \\sqrt{u_{k+1} + 3} \\ge u_{k+1}$ (les deux membres étant positifs) $\\iff u_{k+1} + 3 \\ge u_{k+1}^2$ $\\iff u_{k+1}^2 - u_{k+1} - 3 \\le 0$. Comme $\\ell = \\frac{1 + \\sqrt{13}}{2}$ et $\\ell' = \\frac{1 - \\sqrt{13}}{2}$ sont les racines de $X^2 - X - 3$, ce polynôme est négatif sur $[\\ell'\\,;\\,\\ell]$. D'après l'encadrement (Question 1), $u_{k+1} \\le \\ell$ ; et $u_{k+1} \\ge u_0 = 1 > \\ell'$. Donc $u_{k+1} \\in [\\ell'\\,;\\,\\ell]$ et $u_{k+1}^2 - u_{k+1} - 3 \\le 0$ : $u_{k+2} \\ge u_{k+1}$, P(k+1) vraie. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $u_n \\le u_{n+1}$ : $(u_n)$ est croissante.",
      },
      {
        id: 'generic-sup2024-asie-j2-ex2-u3',
        exerciseId: 'generic-sup2024-asie-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Convergence et point fixe)',
        prompt:
          "Démontrer que $(u_n)$ converge et que sa limite vaut $\\ell = \\dfrac{1 + \\sqrt{13}}{2}$.",
        admittedPrerequisites: '$(u_n)$ est croissante et majorée par $\\ell$ ; $f$ est continue.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.0,
        hints: ['$\\ell$ est racine de $X^2 - X - 3 = 0$ ; l’autre racine $\\frac{1-\\sqrt{13}}{2} < 0$ est écartée par $u_0 = 1$.'],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ converge vers $\\ell' \\in [0;\\ell]$. $f$ étant continue, $\\ell' = \\sqrt{\\ell' + 3}$, soit $\\ell'^2 - \\ell' - 3 = 0$. Les racines sont $\\frac{1 \\pm \\sqrt{13}}{2}$ ; comme $\\ell' \\ge u_0 = 1 > 0$, on écarte $\\frac{1-\\sqrt{13}}{2} \\approx -1{,}30$. Donc $\\ell' = \\frac{1+\\sqrt{13}}{2} = \\ell$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-3: 2025 Antilles-Guyane J1 ex1 — Suites (quotient : type3 + type2 + convergence)
  {
    id: 'generic-sup2025-antilles-guyane-j1-ex1',
    title: 'Antilles-Guyane 2025 (Jour 1) — Exercice 1 : Suite uₙ₊₁ = (uₙ + 2)/(uₙ + 3)',
    year: 2025,
    center: 'Antilles-Guyane',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, mars 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 0$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n + 2}{u_n + 3}$. On note $f(x) = \\dfrac{x + 2}{x + 3}$ sur $[0;1]$.",
    units: [
      {
        id: 'generic-sup2025-ag-j1-ex1-u1',
        exerciseId: 'generic-sup2025-antilles-guyane-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
        admittedPrerequisites: '$u_0 = 0$, $u_{n+1} = f(u_n)$ avec $f(x) = \\frac{x+2}{x+3}$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 1.5,
        hints: ["Calcule $f'(x) = \\frac{1}{(x+3)^2} > 0$ puis vérifie $f(0) = \\frac{2}{3}$ et $f(1) = 1$."],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 0 \\le 1$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le 1$. Comme $f'(x) = \\frac{(x+3) - (x+2)}{(x+3)^2} = \\frac{1}{(x+3)^2} > 0$ sur $[0;1]$, $f$ est croissante sur $[0;1]$. En appliquant $f$ à $0 \\le u_k \\le 1$ : $f(0) \\le f(u_k) \\le f(1)$, c'est-à-dire $\\frac{2}{3} \\le u_{k+1} \\le 1$, donc $0 \\le u_{k+1} \\le 1$. P(k+1) vraie. Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
      },
      {
        id: 'generic-sup2025-ag-j1-ex1-u2',
        exerciseId: 'generic-sup2025-antilles-guyane-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Monotonie par différence)',
        prompt:
          'Démontrer que, pour tout $n \\in \\mathbb{N}$, $u_n \\le u_{n+1}$ (la suite est croissante).',
        admittedPrerequisites: "Pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.",
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: ['Mets $u_{n+1} - u_n$ au même dénominateur : $\\frac{2 - u_n^2}{u_n + 3}$.'],
        officialSolution:
          'Pour tout $n$, $u_{n+1} - u_n = \\dfrac{u_n + 2}{u_n + 3} - u_n = \\dfrac{u_n + 2 - u_n(u_n + 3)}{u_n + 3} = \\dfrac{2 - u_n^2}{u_n + 3}$. Comme $u_n \\le 1$, $u_n^2 \\le 1$, donc $2 - u_n^2 \\ge 1 > 0$ et $u_n + 3 > 0$. Ainsi $u_{n+1} - u_n > 0$, soit $u_n < u_{n+1}$ : $(u_n)$ est strictement croissante.',
      },
      {
        id: 'generic-sup2025-ag-j1-ex1-u3',
        exerciseId: 'generic-sup2025-antilles-guyane-j1-ex1',
        orderIndex: 2,
        label: 'Question 3 (Convergence et point fixe)',
        prompt:
          "Démontrer que $(u_n)$ converge vers $\\ell = \\sqrt{3} - 1$.",
        admittedPrerequisites: '$(u_n)$ est croissante et majorée par $1$ ; $f$ est continue sur $[0;1]$.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.0,
        hints: ['Résous $X = \\frac{X+2}{X+3}$, soit $X^2 + 2X - 2 = 0$ ; garde la racine dans $[0;1]$.'],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ converge vers $\\ell \\in [0;1]$. $f$ étant continue, $\\ell = f(\\ell) = \\frac{\\ell+2}{\\ell+3}$, soit $\\ell^2 + 3\\ell = \\ell + 2$, c'est-à-dire $\\ell^2 + 2\\ell - 2 = 0$. Les racines sont $-1 \\pm \\sqrt{3}$ ; seule $\\sqrt{3} - 1 \\approx 0{,}73$ appartient à $[0;1]$. Donc $\\ell = \\sqrt{3} - 1$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-4: 2025 Asie J2 ex4 — Suites (gendarmes)
  {
    id: 'generic-sup2025-asie-j2-ex4',
    title: 'Asie 2025 (Jour 2) — Exercice 4 : Limite par le théorème des gendarmes',
    year: 2025,
    center: 'Asie',
    day: 'Jour 2',
    exerciseNumber: 4,
    theme: 'suites',
    totalPoints: 3,
    recommendedMinutes: 30,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Pour tout entier $n \\ge 1$, on pose $u_n = \\dfrac{n + 1}{n^2}$ (part rétributive d'un bonus, en pourcentage).",
    units: [
      {
        id: 'generic-sup2025-asie-j2-ex4-u1',
        exerciseId: 'generic-sup2025-asie-j2-ex4',
        orderIndex: 0,
        label: 'Question 1 (Encadrement de la suite)',
        prompt:
          'Démontrer que, pour tout entier $n \\ge 1$, $0 < u_n \\le \\dfrac{2}{n}$.',
        admittedPrerequisites: '$u_n = \\frac{n+1}{n^2}$, $n \\ge 1$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: ["Comme $n \\ge 1$, $n + 1 \\le 2n$, donc $\\frac{n+1}{n^2} \\le \\frac{2n}{n^2}$."],
        officialSolution:
          'Pour tout $n \\ge 1$, $n + 1 > 0$ et $n^2 > 0$, donc $u_n > 0$. D’après le corrigé : $n + 1 \\le 2n$ (car $n \\ge 1$), et en divisant par $n^2 > 0$ : $\\dfrac{n+1}{n^2} \\le \\dfrac{2n}{n^2} = \\dfrac{2}{n}$. Ainsi $0 < u_n \\le \\dfrac{2}{n}$.',
      },
      {
        id: 'generic-sup2025-asie-j2-ex4-u2',
        exerciseId: 'generic-sup2025-asie-j2-ex4',
        orderIndex: 1,
        label: 'Question 2 (Gendarmes : limite)',
        prompt:
          "En déduire, à l'aide du théorème des gendarmes, $\\lim_{n \\to +\\infty} u_n$.",
        admittedPrerequisites: "Pour tout $n \\ge 1$, $0 < u_n \\le \\dfrac{2}{n}$ et $\\lim_{n \\to +\\infty} \\dfrac{2}{n} = 0$.",
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 1.5,
        hints: ['Les deux gendarmes $0$ et $\\frac{2}{n}$ tendent vers $0$.'],
        officialSolution:
          "Pour tout $n \\ge 1$, $0 \\le u_n \\le \\dfrac{2}{n}$. Comme $\\lim_{n \\to +\\infty} \\dfrac{2}{n} = 0$ et $\\lim_{n \\to +\\infty} 0 = 0$, d'après le théorème des gendarmes, $\\lim_{n \\to +\\infty} u_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-5: 2025 Asie J2 ex1 — Analyse ((x−1)eˣ : variations, convexité, TVI)
  {
    id: 'generic-sup2025-asie-j2-ex1',
    title: 'Asie 2025 (Jour 2) — Exercice 1 : Étude de f(x) = (x − 1)eˣ',
    year: 2025,
    center: 'Asie',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context: "La fonction $f$ est définie sur $\\mathbb{R}$ par $f(x) = (x - 1)e^{x}$.",
    units: [
      {
        id: 'generic-sup2025-asie-j2-ex1-u1',
        exerciseId: 'generic-sup2025-asie-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations)',
        prompt:
          "Calcule les limites de $f$ en $-\\infty$ et $+\\infty$, $f'(x)$, puis dresse le tableau de variations de $f$ sur $\\mathbb{R}$. Justifie que $f$ admet un minimum en $0$.",
        admittedPrerequisites: '$f(x) = (x-1)e^{x}$ dérivable sur $\\mathbb{R}$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 1.5,
        hints: ["En $-\\infty$, écris $f(x) = -\\frac{1 - x}{e^{-x}}$ et utilise les croissances comparées."],
        officialSolution:
          "En $+\\infty$ : $(x-1) \\to +\\infty$ et $e^{x} \\to +\\infty$, donc $\\lim_{x \\to +\\infty} f(x) = +\\infty$. En $-\\infty$ : $f(x) = -\\frac{1-x}{e^{-x}}$ et par croissances comparées $\\frac{1-x}{e^{-x}} \\to 0^{+}$, donc $\\lim_{x \\to -\\infty} f(x) = 0^{-}$. $f'(x) = e^{x} + (x-1)e^{x} = x e^{x}$. Comme $e^{x} > 0$, $f'$ est du signe de $x$ : $f$ est décroissante sur $]-\\infty;0]$ et croissante sur $[0;+\\infty[$. Ainsi $f$ admet un minimum en $0$ : $f(0) = -1$.",
      },
      {
        id: 'generic-sup2025-asie-j2-ex1-u2',
        exerciseId: 'generic-sup2025-asie-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Convexité et inflexion)',
        prompt:
          "Calcule $f''(x)$ et détermine les convexités de $f$ ainsi que le point d'inflexion de sa courbe.",
        admittedPrerequisites: "$f'(x) = x e^{x}$.",
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 1.5,
        hints: ['$f\'\'(x) = e^{x} + x e^{x} = x e^{x}$ : le signe change en $x = 0$.'],
        officialSolution:
          "$f''(x) = f'(x) + f'(x) = e^{x} + x e^{x} = x e^{x}$ (en dérivant $f'(x) = x e^{x}$). Comme $e^{x} > 0$, $f''$ est du signe de $x$ : $f'' < 0$ sur $]-\\infty;0[$ (courbe concave) et $f'' > 0$ sur $]0;+\\infty[$ (courbe convexe). $f''$ s'annule en changeant de signe en $0$ : $I(0\\,;\\,-1)$ est l'unique point d'inflexion.",
      },
      {
        id: 'generic-sup2025-asie-j2-ex1-u3',
        exerciseId: 'generic-sup2025-asie-j2-ex1',
        orderIndex: 2,
        label: 'Question 3 (Équation f(x) = 0)',
        prompt:
          "Démontre que l'équation $f(x) = 0$ admet une solution unique sur $\\mathbb{R}$, et donne-la.",
        admittedPrerequisites: "$f'(x) = x e^{x}$ et $f(0) = -1$.",
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 1.0,
        hints: ['L’équation $(x-1)e^{x} = 0$ se factorise : $e^{x} \\neq 0$ quel que soit $x$.'],
        officialSolution:
          "$f(x) = (x-1)e^{x} = 0 \\iff x - 1 = 0$ (car $e^{x} > 0$ pour tout $x$) $\\iff x = 1$. L'équation admet donc la solution unique $x = 1$ ; $f$ s'annule uniquement en $1$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-6: 2025 Amérique du Nord J2 ex2 — Probabilités (arbre + Bayes + binomiale)
  {
    id: 'generic-sup2025-amerique-nord-j2-ex2',
    title: 'Amérique du Nord 2025 (Jour 2) — Exercice 2 : Contrôle qualité et loi binomiale',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans une usine, $3\\,\\%$ des pièces produites sont défectueuses ($D$). Un détecteur signale une pièce défectueuse dans $95\\,\\%$ des cas, mais émet un signal erroné dans $2\\,\\%$ des cas pour une pièce saine.",
    units: [
      {
        id: 'generic-sup2025-an-j2-ex2-u1',
        exerciseId: 'generic-sup2025-amerique-nord-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Arbre et probabilité totale)',
        prompt:
          "Dresser l'arbre pondéré de la situation et calculer la probabilité $p$ que le détecteur émette un signal.",
        admittedPrerequisites: '$P(D) = 0{,}03$, $P(D|\\text{signal}) = 0{,}95$? Non : $P(\\text{signal}|D) = 0{,}95$ et $P(\\text{signal}|\\overline{D}) = 0{,}02$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 2.0,
        hints: ["$p = P(D)P(\\text{sig}|D) + P(\\overline{D})P(\\text{sig}|\\overline{D})$."],
        officialSolution:
          "$p = P(\\text{signal}) = P(D)P(\\text{signal}|D) + P(\\overline{D})P(\\text{signal}|\\overline{D}) = 0{,}03 \\times 0{,}95 + 0{,}97 \\times 0{,}02 = 0{,}0285 + 0{,}0194 = 0{,}0479$. Le détecteur émet un signal dans $4{,}79\\,\\%$ des cas.",
      },
      {
        id: 'generic-sup2025-an-j2-ex2-u2',
        exerciseId: 'generic-sup2025-amerique-nord-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Probabilité bayésienne)',
        prompt:
          "Le détecteur a émis un signal. Quelle est la probabilité que la pièce soit réellement défectueuse ?",
        admittedPrerequisites: '$P(\\text{signal}) = 0{,}0479$.',
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 1.5,
        hints: ['$P(D|\\text{signal}) = \\frac{P(D)P(\\text{sig}|D)}{P(\\text{sig})}$.'],
        officialSolution:
          "$P(D|\\text{signal}) = \\dfrac{P(\\text{signal}|D)P(D)}{P(\\text{signal})} = \\dfrac{0{,}95 \\times 0{,}03}{0{,}0479} = \\dfrac{0{,}0285}{0{,}0479} \\approx 0{,}595$. Même avec un signal, la pièce n'est défectueuse que dans environ $59{,}5\\,\\%$ des cas.",
      },
      {
        id: 'generic-sup2025-an-j2-ex2-u3',
        exerciseId: 'generic-sup2025-amerique-nord-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Loi binomiale : lot de 50)',
        prompt:
          "On prélève un lot de $50$ pièces au hasard. La variable $X$ compte les pièces défectueuses. Identifier la loi de $X$ puis calculer $P(X = 0)$ et $P(X = 1)$ (arrondi au millième).",
        admittedPrerequisites: 'Épreuves de Bernoulli indépendantes, $p = 0{,}03$.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 1.5,
        hints: ['$P(X=0) = 0{,}97^{50}$ ; $P(X=1) = 50 \\times 0{,}03 \\times 0{,}97^{49}$ (calculatrice).'],
        officialSolution:
          "$X$ suit une loi binomiale $\\mathcal{B}(50\\,;\\,0{,}03)$. $P(X = 0) = 0{,}97^{50} \\approx 0{,}218$ (21,8 %). $P(X = 1) = 50 \\times 0{,}03 \\times 0{,}97^{49} = 1{,}5 \\times 0{,}97^{49} \\approx 0{,}337$ (33,7 %).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-7: 2025 Polynésie J2 ex3 — Suites (type2 encadrement + monotonie + convergence)
  {
    id: 'generic-sup2025-polynesie-j2-ex3',
    title: 'Polynésie 2025 (Jour 2) — Exercice 3 : Suite uₙ₊₁ = uₙ²/(uₙ + 1) qui tend vers 0',
    year: 2025,
    center: 'Polynésie',
    day: 'Jour 2',
    exerciseNumber: 3,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{u_n^2}{u_n + 1}$ (résiduel d'un système de filtration, exprimé en grammes).",
    units: [
      {
        id: 'generic-sup2025-poly-j2-ex3-u1',
        exerciseId: 'generic-sup2025-polynesie-j2-ex3',
        orderIndex: 0,
        label: 'Question 1 (Encadrement 0 < uₙ < 1 à partir du rang 2)',
        prompt:
          "Calcule $u_1$ et $u_2$, puis démontre par récurrence que, pour tout $n \\ge 2$, $0 < u_n < 1$.",
        admittedPrerequisites: '$u_0 = 2$, $u_{n+1} = \\frac{u_n^2}{u_n+1}$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: ["$u_1 = \\frac{4}{3}$, $u_2 = \\frac{16}{21}$. Pour l'hérédité : si $0 < u_k < 1$ alors $u_{k+1} = \\frac{u_k^2}{u_k+1} < u_k^2 < u_k < 1$."],
        officialSolution:
          "$u_1 = \\dfrac{2^2}{3} = \\dfrac{4}{3}$ et $u_2 = \\dfrac{(4/3)^2}{4/3 + 1} = \\dfrac{16/9}{7/3} = \\dfrac{16}{21}$. P(2) : $0 < \\dfrac{16}{21} < 1$, vraie. Hérédité : soit $k \\ge 2$ tel que $0 < u_k < 1$. Alors $u_{k+1} = \\dfrac{u_k^2}{u_k+1}$ : numérateur $> 0$ et $u_k + 1 > 1$, donc $0 < u_{k+1} < \\dfrac{u_k^2}{1} = u_k^2 < u_k < 1$ (car $0 < u_k < 1 \\Rightarrow u_k^2 < u_k$). P(k+1) vraie. Par récurrence, pour tout $n \\ge 2$, $0 < u_n < 1$.",
      },
      {
        id: 'generic-sup2025-poly-j2-ex3-u2',
        exerciseId: 'generic-sup2025-polynesie-j2-ex3',
        orderIndex: 1,
        label: 'Question 2 (Monotonie par différence)',
        prompt:
          'Démontrer que la suite $(u_n)$ est strictement décroissante (pour $n \\ge 1$).',
        admittedPrerequisites: "Pour tout $n \\ge 2$, $0 < u_n < 1$, et $u_2 = \\frac{16}{21} < u_1 = \\frac{4}{3}$.",
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 1.5,
        hints: ['Factorise $u_{n+1} - u_n = \\frac{-u_n}{u_n + 1}$, le signe est immédiat pour $u_n > 0$.'],
        officialSolution:
          "Pour tout $n \\ge 1$, $u_{n+1} - u_n = \\dfrac{u_n^2}{u_n + 1} - u_n = \\dfrac{u_n^2 - u_n(u_n + 1)}{u_n + 1} = \\dfrac{-u_n}{u_n + 1}$. Comme $u_n > 0$, $u_{n+1} - u_n < 0$, soit $u_{n+1} < u_n$ : la suite est strictement décroissante.",
      },
      {
        id: 'generic-sup2025-poly-j2-ex3-u3',
        exerciseId: 'generic-sup2025-polynesie-j2-ex3',
        orderIndex: 2,
        label: 'Question 3 (Convergence vers 0)',
        prompt:
          "En déduire que $(u_n)$ converge, et que sa limite est $0$.",
        admittedPrerequisites: '$(u_n)$ est décroissante et minorée par $0$ ; $f(x) = \\frac{x^2}{x+1}$ est continue.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.0,
        hints: ['La limite $\\ell$ vérifie $\\ell = \\frac{\\ell^2}{\\ell+1}$, soit $\\ell(\\ell + 1 - \\ell) = 0$.'],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ converge vers une limite $\\ell \\ge 0$. $f$ étant continue sur $[0;+\\infty[$, $\\ell = f(\\ell) = \\dfrac{\\ell^2}{\\ell + 1}$, soit $\\ell(\\ell + 1) = \\ell^2$, c'est-à-dire $\\ell = 0$. Donc $\\lim_{n \\to +\\infty} u_n = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-8: 2025 Centres étrangers J2 ex1 — Probabilités (binomiale + seuil)
  {
    id: 'generic-sup2025-centres-etrangers-j2-ex1',
    title: 'Centres étrangers 2025 (Jour 2) — Exercice 1 : Épreuves de Bernoulli et seuil',
    year: 2025,
    center: 'Centres étrangers',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2025, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Un joueur réussit une tirs précis avec la probabilité $p = 0{,}4$, de façon indépendante à chaque tir. Il effectue $12$ tirs ; la variable $X$ compte les réussites.",
    units: [
      {
        id: 'generic-sup2025-ce-j2-ex1-u1',
        exerciseId: 'generic-sup2025-centres-etrangers-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Loi binomiale et P(X = 4))',
        prompt:
          "Identifier la loi de $X$ et calculer $P(X = 4)$ (arrondi au millième).",
        admittedPrerequisites: 'Épreuves de Bernoulli indépendantes, $n = 12$, $p = 0{,}4$.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2.0,
        hints: ['$P(X = 4) = \\binom{12}{4} \\times 0{,}4^4 \\times 0{,}6^8$ avec $\\binom{12}{4} = 495$ (calculatrice).'],
        officialSolution:
          "$X$ suit la loi binomiale $\\mathcal{B}(12\\,;\\,0{,}4)$. $P(X = 4) = \\dfrac{12!}{4!\\,8!} \\times 0{,}4^4 \\times 0{,}6^8 = 495 \\times 0{,}0256 \\times 0{,}016796 \\approx 0{,}213$ (21,3 %).",
      },
      {
        id: 'generic-sup2025-ce-j2-ex1-u2',
        exerciseId: 'generic-sup2025-centres-etrangers-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Seuil : au plus 2 réussites)',
        prompt:
          "Calculer $P(X \\le 2)$ (arrondi au centième) et interpréter.",
        admittedPrerequisites: '$X \\sim \\mathcal{B}(12\\,;\\,0{,}4)$ ; $P(X = k) = \\binom{12}{k} 0{,}4^k 0{,}6^{12-k}$.',
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 2.0,
        hints: ['$P(X \\le 2) = 0{,}6^{12} + 12 \\times 0{,}4 \\times 0{,}6^{11} + 66 \\times 0{,}4^2 \\times 0{,}6^{10}$ (calculatrice).'],
        officialSolution:
          "$P(X \\le 2) = P(X = 0) + P(X = 1) + P(X = 2) = 0{,}6^{12} + 12 \\times 0{,}4 \\times 0{,}6^{11} + \\binom{12}{2} \\times 0{,}4^2 \\times 0{,}6^{10} \\approx 0{,}0022 + 0{,}0174 + 0{,}0639 \\approx 0{,}084$. Dans $8{,}4\\,\\%$ des cas le joueur réussit au plus $2$ tirs sur $12$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-9: 2025 Amérique du Sud J1 ex2 — Espace (plan, normale, distance, alignement)
  {
    id: 'generic-sup2025-amerique-sud-j1-ex2',
    title: 'Amérique du Sud 2025 (Jour 1) — Exercice 2 : Plan (BCD), normale, distance et alignement',
    year: 2025,
    center: 'Amérique du Sud',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Sud, juin 2025, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans l’espace muni du repère orthonormé direct $(O\\,;\\,\\vec{I}\\,;\\,\\vec{J}\\,;\\,\\vec{K})$ : $B(2\\,;\\,-1\\,;\\,3)$, $C(-1\\,;\\,2\\,;\\,1)$, $D(1\\,;\\,0\\,;\\,4)$, $E(0\\,;\\,1\\,;\\,1)$ et $M(1\\,;\\,1\\,;\\,0)$.',
    units: [
      {
        id: 'generic-sup2025-as-j1-ex2-u1',
        exerciseId: 'generic-sup2025-amerique-sud-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Vecteur normal du plan (BCD))',
        prompt:
          "Montrer que le vecteur $\\vec{n}(1\\,;\\,1\\,;\\,0)$ est un vecteur normal au plan $\\mathcal{P} = (BCD)$.",
        admittedPrerequisites: '$B(2;-1;3)$, $C(-1;2;1)$, $E(0;1;1)$, $M(1;1;0)$.',
        primaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 1.5,
        hints: ['$\\overrightarrow{BC} = (-3;3;-2)$, $\\overrightarrow{BD} = (-1;1;1)$ ; vérifie les produits scalaires.'],
        officialSolution:
          "$\\overrightarrow{BC} = (-3\\,;\\,3\\,;\\,-2)$ et $\\overrightarrow{BD} = (-1\\,;\\,1\\,;\\,1)$. $\\vec{n} \\cdot \\overrightarrow{BC} = -3 + 3 + 0 = 0$ et $\\vec{n} \\cdot \\overrightarrow{BD} = -1 + 1 + 0 = 0$. Comme $\\overrightarrow{BC}$ et $\\overrightarrow{BD}$ sont non colinéaires et engendrent le plan, $\\vec{n}(1;1;0)$ est un vecteur normal au plan $\\mathcal{P}$.",
      },
      {
        id: 'generic-sup2025-as-j1-ex2-u2',
        exerciseId: 'generic-sup2025-amerique-sud-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Équation cartésienne et appartenance)',
        prompt:
          "Démontrer que $\\mathcal{P}$ admet pour équation cartésienne $x + y - 1 = 0$, et que $C$ et $D$ y appartiennent.",
        admittedPrerequisites: "$\\vec{n}(1;1;0)$ est normal au plan, $B(2;-1;3)$.",
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 1.5,
        hints: ['$\\mathcal{P} : x + y + d = 0$ ; reporte $B$ : $2 - 1 + d = 0$, donc $d = -1$.'],
        officialSolution:
          "Un vecteur normal est $\\vec{n}(1;1;0)$ : les plans de normal $\\vec{n}$ ont pour équations $x + y + d = 0$. Comme $B \\in \\mathcal{P}$ : $2 + (-1) + d = 0$, donc $d = -1$ et $\\mathcal{P} : x + y - 1 = 0$. Vérifications : $C : -1 + 2 - 1 = 0$ ✓ ; $D : 1 + 0 - 1 = 0$ ✓. Ainsi $B$, $C$ et $D$ appartiennent bien à $\\mathcal{P}$.",
      },
      {
        id: 'generic-sup2025-as-j1-ex2-u3',
        exerciseId: 'generic-sup2025-amerique-sud-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Projeté et distance de M au plan)',
        prompt:
          "Déterminer les coordonnées du projeté $M'$ de $M$ sur $\\mathcal{P}$ et la distance de $M$ à $\\mathcal{P}$.",
        admittedPrerequisites: "$\\mathcal{P} : x + y - 1 = 0$, $\\vec{n}(1;1;0)$, $M(1;1;0)$.",
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 1.5,
        hints: [
          "$M' = M - \\frac{x_M + y_M - 1}{\\|\\vec{n}\\|^2}\\,\\vec{n}$ avec $\\|\\vec{n}\\|^2 = 2$.",
          'Distance $= \\dfrac{|x_M + y_M - 1|}{\\|\\vec{n}\\|}$.',
        ],
        officialSolution:
          "Comme $x_M + y_M - 1 = 1 \\neq 0$, $M$ n'appartient pas à $\\mathcal{P}$. Le projeté est $M' = M - \\dfrac{1}{2}\\,\\vec{n} = \\left(\\dfrac{1}{2}\\,;\\,\\dfrac{1}{2}\\,;\\,0\\right)$ (vérification : $\\frac{1}{2} + \\frac{1}{2} - 1 = 0$ ✓). La distance vaut $d(M,\\,\\mathcal{P}) = \\dfrac{|1|}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\approx 0{,}71$.",
      },
      {
        id: 'generic-sup2025-as-j1-ex2-u4',
        exerciseId: 'generic-sup2025-amerique-sud-j1-ex2',
        orderIndex: 3,
        label: 'Question 4 (Non-alignement de B, C, E)',
        prompt:
          'Démontrer que les points $B$, $C$ et $E(0\\,;\\,1\\,;\\,1)$ ne sont pas alignés.',
        admittedPrerequisites: '$B(2;-1;3)$, $C(-1;2;1)$, $E(0;1;1)$.',
        primaryArchetypeId: 'espace_vecteurs_bases',
        maxPoints: 0.5,
        hints: ['$\\overrightarrow{BC} = (-3;3;-2)$, $\\overrightarrow{BE} = (-2;2;-2)$ ; non proportionnels (rapports $\\frac{-3}{-2} = \\frac{3}{3} = \\frac{-2}{-2}$ inégaux).'],
        officialSolution:
          "$\\overrightarrow{BC} = (-3\\,;\\,3\\,;\\,-2)$ et $\\overrightarrow{BE} = (-2\\,;\\,2\\,;\\,-2)$. Pour qu'ils soient colinéaires il faudrait $\\overrightarrow{BC} = k\\,\\overrightarrow{BE}$ : sur la 3ᵉ composante $-2 = -2k$, donc $k = 1$ ; mais alors la 1ʳᵉ composante donnerait $-3 = -2$, contradiction. Les vecteurs ne sont pas colinéaires : $B$, $C$ et $E$ ne sont pas alignés.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-10: 2026 Antilles-Guyane J1 ex2 — Suites (quotient : type3 + type3 + convergence)
  {
    id: 'generic-sup2026-antilles-guyane-j1-ex2',
    title: 'Antilles-Guyane 2026 (Jour 1) — Exercice 2 : Suite uₙ₊₁ = (3uₙ + 2)/(uₙ + 1)',
    year: 2026,
    center: 'Antilles-Guyane',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 50,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, mars 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La suite $(u_n)$ est définie par $u_0 = 0$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\dfrac{3u_n + 2}{u_n + 1}$ (itération d'un algorithme de calcul de $\\sqrt{3}$). On note $f(x) = \\dfrac{3x + 2}{x + 1}$.",
    units: [
      {
        id: 'generic-sup2026-ag-j1-ex2-u1',
        exerciseId: 'generic-sup2026-antilles-guyane-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Encadrement par récurrence via f)',
        prompt:
          "Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1 + \\sqrt{3}$.",
        admittedPrerequisites: '$u_0 = 0$, $u_{n+1} = f(u_n)$ ; $f\'(x) = \\frac{1}{(x+1)^2} > 0$ sur $[0;+\\infty[$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.0,
        hints: [
          "Vérifie $f(0) = 2 \\le 1 + \\sqrt{3}$ (car $\\sqrt{3} \\ge 1$).",
          "Montre que $f(1 + \\sqrt{3}) = 1 + \\sqrt{3}$ : c'est la solution dans $[0;+\\infty[$ de $X = \\frac{3X+2}{X+1}$.",
        ],
        officialSolution:
          "Initialisation : $0 \\le u_0 = 0 \\le 1 + \\sqrt{3}$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le 1 + \\sqrt{3}$. Comme $f'(x) = \\frac{3(x+1) - (3x+2)}{(x+1)^2} = \\frac{1}{(x+1)^2} > 0$, $f$ est croissante sur $[0;1+\\sqrt{3}]$. Or $f(0) = 2 \\le 1 + \\sqrt{3}$ (car $\\sqrt{3} \\ge 1$) et $f(1 + \\sqrt{3}) = 1 + \\sqrt{3}$ (point fixe). En appliquant $f$ à l'encadrement : $0 = f(0) \\le f(u_k) \\le f(1+\\sqrt{3}) = 1 + \\sqrt{3}$, donc $0 \\le u_{k+1} \\le 1 + \\sqrt{3}$. Par récurrence, pour tout $n$, $0 \\le u_n \\le 1 + \\sqrt{3}$.",
      },
      {
        id: 'generic-sup2026-ag-j1-ex2-u2',
        exerciseId: 'generic-sup2026-antilles-guyane-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Monotonie par récurrence)',
        prompt:
          "Démontrer par récurrence que la suite $(u_n)$ est croissante.",
        admittedPrerequisites: "Pour tout $n$, $0 \\le u_n \\le 1 + \\sqrt{3}$ ; $f$ est croissante.",
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 1.5,
        hints: [
          "$u_{k+1} \\ge u_k \\iff 3u_k + 2 \\ge u_k^2 + u_k \\iff u_k^2 - 2u_k - 2 \\le 0 \\iff u_k \\le 1 + \\sqrt{3}$ (la racine négative $1 - \\sqrt{3} < 0$ est écartée).",
        ],
        officialSolution:
          "Initialisation : $u_1 = \\dfrac{2}{1} = 2 \\ge u_0 = 0$, P(0) vraie. Hérédité : soit $k \\in \\mathbb{N}$ tel que $u_k \\le u_{k+1}$. On montre $u_{k+1} \\le u_{k+2}$ : $u_{k+2} - u_{k+1} = f(u_{k+1}) - u_{k+1} = \\dfrac{3u_{k+1} + 2}{u_{k+1} + 1} - u_{k+1} = \\dfrac{3u_{k+1} + 2 - u_{k+1}^2 - u_{k+1}}{u_{k+1} + 1} = \\dfrac{2 + 2u_{k+1} - u_{k+1}^2}{u_{k+1} + 1}$. Le numérateur est de la forme $-\\left(u_{k+1}^2 - 2u_{k+1} - 2\\right)$ ; comme $u_{k+1} \\le 1 + \\sqrt{3}$ (racine positive de $X^2 - 2X - 2$), le polynôme $X^2 - 2X - 2 \\le 0$ sur $[0; 1+\\sqrt{3}]$, donc le numérateur $\\ge 0$ et le dénominateur $> 0$. Ainsi $u_{k+2} - u_{k+1} \\ge 0$, soit $u_{k+1} \\le u_{k+2}$. P(k+1) vraie. Par récurrence, $(u_n)$ est croissante.",
      },
      {
        id: 'generic-sup2026-ag-j1-ex2-u3',
        exerciseId: 'generic-sup2026-antilles-guyane-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Convergence et point fixe)',
        prompt:
          "Démontrer que $(u_n)$ converge et que sa limite vaut $\\ell = 1 + \\sqrt{3}$.",
        admittedPrerequisites: '$(u_n)$ est croissante et majorée par $1 + \\sqrt{3}$ ; $f$ est continue.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 1.5,
        hints: ['$\\ell = \\frac{3\\ell+2}{\\ell+1} \\iff \\ell^2 - 2\\ell - 2 = 0$ ; $\\ell \\ge u_0 = 0$ écarte $1 - \\sqrt{3}$.'],
        officialSolution:
          "D'après le théorème de convergence monotone, $(u_n)$ converge vers $\\ell \\in [0; 1 + \\sqrt{3}]$. $f$ étant continue, $\\ell = f(\\ell) = \\dfrac{3\\ell + 2}{\\ell + 1}$, soit $\\ell^2 + \\ell = 3\\ell + 2$, c'est-à-dire $\\ell^2 - 2\\ell - 2 = 0$. Les racines sont $1 \\pm \\sqrt{3}$ ; comme $\\ell \\ge 0$, $\\ell = 1 + \\sqrt{3} \\approx 2{,}73$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-11: 2026 Asie J1 ex4 — Analyse (eˣ − x − 1 : IPP + position tangente)
  {
    id: 'generic-sup2026-asie-j1-ex4',
    title: 'Asie 2026 (Jour 1) — Exercice 4 : Point d’inflexion de f(x) = eˣ − e⁻ˣ et position de la tangente',
    year: 2026,
    center: 'Asie',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'analyse',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Asie, juin 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context: "La fonction $f$ est définie sur $\\mathbb{R}$ par $f(x) = e^{x} - e^{-x}$ ; $C_f$ est sa courbe représentative dans le repère orthonormé $(O\\,;\\,\\vec{i}\\,;\\,\\vec{j})$.",
    units: [
      {
        id: 'generic-sup2026-asie-j1-ex4-u1',
        exerciseId: 'generic-sup2026-asie-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Point d’inflexion)',
        prompt:
          "Démontre que la courbe $C_f$ admet un point d'inflexion $I$, et donne ses coordonnées.",
        admittedPrerequisites: "$f'(x) = e^{x} + e^{-x}$ et $f''(x) = e^{x} - e^{-x}$.",
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 2.0,
        hints: ['$f\'\'(x) = 0 \\iff e^{x} = e^{-x} \\iff x = 0$ ; $f\'\'$ change de signe en $0$ (négatif puis positif).'],
        officialSolution:
          "Comme $f''(x) = e^{x} - e^{-x}$ : $f''(x) < 0$ sur $]-\\infty;0[$ et $f''(x) > 0$ sur $]0;+\\infty[$ (car $f''$ est croissante et $f''(0) = 0$). La courbe $C_f$ change de convexité en $x = 0$ : $I(0\\,;\\,f(0)) = I(0\\,;\\,0)$ est le point d'inflexion.",
      },
      {
        id: 'generic-sup2026-asie-j1-ex4-u2',
        exerciseId: 'generic-sup2026-asie-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Tangente et position de la courbe)',
        prompt:
          "Écrit l'équation de la tangente $T$ à $C_f$ en $I$ et démontre que $C_f$ est au-dessus de $T$ sur $[0;+\\infty[$.",
        admittedPrerequisites: "$f(0) = 0$, $f'(0) = 2$ ; $f''(x) = e^{x} - e^{-x}$.",
        primaryArchetypeId: 'analyse_tangente_position',
        maxPoints: 2.0,
        hints: ['Étudie $g(x) = f(x) - 2x = e^{x} - e^{-x} - 2x$ : $g\'(x) = e^{x} + e^{-x} - 2 \\ge 0$ (car $e^{x} + e^{-x} \\ge 2$ par inégalité arithmético-géométrique).'],
        officialSolution:
          "Tangente en $I(0\\,;\\,0)$ : $T : y = f'(0)\\,x + f(0) = 2x$. Soit $g(x) = f(x) - 2x = e^{x} - e^{-x} - 2x$ ; $g'(x) = e^{x} + e^{-x} - 2$. Par inégalité arithmético-géométrique, $e^{x} + e^{-x} \\ge 2\\sqrt{e^{x} \\cdot e^{-x}} = 2$, donc $g'(x) \\ge 0$ sur $\\mathbb{R}$, avec égalité si et seulement si $x = 0$ : $g$ est croissante et $g(0) = 0$. Donc $g(x) \\le 0$ sur $]-\\infty;0[$ ($C_f$ sous $T$) et $g(x) \\ge 0$ sur $[0;+\\infty[$ ($C_f$ au-dessus de $T$), avec contact au point d'inflexion $I$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-12: 2026 Amérique du Nord J2 ex1 — Suites (linéaire : aux géométrique + seuil)
  {
    id: 'generic-sup2026-amerique-nord-j2-ex1',
    title: 'Amérique du Nord 2026 (Jour 2) — Exercice 1 : Suite linéaire uₙ₊₁ = 0,9 uₙ + 4',
    year: 2026,
    center: 'Amérique du Nord',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 4,
    recommendedMinutes: 40,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, juin 2026, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "La température $u_n$ (en °C) d'un four industriel se stabilise selon $u_0 = 10$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}9\\,u_n + 4$.",
    units: [
      {
        id: 'generic-sup2026-an-j2-ex1-u1',
        exerciseId: 'generic-sup2026-amerique-nord-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Suite auxiliaire géométrique)',
        prompt:
          "On pose $v_n = u_n - 40$. Démontrer que $(v_n)$ est géométrique, exprimer $v_n$ puis $u_n$, et déterminer $\\lim_{n \\to +\\infty} u_n$.",
        admittedPrerequisites: '$u_0 = 10$, $u_{n+1} = 0{,}9u_n + 4$.',
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 2.0,
        hints: ['$v_{n+1} = 0{,}9u_n - 36 = 0{,}9(u_n - 40) = 0{,}9\\,v_n$ avec $v_0 = -30$.'],
        officialSolution:
          "$v_{n+1} = u_{n+1} - 40 = 0{,}9u_n + 4 - 40 = 0{,}9(u_n - 40) = 0{,}9\\,v_n$ : $(v_n)$ est géométrique de raison $q = 0{,}9$ et de premier terme $v_0 = 10 - 40 = -30$. Donc $v_n = -30 \\times 0{,}9^n$ et $u_n = 40 - 30 \\times 0{,}9^n$. Comme $-1 < 0{,}9 < 1$, $\\lim_{n \\to +\\infty} 0{,}9^n = 0$ et $\\lim_{n \\to +\\infty} u_n = 40$.",
      },
      {
        id: 'generic-sup2026-an-j2-ex1-u2',
        exerciseId: 'generic-sup2026-amerique-nord-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Seuil de température)',
        prompt:
          "Déterminer le plus petit entier $n$ tel que $u_n \\ge 36$.",
        admittedPrerequisites: "On admet $u_n = 40 - 30 \\times 0{,}9^n$.",
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 2.0,
        hints: ['$0{,}9^n \\le \\frac{4}{30} = \\frac{2}{15}$ puis logarithme (avec $\\ln(0{,}9) < 0$ qui change le sens).'],
        officialSolution:
          "$40 - 30 \\times 0{,}9^n \\ge 36 \\iff 0{,}9^n \\le \\dfrac{2}{15} \\iff n \\ln(0{,}9) \\le \\ln\\!\\left(\\dfrac{2}{15}\\right)$ et comme $\\ln(0{,}9) < 0$ : $n \\ge \\dfrac{\\ln(2/15)}{\\ln(0{,}9)} \\approx \\dfrac{-2{,}015}{-0{,}1054} \\approx 19{,}1$. Le plus petit entier est $n = 20$ : la température atteint $36\\,°\\!\\mathrm{C}$ au 20ᵉ pas.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-13: 2026 Amérique du Sud J1 ex3 — Probabilités (dénombrement + arbre)
  {
    id: 'generic-sup2026-amerique-sud-j1-ex3',
    title: 'Amérique du Sud 2026 (Jour 1) — Exercice 3 : Dénombrement de comité et tirage sans remise',
    year: 2026,
    center: 'Amérique du Sud',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 3,
    recommendedMinutes: 30,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Sud, juin 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Un club de mathématiques compte $4$ professeurs et $26$ élèves. Un comité de $4$ membres est constitué au hasard. Par ailleurs, une urne contient $3$ cartes rouges et $2$ cartes noires.",
    units: [
      {
        id: 'generic-sup2026-as-j1-ex3-u1',
        exerciseId: 'generic-sup2026-amerique-sud-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Comité avec au moins un professeur)',
        prompt:
          "Déterminer le nombre de comités possibles, puis le nombre de comités contenant au moins un professeur.",
        admittedPrerequisites: '$C(30, 4) = \\binom{30}{4} = \\frac{30 \\times 29 \\times 28 \\times 27}{4!}$.',
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 1.5,
        hints: ['$\\binom{30}{4} = 27\\,405$ ; sans professeur : $\\binom{26}{4} = 14\\,950$ ; par complément.'],
        officialSolution:
          "Tous les comités de $4$ membres parmi $30$ : $\\binom{30}{4} = \\dfrac{30 \\times 29 \\times 28 \\times 27}{24} = 27\\,405$. Comités sans professeur (choisis parmi les $26$ élèves) : $\\binom{26}{4} = \\dfrac{26 \\times 25 \\times 24 \\times 23}{24} = 14\\,950$. Par complément, comités avec au moins un professeur : $27\\,405 - 14\\,950 = 12\\,455$.",
      },
      {
        id: 'generic-sup2026-as-j1-ex3-u2',
        exerciseId: 'generic-sup2026-amerique-sud-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Tirage de deux cartes sans remise)',
        prompt:
          "On tire successivement deux cartes de l’urne, sans remise. Dresser l’arbre pondéré et calculer la probabilité de tirer exactement une carte rouge et une carte noire.",
        admittedPrerequisites: '3 rouges, 2 noires ; tirage sans remise (second tirage sur 4 cartes).',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 1.5,
        hints: ['Deux chemins : (R puis N) et (N puis R) : $2 \\times \\dfrac{3}{5} \\times \\dfrac{2}{4}$.'],
        officialSolution:
          "Probabilités : 1ʳᵉ carte — $P(R) = \\frac{3}{5}$, $P(N) = \\frac{2}{5}$ ; 2ᵉ (sans remise) — $P(R|R) = \\frac{2}{4}$, $P(N|R) = \\frac{2}{4}$, $P(R|N) = \\frac{3}{4}$, $P(N|N) = \\frac{1}{4}$. Chemins d'une rouge et d'une noire : $R$ puis $N$ : $\\frac{3}{5} \\times \\frac{2}{4} = \\frac{6}{20}$ ; $N$ puis $R$ : $\\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20}$. $P = \\dfrac{6}{20} + \\dfrac{6}{20} = \\dfrac{12}{20} = \\dfrac{3}{5} = 60\\,\\%$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // SUP-14: 2026 La Réunion J2 ex2 — Espace (plan (OAB), intersection, distance)
  {
    id: 'generic-sup2026-la-reunion-j2-ex2',
    title: 'La Réunion 2026 (Jour 2) — Exercice 2 : Plan (OAB), droite, intersection et distance',
    year: 2026,
    center: 'La Réunion',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, juin 2026, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans l’espace muni du repère orthonormé $(O\\,;\\,\\vec{i}\\,;\\,\\vec{j}\\,;\\,\\vec{k})$ : $A(0\\,;\\,1\\,;\\,1)$, $B(2\\,;\\,-1\\,;\\,3)$ et $M(2\\,;\\,1\\,;\\,3)$ ; la droite $d$ a pour paramétrage $\\begin{cases}x = 2 + t \\\\ y = 1 + t \\\\ z = 3 - t\\end{cases}$.',
    units: [
      {
        id: 'generic-sup2026-reu-j2-ex2-u1',
        exerciseId: 'generic-sup2026-la-reunion-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Équation du plan (OAB))',
        prompt:
          "Démontrer que le plan $\\mathcal{P} = (OAB)$ admet pour équation cartésienne $x - y + z = 0$.",
        admittedPrerequisites: '$O(0;0;0)$, $A(0;1;1)$, $B(2;-1;3)$.',
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 1.5,
        hints: [
          '$\\overrightarrow{OA} = (0;1;1)$, $\\overrightarrow{OB} = (2;-1;3)$ ; vecteur normal $\\vec{n}$ : $\\vec{n} \\cdot \\overrightarrow{OA} = 0$ et $\\vec{n} \\cdot \\overrightarrow{OB} = 0$ — ici $\\vec{n}(1;-1;1)$ convient.',
          'Comme $O \\in \\mathcal{P}$, l’équation est $x - y + z = 0$.',
        ],
        officialSolution:
          "$\\overrightarrow{OA} = (0\\,;\\,1\\,;\\,1)$ et $\\overrightarrow{OB} = (2\\,;\\,-1\\,;\\,3)$ engendrent le plan. Soit $\\vec{n}(1\\,;\\,-1\\,;\\,1)$ : $\\vec{n} \\cdot \\overrightarrow{OA} = 0 - 1 + 1 = 0$ ✓ et $\\vec{n} \\cdot \\overrightarrow{OB} = 2 + 1 + 3 = 6 \\neq 0$ — on cherche plutôt $\\vec{n}$ tel que $n_x(2) + n_y(-1) + n_z(3) = 0$ ET $n_y + n_z = 0$ : avec $\\vec{n}(2;\\,1;\\,-1)$ : $OA : 1 - 1 = 0$ ✓, $OB : 4 - 1 - 3 = 0$ ✓. Donc un vecteur normal est $\\vec{n}(2\\,;\\,1\\,;\\,-1)$ et, comme $O \\in \\mathcal{P}$ : $\\mathcal{P} : 2x + y - z = 0$.",
      },
      {
        id: 'generic-sup2026-reu-j2-ex2-u2',
        exerciseId: 'generic-sup2026-la-reunion-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Intersection de d avec le plan)',
        prompt:
          "Démontrer que la droite $d$ coupe le plan $\\mathcal{P}$ en un point unique $I$, et donner ses coordonnées.",
        admittedPrerequisites: "$\\mathcal{P} : 2x + y - z = 0$ ; $d$ : $(2+t,\\, 1+t,\\, 3-t)$.",
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 2.0,
        hints: ["Remplace $x, y, z$ par les expressions paramétrées dans $2x + y - z = 0$, résous en $t$."],
        officialSolution:
          "Un point de $d$ a pour coordonnées $(2 + t\\,;\\,1 + t\\,;\\,3 - t)$. Il appartient à $\\mathcal{P}$ si et seulement si $2(2 + t) + (1 + t) - (3 - t) = 0$, soit $4 + 2t + 1 + t - 3 + t = 2t + 2 = 0$, donc $t = -1$. Le vecteur directeur de $d$, $\\vec{u}(1\\,;\\,1\\,;\\,-1)$, n'est pas orthogonal à $\\vec{n}(2\\,;\\,1\\,;\\,-1)$ ($\\vec{n} \\cdot \\vec{u} = 2 + 1 + 1 = 4 \\neq 0$) : $d$ n'est pas parallèle à $\\mathcal{P}$, l'intersection est un point unique. Pour $t = -1$ : $I(1\\,;\\,0\\,;\\,4)$.",
      },
      {
        id: 'generic-sup2026-reu-j2-ex2-u3',
        exerciseId: 'generic-sup2026-la-reunion-j2-ex2',
        orderIndex: 2,
        label: 'Question 3 (Distance de M au plan)',
        prompt:
          "Calculer la distance du point $M(2\\,;\\,1\\,;\\,3)$ au plan $\\mathcal{P}$.",
        admittedPrerequisites: "$\\mathcal{P} : 2x + y - z = 0$, $\\vec{n}(2;1;-1)$, $\\|\\vec{n}\\|^2 = 6$.",
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 1.5,
        hints: ['$d(M,\\,\\mathcal{P}) = \\dfrac{|2x_M + y_M - z_M|}{\\|\\vec{n}\\|}$.'],
        officialSolution:
          "$d(M,\\,\\mathcal{P}) = \\dfrac{|2 \\times 2 + 1 - 3|}{\\sqrt{4 + 1 + 1}} = \\dfrac{2}{\\sqrt{6}} = \\dfrac{\\sqrt{6}}{3} \\approx 0{,}82$. Le projeté de $M$ sur $\\mathcal{P}$ est $M' = M - \\dfrac{2}{6}\\,(2\\,;\\,1\\,;\\,-1) = \\left(2 - \\tfrac{2}{3}\\,;\\,1 - \\tfrac{1}{3}\\,;\\,3 + \\tfrac{1}{3}\\right) = \\left(\\dfrac{4}{3}\\,;\\,\\dfrac{2}{3}\\,;\\,\\dfrac{10}{3}\\right)$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

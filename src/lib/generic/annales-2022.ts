import type { Exercise } from '@/domain/types';

const CREATED = '2026-02-01T12:00:00.000Z';

/**
 * Annales officielles vérifiées Terminale Générale Spécialité Maths — Session 2022.
 * Sessions nationales écrites de mai 2022 (Métropole, Polynésie).
 * Filtrées pour exclure les anciens thèmes hors-programme (pas de loi normale, pas d'échantillonnage de l'ancien bac S).
 * 100 % conformes aux attendus du programme en vigueur jusqu'au Bac 2027.
 */
export const ANNALES_2022: readonly Exercise[] = [
  // 1. PROBABILITÉS — Métropole 11 mai 2022 Jour 1 (Arbre pondéré, Totales & Loi binomiale)
  {
    id: 'generic-2022-metropole-j1-ex1',
    title: 'Métropole Mai 2022 (Jour 1) — Exercice 1 : Arbre pondéré, probabilités totales et loi binomiale',
    year: 2022,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, mai 2022, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans une entreprise, $60\\,\\%$ des employés sont des techniciens ($T$) et les autres sont des cadres ($C$). On sait que $10\\,\\%$ des techniciens et $5\\,\\%$ des cadres parlent couramment anglais ($A$). On choisit un employé au hasard.',
    units: [
      {
        id: 'generic-2022-met-j1-ex1-u1',
        exerciseId: 'generic-2022-metropole-j1-ex1',
        orderIndex: 0,
        label: 'Partie A : Probabilités totales et conditionnement inversé',
        prompt:
          '1. Représenter la situation par un arbre pondéré.\n2. Démontrer que la probabilité que l\'employé choisi parle couramment anglais est $P(A) = 0{,}08$.\n3. Sachant que l\'employé parle couramment anglais, quelle est la probabilité que ce soit un cadre ? (arrondir au centième).',
        admittedPrerequisites: '$P(T) = 0{,}60$, $P(C) = 0{,}40$, $P_T(A) = 0{,}10$, $P_C(A) = 0{,}05$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 2.5,
        hints: [
          'Formule des probabilités totales avec la partition $\\{T, C\\}$ : $P(A) = P(T \\cap A) + P(C \\cap A)$.',
          'La probabilité cherchée en 3 est $P_A(C) = \\frac{P(C \\cap A)}{P(A)}$.',
        ],
        officialSolution:
          '1. L\'arbre pondéré comporte deux branches initiales $T$ ($0{,}60$) et $C$ ($0{,}40$). De $T$ partent $A$ ($0{,}10$) et $\\overline{A}$ ($0{,}90$). De $C$ partent $A$ ($0{,}05$) et $\\overline{A}$ ($0{,}95$).\n2. Les événements $T$ et $C$ forment une partition de l\'univers. D\'après la formule des probabilités totales :\n$P(A) = P(T \\cap A) + P(C \\cap A) = P(T) \\times P_T(A) + P(C) \\times P_C(A)$\n$P(A) = 0{,}60 \\times 0{,}10 + 0{,}40 \\times 0{,}05 = 0{,}06 + 0{,}02 = 0{,}08$.\n3. $P_A(C) = \\frac{P(C \\cap A)}{P(A)} = \\frac{0{,}02}{0{,}08} = \\frac{1}{4} = 0{,}25$.',
      },
      {
        id: 'generic-2022-met-j1-ex1-u2',
        exerciseId: 'generic-2022-metropole-j1-ex1',
        orderIndex: 1,
        label: 'Partie B : Loi binomiale et calcul de probabilités',
        prompt:
          'On choisit au hasard et de manière indépendante un groupe de $20$ employés. On note $X$ la variable aléatoire donnant le nombre d\'employés parlant couramment anglais.\n1. Justifier que $X$ suit une loi binomiale et préciser ses paramètres.\n2. Calculer la probabilité qu\'exactement $2$ employés parlent anglais (arrondir à $10^{-3}$).\n3. Calculer la probabilité qu\'au moins un employé parle anglais (arrondir à $10^{-3}$).',
        admittedPrerequisites: 'Groupe de $n = 20$ personnes indépendantes, probabilité $p = 0{,}08$.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2.5,
        hints: [
          'Justifie les 3 conditions : répétition de $n$ épreuves de Bernoulli identiques et indépendantes à 2 issues.',
          'Formule : $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$.',
          'Pour « au moins un », passe par l\'événement contraire : $P(X \\ge 1) = 1 - P(X = 0)$.',
        ],
        officialSolution:
          '1. Le choix des 20 employés est assimilé à un tirage avec remise (indépendance). On répète $n = 20$ épreuves de Bernoulli identiques et indépendantes de probabilité de succès $p = 0{,}08$. Ainsi, $X$ suit la loi binomiale $\\mathcal{B}(20 ; 0{,}08)$.\n2. $P(X = 2) = \\binom{20}{2} \\times 0{,}08^2 \\times (1 - 0{,}08)^{18} = 190 \\times 0{,}0064 \\times 0{,}92^{18} \\approx 0{,}271$.\n3. $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}92^{20} \\approx 1 - 0{,}1887 = 0{,}811$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2. SUITES — Métropole 12 mai 2022 Jour 2 (Récurrence Type 3 f(x) croissante + Théorème convergence monotone)
  {
    id: 'generic-2022-metropole-j2-ex2',
    title: 'Métropole Mai 2022 (Jour 2) — Exercice 2 : Suite récurrente uₙ₊₁ = √(2uₙ + 3) et convergence',
    year: 2022,
    center: 'Métropole',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, mai 2022, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\sqrt{2u_n + 3}$. On note $f$ la fonction définie sur $[0 ; +\\infty[$ par $f(x) = \\sqrt{2x + 3}$.',
    units: [
      {
        id: 'generic-2022-met-j2-ex2-u1',
        exerciseId: 'generic-2022-metropole-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Sens de variation de f et récurrence 0 ≤ uₙ ≤ uₙ₊₁ ≤ 3)',
        prompt:
          '1. Justifier que la fonction $f$ est strictement croissante sur $[0 ; +\\infty[$.\n2. Démontrer par récurrence que, pour tout entier naturel $n$, $0 \\le u_n \\le u_{n+1} \\le 3$.',
        admittedPrerequisites: '$u_0 = 1$, $u_1 = \\sqrt{5} \\approx 2{,}236$ et $u_{n+1} = f(u_n)$ avec $f(x) = \\sqrt{2x + 3}$.',
        primaryArchetypeId: 'suites_rec_type3',
        maxPoints: 2.5,
        hints: [
          'La fonction $x \\mapsto 2x + 3$ est strictement croissante sur $[0;+\\infty[$ et à valeurs positives, et la fonction racine carrée est strictement croissante sur $[0;+\\infty[$.',
          'Pour l\'hérédité, applique $f$ croissante à l\'inégalité $0 \\le u_k \\le u_{k+1} \\le 3$ et vérifie $f(3) = \\sqrt{9} = 3$.',
        ],
        officialSolution:
          '1. La fonction affine $x \\mapsto 2x + 3$ est strictement croissante sur $[0;+\\infty[$ car son coefficient directeur $2 > 0$, et pour $x \\ge 0$, $2x + 3 \\ge 3 > 0$. Comme la fonction racine carrée est strictement croissante sur $[0;+\\infty[$, par composition, $f$ est strictement croissante sur $[0 ; +\\infty[$.\n2. Soit $P(n)$ la propriété : $0 \\le u_n \\le u_{n+1} \\le 3$.\nInitialisation : $u_0 = 1$ et $u_1 = \\sqrt{2(1) + 3} = \\sqrt{5}$. On a bien $0 \\le 1 \\le \\sqrt{5} \\le 3$ car $5 \\le 9$. Donc $P(0)$ est vraie.\nHérédité : soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le u_{k+1} \\le 3$. Comme $f$ est croissante sur $[0;3]$, on a :\n$f(0) \\le f(u_k) \\le f(u_{k+1}) \\le f(3)$.\nOr $f(0) = \\sqrt{3} \\ge 0$, $f(u_k) = u_{k+1}$, $f(u_{k+1}) = u_{k+2}$ et $f(3) = \\sqrt{2(3) + 3} = \\sqrt{9} = 3$.\nOn en déduit $0 \\le u_{k+1} \\le u_{k+2} \\le 3$, ce qui prouve $P(k+1)$.\nConclusion : par récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le u_{n+1} \\le 3$.',
      },
      {
        id: 'generic-2022-met-j2-ex2-u2',
        exerciseId: 'generic-2022-metropole-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Théorème de convergence monotone et limite)',
        prompt:
          '1. Démontrer que la suite $(u_n)$ converge vers une limite réelle $\\ell$.\n2. Déterminer la valeur exacte de $\\ell$.',
        admittedPrerequisites: 'La suite $(u_n)$ est croissante et majorée par 3, avec $u_{n+1} = f(u_n)$ et $f$ continue sur $[0;+\\infty[$.',
        primaryArchetypeId: 'suites_conv_monotone',
        maxPoints: 2.5,
        hints: [
          'Cite le théorème de convergence monotone (croissante et majorée).',
          'La fonction $f$ étant continue, la limite $\\ell$ vérifie $f(\\ell) = \\ell$. Résous $\\sqrt{2\\ell + 3} = \\ell \\iff \\ell^2 - 2\\ell - 3 = 0$ avec $\\ell \\ge 0$.',
        ],
        officialSolution:
          '1. D\'après la question précédente, pour tout $n \\in \\mathbb{N}$, $u_n \\le u_{n+1}$ (la suite $(u_n)$ est croissante) et $u_n \\le 3$ (la suite est majorée par 3). D\'après le théorème de convergence monotone, toute suite croissante et majorée converge. Donc $(u_n)$ converge vers un réel $\\ell \\in [1 ; 3]$.\n2. Comme $u_{n+1} = f(u_n)$ et que $f$ est continue sur $[0 ; +\\infty[$, par passage à la limite : $\\ell = f(\\ell) \\iff \\ell = \\sqrt{2\\ell + 3}$.\nComme $\\ell \\ge 1 > 0$, cette équation équivaut à $\\ell^2 = 2\\ell + 3 \\iff \\ell^2 - 2\\ell - 3 = 0$.\nLe discriminant vaut $\\Delta = (-2)^2 - 4(1)(-3) = 4 + 12 = 16 = 4^2$.\nLes racines sont $\\ell_1 = \\frac{2 - 4}{2} = -1$ et $\\ell_2 = \\frac{2 + 4}{2} = 3$.\nPuisque $0 \\le u_n \\le 3$ pour tout $n$, $\\ell \\ge 0$. La solution négative est rejetée, d\'où $\\ell = 3$. La suite $(u_n)$ converge vers $3$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 3. ANALYSE — Polynésie Mai 2022 (Logarithme népérien, TVI & Tangente)
  {
    id: 'generic-2022-polynesie-mai-ex3',
    title: 'Polynésie Mai 2022 — Exercice 3 : Fonction logarithme, TVI et bijection',
    year: 2022,
    center: 'Polynésie',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, mai 2022)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la fonction $g$ définie sur $]0 ; +\\infty[$ par $g(x) = x^2 - 2\\ln(x)$. On note $\\mathcal{C}_g$ sa courbe représentative dans un repère orthonormé.',
    units: [
      {
        id: 'generic-2022-poly-mai-ex3-u1',
        exerciseId: 'generic-2022-polynesie-mai-ex3',
        orderIndex: 0,
        label: 'Question 1 (Limites et variations de g)',
        prompt:
          '1. Déterminer la limite de $g$ en $0$ puis en $+\\infty$.\n2. Démontrer que, pour tout $x > 0$, $g\'(x) = \\dfrac{2(x^2 - 1)}{x}$.\n3. En déduire le tableau de variations complet de $g$ sur $]0 ; +\\infty[$.',
        admittedPrerequisites: '$g(x) = x^2 - 2\\ln(x)$ pour tout $x \\in ]0 ; +\\infty[$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.5,
        hints: [
          'En $0$, $\\lim_{x \\to 0} x^2 = 0$ et $\\lim_{x \\to 0} \\ln(x) = -\\infty$.',
          'En $+\\infty$, factorise par $x^2$ : $g(x) = x^2\\left(1 - 2\\frac{\\ln(x)}{x^2}\\right)$ et utilise les croissances comparées.',
          'Pour la dérivée, calcule $(x^2)\' = 2x$ et $(2\\ln(x))\' = \\frac{2}{x}$, puis réduis au même dénominateur.',
        ],
        officialSolution:
          '1. En $0$ : $\\lim_{x \\to 0, x > 0} x^2 = 0$ et $\\lim_{x \\to 0, x > 0} \\ln(x) = -\\infty$, d\'où par somme $\\lim_{x \\to 0} g(x) = +\\infty$. La droite d\'équation $x = 0$ est asymptote verticale.\nEn $+\\infty$ : pour $x > 0$, $g(x) = x^2\\left(1 - 2\\frac{\\ln x}{x^2}\\right)$. Par croissances comparées, $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^2} = 0$, donc $\\lim_{x \\to +\\infty} \\left(1 - 2\\frac{\\ln x}{x^2}\\right) = 1$. Comme $\\lim_{x \\to +\\infty} x^2 = +\\infty$, par produit $\\lim_{x \\to +\\infty} g(x) = +\\infty$.\n2. Pour tout $x > 0$ : $g\'(x) = 2x - 2\\times \\frac{1}{x} = \\frac{2x^2 - 2}{x} = \\frac{2(x^2 - 1)}{x}$.\n3. Pour tout $x > 0$, $x > 0$ et $2 > 0$, donc $g\'(x)$ a le même signe que $x^2 - 1 = (x - 1)(x + 1)$. Sur $]0;+\\infty[$, $x + 1 > 0$, donc $g\'(x)$ a le signe de $x - 1$.\n$g\'(x) < 0$ sur $]0 ; 1[$ et $g\'(x) > 0$ sur $]1 ; +\\infty[$. $g$ est strictement décroissante sur $]0 ; 1]$ et strictement croissante sur $[1 ; +\\infty[$. Le minimum est $g(1) = 1^2 - 2\\ln(1) = 1$.',
      },
      {
        id: 'generic-2022-poly-mai-ex3-u2',
        exerciseId: 'generic-2022-polynesie-mai-ex3',
        orderIndex: 1,
        label: 'Question 2 (TVI et nombre de solutions de g(x) = 3)',
        prompt:
          '1. Démontrer que l\'équation $g(x) = 3$ admet exactement deux solutions sur $]0 ; +\\infty[$, notées $\\alpha$ et $\\beta$ avec $\\alpha < 1 < \\beta$.\n2. Donner un encadrement de $\\beta$ d\'amplitude $0{,}1$.',
        admittedPrerequisites: '$g$ est continue sur $]0;+\\infty[$, décroissante de $+\\infty$ à $1$ sur $]0;1]$, puis croissante de $1$ à $+\\infty$ sur $[1;+\\infty[$.',
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 2.5,
        hints: [
          'Applique le corollaire du TVI séparément sur $]0 ; 1]$ et sur $[1 ; +\\infty[$.',
          'Vérifie que $3 \\in ]1 ; +\\infty[$. Pour encadrer $\\beta$, calcule $g(2)$ et $g(3)$ par exemple.',
        ],
        officialSolution:
          '1. Sur $]0 ; 1]$, la fonction $g$ est continue, strictement décroissante, avec $\\lim_{x \\to 0} g(x) = +\\infty$ et $g(1) = 1$. Comme $3 \\in ]1 ; +\\infty[$, d\'après le corollaire du TVI, l\'équation $g(x) = 3$ admet une unique solution $\\alpha \\in ]0 ; 1]$.\nSur $[1 ; +\\infty[$, $g$ est continue, strictement croissante, avec $g(1) = 1$ et $\\lim_{x \\to +\\infty} g(x) = +\\infty$. Comme $3 \\in [1 ; +\\infty[$, d\'après le corollaire du TVI, l\'équation $g(x) = 3$ admet une unique solution $\\beta \\in [1 ; +\\infty[$.\nAu total, l\'équation $g(x) = 3$ possède exactement deux solutions distinctes $\\alpha$ et $\\beta$ sur $]0 ; +\\infty[$.\n2. $g(2) = 4 - 2\\ln(2) \\approx 4 - 1{,}386 = 2{,}614 < 3$.\n$g(2{,}5) = 6{,}25 - 2\\ln(2{,}5) \\approx 6{,}25 - 1{,}833 = 4{,}417 > 3$.\n$g(2{,}2) = 4{,}84 - 2\\ln(2{,}2) \\approx 4{,}84 - 1{,}577 = 3{,}263 > 3$.\n$g(2{,}1) = 4{,}41 - 2\\ln(2{,}1) \\approx 4{,}41 - 1{,}484 = 2{,}926 < 3$.\nOn en déduit l\'encadrement : $2{,}1 < \\beta < 2{,}2$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

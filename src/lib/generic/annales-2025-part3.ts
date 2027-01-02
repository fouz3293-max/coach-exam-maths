import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T21:00:00.000Z';

export const ANNALES_2025_PART3: readonly Exercise[] = [
  {
    id: 'generic-2025-metro-j2-ex1',
    title: 'Métropole 2025 (J2) — Exercice 1 : Centre multisports (Probas, Binomiale, Tchebychev)',
    year: 2025,
    center: 'Métropole',
    day: 'J2',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 18 juin 2025, Sujet 2)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Initiation au roller en deux séances : $P(A) = 0{,}6$, $P_A(B) = 0{,}3$, $P_{\\overline{A}}(B) = 0{,}4$. En Partie B, le temps d'attente total du week-end est $T = T_1 + T_2$ avec $T_1, T_2$ indépendantes, $E(T_1)=40$, $\\sigma(T_1)=10$, $E(T_2)=60$, $\\sigma(T_2)=16$.",
    units: [
      {
        id: 'generic-2025-mj2-ex1-u1',
        exerciseId: 'generic-2025-metro-j2-ex1',
        orderIndex: 0,
        label: 'Partie A : Probabilités totales, Bayes et loi binomiale',
        prompt:
          "1) Calculer $P(\\overline{A} \\cap \\overline{B})$ et montrer que $P(B) = 0{,}34$.\n2) Calculer $P_{\\overline{B}}(\\overline{A})$.\n3) Sur $100$ personnes ($p = 0{,}24$ de ne jamais chuter), calculer $P(X \\geqslant 20)$ et $E(X)$.",
        admittedPrerequisites: 'Arbre pondéré et loi binomiale $\\mathcal{B}(100; 0{,}24)$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 2.5,
        hints: [
          '$P_{\\overline{A}}(\\overline{B}) = 1 - 0{,}4 = 0{,}6$.',
        ],
        officialSolution:
          "1) $P(\\overline{A}\\cap\\overline{B}) = 0{,}4\\times 0{,}6 = 0{,}24$. $P(B) = 0{,}6\\times 0{,}3 + 0{,}4\\times 0{,}4 = 0{,}34$.\n2) $P_{\\overline{B}}(\\overline{A}) = \\frac{0{,}24}{0{,}66} = \\frac{4}{11} \\approx 0{,}364$.\n3) $P(X \\geqslant 20) \\approx 0{,}855$ et $E(X) = 24$.",
      },
      {
        id: 'generic-2025-mj2-ex1-u2',
        exerciseId: 'generic-2025-metro-j2-ex1',
        orderIndex: 1,
        label: 'Partie B : Somme T = T1 + T2 et Bienaymé-Tchebychev',
        prompt:
          "1) Déterminer $E(T)$ et montrer que $V(T) = 356$.\n2) À l'aide de l'inégalité de Bienaymé-Tchebychev, montrer que $P(60 < T < 140) > 0{,}77$.",
        admittedPrerequisites: '$V(T_i) = \\sigma(T_i)^2$ et indépendance de $T_1, T_2$.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 2.5,
        hints: [
          '$60 < T < 140 \\iff |T - 100| < 40$.',
        ],
        officialSolution:
          "1) $E(T) = 40 + 60 = 100\\text{ min}$. $V(T) = 10^2 + 16^2 = 100 + 256 = 356$.\n2) $P(|T - 100| \\geqslant 40) \\leqslant \\frac{356}{40^2} = \\frac{356}{1600} = 0{,}2225$, donc $P(60 < T < 140) \\geqslant 1 - 0{,}2225 = 0{,}7775 > 0{,}77$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-metro-j2-ex2',
    title: 'Métropole 2025 (J2) — Exercice 2 : Géométrie dans l’espace (Plan, Projeté, Triangle rectangle)',
    year: 2025,
    center: 'Métropole',
    day: 'J2',
    exerciseNumber: 2,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 18 juin 2025, Sujet 2)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Dans un repère orthonormé : $A(-1;2;1)$, $B(1;-1;2)$, $C(1;1;1)$, et $S(-\\frac{1}{2}; 1; 4)$ intersection de deux droites $d$ et $d'$.",
    units: [
      {
        id: 'generic-2025-mj2-ex2-u1',
        exerciseId: 'generic-2025-metro-j2-ex2',
        orderIndex: 0,
        label: 'Partie A : Plan (ABC) et projeté orthogonal H(-1 ; 0 ; 2)',
        prompt:
          "1) Montrer que $\\vec{n}(1;2;4)$ est normal à $(ABC)$ et en déduire l'équation $x + 2y + 4z - 7 = 0$.\n2) Démontrer que $H(-1;0;2)$ est le projeté orthogonal de $S$ sur $(ABC)$, puis que pour tout $M \\in (ABC)$, $SM \\geqslant \\frac{\\sqrt{21}}{2}$.",
        admittedPrerequisites: '$A(-1;2;1)$, $B(1;-1;2)$, $C(1;1;1)$, $S(-\\frac{1}{2}; 1; 4)$.',
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 3,
        hints: [
          'Vérifie $\\vec{n}\\cdot\\vec{AB} = 0$, $\\vec{n}\\cdot\\vec{AC} = 0$, puis $\\vec{SH}$ colinéaire à $\\vec{n}$ et $H \\in (ABC)$.',
        ],
        officialSolution:
          "1) $\\vec{AB}(2;-3;1)$ et $\\vec{AC}(2;-1;0)$ sont non colinéaires et orthogonaux à $\\vec{n}(1;2;4)$. Avec $C(1;1;1)$, $1+2+4-7=0$, donc $(ABC) : x+2y+4z-7=0$.\n2) $\\vec{SH}(-\\frac{1}{2}; -1; -2) = -\\frac{1}{2}\\vec{n}$ et $-1 + 0 + 8 - 7 = 0$, donc $H$ est le projeté orthogonal de $S$ sur $(ABC)$. La distance minimale est $SH = \\sqrt{\\frac{1}{4}+1+4} = \\frac{\\sqrt{21}}{2}$.",
      },
      {
        id: 'generic-2025-mj2-ex2-u2',
        exerciseId: 'generic-2025-metro-j2-ex2',
        orderIndex: 1,
        label: 'Partie B : Point M sur [CS] tel que MAB rectangle en M',
        prompt:
          "Soit $M \\in [CS]$ tel que $\\vec{CM} = k\\vec{CS}$ ($k \\in [0;1]$).\n1) Exprimer les coordonnées de $M$ en fonction de $k$.\n2) Existe-t-il un point $M \\in [CS]$ tel que $(MAB)$ soit rectangle en $M$ ?",
        admittedPrerequisites: '$C(1;1;1)$, $S(-\\frac{1}{2}; 1; 4)$, $A(-1;2;1)$, $B(1;-1;2)$.',
        primaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 2,
        hints: [
          'Résous $\\vec{AM}\\cdot\\vec{BM} = 0$ (équation du 2nd degré en $k$) et vérifie si $k \\in [0; 1]$.',
        ],
        officialSolution:
          "1) $\\vec{CS}(-\\frac{3}{2}; 0; 3)$, donc $M(1 - \\frac{3}{2}k;\\ 1;\\ 1 + 3k)$.\n2) $\\vec{AM}\\cdot\\vec{BM} = 0 \\iff 45k^2 - 24k - 8 = 0$. $\\Delta = 2016 > 0$, $k_1 = \\frac{24+\\sqrt{2016}}{90} \\approx 0{,}765 \\in [0;1]$ et $k_2 < 0$. Il existe un unique point $M$ convenable.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-metro-j2-ex3',
    title: 'Métropole 2025 (J2) — Exercice 3 : Vrai/Faux (Suites, Récurrence, Tangente ln x ≤ x − 1)',
    year: 2025,
    center: 'Métropole',
    day: 'J2',
    exerciseNumber: 3,
    theme: 'analyse',
    totalPoints: 4,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 18 juin 2025, Sujet 2)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Quatre affirmations indépendantes portant sur les limites de suites, la récurrence et les inégalités de fonctions (tangente).",
    units: [
      {
        id: 'generic-2025-mj2-ex3-u1',
        exerciseId: 'generic-2025-metro-j2-ex3',
        orderIndex: 0,
        label: 'Affirmations 1 & 2 (Limite (1+5^n)/(2+3^n) et récurrence w_n ≥ n)',
        prompt:
          "Vrai ou faux (justifier) :\n1) La suite $u_n = \\frac{1 + 5^n}{2 + 3^n}$ converge vers $\\frac{5}{3}$.\n2) Soit $w_0 = 0$ et $w_{n+1} = 3w_n - 2n + 3$. Pour tout $n \\in \\mathbb{N}$, $w_n \\geqslant n$.",
        admittedPrerequisites: 'Factorisation par le terme dominant et principe de récurrence.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 2,
        hints: [
          'Factorise numérateur et dénominateur de $u_n$ par $5^n$.',
          'Pour $w_{n+1} \\geqslant 3n - 2n + 3 = n + 3 \\geqslant n + 1$.',
        ],
        officialSolution:
          "1) Faux : $u_n = \\frac{5^n(5^{-n} + 1)}{5^n(2\\cdot 5^{-n} + (3/5)^n)} = \\frac{5^{-n}+1}{2\\cdot 5^{-n}+(3/5)^n} \\to +\\infty$.\n2) Vrai : initialisation $w_0 = 0 \\geqslant 0$. Hérédité : si $w_n \\geqslant n$, alors $w_{n+1} \\geqslant 3n - 2n + 3 = n + 3 > n + 1$.",
      },
      {
        id: 'generic-2025-mj2-ex3-u2',
        exerciseId: 'generic-2025-metro-j2-ex3',
        orderIndex: 1,
        label: 'Affirmation 4 : Inégalité de position relative ln(x) − x + 1 ≤ 0',
        prompt:
          "Vrai ou faux (justifier) : Pour tout réel $x > 0$, $\\ln(x) - x + 1 \\leqslant 0$.",
        admittedPrerequisites: 'Étude des variations d’une différence.',
        primaryArchetypeId: 'analyse_tangente_position',
        maxPoints: 2,
        hints: [
          'Dérive $f(x) = \\ln(x) - x + 1$ sur $]0; +\\infty[$ et cherche son maximum.',
        ],
        officialSolution:
          "Vrai : $f'(x) = \\frac{1}{x} - 1 = \\frac{1-x}{x}$. $f$ est croissante sur $]0;1]$ et décroissante sur $[1;+\\infty[$, donc son maximum vaut $f(1) = \\ln(1) - 1 + 1 = 0$. Ainsi $\\ln(x) \\leqslant x - 1$ pour tout $x > 0$ (la courbe de $\\ln$ est sous sa tangente en $1$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-poly-j1-ex3',
    title: 'Polynésie 2025 (J1) — Exercice 3 : Suite d’intégrales I_n = ∫₀¹ xⁿ e⁻ˣ dx & Python',
    year: 2025,
    center: 'Polynésie',
    day: 'J1',
    exerciseNumber: 3,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, 17 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Pour tout $n \\in \\mathbb{N}$, on pose $f_n(x) = x^n e^{-x}$ sur $[0; +\\infty[$ et $I_n = \\int_0^1 x^n e^{-x}\\,\\text{d}x$.",
    units: [
      {
        id: 'generic-2025-pj1-ex3-u1',
        exerciseId: 'generic-2025-poly-j1-ex3',
        orderIndex: 0,
        label: 'Partie B Q2–Q5 : Calcul de I_0, monotonie et IPP I_{n+1} = (n+1)I_n − 1/e',
        prompt:
          "1) Calculer $I_0$.\n2) Montrer que pour tout $n \\in \\mathbb{N}$, $0 \\leqslant I_{n+1} \\leqslant I_n$, et en déduire que $(I_n)$ converge vers $\\ell \\geqslant 0$.\n3) Par intégration par parties, montrer que $I_{n+1} = (n + 1)I_n - \\frac{1}{e}$.",
        admittedPrerequisites: 'Positivité de l’intégrale et intégration par parties.',
        primaryArchetypeId: 'analyse_suites_integrales',
        maxPoints: 3,
        hints: [
          'Sur $[0;1]$, $0 \\leqslant x^{n+1} \\leqslant x^n$ et $e^{-x} > 0$.',
          'Pour l’IPP : $u(x) = x^{n+1}$ et $v\'(x) = e^{-x}$.',
        ],
        officialSolution:
          "1) $I_0 = \\left[-e^{-x}\\right]_0^1 = 1 - e^{-1}$.\n2) Sur $[0;1]$, $0 \\leqslant x^{n+1}e^{-x} \\leqslant x^n e^{-x}$, donc $0 \\leqslant I_{n+1} \\leqslant I_n$ : décroissante et minorée par $0$, donc convergente vers $\\ell \\geqslant 0$.\n3) $I_{n+1} = \\left[-x^{n+1}e^{-x}\\right]_0^1 + (n+1)\\int_0^1 x^n e^{-x}\\,\\text{d}x = (n+1)I_n - \\frac{1}{e}$.",
      },
      {
        id: 'generic-2025-pj1-ex3-u2',
        exerciseId: 'generic-2025-poly-j1-ex3',
        orderIndex: 1,
        label: 'Partie B Q6–Q7 : Limite par l’absurde (ℓ = 0) et script Python',
        prompt:
          "1) Montrer par l'absurde que si $\\ell > 0$, la relation de récurrence mène à une contradiction, puis conclure que $\\ell = 0$.\n2) Que renvoie la fonction Python `mystere(100)` qui initialise `I = 1 - 1/e`, `L = [I]` et itère `I = (i+1)*I - 1/e` pour `i in range(n)` ?",
        admittedPrerequisites: '$I_{n+1} = (n+1)I_n - \\frac{1}{e}$ et convergence vers $\\ell \\geqslant 0$.',
        primaryArchetypeId: 'analyse_suites_integrales',
        maxPoints: 2,
        hints: [
          'Si $\\ell > 0$, alors $(n+1)I_n \\to +\\infty$, donc $I_{n+1} \\to +\\infty$, absurde car $I_{n+1} \\to \\ell$.',
        ],
        officialSolution:
          "1) Si $\\ell > 0$, alors $\\lim (n+1)I_n - \\frac{1}{e} = +\\infty$, or $\\lim I_{n+1} = \\ell$, contradiction. Donc $\\ell = 0$.\n2) `mystere(100)` renvoie la liste des valeurs approchées des $101$ premiers termes $(I_0, I_1, \\dots, I_{100})$ (en pratique instable numériquement à cause des erreurs d’arrondi).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-poly-j1-ex4',
    title: 'Polynésie 2025 (J1) — Exercice 4 : Vrai/Faux (Équa diff, Volley, Gendarmes, Angle 30°, Convexité)',
    year: 2025,
    center: 'Polynésie',
    day: 'J1',
    exerciseNumber: 4,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, 17 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Cinq affirmations indépendantes couvrant les équations différentielles, le dénombrement, les théorèmes de comparaison de suites, la géométrie dans l'espace et la convexité.",
    units: [
      {
        id: 'generic-2025-pj1-ex4-u1',
        exerciseId: 'generic-2025-poly-j1-ex4',
        orderIndex: 0,
        label: 'Affirmations 1–3 (y\' = 1/2 y + 4, équipe volley, suite n/(2+cos n))',
        prompt:
          "Vrai ou faux (justifier) :\n1) Les solutions de $y' = \\frac{1}{2}y + 4$ sont $f(x) = ke^{\\frac{1}{2}x} - 8$.\n2) Dans une classe de $18$ filles et $14$ garçons, il y a $297\\,024$ façons de former une équipe de $3$ filles et $3$ garçons.\n3) La suite $v_n = \\frac{n}{2 + \\cos(n)}$ diverge vers $+\\infty$.",
        admittedPrerequisites: 'Combinaisons $\\binom{n}{p}$ et encadrement de $\\cos(n)$.',
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 3,
        hints: [
          'Pour le volley : $\\binom{18}{3} \\times \\binom{14}{3}$.',
          'Pour $v_n$ : $-1 \\leqslant \\cos(n) \\leqslant 1 \\implies 1 \\leqslant 2 + \\cos(n) \\leqslant 3$, donc $v_n \\geqslant \\frac{n}{3}$.',
        ],
        officialSolution:
          "1) Vrai ($-b/a = -4/(1/2) = -8$).\n2) Vrai : $\\binom{18}{3}\\times\\binom{14}{3} = 816 \\times 364 = 297\\,024$.\n3) Vrai : $2 + \\cos(n) \\leqslant 3$ et $2 + \\cos(n) > 0$, donc $v_n \\geqslant \\frac{n}{3} \\to +\\infty$. Par comparaison, $\\lim v_n = +\\infty$.",
      },
      {
        id: 'generic-2025-pj1-ex4-u2',
        exerciseId: 'generic-2025-poly-j1-ex4',
        orderIndex: 1,
        label: 'Affirmations 4 & 5 (Angle BAC = 30° et convexité x ln x − 3x)',
        prompt:
          "Vrai ou faux (justifier) :\n4) Avec $A(1;1;2)$, $B(5;-1;8)$, $C(2;1;3)$, on a $\\vec{AB}\\cdot\\vec{AC} = 10$ et $\\widehat{BAC} = 30^\\circ$.\n5) Soit $h''(x) = x\\ln(x) - 3x$ sur $]0;+\\infty[$. Alors $h$ est convexe sur $[e^3; +\\infty[$.",
        admittedPrerequisites: 'Produit scalaire et signe de $h\'\'(x)$.',
        primaryArchetypeId: 'espace_positions_angles',
        maxPoints: 2,
        hints: [
          'Calcule $AB = \\sqrt{56}$ et $AC = \\sqrt{2}$.',
          '$h\'\'(x) = x(\\ln x - 3) \\geqslant 0 \\iff \\ln x \\geqslant 3$.',
        ],
        officialSolution:
          "4) Faux sur l’angle (ou vrai sur le produit scalaire) : $\\vec{AB}(4;-2;6)\\cdot\\vec{AC}(1;0;1) = 4 + 6 = 10$, $AB = \\sqrt{56}$, $AC = \\sqrt{2}$, donc $\\cos(\\widehat{BAC}) = \\frac{10}{\\sqrt{112}} \\neq \\frac{\\sqrt{3}}{2}$ ($\\widehat{BAC} \\approx 19^\\circ \\neq 30^\\circ$).\n5) Vrai : sur $[e^3; +\\infty[$, $x > 0$ et $\\ln x - 3 \\geqslant 0$, donc $h''(x) \\geqslant 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-asie-j2-ex2',
    title: 'Asie 2025 (J2) — Exercice 2 : Suites couplées, Python & théorème des gendarmes',
    year: 2025,
    center: 'Asie',
    day: 'J2',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Asie, 12 juin 2025, Sujet 2)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "On définit $u_0 = 30$, $u_{n+1} = \\frac{1}{2}u_n + 10$ (d'où $u_n = 20 + 10(\\frac{1}{2})^n$), puis $w_0 = 45$ et $w_{n+1} = \\frac{1}{2}w_n + \\frac{1}{2}u_n + 7$.",
    units: [
      {
        id: 'generic-2025-aj2-ex2-u1',
        exerciseId: 'generic-2025-asie-j2-ex2',
        orderIndex: 0,
        label: 'Partie B Q2 : Correction du script Python',
        prompt:
          "Dans le script Python ci-dessous :\n```python\ndef suite(n):\n    U = 30\n    W = 45\n    for i in range(1, n + 1):\n        U = U / 2 + 10\n        W = W / 2 + U / 2 + 7\n    return W\n```\nPourquoi `suite(1)` ne renvoie-t-il pas $w_1 = 44{,}5$ ? Comment corriger le script ?",
        admittedPrerequisites: '$w_{n+1} = \\frac{1}{2}w_n + \\frac{1}{2}u_n + 7$.',
        primaryArchetypeId: 'suites_python',
        maxPoints: 2,
        hints: [
          'Regarde l’ordre de mise à jour de `U` et `W` dans la boucle.',
        ],
        officialSolution:
          "Le script met à jour `U` avant de calculer `W`, donc il utilise $u_1$ au lieu de $u_0$ pour calculer $w_1$. Il faut inverser les deux lignes dans la boucle : calculer `W = W/2 + U/2 + 7` avant `U = U/2 + 10`.",
      },
      {
        id: 'generic-2025-aj2-ex2-u2',
        exerciseId: 'generic-2025-asie-j2-ex2',
        orderIndex: 1,
        label: 'Partie B Q3 : Récurrence Type 1 et théorème des gendarmes',
        prompt:
          "1) Montrer par récurrence que $w_n = 10n(\\frac{1}{2})^n + 11(\\frac{1}{2})^n + 34$.\n2) On admet que pour $n \\geqslant 4$, $0 \\leqslant 10n(\\frac{1}{2})^n \\leqslant \\frac{10}{n}$. En déduire $\\lim_{n\\to +\\infty} w_n$.",
        admittedPrerequisites: '$u_n = 20 + 10(\\frac{1}{2})^n$.',
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 3,
        hints: [
          'Applique le théorème des gendarmes à $10n(\\frac{1}{2})^n$.',
        ],
        officialSolution:
          "1) Initialisation ($n=0$) : $0 + 11 + 34 = 45 = w_0$. Hérédité : $\\frac{1}{2}w_n + \\frac{1}{2}u_n + 7 = 10n(\\frac{1}{2})^{n+1} + 11(\\frac{1}{2})^{n+1} + 17 + 10 + 10(\\frac{1}{2})^{n+1} + 7 = 10(n+1)(\\frac{1}{2})^{n+1} + 11(\\frac{1}{2})^{n+1} + 34$.\n2) Comme $\\frac{10}{n} \\to 0$, par le théorème des gendarmes $\\lim 10n(\\frac{1}{2})^n = 0$, et $(\\frac{1}{2})^n \\to 0$, donc $\\lim w_n = 34$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

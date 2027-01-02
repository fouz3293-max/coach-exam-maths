import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T21:40:00.000Z';

export const ANNALES_2025_PART4: readonly Exercise[] = [
  {
    id: 'generic-2025-amnord-j1-ex2',
    title: 'Amérique du Nord 2025 (J1) — Exercice 2 : Suite homographique, récurrence & Python',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'J1',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, 21 mai 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "On définit $(u_n)$ par $u_0 = 2$ et $u_{n+1} = \\frac{2u_n + 1}{u_n + 2}$, et $(a_n)$ par $a_n = \\frac{u_n}{u_n - 1}$.",
    units: [
      {
        id: 'generic-2025-an1-ex2-u1',
        exerciseId: 'generic-2025-amnord-j1-ex2',
        orderIndex: 0,
        label: '1–2. Suite auxiliaire a_{n+1} = 3a_n − 1 et récurrence a_n ≥ 3n − 1',
        prompt:
          "1) Calculer $u_1$, $a_0$ et $a_1$, puis montrer que $a_{n+1} = 3a_n - 1$.\n2) Démontrer par récurrence que pour tout $n \\geqslant 1$, $a_n \\geqslant 3n - 1$, puis en déduire $\\lim a_n$.",
        admittedPrerequisites: '$u_0 = 2$, $u_{n+1} = \\frac{2u_n+1}{u_n+2}$, $a_n = \\frac{u_n}{u_n-1}$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 3,
        hints: [
          'Exprime $a_{n+1} = \\frac{2u_n+1}{u_n-1}$ et vérifie que $3a_n - 1$ donne la même fraction.',
          'Dans l’hérédité : $3(3n - 1) - 1 = 9n - 4 = 3(n+1) - 1 + 6(n-1) \\geqslant 3(n+1) - 1$.',
        ],
        officialSolution:
          "1) $u_1 = \\frac{5}{4}$, $a_0 = 2$, $a_1 = 5$. $a_{n+1} = \\frac{2u_n+1}{u_n-1} = \\frac{3u_n - (u_n-1)}{u_n-1} = 3a_n - 1$.\n2) Initialisation ($n=1$) : $5 \\geqslant 2$. Hérédité : $a_{n+1} \\geqslant 3(3n-1)-1 = 3(n+1)-1 + 6(n-1) \\geqslant 3(n+1)-1$ car $n \\geqslant 1$. Par comparaison, $\\lim a_n = +\\infty$.",
      },
      {
        id: 'generic-2025-an1-ex2-u2',
        exerciseId: 'generic-2025-amnord-j1-ex2',
        orderIndex: 1,
        label: '3–4. Limite de (u_n) et algorithme Python de seuil',
        prompt:
          "1) Exprimer $u_n$ en fonction de $a_n$ et en déduire $\\lim_{n\\to +\\infty} u_n$.\n2) Que renvoient `n` et `u` dans le script Python ci-dessous ?\n```python\ndef seuil(p):\n    n = 0\n    u = 2\n    while u - 1 > p:\n        u = (2 * u + 1) / (u + 2)\n        n = n + 1\n    return n, u\n```",
        admittedPrerequisites: '$\\lim_{n\\to +\\infty} a_n = +\\infty$ et $(u_n)$ décroissante.',
        primaryArchetypeId: 'suites_python',
        maxPoints: 2,
        hints: [
          '$u_n = \\frac{a_n}{a_n - 1} = \\frac{1}{1 - 1/a_n}$.',
        ],
        officialSolution:
          "1) $a_n(u_n - 1) = u_n \\iff u_n(a_n - 1) = a_n \\iff u_n = \\frac{a_n}{a_n - 1} = \\frac{1}{1 - 1/a_n} \\to 1$.\n2) `n` est le plus petit rang tel que $u_n - 1 \\leqslant p$, et `u` est la valeur de $u_n$ correspondante (pour $p = 0{,}001$, $n = 6$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-amnord-j1-ex4',
    title: 'Amérique du Nord 2025 (J1) — Exercice 4 : Équa diff, Points d’inflexion & Aire',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'J1',
    exerciseNumber: 4,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, 21 mai 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Partie B : $(E) : y + y' = (2x + 3)e^{-x}$ avec solution particulière $f_0(x) = (x^2 + 3x)e^{-x}$. Partie C : $f(x) = (x^2 + 3x + 2)e^{-x}$ et primitive $F(x) = (-x^2 - 5x - 7)e^{-x}$.",
    units: [
      {
        id: 'generic-2025-an1-ex4-u1',
        exerciseId: 'generic-2025-amnord-j1-ex4',
        orderIndex: 0,
        label: 'Partie B : Résolution de (E) et points d’inflexion',
        prompt:
          "1) Vérifier que $f_0(x) = (x^2+3x)e^{-x}$ est solution de $(E) : y + y' = (2x+3)e^{-x}$.\n2) Résoudre $y + y' = 0$ et en déduire les solutions de $(E)$.\n3) Pour quelle condition sur la constante $k$ la courbe de $f_k(x) = (x^2+3x+k)e^{-x}$ admet-elle exactement deux points d'inflexion ?",
        admittedPrerequisites: 'Un point d’inflexion correspond à un changement de signe de la dérivée seconde.',
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 3,
        hints: [
          'Calcule $f_k\'\'(x) = (x^2 - x + k - 6)e^{-x}$ et étudie son discriminant $\\Delta$.',
        ],
        officialSolution:
          "1) $f_0'(x) = (-x^2 - x + 3)e^{-x}$, donc $f_0(x) + f_0'(x) = (2x+3)e^{-x}$.\n2) Solutions de $(E_0)$ : $ke^{-x}$, donc solutions de $(E)$ : $f_k(x) = (x^2 + 3x + k)e^{-x}$.\n3) $f_k''(x) = (x^2 - x + k - 6)e^{-x}$. Il y a deux points d'inflexion ssi $\\Delta = 1 - 4(k - 6) = 25 - 4k > 0 \\iff k < \\frac{25}{4}$.",
      },
      {
        id: 'generic-2025-an1-ex4-u2',
        exerciseId: 'generic-2025-amnord-j1-ex4',
        orderIndex: 1,
        label: 'Partie C : Variations et aire A(α) sur [0 ; α]',
        prompt:
          "Soit $f(x) = (x^2+3x+2)e^{-x}$.\n1) Calculer $\\lim_{x\\to +\\infty} f(x)$ et étudier les variations de $f$ sur $\\mathbb{R}$ ($f'(x) = (-x^2-x+1)e^{-x}$).\n2) En utilisant $F(x) = (-x^2-5x-7)e^{-x}$, calculer l'aire $\\mathcal{A}(\\alpha) = \\int_0^\\alpha f(x)\\,\\text{d}x$ ($\\alpha > 0$).",
        admittedPrerequisites: '$f(x) > 0$ sur $[0; +\\infty[$ et $F$ est une primitive de $f$.',
        primaryArchetypeId: 'analyse_primitives_integrales',
        maxPoints: 2,
        hints: [
          '$\\mathcal{A}(\\alpha) = F(\\alpha) - F(0)$.',
        ],
        officialSolution:
          "1) Par croissances comparées, $\\lim_{+\\infty} f(x) = 0$. $f'$ s'annule en $\\frac{-1-\\sqrt{5}}{2}$ et $\\frac{-1+\\sqrt{5}}{2}$.\n2) $\\mathcal{A}(\\alpha) = F(\\alpha) - F(0) = (-\\alpha^2 - 5\\alpha - 7)e^{-\\alpha} + 7$ unités d'aire.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-metro-j1-ex2',
    title: 'Métropole 2025 (J1) — Exercice 2 : Fonction ln²(x), Tangente & IPP',
    year: 2025,
    center: 'Métropole',
    day: 'J1',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 6,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 17 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "On étudie sur $]0;+\\infty[$ la fonction $f(x) = x[2(\\ln x)^2 - 3\\ln x + 2]$, avec $f'(x) = 2(\\ln x)^2 + \\ln x - 1$. $T_B$ est la tangente à $\\mathcal{C}_f$ au point $B(e; e)$.",
    units: [
      {
        id: 'generic-2025-mj1-ex2-u1',
        exerciseId: 'generic-2025-metro-j1-ex2',
        orderIndex: 0,
        label: 'Partie B Q3 & C Q1 : Convexité, point d’inflexion et position par rapport à T_B',
        prompt:
          "1) Montrer que $f''(x) = \\frac{1}{x}(4\\ln x + 1)$.\n2) Étudier la convexité de $f$ sur $]0;+\\infty[$ et donner l'abscisse du point d'inflexion.\n3) Justifier que $T_B$ a pour équation $y = 2x - e$, et que $\\mathcal{C}_f$ est au-dessus de $T_B$ sur $[1;+\\infty[$.",
        admittedPrerequisites: '$f\'(x) = 2(\\ln x)^2 + \\ln x - 1$ et $e^{-1/4} < 1$.',
        primaryArchetypeId: 'analyse_tangente_position',
        maxPoints: 3,
        hints: [
          'Sur $[e^{-1/4}; +\\infty[$, $f$ est convexe donc sa courbe est au-dessus de toutes ses tangentes.',
        ],
        officialSolution:
          "1) $f''(x) = 4\\ln(x)\\cdot\\frac{1}{x} + \\frac{1}{x} = \\frac{1}{x}(4\\ln x + 1)$.\n2) $4\\ln x + 1 \\geqslant 0 \\iff x \\geqslant e^{-1/4}$ : concave sur $]0; e^{-1/4}]$, convexe sur $[e^{-1/4}; +\\infty[$, point d'inflexion en $x = e^{-1/4}$.\n3) $f'(e) = 2(1)^2 + 1 - 1 = 2$ et $f(e) = e$, donc $T_B : y = 2(x - e) + e = 2x - e$. Comme $f$ est convexe sur $[1;+\\infty[$, $\\mathcal{C}_f$ est au-dessus de $T_B$.",
      },
      {
        id: 'generic-2025-mj1-ex2-u2',
        exerciseId: 'generic-2025-metro-j1-ex2',
        orderIndex: 1,
        label: 'Partie C Q2–Q3 : IPP de x ln(x) et aire entre C_f et T_B sur [1 ; e]',
        prompt:
          "1) Par intégration par parties, montrer que $\\int_1^e x\\ln x\\,\\text{d}x = \\frac{e^2 + 1}{4}$.\n2) Sachant que $\\int_1^e x(\\ln x)^2\\,\\text{d}x = \\frac{e^2 - 1}{4}$, calculer l'aire $\\mathcal{A} = \\int_1^e [f(x) - (2x - e)]\\,\\text{d}x$.",
        admittedPrerequisites: 'Linéarité de l’intégrale et $\\mathcal{C}_f$ au-dessus de $T_B$ sur $[1;e]$.',
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 3,
        hints: [
          'Pose $u(x) = \\ln x$ et $v\'(x) = x$ pour l’IPP.',
        ],
        officialSolution:
          "1) $\\left[\\frac{x^2}{2}\\ln x\\right]_1^e - \\int_1^e \\frac{x}{2}\\,\\text{d}x = \\frac{e^2}{2} - \\left[\\frac{x^2}{4}\\right]_1^e = \\frac{e^2 + 1}{4}$.\n2) $\\mathcal{A} = 2\\frac{e^2-1}{4} - 3\\frac{e^2+1}{4} + \\int_1^e e\\,\\text{d}x = \\frac{-e^2-5}{4} + e(e-1) = \\frac{3e^2 - 4e - 5}{4}$ u.a.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-ce-j2-ex3',
    title: 'Centres étrangers 2025 (J2) — Exercice 3 : Codage Base64 (Dénombrement, Binomiale & Somme)',
    year: 2025,
    center: 'Centres étrangers',
    day: 'J2',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 4,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, 13 juin 2025, Sujet 2)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Le codage Base64 utilise $64$ caractères distincts. Partie A : séquences ordonnées de $4$ caractères. Partie B/C : transmission de séquences de $250$ caractères avec $p = 0{,}01$ d'erreur par caractère.",
    units: [
      {
        id: 'generic-2025-ce2-ex3-u1',
        exerciseId: 'generic-2025-ce-j2-ex3',
        orderIndex: 0,
        label: 'Partie A : Dénombrement des séquences de 4 caractères',
        prompt:
          "1) Combien y a-t-il de séquences de $4$ caractères au total ? Et si les $4$ caractères sont deux à deux distincts ?\n2) Combien de séquences ne contiennent pas la lettre `A` ? En déduire celles contenant au moins une fois `A`.\n3) Combien de séquences contiennent exactement $2$ fois la lettre `A` ?",
        admittedPrerequisites: 'Listes, arrangements et combinaisons.',
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 2.5,
        hints: [
          'Pour exactement deux `A` : $\\binom{4}{2}$ choix pour les places des `A`, et $63^2$ pour les deux autres caractères.',
        ],
        officialSolution:
          "1) Total : $64^4 = 16\\,777\\,216$. Caractères distincts : $64 \\times 63 \\times 62 \\times 61 = 15\\,249\\,024$.\n2) Sans `A` : $63^4 = 15\\,752\\,961$. Au moins un `A` : $64^4 - 63^4 = 1\\,024\\,255$.\n3) Exactement deux `A` : $\\binom{4}{2} \\times 63^2 = 6 \\times 3969 = 23\\,814$.",
      },
      {
        id: 'generic-2025-ce2-ex3-u2',
        exerciseId: 'generic-2025-ce-j2-ex3',
        orderIndex: 1,
        label: 'Partie B & C : Loi binomiale B(250 ; 0,01) et somme S = X1 + X2 + X3 + X4',
        prompt:
          "1) Donner la probabilité que les $250$ caractères soient tous bien transmis.\n2) Soit $S = X_1 + X_2 + X_3 + X_4$ pour $4$ transmissions indépendantes suivant $\\mathcal{B}(250; 0{,}01)$. Calculer $E(S)$ et $V(S)$.",
        admittedPrerequisites: 'Linéarité de l’espérance et indépendance.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 1.5,
        hints: [
          '$E(X) = 250 \\times 0{,}01 = 2{,}5$ et $V(X) = 250 \\times 0{,}01 \\times 0{,}99$.',
        ],
        officialSolution:
          "1) $P(X = 0) = 0{,}99^{250} \\approx 0{,}081$.\n2) $E(S) = 4 \\times 2{,}5 = 10$ et $V(S) = 4 \\times 250 \\times 0{,}01 \\times 0{,}99 = 9{,}9$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-ce-j2-ex4',
    title: 'Centres étrangers 2025 (J2) — Exercice 4 : Intersection de trois plans dans l’espace',
    year: 2025,
    center: 'Centres étrangers',
    day: 'J2',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 4,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, 13 juin 2025, Sujet 2)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Dans un repère orthonormé, on considère $A(1;0;3)$, $B(-2;1;2)$, $C(0;3;2)$, $\\mathcal{P} : 3x - 3y + 2z - 9 = 0$ et $\\mathcal{P}' : x - y - z + 2 = 0$.",
    units: [
      {
        id: 'generic-2025-ce2-ex4-u1',
        exerciseId: 'generic-2025-ce-j2-ex4',
        orderIndex: 0,
        label: '1–5. Équation de (ABC) et droite d’intersection (d) des trois plans',
        prompt:
          "1) Vérifier que $\\vec{n}(-1;1;4)$ est normal à $(ABC)$ et en déduire $(ABC) : -x + y + 4z - 11 = 0$.\n2) Montrer que $\\mathcal{P}$ et $\\mathcal{P}'$ sont sécants selon une droite $(d)$ dirigée par $\\vec{u}(1;1;0)$ passant par $M(2;1;3)$.\n3) Montrer que $(d) \\subset (ABC)$.",
        admittedPrerequisites: 'Vecteurs normaux et représentation paramétrique d’une droite.',
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 4,
        hints: [
          'Pour $(d) \\subset (ABC)$, remplace $x=2+t, y=1+t, z=3$ dans l’équation de $(ABC)$.',
        ],
        officialSolution:
          "1) $\\vec{n}\\cdot\\vec{AB}(-3;1;-1) = 0$ et $\\vec{n}\\cdot\\vec{AC}(-1;3;-1) = 0$. Avec $A(1;0;3)$, $-1 + 0 + 12 - 11 = 0$.\n2) $\\vec{n}_1(3;-3;2)$ et $\\vec{n}_2(1;-1;-1)$ non colinéaires, $\\vec{u}(1;1;0)$ orthogonal aux deux et $M(2;1;3) \\in \\mathcal{P} \\cap \\mathcal{P}'$, donc $(d) : x=2+t, y=1+t, z=3$.\n3) $-(2+t) + (1+t) + 4(3) - 11 = 0$ pour tout $t \\in \\mathbb{R}$, donc $(d) \\subset (ABC)$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

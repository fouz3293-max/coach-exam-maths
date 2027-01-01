import type { Exercise } from '@/domain/types';

const CREATED = '2026-06-20T08:00:00.000Z';

export const ANNALES_2026: readonly Exercise[] = [
  // 2026-1: Métropole J1 — Suites (Récurrence type 1 + Auxiliaire géométrique + Seuil)
  {
    id: 'generic-2026-metropole-j1-ex1',
    title: 'Métropole 2026 (Jour 1) — Exercice 1 : Suite arithmético-géométrique, récurrence et seuil',
    year: 2026,
    center: 'Métropole',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, juin 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Un parc photovoltaïque produit initialement $u_0 = 80$ MWh. Chaque année, le rendement baisse de 10 % mais on ajoute $12$ MWh de nouveaux panneaux : $u_{n+1} = 0{,}9\\,u_n + 12$.',
    units: [
      {
        id: 'generic-2026-met-j1-ex1-u1',
        exerciseId: 'generic-2026-metropole-j1-ex1',
        orderIndex: 0,
        label: 'Question 1 (Suite auxiliaire géométrique)',
        prompt:
          'On pose $v_n = u_n - 120$. Montrer que $(v_n)$ est géométrique, exprimer $u_n$ en fonction de $n$ et déterminer $\\lim_{n\\to+\\infty} u_n$.',
        admittedPrerequisites: '$u_0 = 80$ et $u_{n+1} = 0{,}9\\,u_n + 12$.',
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 3.0,
        hints: ['$v_{n+1} = 0{,}9\\,u_n - 108 = 0{,}9(u_n - 120) = 0{,}9\\,v_n$ et $v_0 = -40$.'],
        officialSolution:
          'Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 120 = 0{,}9\\,u_n - 108 = 0{,}9\\,v_n$. Donc $(v_n)$ est géométrique de raison $q = 0{,}9$ et $v_0 = -40$. Ainsi $u_n = 120 - 40 \\times 0{,}9^n$. Comme $-1 < 0{,}9 < 1$, $\\lim_{n\\to+\\infty} u_n = 120$.',
      },
      {
        id: 'generic-2026-met-j1-ex1-u2',
        exerciseId: 'generic-2026-metropole-j1-ex1',
        orderIndex: 1,
        label: 'Question 2 (Seuil par logarithme)',
        prompt: 'À partir de quelle année la production dépasse-t-elle $115$ MWh ?',
        admittedPrerequisites: 'On admet $u_n = 120 - 40 \\times 0{,}9^n$.',
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 2.0,
        hints: ['$0{,}9^n \\le \\frac{5}{40} = 0{,}125$ puis $\\ln$ avec $\\ln(0{,}9) < 0$.'],
        officialSolution:
          '$120 - 40 \\times 0{,}9^n > 115 \\iff 0{,}9^n < 0{,}125 \\iff n > \\frac{\\ln(0{,}125)}{\\ln(0{,}9)} \\approx 19{,}74$. Le seuil est dépassé à partir de $n = 20$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2026-2: Centres étrangers J1 — Analyse (Équa diff, IPP, Tangente, Lecture algo)
  {
    id: 'generic-2026-centres-etrangers-j1-ex2',
    title: 'Centres étrangers 2026 (Jour 1) — Exercice 2 : Équation différentielle, IPP et tangente',
    year: 2026,
    center: 'Centres étrangers',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 6,
    recommendedMinutes: 55,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Centres étrangers, juin 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On étudie l’équation différentielle $(E) : y\' + 0{,}5y = 10$ et la fonction $g(x) = (x + 2)e^{-0{,}5x}$.',
    units: [
      {
        id: 'generic-2026-ce-j1-ex2-u1',
        exerciseId: 'generic-2026-centres-etrangers-j1-ex2',
        orderIndex: 0,
        label: 'Question 1 (Équation différentielle)',
        prompt: 'Résoudre $(E)$ sur $\\mathbb{R}$ et déterminer la solution $f$ vérifiant $f(0) = 5$.',
        admittedPrerequisites: '$(E) : y\' = -0{,}5y + 10$.',
        primaryArchetypeId: 'analyse_equa_diff',
        maxPoints: 2.0,
        hints: ['Solution particulière constante : $-\\frac{10}{-0{,}5} = 20$.'],
        officialSolution:
          'Les solutions générales sont $y(x) = C e^{-0{,}5x} + 20$. Avec $f(0) = 5$, $C = -15$, donc $f(x) = 20 - 15e^{-0{,}5x}$.',
      },
      {
        id: 'generic-2026-ce-j1-ex2-u2',
        exerciseId: 'generic-2026-centres-etrangers-j1-ex2',
        orderIndex: 1,
        label: 'Question 2 (Intégration par parties)',
        prompt: 'Calculer $K = \\int_0^2 x e^{-0{,}5x}\\,\\mathrm{d}x$ par intégration par parties.',
        admittedPrerequisites: '$u(x) = x$, $v\'(x) = e^{-0{,}5x}$.',
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 2.0,
        hints: ['$v(x) = -2e^{-0{,}5x}$.'],
        officialSolution:
          '$K = [-2x e^{-0{,}5x}]_0^2 + 2\\int_0^2 e^{-0{,}5x}\\,\\mathrm{d}x = -4e^{-1} + 2[-2e^{-0{,}5x}]_0^2 = -4e^{-1} - 4e^{-1} + 4 = 4 - 8e^{-1}$.',
      },
      {
        id: 'generic-2026-ce-j1-ex2-u3',
        exerciseId: 'generic-2026-centres-etrangers-j1-ex2',
        orderIndex: 2,
        label: 'Question 3 (Algorithme de seuil sur fonction)',
        prompt: 'On cherche le premier entier $n$ tel que $f(n) \\ge 19$ via une boucle `while`. Écrire la condition et interpréter la sortie.',
        admittedPrerequisites: '$f(x) = 20 - 15e^{-0{,}5x}$ croissante de limite $20$.',
        primaryArchetypeId: 'suites_python',
        maxPoints: 2.0,
        hints: ['Tant que `f(n) < 19`, on fait `n = n + 1`.'],
        officialSolution:
          "On initialise `n = 0` et on utilise une boucle `while` :\n```python\ndef seuil():\n    n = 0\n    while 20 - 15 * exp(-0.5 * n) < 19:\n        n = n + 1\n    return n\n```\nLa boucle se termine car $\\lim_{n\\to+\\infty} f(n) = 20 > 19$ et renvoie $n = 6$ (car $2\\ln(15) \\approx 5{,}42$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2026-3: Amérique du Nord J1 — Probabilités (Binomiale, Tchebychev, Dénombrement)
  {
    id: 'generic-2026-amerique-nord-j1-ex3',
    title: 'Amérique du Nord 2026 (Jour 1) — Exercice 3 : Loi binomiale, Tchebychev et dénombrement',
    year: 2026,
    center: 'Amérique du Nord',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, mai 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Une plateforme envoie des colis dont la probabilité de retard est $p = 0{,}08$. On étudie un échantillon de $n$ colis indépendants.',
    units: [
      {
        id: 'generic-2026-an-j1-ex3-u1',
        exerciseId: 'generic-2026-amerique-nord-j1-ex3',
        orderIndex: 0,
        label: 'Question 1 (Inégalité de Bienaymé-Tchebychev)',
        prompt: 'Soit $F_n = \\frac{X_n}{n}$ la fréquence de colis en retard ($X_n \\sim \\mathcal{B}(n; 0{,}08)$). Trouver $n$ tel que $P(|F_n - 0{,}08| \\ge 0{,}02) \\le 0{,}05$.',
        admittedPrerequisites: '$E(F_n) = 0{,}08$ et $V(F_n) = \\frac{0{,}08 \\times 0{,}92}{n} = \\frac{0{,}0736}{n}$.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 2.5,
        hints: ['$P(|F_n - 0{,}08| \\ge 0{,}02) \\le \\frac{0{,}0736}{n \\times 0{,}02^2} = \\frac{184}{n}$.'],
        officialSolution:
          'Par l’inégalité de concentration, $P(|F_n - 0{,}08| \\ge 0{,}02) \\le \\frac{0{,}0736}{n \\times 0{,}0004} = \\frac{184}{n}$. Il suffit que $\\frac{184}{n} \\le 0{,}05 \\iff n \\ge 3680$.',
      },
      {
        id: 'generic-2026-an-j1-ex3-u2',
        exerciseId: 'generic-2026-amerique-nord-j1-ex3',
        orderIndex: 1,
        label: 'Question 2 (Dénombrement)',
        prompt: 'Un lot contient 12 colis dont 3 en retard. On en choisit 3 simultanément : quelle est la probabilité qu’aucun ne soit en retard ?',
        admittedPrerequisites: 'Tirage simultané de 3 colis parmi 12.',
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 2.5,
        hints: ['$\\frac{\\binom{9}{3}}{\\binom{12}{3}}$.'],
        officialSolution:
          'Nombre de tirages possibles : $\\binom{12}{3} = 220$. Nombre de tirages sans retard : $\\binom{9}{3} = 84$. Probabilité : $\\frac{84}{220} = \\frac{21}{55} \\approx 0{,}382$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2026-4: Polynésie J1 — Espace (Vecteurs, Orthogonalité, Plan, Positions)
  {
    id: 'generic-2026-polynesie-j1-ex4',
    title: 'Polynésie 2026 (Jour 1) — Exercice 4 : Base de l’espace, plan et droites',
    year: 2026,
    center: 'Polynésie',
    day: 'Jour 1',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, mai 2026, J1)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans un repère orthonormé, on considère $A(0;1;2)$, $B(2;0;1)$, $C(1;3;0)$ et $D(3;2;4)$.',
    units: [
      {
        id: 'generic-2026-poly-j1-ex4-u1',
        exerciseId: 'generic-2026-polynesie-j1-ex4',
        orderIndex: 0,
        label: 'Question 1 (Base de l’espace)',
        prompt: 'Montrer que $(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$ forme une base de l’espace.',
        admittedPrerequisites: '$\\overrightarrow{AB}(2;-1;-1)$, $\\overrightarrow{AC}(1;2;-2)$, $\\overrightarrow{AD}(3;1;2)$.',
        primaryArchetypeId: 'espace_vecteurs_bases',
        maxPoints: 2.5,
        hints: ['Résous $\\overrightarrow{AD} = a\\overrightarrow{AB} + b\\overrightarrow{AC}$ et montre que le système est incompatible.'],
        officialSolution:
          '$\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires. Si $\\overrightarrow{AD} = a\\overrightarrow{AB} + b\\overrightarrow{AC}$, alors $2a + b = 3$ et $-a + 2b = 1 \\implies a = 1, b = 1$, mais $-a - 2b = -3 \\neq 2$. Les trois vecteurs ne sont pas coplanaires : ils forment une base.',
      },
      {
        id: 'generic-2026-poly-j1-ex4-u2',
        exerciseId: 'generic-2026-polynesie-j1-ex4',
        orderIndex: 1,
        label: 'Question 2 (Position relative et angle)',
        prompt: 'Les droites $(AB)$ et $(CD)$ sont-elles orthogonales ? Justifier par un produit scalaire.',
        admittedPrerequisites: '$\\overrightarrow{AB}(2;-1;-1)$ et $\\overrightarrow{CD}(2;-1;4)$.',
        primaryArchetypeId: 'espace_positions_angles',
        maxPoints: 2.5,
        hints: ['Calcule $\\overrightarrow{AB} \\cdot \\overrightarrow{CD}$.'],
        officialSolution:
          '$\\overrightarrow{AB} \\cdot \\overrightarrow{CD} = 2(2) + (-1)(-1) + (-1)(4) = 4 + 1 - 4 = 1 \\neq 0$. Les droites $(AB)$ et $(CD)$ ne sont donc pas orthogonales.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

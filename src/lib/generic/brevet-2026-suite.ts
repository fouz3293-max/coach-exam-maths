import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:00:00.000Z';

export const BREVET_2026_SUITE: readonly Exercise[] = [
  // ================= CENTRES ÉTRANGERS 2026 =================
  {
    id: 'dnb-2026-ce-automatismes',
    title: 'Centres Étrangers 2026 — Partie 1 : Automatismes (Médiane, Probas, Sci, Vitesse, Factorisation)',
    year: 2026,
    center: 'Centres Étrangers',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 6,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 18 juin 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context: "Première partie Automatismes du Brevet Centres Étrangers 2026 (sans calculatrice).",
    units: [
      {
        id: 'dnb-2026-ce-auto-u1',
        exerciseId: 'dnb-2026-ce-automatismes',
        orderIndex: 0,
        label: 'Questions 1, 5, 7, 8 (Médiane, notation scientifique, factorisation, baisse 10 %)',
        prompt:
          "1) Températures : $0^\\circ\\text{C} ; -1^\\circ\\text{C} ; 3^\\circ\\text{C} ; 7^\\circ\\text{C} ; 1^\\circ\\text{C}$. Quelle est la médiane ?\n2) Donner la notation scientifique de $311\\,200\\,000$.\n3) Factoriser $5x + 5$.\n4) Un article coûte $80\\text{ €}$ et baisse de $10\\,\\%$. Quelle expression donne le nouveau prix ?",
        admittedPrerequisites: 'Calcul mental sans justification.',
        primaryArchetypeId: 'algo_automatismes_calcul',
        maxPoints: 3,
        hints: ['Trie d’abord $-1 < 0 < 1 < 3 < 7$.'],
        officialSolution:
          "1) Médiane $= 1^\\circ\\text{C}$.\n2) $3{,}112 \\times 10^8$.\n3) $5(x + 1)$.\n4) $80 - \\frac{10}{100} \\times 80$ (soit $72\\text{ €}$).",
      },
      {
        id: 'dnb-2026-ce-auto-u2',
        exerciseId: 'dnb-2026-ce-automatismes',
        orderIndex: 1,
        label: 'Questions 3, 4, 6 (Probabilité 3/8, cosinus, distance à 40 km/h en 2h30)',
        prompt:
          "1) Une boîte contient $3$ boules rouges et $5$ vertes. Probabilité de tirer une boule rouge ?\n2) Dans le triangle $JLK$ rectangle en $L$, compléter $\\cos(\\widehat{LKJ}) = \\frac{\\dots}{\\dots}$.\n3) Charlie roule en vélo pendant $2\\text{ h } 30\\text{ min}$ à $40\\text{ km/h}$. Quelle distance parcourt-il ?",
        admittedPrerequisites: 'Calcul mental.',
        primaryArchetypeId: 'algo_automatismes_geo_stats',
        maxPoints: 3,
        hints: ['2 h 30 min = 2,5 h.'],
        officialSolution:
          "1) $P(\\text{rouge}) = \\frac{3}{8} = 0{,}375$.\n2) $\\cos(\\widehat{LKJ}) = \\frac{LK}{JK}$.\n3) $40 \\times 2{,}5 = 100\\text{ km}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-ce-ex1',
    title: 'Centres Étrangers 2026 — Exercice 1 : Pythagore, Parallèles, Thalès & Périmètres',
    year: 2026,
    center: 'Centres Étrangers',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 18 juin 2026, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "$A, B, M$ alignés ; $A, C, N$ alignés. $ABC$ rectangle en $B$ et $AMN$ rectangle en $M$. $AB = 6{,}4\\text{ cm}$, $BM = 3{,}2\\text{ cm}$, $AC = 8\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2026-ce-ex1-u1',
        exerciseId: 'dnb-2026-ce-ex1',
        orderIndex: 0,
        label: 'Question 2 (Pythagore — longueur BC)',
        prompt: "Démontrer que $BC = 4{,}8\\text{ cm}$.",
        admittedPrerequisites: '$ABC$ rectangle en $B$, $AB = 6{,}4\\text{ cm}$, $AC = 8\\text{ cm}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 1.5,
        hints: ['$BC^2 = AC^2 - AB^2$.'],
        officialSolution:
          "Dans $ABC$ rectangle en $B$, d'après Pythagore : $AC^2 = AB^2 + BC^2$, donc $BC^2 = 8^2 - 6{,}4^2 = 64 - 40{,}96 = 23{,}04$, d'où $BC = \\sqrt{23{,}04} = 4{,}8\\text{ cm}$.",
      },
      {
        id: 'dnb-2026-ce-ex1-u2',
        exerciseId: 'dnb-2026-ce-ex1',
        orderIndex: 1,
        label: 'Questions 3–5 (Parallèles, Thalès — MN, AN & périmètres)',
        prompt:
          "1) Justifier que $(BC) // (MN)$.\n2) Démontrer que $MN = 7{,}2\\text{ cm}$ et $AN = 12\\text{ cm}$.\n3) Les périmètres de $ABC$ et du quadrilatère $BMNC$ sont-ils égaux ?",
        admittedPrerequisites: '$AM = 6{,}4 + 3{,}2 = 9{,}6\\text{ cm}$, $BC = 4{,}8\\text{ cm}$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 2.5,
        hints: ['Deux droites perpendiculaires à $(AM)$ sont parallèles.'],
        officialSolution:
          "1) $(BC) \\perp (AM)$ et $(MN) \\perp (AM)$, donc $(BC) // (MN)$.\n2) D'après Thalès : $\\frac{AB}{AM} = \\frac{AC}{AN} = \\frac{BC}{MN}$ soit $\\frac{6{,}4}{9{,}6} = \\frac{8}{AN} = \\frac{4{,}8}{MN}$, d'où $MN = 7{,}2\\text{ cm}$ et $AN = 12\\text{ cm}$.\n3) Périmètre $ABC = 6{,}4 + 4{,}8 + 8 = 19{,}2\\text{ cm}$. Comme $CN = 12 - 8 = 4\\text{ cm}$, périmètre $BMNC = 3{,}2 + 7{,}2 + 4 + 4{,}8 = 19{,}2\\text{ cm}$ : ils sont égaux.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-ce-ex3',
    title: 'Centres Étrangers 2026 — Exercice 3 : Programmes A & B, Scratch & Équations',
    year: 2026,
    center: 'Centres Étrangers',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'nombres',
    totalPoints: 4.5,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 18 juin 2026, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Programme A : choisir un nombre $x$, calculer $(x + 6)(x - 4)$.\nProgramme B : choisir un nombre $x$, calculer $x^2 - 9$.",
    units: [
      {
        id: 'dnb-2026-ce-ex3-u1',
        exerciseId: 'dnb-2026-ce-ex3',
        orderIndex: 0,
        label: 'Questions 2, 3 & 5 (Développement A & équation x² - 9 = 16)',
        prompt:
          "1) Trouver tous les nombres de départ permettant d'obtenir $16$ avec le programme B ($x^2 - 9 = 16$).\n2) Montrer que le résultat du programme A est $x^2 + 2x - 24$.",
        admittedPrerequisites: 'Identité remarquable $a^2 - b^2$ et double distributivité.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 2.5,
        hints: ['$x^2 - 9 = 16 \\iff x^2 - 25 = 0 \\iff (x - 5)(x + 5) = 0$.'],
        officialSolution:
          "1) $x^2 - 25 = (x - 5)(x + 5) = 0$, donc $x = 5$ ou $x = -5$.\n2) $(x + 6)(x - 4) = x^2 - 4x + 6x - 24 = x^2 + 2x - 24$.",
      },
      {
        id: 'dnb-2026-ce-ex3-u2',
        exerciseId: 'dnb-2026-ce-ex3',
        orderIndex: 1,
        label: 'Question 6 (Équation Programme A = Programme B)',
        prompt:
          "Quel nombre de départ choisir pour que les programmes A ($x^2 + 2x - 24$) et B ($x^2 - 9$) donnent le même résultat ?",
        admittedPrerequisites: 'Résolution d’équation.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 2,
        hints: ['Soustrais $x^2$ des deux côtés !'],
        officialSolution:
          "$x^2 + 2x - 24 = x^2 - 9 \\iff 2x - 24 = -9 \\iff 2x = 15 \\iff x = 7{,}5$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= SUJET 0A 2026 =================
  {
    id: 'dnb-2026-sujet0a-ex2-ex3',
    title: 'Sujet 0A 2026 — Programme 4x² − 9 & Fonctions affine / linéaire',
    year: 2026,
    center: 'Sujet 0A',
    day: 'Janvier',
    exerciseNumber: 3,
    theme: 'donnees_fonctions',
    totalPoints: 6,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Sujet Zéro A (Janvier 2026, Ex. 2 & 3)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Programme de calcul : choisir $x$, multiplier par $2$, élever au carré, soustraire $9$.\nFonctions : $f(x) = 4x + 3$ et $g(x) = 6x$.",
    units: [
      {
        id: 'dnb-2026-s0a-u1',
        exerciseId: 'dnb-2026-sujet0a-ex2-ex3',
        orderIndex: 0,
        label: 'Exercice 2 (Programme de calcul → 4x² − 9 → factorisation)',
        prompt:
          "1) Vérifier qu'en partant de $4$, on obtient $55$.\n2) Montrer qu'en partant de $x$, on obtient $4x^2 - 9$, puis factoriser cette expression.",
        admittedPrerequisites: '$a^2 - b^2 = (a - b)(a + b)$.',
        primaryArchetypeId: 'nombres_prog_calcul',
        maxPoints: 3,
        hints: ['$(2x)^2 - 3^2 = (2x - 3)(2x + 3)$.'],
        officialSolution:
          "1) $4 \\mapsto 8 \\mapsto 64 \\mapsto 55$.\n2) $x \\mapsto 2x \\mapsto (2x)^2 = 4x^2 \\mapsto 4x^2 - 9 = (2x - 3)(2x + 3)$.",
      },
      {
        id: 'dnb-2026-s0a-u2',
        exerciseId: 'dnb-2026-sujet0a-ex2-ex3',
        orderIndex: 1,
        label: 'Exercice 3 (Fonctions linéaire/affine, antécédent de 0 & intersection)',
        prompt:
          "On considère $f(x) = 4x + 3$ et $g(x) = 6x$.\n1) Laquelle modélise une situation de proportionnalité ?\n2) Calculer l'antécédent de $0$ par $f$.\n3) Déterminer le nombre $x$ tel que $f(x) = g(x)$.",
        admittedPrerequisites: 'Fonctions linéaires et affines.',
        primaryArchetypeId: 'donnees_fonctions_lecture',
        maxPoints: 3,
        hints: ['L’antécédent de $0$ par $f$ résout $4x + 3 = 0$.'],
        officialSolution:
          "1) $g(x) = 6x$ est linéaire, donc c'est elle qui représente la proportionnalité.\n2) $4x + 3 = 0 \\iff x = -\\frac{3}{4} = -0{,}75$.\n3) $4x + 3 = 6x \\iff 3 = 2x \\iff x = 1{,}5$ (image commune : $9$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

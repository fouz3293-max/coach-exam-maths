import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T10:00:00.000Z';

export const BREVET_2025: readonly Exercise[] = [
  // ================= MÉTROPOLE 2025 — Ex 1 : Probabilités (urnes) =================
  {
    id: 'dnb-2025-metropole-ex1',
    title: 'Métropole 2025 — Exercice 1 : Urnes et probabilités',
    year: 2025,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, juin 2025, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "On dispose d'une urne A contenant $6$ boules numérotées : $7 ; 10 ; 12 ; 15 ; 24 ; 30$ et d'une urne B contenant $9$ boules numérotées : $2 ; 5 ; 6 ; 8 ; 17 ; 18 ; 21 ; 22 ; 25$. Les boules sont indiscernables au toucher.",
    units: [
      {
        id: 'dnb-2025-metro-ex1-u1',
        exerciseId: 'dnb-2025-metropole-ex1',
        orderIndex: 0,
        label: 'Questions 1–5 (Probabilités simples & comparaison)',
        prompt:
          "1) On tire une boule dans l'urne A, quelle est la probabilité d'obtenir un nombre pair ?\n2) On tire une boule dans l'urne B, justifier que la probabilité d'obtenir un nombre premier est de $\\frac{1}{3}$.\n3) Quelle urne contient le plus grand nombre de boules dont le numéro est un multiple de $6$ ?\n4) Démontrer que la probabilité d'obtenir un nombre $\\geqslant 20$ est la même quelle que soit l'urne choisie.\n5) Si on ajoute une boule $50$ dans chaque urne, ces deux probabilités restent-elles égales ?",
        admittedPrerequisites: 'Équiprobabilité des tirages dans chaque urne.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 20,
        hints: [
          'Dans l’urne B, liste les nombres premiers parmi $2 ; 5 ; 6 ; 8 ; 17 ; 18 ; 21 ; 22 ; 25$ (attention : $21 = 3 \\times 7$ et $25 = 5^2$ ne sont pas premiers).',
          'Pour la question 4, calcule $\\frac{2}{6}$ et $\\frac{3}{9}$. Pour la question 5, compare $\\frac{3}{7}$ et $\\frac{4}{10}$.',
        ],
        officialSolution:
          "1) Urne A ($6$ boules) : les nombres pairs sont $10, 12, 24, 30$ ($4$ boules), donc $P = \\frac{4}{6} = \\frac{2}{3}$.\n2) Urne B ($9$ boules) : les nombres premiers sont $2, 5, 17$ ($3$ boules), donc $P = \\frac{3}{9} = \\frac{1}{3}$.\n3) Multiples de $6$ : dans A ($12, 24, 30$, soit $3$) et dans B ($6, 18$, soit $2$). C'est l'urne A.\n4) Nombres $\\geqslant 20$ : dans A ($24, 30$) $\\Rightarrow \\frac{2}{6} = \\frac{1}{3}$ ; dans B ($21, 22, 25$) $\\Rightarrow \\frac{3}{9} = \\frac{1}{3}$. Elles sont égales.\n5) Avec la boule $50$ : $P_A = \\frac{3}{7} \\approx 0{,}429$ et $P_B = \\frac{4}{10} = 0{,}4$, donc elles ne sont plus égales.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= MÉTROPOLE 2025 — Ex 2 : Aquathlon (Pythagore, Thalès réciproque, Trigo, Médiane, Vitesse) =================
  {
    id: 'dnb-2025-metropole-ex2',
    title: 'Métropole 2025 — Exercice 2 : Aquathlon (Pythagore, Thalès, Trigonométrie, Vitesse & Médiane)',
    year: 2025,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 23,
    recommendedMinutes: 30,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, juin 2025, Ex. 2)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Partie A : Les points $A, C, B$ sont alignés ($AC = 480\\text{ m}$, $CB = 120\\text{ m}$) et les points $A, D, E$ sont alignés ($AE = 250\\text{ m}$, $DE = 50\\text{ m}$). Le triangle $ADC$ est rectangle en $A$.\nPartie B : Temps de 9 élèves sur $200\\text{ m}$ natation : 5 min 30 s ; 5 min 45 s ; 5 min 49 s ; 5 min 50 s ; 6 min ; 6 min 11 s ; 6 min 12 s ; 6 min 20 s ; 6 min 40 s.",
    units: [
      {
        id: 'dnb-2025-metro-ex2-u1',
        exerciseId: 'dnb-2025-metropole-ex2',
        orderIndex: 0,
        label: 'Partie A Q1–Q2 (Théorème de Pythagore — longueur CD)',
        prompt: "1) Justifier que $AD = 200\\text{ m}$.\n2) Calculer la longueur $CD$.",
        admittedPrerequisites: '$ADC$ rectangle en $A$, $AC = 480\\text{ m}$, $AE = 250\\text{ m}$, $DE = 50\\text{ m}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 7,
        hints: [
          '$D \\in [AE]$, donc $AD = AE - DE$.',
          'Applique Pythagore dans $ADC$ rectangle en $A$ : $CD^2 = AD^2 + AC^2$.',
        ],
        officialSolution:
          "1) Comme $A, D, E$ sont alignés dans cet ordre, $AD = AE - DE = 250 - 50 = 200\\text{ m}$.\n2) Le triangle $ADC$ est rectangle en $A$. D'après le théorème de Pythagore : $CD^2 = AD^2 + AC^2 = 200^2 + 480^2 = 40\\,000 + 230\\,400 = 270\\,400$. Donc $CD = \\sqrt{270\\,400} = 520\\text{ m}$.",
      },
      {
        id: 'dnb-2025-metro-ex2-u2',
        exerciseId: 'dnb-2025-metropole-ex2',
        orderIndex: 1,
        label: 'Partie A Q3a (Réciproque de Thalès — parallélisme)',
        prompt: "Les droites $(CD)$ et $(BE)$ sont-elles parallèles ?",
        admittedPrerequisites: '$A, D, E$ et $A, C, B$ alignés dans le même ordre ; $AD = 200$, $AE = 250$, $AC = 480$, $AB = 480 + 120 = 600$.',
        primaryArchetypeId: 'geom_thales_reciproque',
        maxPoints: 5,
        hints: [
          'Calcule séparément $\\frac{AD}{AE}$ et $\\frac{AC}{AB}$ sous forme de fractions irréductibles ou décimales exactes.',
        ],
        officialSolution:
          "Les points $A, D, E$ et $A, C, B$ sont alignés dans le même ordre.\nD'une part : $\\frac{AD}{AE} = \\frac{200}{250} = 0{,}8$.\nD'autre part : $\\frac{AC}{AB} = \\frac{480}{600} = 0{,}8$.\nComme $\\frac{AD}{AE} = \\frac{AC}{AB}$, d'après la réciproque du théorème de Thalès, les droites $(CD)$ et $(BE)$ sont parallèles.",
      },
      {
        id: 'dnb-2025-metro-ex2-u3',
        exerciseId: 'dnb-2025-metropole-ex2',
        orderIndex: 2,
        label: 'Partie A Q3b–c (Trigonométrie — angle ACD)',
        prompt:
          "La mesure de l'angle $\\widehat{ACD}$ est-elle supérieure à $20^\\circ$ ? Le parcours (nécessitant parallélisme et $\\widehat{ACD} > 20^\\circ$) est-il validé ?",
        admittedPrerequisites: '$ADC$ rectangle en $A$, $AD = 200\\text{ m}$, $AC = 480\\text{ m}$, $CD = 520\\text{ m}$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 5,
        hints: [
          'Dans $ADC$ rectangle en $A$, $\\tan(\\widehat{ACD}) = \\frac{AD}{AC} = \\frac{200}{480}$.',
        ],
        officialSolution:
          "Dans le triangle $ADC$ rectangle en $A$ :\n$\\tan(\\widehat{ACD}) = \\frac{AD}{AC} = \\frac{200}{480} = \\frac{5}{12}$, d'où $\\widehat{ACD} = \\arctan\\left(\\frac{5}{12}\\right) \\approx 22{,}6^\\circ > 20^\\circ$.\nLes deux conditions étant vérifiées, le parcours est validé.",
      },
      {
        id: 'dnb-2025-metro-ex2-u4',
        exerciseId: 'dnb-2025-metropole-ex2',
        orderIndex: 3,
        label: 'Partie B (Médiane & Vitesse moyenne)',
        prompt:
          "1) Quel est le temps médian de la série des 9 nageurs ?\n2) Un poisson rouge nage à $5\\text{ km/h}$. Nage-t-il plus vite que l'élève le plus rapide ($200\\text{ m}$ en $5\\text{ min } 30\\text{ s}$) ?",
        admittedPrerequisites: '9 temps déjà classés ; distance $200\\text{ m}$.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 6,
        hints: [
          'La médiane de 9 valeurs ordonnées est la $5^\\text{e}$ valeur.',
          'Convertis $5\\text{ min } 30\\text{ s} = 330\\text{ s}$ et $200\\text{ m} = 0{,}2\\text{ km}$ pour comparer en $\\text{km/h}$ ou $\\text{m/s}$.',
        ],
        officialSolution:
          "1) La série est déjà ordonnée (9 valeurs) : la médiane est la $5^\\text{e}$ valeur, soit $6\\text{ min}$.\n2) L'élève le plus rapide parcourt $200\\text{ m}$ en $330\\text{ s}$, soit $v = \\frac{0{,}2}{330/3600} \\approx 2{,}18\\text{ km/h} < 5\\text{ km/h}$. Oui, le poisson rouge nage plus vite.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= MÉTROPOLE 2025 — Ex 3 : QCM multi-thèmes =================
  {
    id: 'dnb-2025-metropole-ex3',
    title: 'Métropole 2025 — Exercice 3 : QCM multi-thèmes',
    year: 2025,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'algo',
    totalPoints: 18,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, juin 2025, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Questionnaire à choix multiples sans justification exigée (4 questions extraites du QCM officiel).",
    units: [
      {
        id: 'dnb-2025-metro-ex3-u1',
        exerciseId: 'dnb-2025-metropole-ex3',
        orderIndex: 0,
        label: 'Questions 1–4 (Proportionnalité, pourcentages, aire)',
        prompt:
          "1) Le prix de $3$ melons est $8{,}40\\text{ €}$. Combien coûtent $5$ melons ? (A: $16{,}40\\text{ €}$ ; B: $42\\text{ €}$ ; C: $14\\text{ €}$ ; D: $10{,}40\\text{ €}$)\n2) Un article coûte $350\\text{ €}$. Son prix augmente de $20\\,\\%$. Quel est son nouveau prix ? (A: $420\\text{ €}$ ; B: $330\\text{ €}$ ; C: $370\\text{ €}$ ; D: $280\\text{ €}$)\n3) Un triangle rectangle $ABC$ a pour côtés $AB = 6\\text{ cm}$, $BC = 4{,}5\\text{ cm}$ et $AC = 7{,}5\\text{ cm}$ (rectangle en $B$). Quelle est son aire ? (A: $27\\text{ cm}^2$ ; B: $13{,}5\\text{ cm}^2$ ; C: $18\\text{ cm}^2$ ; D: $9\\text{ cm}^2$)",
        admittedPrerequisites: 'Aucune justification demandée.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 18,
        hints: [
          'Prix d’un melon : $8{,}40 \\div 3 = 2{,}80\\text{ €}$.',
          'Augmenter de $20\\,\\%$ revient à multiplier par $1{,}2$.',
        ],
        officialSolution:
          "1) Réponse C ($14\\text{ €}$, car $2{,}80 \\times 5 = 14$).\n2) Réponse A ($420\\text{ €}$, car $350 \\times 1{,}2 = 420$).\n3) Réponse B ($13{,}5\\text{ cm}^2$, car $\\frac{6 \\times 4{,}5}{2} = 13{,}5$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= AMÉRIQUE DU NORD 2025 — Ex 3 : Programmes de calcul & Équations produit nul =================
  {
    id: 'dnb-2025-amnord-ex3',
    title: 'Amérique du Nord 2025 — Exercice 3 : Programmes de calcul & Équations',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 4 juin 2025, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Programme A : Choisir un nombre ; Multiplier par 3 ; Ajouter 15 ; Diviser par 3 ; Soustraire le nombre de départ.\nProgramme B : Choisir un nombre ; Calculer (nombre − 1) et (nombre − 6) ; Multiplier les deux résultats ; Ajouter 5.",
    units: [
      {
        id: 'dnb-2025-amnord-ex3-u1',
        exerciseId: 'dnb-2025-amnord-ex3',
        orderIndex: 0,
        label: 'Questions 1–3 (Programme A → conjecture & preuve en x)',
        prompt:
          "1) Montrer que lorsque le nombre choisi est $4$ (puis $-2$), le résultat du programme A est $5$.\n2) Justifier que l'affirmation « Le programme A donne toujours le même résultat » est vraie.",
        admittedPrerequisites: 'Calcul littéral.',
        primaryArchetypeId: 'nombres_prog_calcul',
        maxPoints: 10,
        hints: [
          'Pose $x$ le nombre choisi : $\\frac{3x + 15}{3} - x$.',
        ],
        officialSolution:
          "1) Pour $4$ : $(4\\times 3 + 15)\\div 3 - 4 = 27\\div 3 - 4 = 9 - 4 = 5$. Pour $-2$ : $(-6 + 15)\\div 3 - (-2) = 3 + 2 = 5$.\n2) Soit $x$ le nombre de départ : $\\frac{3x + 15}{3} - x = x + 5 - x = 5$. Le résultat vaut toujours $5$.",
      },
      {
        id: 'dnb-2025-amnord-ex3-u2',
        exerciseId: 'dnb-2025-amnord-ex3',
        orderIndex: 1,
        label: 'Questions 4–5 (Programme B & équation produit nul)',
        prompt:
          "1) Quel résultat obtient-on avec le programme B pour $10$ ?\n2) Quels sont les deux nombres pour lesquels les programmes A et B donnent le même résultat ?",
        admittedPrerequisites: 'Programme B : $(x - 1)(x - 6) + 5$.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 10,
        hints: [
          'Écris $(x - 1)(x - 6) + 5 = 5$, ce qui se simplifie immédiatement en $(x - 1)(x - 6) = 0$ !',
        ],
        officialSolution:
          "1) Pour $10$ : $(10 - 1)(10 - 6) + 5 = 9 \\times 4 + 5 = 41$.\n2) On résout $(x - 1)(x - 6) + 5 = 5 \\iff (x - 1)(x - 6) = 0$. Un produit est nul si et seulement si $x - 1 = 0$ ou $x - 6 = 0$, soit $x = 1$ ou $x = 6$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= POLYNÉSIE 2025 — Ex 1 : Tableur, Pourcentages & Agrandissement =================
  {
    id: 'dnb-2025-polynesie-ex1',
    title: 'Polynésie 2025 — Exercice 1 : Escalade (Tableur, Moyenne & Hausse de 10 %)',
    year: 2025,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 26 juin 2025, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Feuille de calcul des inscriptions à l'escalade : Âges (ligne 1, B1:G1) : 10, 11, 12, 13, 14, 15. Effectifs (ligne 2, B2:G2) : 1, 3, 8, 12, 4, 2. Cellule H2 : Total.",
    units: [
      {
        id: 'dnb-2025-poly-ex1-u1',
        exerciseId: 'dnb-2025-polynesie-ex1',
        orderIndex: 0,
        label: 'Questions 1–5 (Tableur, proportion, moyenne pondérée)',
        prompt:
          "1) Calculer le nombre total d'élèves inscrits.\n2) Quelle formule saisir dans la cellule H2 pour obtenir ce total ?\n3) Le professeur affirme : « $\\frac{1}{5}$ des élèves ont 14 ans ou plus ». A-t-il raison ?\n4) La moyenne des âges a-t-elle augmenté par rapport à l'année dernière ($13$ ans) ?",
        admittedPrerequisites: 'Tableau B2:G2 = 1 ; 3 ; 8 ; 12 ; 4 ; 2.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 14,
        hints: [
          'En tableur, utilise `=SOMME(B2:G2)`.',
          'Élèves de 14 ans ou plus : $4 + 2 = 6$ sur $30$.',
        ],
        officialSolution:
          "1) Total $= 1 + 3 + 8 + 12 + 4 + 2 = 30$ élèves.\n2) Formule en H2 : `=SOMME(B2:G2)`.\n3) $\\frac{4 + 2}{30} = \\frac{6}{30} = \\frac{1}{5}$. Oui, il a raison.\n4) Moyenne $= \\frac{10\\times 1 + 11\\times 3 + 12\\times 8 + 13\\times 12 + 14\\times 4 + 15\\times 2}{30} = \\frac{381}{30} = 12{,}7$ ans $< 13$ ans : elle a diminué.",
      },
      {
        id: 'dnb-2025-poly-ex1-u2',
        exerciseId: 'dnb-2025-polynesie-ex1',
        orderIndex: 1,
        label: 'Question 6 (Augmentation de 10 %)',
        prompt:
          "L'association prévoit une hausse de $10\\,\\%$ des inscriptions l'année prochaine. Combien d'élèves seront inscrits ?",
        admittedPrerequisites: '30 élèves cette année.',
        primaryArchetypeId: 'donnees_pourcentages',
        maxPoints: 6,
        hints: ['Multiplie $30$ par $1{,}10$.'],
        officialSolution:
          "$30 \\times \\left(1 + \\frac{10}{100}\\right) = 30 \\times 1{,}1 = 33$ élèves inscrits.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

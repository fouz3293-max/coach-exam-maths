import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:00:00.000Z';

export const BREVET_2023: readonly Exercise[] = [
  {
    id: 'dnb-2023-metropole-ex1',
    title: 'Métropole 2023 — Exercice 1 : Opticien (Tableur, Étendue & Prix moyen pondéré)',
    year: 2023,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 26 juin 2023, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2023',
    context:
      "Un opticien vend 5 modèles de lunettes de soleil. Effectifs (B2:F2) : 1200, 950, 875, 250, 300. Prix unitaires en € (B3:F3) : 75, 100, 110, 140, 160.",
    units: [
      {
        id: 'dnb-2023-metro-ex1-u1',
        exerciseId: 'dnb-2023-metropole-ex1',
        orderIndex: 0,
        label: 'Questions 1 & 3 (Étendue des prix & prix moyen pondéré)',
        prompt:
          "1) Montrer que l'étendue des prix est de $85\\text{ €}$.\n2) Calculer le montant total des ventes puis le prix moyen d'une paire vendue (arrondi au centime).",
        admittedPrerequisites: 'Effectifs : 1200, 950, 875, 250, 300 ; Prix : 75, 100, 110, 140, 160.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 12,
        hints: [
          'Étendue = Prix maximum − Prix minimum.',
          'Pour le prix moyen, divise la recette totale par le nombre total de paires vendues.',
        ],
        officialSolution:
          "1) Étendue $= 160 - 75 = 85\\text{ €}$.\n2) Nombre total de paires $= 1200 + 950 + 875 + 250 + 300 = 3575$.\nRecette totale $= 1200\\times 75 + 950\\times 100 + 875\\times 110 + 250\\times 140 + 300\\times 160 = 364\\,250\\text{ €}$.\nPrix moyen $= \\frac{364\\,250}{3575} \\approx 101{,}89\\text{ €}$.",
      },
      {
        id: 'dnb-2023-metro-ex1-u2',
        exerciseId: 'dnb-2023-metropole-ex1',
        orderIndex: 1,
        label: 'Question 2 (Formule tableur en G2)',
        prompt:
          "Quelle formule doit-on saisir dans la cellule G2 pour calculer le nombre total de paires vendues ?",
        admittedPrerequisites: 'Les effectifs sont en B2:F2.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 8,
        hints: ['N’oublie pas le signe `=` au début de la formule !'],
        officialSolution: "Dans la cellule G2, on saisit `=SOMME(B2:F2)`.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-metropole-ex2',
    title: 'Métropole 2023 — Exercice 2 : Rectangle & Triangles (Pythagore & Thalès)',
    year: 2023,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 26 juin 2023, Ex. 2)',
    genericUrl: 'https://www.apmep.fr/Brevet-2023',
    context:
      "$BCDE$ est un rectangle, $BAE$ est un triangle rectangle en $A$. La perpendiculaire à $(CD)$ passant par $A$ coupe $(CD)$ en $H$. Les droites $(AE)$ et $(CD)$ se coupent en $F$. On donne $AB = BC = 4{,}2\\text{ cm}$ et $EB = EF = 7\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2023-metro-ex2-u1',
        exerciseId: 'dnb-2023-metropole-ex2',
        orderIndex: 0,
        label: 'Question 2 (Théorème de Pythagore — longueur AE)',
        prompt: "Montrer que $AE = 5{,}6\\text{ cm}$ puis calculer l'aire du triangle $ABE$.",
        admittedPrerequisites: '$BAE$ est rectangle en $A$, $AB = 4{,}2\\text{ cm}$, $EB = 7\\text{ cm}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 10,
        hints: ['L’hypoténuse est $[EB]$ : $EB^2 = AB^2 + AE^2$.'],
        officialSolution:
          "Dans $BAE$ rectangle en $A$, d'après le théorème de Pythagore : $EB^2 = AB^2 + AE^2$, donc $AE^2 = 7^2 - 4{,}2^2 = 49 - 17{,}64 = 31{,}36$, d'où $AE = \\sqrt{31{,}36} = 5{,}6\\text{ cm}$.\nAire de $ABE = \\frac{4{,}2 \\times 5{,}6}{2} = 11{,}76\\text{ cm}^2$.",
      },
      {
        id: 'dnb-2023-metro-ex2-u2',
        exerciseId: 'dnb-2023-metropole-ex2',
        orderIndex: 1,
        label: 'Question 3 (Droites parallèles & Thalès — longueur AH)',
        prompt:
          "1) Montrer que les droites $(ED)$ et $(HA)$ sont parallèles.\n2) Sachant que $ED = BC = 4{,}2\\text{ cm}$, $EA = 5{,}6\\text{ cm}$ et $EF = 7\\text{ cm}$ ($F, A, E$ alignés, $AF = 7 - 5{,}6 = 1{,}4\\text{ cm}$ ? Non : $E, A, F$ alignés avec $A \\in [EF]$, donc $FA = EF - EA = 1{,}4\\text{ cm}$), calculer $AH$.",
        admittedPrerequisites: '$(ED) \\perp (CD)$ car $BCDE$ est un rectangle, et $(HA) \\perp (CD)$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 10,
        hints: [
          'Deux droites perpendiculaires à une même droite $(CD)$ sont parallèles.',
          'Applique Thalès dans $FED$ et $FAH$ : $\\frac{FA}{FE} = \\frac{AH}{ED}$.',
        ],
        officialSolution:
          "1) $(ED) \\perp (CD)$ (car $BCDE$ est un rectangle) et $(HA) \\perp (CD)$, donc $(ED) // (HA)$.\n2) $F, A, E$ alignés et $F, H, D$ alignés avec $(ED) // (HA)$. D'après le théorème de Thalès : $\\frac{FA}{FE} = \\frac{AH}{ED}$, soit $\\frac{1{,}4}{7} = \\frac{AH}{4{,}2}$, d'où $AH = \\frac{1{,}4 \\times 4{,}2}{7} = 0{,}84\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-metropole-ex3',
    title: 'Métropole 2023 — Exercice 3 : QCM multi-thèmes',
    year: 2023,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'algo',
    totalPoints: 20,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 26 juin 2023, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2023',
    context: "QCM officiel à 5 questions (3 choix A, B ou C par question).",
    units: [
      {
        id: 'dnb-2023-metro-ex3-u1',
        exerciseId: 'dnb-2023-metropole-ex3',
        orderIndex: 0,
        label: 'Questions 1–5 (Pourcentages, facteurs premiers, probas, rotation, volume)',
        prompt:
          "1) Dans une classe de $25$ élèves, $60\\,\\%$ sont des filles. Combien y a-t-il de filles ? (A: 10 ; B: 15 ; C: 20)\n2) Décomposition en facteurs premiers de $126$ ? (A: $2\\times 9\\times 7$ ; B: $2^2\\times 5^2+2\\times 13$ ; C: $2\\times 3^2\\times 7$)\n3) Sac de $17$ jetons rouges, $23$ jaunes et $20$ bleus. Probabilité d'obtenir rouge ou jaune ? (A: $\\frac{2}{3}$ ; B: $0{,}6$ ; C: $\\frac{17}{23}$)\n4) Volume en litres d'un pavé droit de dimensions $2\\text{ m}$, $1{,}3\\text{ m}$ et $1{,}5\\text{ m}$ ($1\\text{ m}^3 = 1000\\text{ L}$) ? (A: $2{,}6$ ; B: $3900$ ; C: $3000$)",
        admittedPrerequisites: 'Aucune justification demandée.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 20,
        hints: ['Pour la question 2, $9$ n’est pas premier ! Pour la 3, $17+23=40$ sur $60$.'],
        officialSolution:
          "1) Réponse B ($15$, car $25 \\times 0{,}6 = 15$).\n2) Réponse C ($2 \\times 3^2 \\times 7 = 126$).\n3) Réponse A ($\\frac{40}{60} = \\frac{2}{3}$).\n4) Réponse B ($2 \\times 1{,}3 \\times 1{,}5 = 3{,}9\\text{ m}^3 = 3900\\text{ L}$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-metropole-ex4',
    title: 'Métropole 2023 — Exercice 4 : Escalier en bois (Trigonométrie & Scratch)',
    year: 2023,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'geometrie',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 26 juin 2023, Ex. 4)',
    genericUrl: 'https://www.apmep.fr/Brevet-2023',
    context:
      "Un escalier a une hauteur totale $BC = 272\\text{ cm}$. Chaque marche mesure $17\\text{ cm}$ de hauteur et $27\\text{ cm}$ de profondeur. Le triangle $ABC$ est rectangle en $B$.",
    units: [
      {
        id: 'dnb-2023-metro-ex4-u1',
        exerciseId: 'dnb-2023-metropole-ex4',
        orderIndex: 0,
        label: 'Questions 1–2 (Trigonométrie — angle BAC)',
        prompt:
          "1) Montrer qu'il faut $16$ marches et que $AB = 432\\text{ cm}$.\n2) Calculer la mesure de l'angle $\\widehat{BAC}$ (arrondie au degré près) et dire si l'escalier est agréable (angle entre $25^\\circ$ et $40^\\circ$).",
        admittedPrerequisites: '$ABC$ rectangle en $B$, $BC = 272\\text{ cm}$, $AB = 432\\text{ cm}$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 12,
        hints: ['Dans $ABC$ rectangle en $B$, $\\tan(\\widehat{BAC}) = \\frac{BC}{AB}$.'],
        officialSolution:
          "1) $272 \\div 17 = 16$ marches, donc $AB = 16 \\times 27 = 432\\text{ cm}$.\n2) Dans $ABC$ rectangle en $B$ : $\\tan(\\widehat{BAC}) = \\frac{BC}{AB} = \\frac{272}{432} = \\frac{17}{27}$, donc $\\widehat{BAC} \\approx 32^\\circ$. Comme $25^\\circ \\le 32^\\circ \\le 40^\\circ$, la montée est agréable.",
      },
      {
        id: 'dnb-2023-metro-ex4-u2',
        exerciseId: 'dnb-2023-metropole-ex4',
        orderIndex: 1,
        label: 'Question 3 (Script Scratch pour dessiner 16 marches)',
        prompt:
          "On veut dessiner l'escalier en Scratch ($1\\text{ cm} = 1\\text{ pas}$) en partant orienté vers la droite :\n• `répéter [...] fois` : `tourner à gauche de [...] degrés`, `avancer de [...] pas`, `tourner à droite de [...] degrés`, `avancer de 27 pas`.\nCompléter les 4 valeurs manquantes.",
        admittedPrerequisites: '16 marches ; hauteur 17 cm ; profondeur 27 cm.',
        primaryArchetypeId: 'algo_scratch_completer',
        maxPoints: 8,
        hints: ['Pour monter verticalement puis repartir à droite, on tourne de $90^\\circ$.'],
        officialSolution:
          "• `répéter 16 fois`\n• `tourner à gauche de 90 degrés`\n• `avancer de 17 pas`\n• `tourner à droite de 90 degrés` (puis `avancer de 27 pas`).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-metropole-ex5',
    title: 'Métropole 2023 — Exercice 5 : Programmes A & B, Fonctions affines & Graphique',
    year: 2023,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 5,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 26 juin 2023, Ex. 5)',
    genericUrl: 'https://www.apmep.fr/Brevet-2023',
    context:
      "Programme A : Choisir un nombre ; multiplier par $-2$ ; ajouter $5$.\nProgramme B : Choisir un nombre ; soustraire $5$ ; multiplier par $3$ ; ajouter $11$.",
    units: [
      {
        id: 'dnb-2023-metro-ex5-u1',
        exerciseId: 'dnb-2023-metropole-ex5',
        orderIndex: 0,
        label: 'Questions 1–2 (Programme de calcul → expression littérale)',
        prompt:
          "1) Calculer les résultats pour $-3$ (Programme A) et $5{,}5$ (Programme B).\n2) Montrer qu'en choisissant $x$, le Programme B donne $3x - 4$.",
        admittedPrerequisites: 'Calcul littéral.',
        primaryArchetypeId: 'nombres_prog_calcul',
        maxPoints: 10,
        hints: ['Programme B : $3(x - 5) + 11 = 3x - 15 + 11$.'],
        officialSolution:
          "1) Prog A avec $-3$ : $(-3)\\times(-2) + 5 = 11$. Prog B avec $5{,}5$ : $(5{,}5 - 5)\\times 3 + 11 = 1{,}5 + 11 = 12{,}5$.\n2) Pour $x$ : $(x - 5)\\times 3 + 11 = 3x - 15 + 11 = 3x - 4$.",
      },
      {
        id: 'dnb-2023-metro-ex5-u2',
        exerciseId: 'dnb-2023-metropole-ex5',
        orderIndex: 1,
        label: 'Questions 3–4 (Égalité de deux fonctions affines)',
        prompt:
          "Déterminer par le calcul le nombre de départ pour lequel les programmes A ($-2x + 5$) et B ($3x - 4$) donnent le même résultat.",
        admittedPrerequisites: 'Équation du premier degré.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 10,
        hints: ['Résous $-2x + 5 = 3x - 4$.'],
        officialSolution:
          "$-2x + 5 = 3x - 4 \\iff 5 + 4 = 3x + 2x \\iff 5x = 9 \\iff x = \\frac{9}{5} = 1{,}8$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

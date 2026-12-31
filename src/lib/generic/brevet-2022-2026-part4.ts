import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T21:05:00.000Z';

export const BREVET_2022_2026_PART4: readonly Exercise[] = [
  {
    id: 'dnb-2022-ce-ex1',
    title: 'Centres étrangers Juin 2022 — Exercice 1 : Fonction affine, tableur & contraposée Pythagore',
    year: 2022,
    center: 'Centres étrangers',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'geometrie',
    totalPoints: 19,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 14 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Partie A : $f(x) = 2x + 3$. Partie B : calcul littéral et triangle $CDE$ tel que $CD = 3{,}6\\text{ cm}$, $CE = 4{,}2\\text{ cm}$ et $DE = 5{,}5\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2022-ce-ex1-u1',
        exerciseId: 'dnb-2022-ce-ex1',
        orderIndex: 0,
        label: 'Partie A & B.1 : Image, tableur et développement (2x−1)(3x+4)−2x',
        prompt:
          "1) Calculer l'image de $-2$ par $f(x) = 2x + 3$.\n2) Dans un tableur ($x$ en `B1`), quelle formule saisir en `B2` pour calculer $f(x)$ ?\n3) Montrer que $(2x - 1)(3x + 4) - 2x = 6x^2 + 3x - 4$.",
        admittedPrerequisites: 'Distributivité double et syntaxe tableur.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 12,
        hints: [
          'Formule tableur : `=2*B1+3`.',
        ],
        officialSolution:
          "1) $f(-2) = 2(-2) + 3 = -1$.\n2) `=2*B1+3`.\n3) $(2x - 1)(3x + 4) - 2x = 6x^2 + 8x - 3x - 4 - 2x = 6x^2 + 3x - 4$.",
      },
      {
        id: 'dnb-2022-ce-ex1-u2',
        exerciseId: 'dnb-2022-ce-ex1',
        orderIndex: 1,
        label: 'Partie B.2 : Contraposée de Pythagore (triangle CDE)',
        prompt:
          "Le triangle $CDE$ tel que $CD = 3{,}6\\text{ cm}$, $CE = 4{,}2\\text{ cm}$ et $DE = 5{,}5\\text{ cm}$ est-il rectangle ?",
        admittedPrerequisites: 'Le plus grand côté est $[DE]$.',
        primaryArchetypeId: 'geom_pythagore_reciproque',
        maxPoints: 7,
        hints: [
          'Compare $DE^2$ et $CD^2 + CE^2$.',
        ],
        officialSolution:
          "$DE^2 = 5{,}5^2 = 30{,}25$ et $CD^2 + CE^2 = 3{,}6^2 + 4{,}2^2 = 12{,}96 + 17{,}64 = 30{,}60$.\nComme $DE^2 \\neq CD^2 + CE^2$, d'après la contraposée du théorème de Pythagore, $CDE$ n'est pas rectangle.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-ce-ex3',
    title: 'Centres étrangers Juin 2022 — Exercice 3 : Trigo, Réciproque de Thalès & Pythagore',
    year: 2022,
    center: 'Centres étrangers',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 21,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 14 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Les points $C, A, E$ sont alignés dans cet ordre et les points $B, A, D$ sont alignés dans cet ordre. $ABC$ est rectangle en $B$ avec $AC = 8\\text{ cm}$ et $\\widehat{BAC} = 60^\\circ$. On donne $AD = 9{,}6\\text{ cm}$ et $AE = 19{,}2\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2022-ce-ex3-u1',
        exerciseId: 'dnb-2022-ce-ex3',
        orderIndex: 0,
        label: '1–2. Trigonométrie (AB = 4 cm) et réciproque de Thalès',
        prompt:
          "1) Prouver que $AB = 4\\text{ cm}$.\n2) En déduire que les droites $(BC)$ et $(DE)$ sont parallèles.",
        admittedPrerequisites: '$ABC$ rectangle en $B$, $\\cos(60^\\circ) = 0{,}5$, $B, A, D$ et $C, A, E$ alignés dans le même ordre.',
        primaryArchetypeId: 'geom_thales_reciproque',
        maxPoints: 12,
        hints: [
          'Calcule $AB = AC \\times \\cos(60^\\circ)$, puis compare les quotients $\\frac{AC}{AB}$ et $\\frac{AE}{AD}$ (ou $\\frac{AB}{AD}$ et $\\frac{AC}{AE}$).',
        ],
        officialSolution:
          "1) $\\cos(60^\\circ) = \\frac{AB}{AC} \\implies AB = 8 \\times 0{,}5 = 4\\text{ cm}$.\n2) $\\frac{AD}{AB} = \\frac{9{,}6}{4} = 2{,}4$ et $\\frac{AE}{AC} = \\frac{19{,}2}{8} = 2{,}4$. Les points $B, A, D$ et $C, A, E$ étant alignés dans le même ordre, d'après la réciproque du théorème de Thalès, $(BC) \\parallel (DE)$.",
      },
      {
        id: 'dnb-2022-ce-ex3-u2',
        exerciseId: 'dnb-2022-ce-ex3',
        orderIndex: 1,
        label: '3–4. Perpendicularité et aire du triangle ADE',
        prompt:
          "1) En déduire que $(DB) \\perp (DE)$.\n2) Calculer l'aire du triangle $ADE$ (arrondie à l'unité).",
        admittedPrerequisites: '$(BC) \\parallel (DE)$ et $(DB) \\perp (BC)$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 9,
        hints: [
          'Dans $ADE$ rectangle en $D$, calcule $DE$ par Pythagore puis $\\frac{AD\\times DE}{2}$.',
        ],
        officialSolution:
          "1) $(DB) \\perp (BC)$ et $(BC) \\parallel (DE)$, donc $(DB) \\perp (DE)$.\n2) $DE^2 = AE^2 - AD^2 = 19{,}2^2 - 9{,}6^2 = 276{,}48 \\implies DE \\approx 16{,}63\\text{ cm}$. Aire$(ADE) = \\frac{9{,}6 \\times \\sqrt{276{,}48}}{2} \\approx 80\\text{ cm}^2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-ce-ex4',
    title: 'Centres étrangers Juin 2022 — Exercice 4 : Scratch Parallélogramme & frise/rosace',
    year: 2022,
    center: 'Centres étrangers',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'algo',
    totalPoints: 15,
    recommendedMinutes: 14,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 14 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Un bloc `motif` trace un parallélogramme de côtés $40$ et $30$ pixels avec un angle aigu de $40^\\circ$ (angles extérieurs $40^\\circ$ et $140^\\circ$).",
    units: [
      {
        id: 'dnb-2022-ce-ex4-u1',
        exerciseId: 'dnb-2022-ce-ex4',
        orderIndex: 0,
        label: 'Partie A & B : Ordre des instructions et rotation de 40° (9 fois)',
        prompt:
          "1) Dans `répéter 2 fois { avancer de 40 ; [1] ; [2] ; [3] }`, dans quel ordre placer : `avancer de 30`, `tourner à gauche de 40 degrés`, `tourner à gauche de 140 degrés` ?\n2) Le programme B répète $9$ fois : `Motif ; tourner à gauche de 40 degrés`. Quelle figure obtient-on (une frise linéaire ou une rosace fermée) ?",
        admittedPrerequisites: 'Angles extérieurs d’un parallélogramme et rotation totale $9 \\times 40^\\circ = 360^\\circ$.',
        primaryArchetypeId: 'algo_scratch_boucles',
        maxPoints: 15,
        hints: [
          'Après le côté de $40$, le lutin tourne de $40^\\circ$ pour tracer le côté de $30$, puis tourne de $140^\\circ$.',
        ],
        officialSolution:
          "1) Ordre : `tourner à gauche de 40 degrés`, `avancer de 30`, `tourner à gauche de 140 degrés`.\n2) $9 \\times 40^\\circ = 360^\\circ$ : le programme B trace une rosace fermée à $9$ pétales autour du point $(0;0)$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-metro-secours-ex1',
    title: 'Métropole Secours Juin 2022 — Exercice 1 : 5 Affirmations (Fractions, Pythagore, Angles)',
    year: 2022,
    center: 'Métropole Secours',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole secours, 30 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Cinq affirmations Vrai/Faux avec justification portant sur les fractions, le développement, la réciproque de Pythagore et les angles d'un triangle.",
    units: [
      {
        id: 'dnb-2022-msec-ex1-u1',
        exerciseId: 'dnb-2022-metro-secours-ex1',
        orderIndex: 0,
        label: 'Affirmations 3 & 4 (Somme de fractions 3/7 + 2/5 + 1/7 et développement)',
        prompt:
          "Vrai ou faux (justifier) :\n1) Hakim mange $\\frac{3}{7}$ du gâteau, Manon $\\frac{2}{5}$ et Chloé $\\frac{1}{7}$. « Ils ont mangé la totalité du gâteau. »\n2) « Pour tout $x$, $(2x + 3)(5x - 4) - 5(3x - 2) = 10x^2 - 8x - 2$. »",
        admittedPrerequisites: 'Addition de fractions de dénominateurs différents et distributivité.',
        primaryArchetypeId: 'nombres_fractions_relatifs',
        maxPoints: 10,
        hints: [
          'Mets $\\frac{3}{7} + \\frac{2}{5} + \\frac{1}{7}$ sur le dénominateur commun $35$.',
        ],
        officialSolution:
          "1) Faux : $\\frac{4}{7} + \\frac{2}{5} = \\frac{20}{35} + \\frac{14}{35} = \\frac{34}{35} \\neq 1$.\n2) Vrai : $(10x^2 - 8x + 15x - 12) - (15x - 10) = 10x^2 - 8x - 2$.",
      },
      {
        id: 'dnb-2022-msec-ex1-u2',
        exerciseId: 'dnb-2022-metro-secours-ex1',
        orderIndex: 1,
        label: 'Affirmation 5 : Angles d’un triangle DEF et mise en équation',
        prompt:
          "Vrai ou faux (justifier) : Dans le triangle $DEF$, $\\widehat{DFE} = 30^\\circ$ et $\\widehat{DEF} = 4\\,\\widehat{FDE}$. « Le triangle $DEF$ est isocèle. »",
        admittedPrerequisites: 'La somme des angles d’un triangle vaut $180^\\circ$.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 10,
        hints: [
          'Pose $x = \\widehat{FDE}$ et résous $30 + 4x + x = 180$.',
        ],
        officialSolution:
          "Vrai : $30 + 4x + x = 180 \\iff 5x = 150 \\iff x = 30^\\circ$. Ainsi $\\widehat{FDE} = \\widehat{DFE} = 30^\\circ$, le triangle $DEF$ est isocèle en $E$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-asie-ex2',
    title: 'Asie Juin 2024 — Exercice 2 : Contraposée de Thalès & comparaison de probabilités',
    year: 2024,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 18,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 18 juin 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "Affirmation 2 : $S, N, O$ sont alignés ($N$ milieu de $[SO]$) et $S, U, D$ sont alignés avec $SU = 5$ et $UD = 6$. Affirmation 3 : une urne contient $4$ rouges et $6$ bleues ; un dé équilibré a $6$ faces.",
    units: [
      {
        id: 'dnb-2024-asie-ex2-u1',
        exerciseId: 'dnb-2024-asie-ex2',
        orderIndex: 0,
        label: 'Affirmation 2 : Contraposée de Thalès (droites (NU) et (OD))',
        prompt:
          "Les droites $(NU)$ et $(OD)$ sont-elles parallèles ? Justifier.",
        admittedPrerequisites: '$N$ milieu de $[SO]$, $SU = 5$, $UD = 6$.',
        primaryArchetypeId: 'geom_thales_reciproque',
        maxPoints: 9,
        hints: [
          'Compare $\\frac{SN}{SO} = \\frac{1}{2}$ et $\\frac{SU}{SD} = \\frac{5}{5+6}$.',
        ],
        officialSolution:
          "$\n\\frac{SN}{SO} = \\frac{1}{2} = 0{,}5$ alors que $\\frac{SU}{SD} = \\frac{5}{11} \\approx 0{,}45$.\nComme $\\frac{SN}{SO} \\neq \\frac{SU}{SD}$, d'après la contraposée du théorème de Thalès, les droites $(NU)$ et $(OD)$ ne sont pas parallèles (Affirmation fausse).",
      },
      {
        id: 'dnb-2024-asie-ex2-u2',
        exerciseId: 'dnb-2024-asie-ex2',
        orderIndex: 1,
        label: 'Affirmation 3 : Comparaison de probabilités (urne vs dé)',
        prompt:
          "La probabilité d'obtenir une boule bleue dans l'urne ($4$ rouges, $6$ bleues) est-elle supérieure à celle d'obtenir un nombre pair avec le dé équilibré à 6 faces ?",
        admittedPrerequisites: 'Équiprobabilité.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 9,
        hints: [
          'Calcule $\\frac{6}{10}$ et $\\frac{3}{6}$.',
        ],
        officialSolution:
          "$P(\\text{bleue}) = \\frac{6}{10} = 0{,}6$ et $P(\\text{pair}) = \\frac{3}{6} = 0{,}5$. Comme $0{,}6 > 0{,}5$, l'affirmation est vraie.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-ce-automatismes',
    title: 'Centres étrangers 2026 — Partie 1 : Automatismes (Médiane, Notation sci., Pourcentage)',
    year: 2026,
    center: 'Centres étrangers',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 6,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres étrangers, 18 juin 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Première partie sans calculatrice du Brevet 2026 Centres étrangers : statistiques, probabilités, notation scientifique, vitesse, factorisation et pourcentage.",
    units: [
      {
        id: 'dnb-2026-ce-auto-u1',
        exerciseId: 'dnb-2026-ce-automatismes',
        orderIndex: 0,
        label: 'Questions 1, 3, 5, 6, 7, 8 (Notation scientifique, factorisation, remise)',
        prompt:
          "1) Donner la médiane des températures : $0^\\circ\\text{C} ; -1^\\circ\\text{C} ; 3^\\circ\\text{C} ; 7^\\circ\\text{C} ; 1^\\circ\\text{C}$.\n2) Donner la notation scientifique de $311\\,200\\,000$.\n3) Charlie roule $2\\text{ h }30\\text{ min}$ à $40\\text{ km/h}$. Quelle distance parcourt-il ?\n4) Factoriser $5x + 5$.\n5) Quel calcul donne le prix d'un article à $80\\text{ €}$ après une baisse de $10\\,\\%$ ?",
        admittedPrerequisites: 'Calcul mental sans calculatrice.',
        primaryArchetypeId: 'nombres_puissances_sci',
        maxPoints: 6,
        hints: [
          'Range les 5 températures dans l’ordre croissant pour la médiane.',
          'Pour $311\\,200\\,000$, compte les chiffres après le $3$.',
        ],
        officialSolution:
          "1) Série ordonnée : $-1 ; 0 ; 1 ; 3 ; 7 \\implies$ médiane $= 1^\\circ\\text{C}$.\n2) $311\\,200\\,000 = 3{,}112 \\times 10^8$.\n3) $2{,}5 \\times 40 = 100\\text{ km}$.\n4) $5x + 5 = 5(x + 1)$.\n5) $80 - \\frac{10}{100} \\times 80$ (soit $72\\text{ €}$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

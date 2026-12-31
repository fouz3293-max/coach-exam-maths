import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:45:00.000Z';

export const BREVET_2025_PART2: readonly Exercise[] = [
  {
    id: 'dnb-2025-metro-sept-ex1',
    title: 'Métropole Septembre 2025 — Exercice 1 : Liste de chansons (Probabilités & durée moyenne)',
    year: 2025,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, septembre 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Une liste de lecture contient $22$ chansons numérotées de $1$ à $22$ : $9$ chants de Noël, $6$ comptines et $7$ berceuses. La durée moyenne d'une chanson est de $2\\text{ min }30\\text{ s}$.",
    units: [
      {
        id: 'dnb-2025-msept-ex1-u1',
        exerciseId: 'dnb-2025-metro-sept-ex1',
        orderIndex: 0,
        label: '1. Durée totale de la liste de lecture',
        prompt:
          "Calculer la durée totale d'écoute de l'ensemble des $22$ chansons, en minutes.",
        admittedPrerequisites: 'Durée moyenne $= 2\\text{ min }30\\text{ s} = 2{,}5\\text{ min}$.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 6,
        hints: [
          'Convertis $2\\text{ min }30\\text{ s}$ en minutes décimales ($2{,}5\\text{ min}$) et multiplie par $22$.',
        ],
        officialSolution:
          "$22 \\times 2{,}5 = 55\\text{ min}$. La durée totale d'écoute est de $55$ minutes.",
      },
      {
        id: 'dnb-2025-msept-ex1-u2',
        exerciseId: 'dnb-2025-metro-sept-ex1',
        orderIndex: 1,
        label: '2–3. Probabilités (comptine, non-berceuse, numéro premier)',
        prompt:
          "On lance la lecture aléatoire d'une chanson.\n1) Quelle est la probabilité d'écouter une comptine ?\n2) Quelle est la probabilité de ne pas écouter une berceuse ?\n3) La probabilité que le numéro de la chanson soit un nombre premier est-elle supérieure à $\\frac{1}{3}$ ?",
        admittedPrerequisites: 'Équiprobabilité sur les 22 chansons numérotées de 1 à 22.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 14,
        hints: [
          'Les nombres premiers entre $1$ et $22$ sont $2, 3, 5, 7, 11, 13, 17, 19$ ($1$ n’est pas premier).',
        ],
        officialSolution:
          "1) $P(\\text{comptine}) = \\frac{6}{22} = \\frac{3}{11}$.\n2) $P(\\text{non-berceuse}) = 1 - \\frac{7}{22} = \\frac{15}{22}$ (ou $\\frac{9+6}{22} = \\frac{15}{22}$).\n3) Les nombres premiers entre $1$ et $22$ sont $2, 3, 5, 7, 11, 13, 17, 19$, soit $8$ numéros. $P(\\text{premier}) = \\frac{8}{22} = \\frac{4}{11} \\approx 0{,}364 > \\frac{1}{3}$. L'affirmation est vraie.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-metro-sept-ex2',
    title: 'Métropole Septembre 2025 — Exercice 2 : QCM (Étendue, puissances, ratio, factorisation)',
    year: 2025,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 2,
    theme: 'algo',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, septembre 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Questionnaire à choix multiples portant sur les statistiques, les volumes, la notation scientifique, la proportionnalité, les pourcentages et la factorisation.",
    units: [
      {
        id: 'dnb-2025-msept-ex2-u1',
        exerciseId: 'dnb-2025-metro-sept-ex2',
        orderIndex: 0,
        label: 'Questions 1–3 (Étendue, conversion volume, écriture scientifique)',
        prompt:
          "1) Donner l'étendue de la série : $5 ; 12 ; 7 ; 17 ; 9$.\n2) Convertir $1\\text{ L}$ en $\\text{dm}^3$.\n3) Donner l'écriture scientifique de $0{,}00086$.",
        admittedPrerequisites: 'Définitions du cours sans justification.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 10,
        hints: [
          'Étendue = maximum $-$ minimum.',
        ],
        officialSolution:
          "1) Étendue $= 17 - 5 = 12$.\n2) $1\\text{ L} = 1\\text{ dm}^3$.\n3) $0{,}00086 = 8{,}6 \\times 10^{-4}$.",
      },
      {
        id: 'dnb-2025-msept-ex2-u2',
        exerciseId: 'dnb-2025-metro-sept-ex2',
        orderIndex: 1,
        label: 'Questions 4–6 (Ratio 3:2, réduction de 75 à 60, factorisation 4x² − 25)',
        prompt:
          "1) Un drapeau a une largeur et une hauteur dans le ratio $3 : 2$. Si sa largeur vaut $120\\text{ cm}$, quelle est sa hauteur ?\n2) Un article passe de $75\\text{ €}$ à $60\\text{ €}$. Quel est le pourcentage de réduction ?\n3) Factoriser l'expression $4x^2 - 25$.",
        admittedPrerequisites: 'Identité remarquable $a^2 - b^2 = (a-b)(a+b)$.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 10,
        hints: [
          'Pour $4x^2 - 25$, reconnais $(2x)^2 - 5^2$.',
        ],
        officialSolution:
          "1) $\\frac{120}{3} \\times 2 = 80\\text{ cm}$.\n2) Réduction $= \\frac{75 - 60}{75} = \\frac{15}{75} = 0{,}20 = 20\\,\\%$.\n3) $4x^2 - 25 = (2x - 5)(2x + 5)$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-metro-sept-ex4',
    title: 'Métropole Septembre 2025 — Exercice 4 : Piscine (Fonction affine & consommation électrique)',
    year: 2025,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 4,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, septembre 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Le niveau d'eau dans une piscine (en cm) en fonction du temps $x$ de remplissage (en minutes) est modélisé par $f(x) = 0{,}5x + 2$. Par ailleurs, la pompe de puissance $0{,}8\\text{ kW}$ fonctionne $992\\text{ h}$ sur la saison au tarif de $0{,}23\\text{ €/kWh}$.",
    units: [
      {
        id: 'dnb-2025-msept-ex4-u1',
        exerciseId: 'dnb-2025-metro-sept-ex4',
        orderIndex: 0,
        label: '1. Fonction affine : antécédent de 17',
        prompt:
          "Déterminer par le calcul la durée $x$ nécessaire pour que la hauteur d'eau atteigne $17\\text{ cm}$.",
        admittedPrerequisites: 'On admet $f(x) = 0{,}5x + 2$.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 10,
        hints: [
          'Résous l’équation $0{,}5x + 2 = 17$.',
        ],
        officialSolution:
          "$0{,}5x + 2 = 17 \\iff 0{,}5x = 15 \\iff x = 30$. Il faut $30$ minutes.",
      },
      {
        id: 'dnb-2025-msept-ex4-u2',
        exerciseId: 'dnb-2025-metro-sept-ex4',
        orderIndex: 1,
        label: '2. Coût de fonctionnement de la pompe',
        prompt:
          "Calculer le coût électrique total du fonctionnement de la pompe sur la saison (arrondi au centime).",
        admittedPrerequisites: 'Énergie (kWh) = Puissance (kW) × Durée (h).',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 10,
        hints: [
          'Calcule d’abord les kWh consommés : $0{,}8 \\times 992$.',
        ],
        officialSolution:
          "Énergie consommée $= 0{,}8 \\times 992 = 793{,}6\\text{ kWh}$.\nCoût $= 793{,}6 \\times 0{,}23 = 182{,}528\\text{ €} \\approx 182{,}53\\text{ €}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-caledonie-ex1',
    title: 'Nouvelle-Calédonie Décembre 2025 — Exercice 1 : QCM Multi-thèmes',
    year: 2025,
    center: 'Nouvelle-Calédonie',
    day: 'Décembre',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Nouvelle-Calédonie, décembre 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Questionnaire à choix multiples de $5$ questions couvrant l'arithmétique, les aires, les fonctions affines, la vitesse moyenne et les pourcentages.",
    units: [
      {
        id: 'dnb-2025-cal-ex1-u1',
        exerciseId: 'dnb-2025-caledonie-ex1',
        orderIndex: 0,
        label: 'Questions 1–5 (Nombre premier, fonction affine, vitesse, pourcentage)',
        prompt:
          "1) Parmi $715$, $717$ et $719$, lequel est un nombre premier ?\n2) Quelle est la nature de la fonction $f(x) = 3(x + 1)$ ?\n3) Un avion parcourt $6980\\text{ km}$ en $9\\text{ h}$. Donner un ordre de grandeur de sa vitesse moyenne.\n4) Calculer $60\\,\\%$ de $730$.",
        admittedPrerequisites: 'Critères de divisibilité et formules de base.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 20,
        hints: [
          '$715$ est divisible par $5$, $717$ est divisible par $3$ ($7+1+7=15$).',
          'Développe $3(x+1) = 3x + 3$.',
        ],
        officialSolution:
          "1) $719$ est premier ($715$ multiple de $5$, $717$ multiple de $3$).\n2) $f(x) = 3x + 3$ est une fonction affine.\n3) $6980 \\div 9 \\approx 775{,}6\\text{ km/h} \\approx 800\\text{ km/h}$.\n4) $0{,}60 \\times 730 = 438$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-caledonie-ex3',
    title: 'Nouvelle-Calédonie Décembre 2025 — Exercice 3 : Programmes de calcul & équation',
    year: 2025,
    center: 'Nouvelle-Calédonie',
    day: 'Décembre',
    exerciseNumber: 3,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Nouvelle-Calédonie, décembre 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "On compare deux programmes de calcul : le programme A qui associe à $x$ l'expression $f(x) = 3x + 12$ et le programme B qui associe $g(x) = 4x - 3$.",
    units: [
      {
        id: 'dnb-2025-cal-ex3-u1',
        exerciseId: 'dnb-2025-caledonie-ex3',
        orderIndex: 0,
        label: '1. Tester un nombre et modéliser',
        prompt:
          "Calculer les résultats des deux programmes pour $x = 5$, puis pour $x = -2$.",
        admittedPrerequisites: 'Substitution dans une expression littérale.',
        primaryArchetypeId: 'nombres_prog_calcul',
        maxPoints: 10,
        hints: [
          'Remplace $x$ par $5$ puis par $-2$ dans $3x+12$ et $4x-3$.',
        ],
        officialSolution:
          "Pour $x = 5$ : $f(5) = 15 + 12 = 27$ et $g(5) = 20 - 3 = 17$.\nPour $x = -2$ : $f(-2) = -6 + 12 = 6$ et $g(-2) = -8 - 3 = -11$.",
      },
      {
        id: 'dnb-2025-cal-ex3-u2',
        exerciseId: 'dnb-2025-caledonie-ex3',
        orderIndex: 1,
        label: '2. Résoudre f(x) = g(x)',
        prompt:
          "Quel nombre de départ donne exactement le même résultat avec les deux programmes ?",
        admittedPrerequisites: 'On admet $f(x) = 3x + 12$ et $g(x) = 4x - 3$.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 10,
        hints: [
          'Résous $3x + 12 = 4x - 3$.',
        ],
        officialSolution:
          "$3x + 12 = 4x - 3 \\iff 12 + 3 = 4x - 3x \\iff x = 15$.\nVérification : $f(15) = 57$ et $g(15) = 57$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-polynesie-ex1',
    title: 'Polynésie Juin 2025 — Exercice 1 : Escalade au collège (Tableur, statistiques & hausse)',
    year: 2025,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 26 juin 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "La répartition par âge des élèves inscrits à l'escalade est : 10 ans (1), 11 ans (3), 12 ans (8), 13 ans (12), 14 ans (4), 15 ans (2). Les âges sont en B1:G1 et les effectifs en B2:G2.",
    units: [
      {
        id: 'dnb-2025-poly-ex1-u1',
        exerciseId: 'dnb-2025-polynesie-ex1',
        orderIndex: 0,
        label: '1–4. Effectif total, formule tableur et proportion',
        prompt:
          "1) Calculer le nombre total d'élèves inscrits.\n2) Quelle formule saisir en H2 pour obtenir ce total ?\n3) Le professeur affirme : « $\\frac{1}{5}$ des élèves ont 14 ans ou plus ». A-t-il raison ?",
        admittedPrerequisites: 'Lecture d’un tableau d’effectifs.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 10,
        hints: [
          'En tableur, utilise `=SOMME(B2:G2)`.',
          'Additionne les effectifs des 14 ans et 15 ans.',
        ],
        officialSolution:
          "1) Total $= 1 + 3 + 8 + 12 + 4 + 2 = 30$ élèves.\n2) `=SOMME(B2:G2)`.\n3) Élèves de 14 ans ou plus : $4 + 2 = 6$. Proportion : $\\frac{6}{30} = \\frac{1}{5}$. Le professeur a raison.",
      },
      {
        id: 'dnb-2025-poly-ex1-u2',
        exerciseId: 'dnb-2025-polynesie-ex1',
        orderIndex: 1,
        label: '5–6. Moyenne des âges et hausse de 10 %',
        prompt:
          "1) L'année dernière, la moyenne des âges était de $13$ ans. La moyenne de cette année a-t-elle augmenté ?\n2) L'association prévoit une hausse de $10\\,\\%$ des effectifs. Combien d'élèves seront inscrits l'année prochaine ?",
        admittedPrerequisites: 'Effectif total cette année $= 30$ élèves.',
        primaryArchetypeId: 'donnees_pourcentages',
        maxPoints: 10,
        hints: [
          'Calcule la moyenne pondérée des âges.',
          'Augmenter de $10\\,\\%$ revient à multiplier par $1{,}10$.',
        ],
        officialSolution:
          "1) Moyenne $= \\frac{10\\times 1 + 11\\times 3 + 12\\times 8 + 13\\times 12 + 14\\times 4 + 15\\times 2}{30} = \\frac{10+33+96+156+56+30}{30} = \\frac{381}{30} = 12{,}7$ ans $< 13$ ans. Elle n'a pas augmenté (elle a diminué).\n2) $30 \\times 1{,}10 = 33$ élèves.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-polynesie-ex2',
    title: 'Polynésie Juin 2025 — Exercice 2 : Jardin botanique (Pythagore, trigo, Thalès, vitesse)',
    year: 2025,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 22,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 26 juin 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Le jardin botanique $ABCD$ est tel que les diagonales $[AC]$ et $[BD]$ se coupent en $E$. Le triangle $ABD$ est rectangle en $A$, $AB = 500\\text{ m}$, $BE = 250\\text{ m}$, $DE = 750\\text{ m}$, et le triangle $CDE$ est rectangle en $C$ avec $(AB) \\parallel (DC)$.",
    units: [
      {
        id: 'dnb-2025-poly-ex2-u1',
        exerciseId: 'dnb-2025-polynesie-ex2',
        orderIndex: 0,
        label: '1–2. Longueur DB et calcul de AD par Pythagore',
        prompt:
          "1) Calculer $DB$.\n2) Dans le triangle $ABD$ rectangle en $A$, montrer que $AD \\approx 866\\text{ m}$ (arrondi au mètre).",
        admittedPrerequisites: '$E \\in [BD]$ avec $BE = 250\\text{ m}$ et $DE = 750\\text{ m}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 8,
        hints: [
          'Attention, l’hypoténuse du triangle rectangle $ABD$ est $[DB]$.',
        ],
        officialSolution:
          "1) $DB = BE + DE = 250 + 750 = 1000\\text{ m}$.\n2) Par Pythagore dans $ABD$ rectangle en $A$ : $AD^2 = DB^2 - AB^2 = 1000^2 - 500^2 = 750\\,000$, donc $AD = \\sqrt{750\\,000} \\approx 866\\text{ m}$.",
      },
      {
        id: 'dnb-2025-poly-ex2-u2',
        exerciseId: 'dnb-2025-polynesie-ex2',
        orderIndex: 1,
        label: '3. Trigonométrie : angle EAB (triangle rectangle ABE ? / ABD)',
        prompt:
          "Dans le triangle rectangle $ABD$, calculer $\\cos(\\widehat{ABD})$ puis en déduire la mesure de l'angle $\\widehat{ABD}$.",
        admittedPrerequisites: '$AB = 500\\text{ m}$ et $DB = 1000\\text{ m}$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 6,
        hints: [
          '$\\cos(\\widehat{ABD}) = \\frac{AB}{DB} = \\frac{500}{1000} = 0{,}5$.',
        ],
        officialSolution:
          "$\\cos(\\widehat{ABD}) = \\frac{500}{1000} = 0{,}5$, d'où $\\widehat{ABD} = 60^\\circ$.",
      },
      {
        id: 'dnb-2025-poly-ex2-u3',
        exerciseId: 'dnb-2025-polynesie-ex2',
        orderIndex: 2,
        label: '4–5. Thalès (CD = 1500 m) et tour du jardin en moins d’1 h',
        prompt:
          "1) En utilisant $(AB) \\parallel (DC)$, montrer par Thalès que $CD = 1500\\text{ m}$.\n2) On donne $BC \\approx 1323\\text{ m}$. Un piéton marche à $1{,}1\\text{ m/s}$. Met-il moins d'une heure pour faire le tour du quadrilatère $ABCD$ ?",
        admittedPrerequisites: '$AB = 500\\text{ m}$, $BE = 250\\text{ m}$, $DE = 750\\text{ m}$, $AD \\approx 866\\text{ m}$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 8,
        hints: [
          'Configuration papillon de centre $E$ : $\\frac{ED}{EB} = \\frac{CD}{AB}$.',
          'Calcule le périmètre $AB + BC + CD + DA$, puis divise par $1{,}1\\text{ m/s}$ et compare à $3600\\text{ s}$.',
        ],
        officialSolution:
          "1) Par Thalès dans les triangles $EAB$ et $ECD$ : $\\frac{CD}{AB} = \\frac{ED}{EB}$, soit $\\frac{CD}{500} = \\frac{750}{250} = 3$, donc $CD = 1500\\text{ m}$.\n2) Périmètre $= 500 + 1323 + 1500 + 866 = 4189\\text{ m}$.\nTemps $= \\frac{4189}{1{,}1} \\approx 3808\\text{ s} > 3600\\text{ s}$ ($1\\text{ h}$). Non, il met plus d'une heure (environ $1\\text{ h }3\\text{ min}$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-polynesie-ex4',
    title: 'Polynésie Juin 2025 — Exercice 4 : Programme de calcul & fonction affine',
    year: 2025,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 26 juin 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Un programme de calcul consiste à : choisir un nombre $x$, calculer $(x + 4)(x - 2)$, puis soustraire le carré du nombre de départ ($x^2$).",
    units: [
      {
        id: 'dnb-2025-poly-ex4-u1',
        exerciseId: 'dnb-2025-polynesie-ex4',
        orderIndex: 0,
        label: '1–2. Tester 5 puis développer (x + 4)(x − 2) − x²',
        prompt:
          "1) Montrer que si on choisit $5$ comme nombre de départ, on obtient $2$.\n2) Montrer que pour tout $x$, le résultat du programme est égal à $2x - 8$.",
        admittedPrerequisites: 'Double distributivité.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 10,
        hints: [
          'Développe $(x+4)(x-2) = x^2 - 2x + 4x - 8$, puis soustrais $x^2$.',
        ],
        officialSolution:
          "1) $(5 + 4)(5 - 2) - 5^2 = 9 \\times 3 - 25 = 27 - 25 = 2$.\n2) $(x + 4)(x - 2) - x^2 = x^2 - 2x + 4x - 8 - x^2 = 2x - 8$.",
      },
      {
        id: 'dnb-2025-poly-ex4-u2',
        exerciseId: 'dnb-2025-polynesie-ex4',
        orderIndex: 1,
        label: '3–4. Image de 4 et antécédent de 100',
        prompt:
          "Soit $f(x) = 2x - 8$.\n1) Calculer l'image de $4$ par $f$.\n2) Quel nombre de départ faut-il choisir pour obtenir $100$ ?",
        admittedPrerequisites: 'On admet $f(x) = 2x - 8$.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 10,
        hints: [
          'Résous $2x - 8 = 100$.',
        ],
        officialSolution:
          "1) $f(4) = 2 \\times 4 - 8 = 0$.\n2) $2x - 8 = 100 \\iff 2x = 108 \\iff x = 54$. Il faut choisir $54$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-amnord-ex1',
    title: 'Amérique du Nord Juin 2025 — Exercice 1 : 5 Situations indépendantes',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 4 juin 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Cinq courtes situations indépendantes portant sur les probabilités, l'arithmétique, les pourcentages, l'agrandissement d'aires et les statistiques.",
    units: [
      {
        id: 'dnb-2025-amnord-ex1-u1',
        exerciseId: 'dnb-2025-amnord-ex1',
        orderIndex: 0,
        label: 'Situations 1–3 (Urne 40 boules, facteurs premiers 1050, hausse 14 %)',
        prompt:
          "1) Une urne contient $5$ boules rouges, $20$ vertes et $15$ blanches. Quelle est la probabilité de tirer une boule verte ?\n2) Décomposer $1050$ en produit de facteurs premiers.\n3) Un article coûte $25\\text{ €}$. Quel est son prix après une augmentation de $14\\,\\%$ ?",
        admittedPrerequisites: 'Notions de base de 3e.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 10,
        hints: [
          'Pour $1050$, commence par $1050 = 10 \\times 105$.',
          'Augmenter de $14\\,\\%$ revient à multiplier par $1{,}14$.',
        ],
        officialSolution:
          "1) $P(\\text{verte}) = \\frac{20}{40} = \\frac{1}{2} = 0{,}5$.\n2) $1050 = 2 \\times 3 \\times 5^2 \\times 7$.\n3) $25 \\times 1{,}14 = 28{,}50\\text{ €}$.",
      },
      {
        id: 'dnb-2025-amnord-ex1-u2',
        exerciseId: 'dnb-2025-amnord-ex1',
        orderIndex: 1,
        label: 'Situations 4–5 (Agrandissement 2,5 et moyenne/médiane des tailles)',
        prompt:
          "4) Le polygone 2 est un agrandissement du polygone 1 de coefficient $2{,}5$. L'aire du polygone 1 est $7{,}5\\text{ cm}^2$. Calculer l'aire du polygone 2.\n5) Les tailles (en cm) d'une classe sont : $152\\,(2)$, $157\\,(4)$, $160\\,(2)$, $162\\,(5)$, $165\\,(2)$, $170\\,(4)$, $174\\,(6)$, $180\\,(5)$. Calculer la moyenne et la médiane.",
        admittedPrerequisites: 'Si les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 10,
        hints: [
          'Effectif total $= 2+4+2+5+2+4+6+5 = 30$. La médiane est la moyenne de la 15e et 16e valeur.',
        ],
        officialSolution:
          "4) $\\text{Aire}_2 = 7{,}5 \\times 2{,}5^2 = 7{,}5 \\times 6{,}25 = 46{,}875\\text{ cm}^2$.\n5) Somme $= 5016$, effectif $= 30$, moyenne $= \\frac{5016}{30} = 167{,}2\\text{ cm}$. La 15e valeur est $165$ et la 16e est $170$, donc la médiane vaut $\\frac{165+170}{2} = 167{,}5\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-amnord-ex2',
    title: 'Amérique du Nord Juin 2025 — Exercice 2 : Géométrie (Pythagore, Thalès, Trigo, Aire)',
    year: 2025,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 20,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 4 juin 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Les points $A, B, E, M$ sont alignés dans cet ordre, et $A, C, D$ sont alignés dans cet ordre. $ABC$ est rectangle en $B$ et $ADE$ est rectangle en $E$. On donne $AD = 70\\text{ m}$, $BC = 30\\text{ m}$, $AC = 50\\text{ m}$ et $\\widehat{DME} = 60^\\circ$.",
    units: [
      {
        id: 'dnb-2025-amnord-ex2-u1',
        exerciseId: 'dnb-2025-amnord-ex2',
        orderIndex: 0,
        label: '1–3. Pythagore (AB) et Thalès (DE = 42 m)',
        prompt:
          "1) Calculer la longueur $AB$.\n2) Montrer que $(DE) \\parallel (BC)$.\n3) En déduire que $DE = 42\\text{ m}$.",
        admittedPrerequisites: 'Triangles rectangles $ABC$ en $B$ et $ADE$ en $E$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 10,
        hints: [
          'Dans $ABC$, $AB^2 = AC^2 - BC^2$.',
          'Deux droites perpendiculaires à une même droite $(AM)$ sont parallèles.',
        ],
        officialSolution:
          "1) $AB^2 = 50^2 - 30^2 = 2500 - 900 = 1600$, donc $AB = 40\\text{ m}$.\n2) $(BC) \\perp (AM)$ et $(DE) \\perp (AM)$, donc $(DE) \\parallel (BC)$.\n3) Par Thalès dans $ADE$ et $ACB$ : $\\frac{DE}{BC} = \\frac{AD}{AC}$, soit $\\frac{DE}{30} = \\frac{70}{50}$, donc $DE = \\frac{30 \\times 70}{50} = 42\\text{ m}$.",
      },
      {
        id: 'dnb-2025-amnord-ex2-u2',
        exerciseId: 'dnb-2025-amnord-ex2',
        orderIndex: 1,
        label: '4–5. Trigonométrie (EM ≈ 24,2 m) et aire de AMD',
        prompt:
          "1) Dans le triangle $DEM$ rectangle en $E$, montrer que $EM \\approx 24{,}2\\text{ m}$.\n2) En déduire l'aire du triangle $AMD$ (on trouve d'abord $AE$ par Thalès : $AE = 56\\text{ m}$).",
        admittedPrerequisites: '$DE = 42\\text{ m}$, $\\widehat{DME} = 60^\\circ$, $AB = 40\\text{ m}$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 10,
        hints: [
          'Utilise $\\tan(\\widehat{DME}) = \\frac{DE}{EM}$.',
          'Par Thalès, $\\frac{AE}{40} = \\frac{70}{50} \\implies AE = 56\\text{ m}$, donc $AM = AE + EM$.',
        ],
        officialSolution:
          "1) $\\tan(60^\\circ) = \\frac{42}{EM} \\implies EM = \\frac{42}{\\tan(60^\\circ)} \\approx 24{,}2\\text{ m}$.\n2) Par Thalès, $AE = \\frac{70 \\times 40}{50} = 56\\text{ m}$, donc $AM \\approx 56 + 24{,}2 = 80{,}2\\text{ m}$.\nAire$(AMD) = \\frac{AM \\times DE}{2} \\approx \\frac{80{,}2 \\times 42}{2} \\approx 1684\\text{ m}^2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

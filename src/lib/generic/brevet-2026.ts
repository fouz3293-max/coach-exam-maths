import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T10:00:00.000Z';

export const BREVET_2026: readonly Exercise[] = [
  {
    id: 'dnb-2026-metropole-automatismes',
    title: 'Métropole 2026 — Partie 1 : Automatismes (QCM & Calcul rapide)',
    year: 2026,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 6,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 30 juin 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Première partie du nouveau Brevet 2026 : série de questions rapides sans calculatrice portant sur les automatismes de calcul, la proportionnalité, les graphiques et les grandeurs.",
    units: [
      {
        id: 'dnb-2026-metro-auto-u1',
        exerciseId: 'dnb-2026-metropole-automatismes',
        orderIndex: 0,
        label: 'Questions 1–6 (Fractions, relatifs, équation, notation scientifique)',
        prompt:
          "1) Donner une écriture du nombre $0{,}75$ sous la forme d'une fraction.\n2) Calculer la somme $-4{,}7 + 3{,}5$.\n3) Résoudre mentalement l'équation $10x + 16 = -64$.\n4) Donner la notation scientifique de $0{,}00458$.",
        admittedPrerequisites: 'Calcul mental sans justification exigée.',
        primaryArchetypeId: 'algo_automatismes_calcul',
        maxPoints: 3,
        hints: [
          'Pour $0{,}75$, pense à $\\frac{75}{100}$ puis simplifie par $25$.',
          'Pour la notation scientifique, place la virgule juste après le premier chiffre non nul : $4{,}58 \\times 10^{?}$.',
        ],
        officialSolution:
          "1) $0{,}75 = \\frac{75}{100} = \\frac{3}{4}$.\n2) $-4{,}7 + 3{,}5 = -1{,}2$.\n3) $10x = -64 - 16 = -80$, donc $x = -8$.\n4) $0{,}00458 = 4{,}58 \\times 10^{-3}$.",
      },
      {
        id: 'dnb-2026-metro-auto-u2',
        exerciseId: 'dnb-2026-metropole-automatismes',
        orderIndex: 1,
        label: 'Questions 7–9 (Proportionnalité, probabilités, périmètre, cosinus)',
        prompt:
          "1) Un tableau de proportionnalité donne $6 \\mapsto 18$ et $12 \\mapsto a$. Combien vaut $a$ ?\n2) Un sac contient $10$ boules rouges, $4$ bleues et $6$ vertes. Quelle est la probabilité d'obtenir une boule bleue ?\n3) Un rectangle mesure $10\\text{ mm}$ de long sur $5\\text{ mm}$ de large. Quel est son périmètre ?\n4) Dans le triangle $DEF$ rectangle en $E$ avec $DE = 6\\text{ cm}$, $EF = 8\\text{ cm}$ et $DF = 10\\text{ cm}$, que vaut $\\cos(\\widehat{EDF})$ ?",
        admittedPrerequisites: 'Calcul mental et lecture directe.',
        primaryArchetypeId: 'algo_automatismes_geo_stats',
        maxPoints: 3,
        hints: [
          'Le périmètre d’un rectangle est $2 \\times (L + \\ell)$ en $\\text{mm}$ (pas $\\text{mm}^2$).',
          'Cosinus = Côté adjacent / Hypoténuse = $DE / DF$.',
        ],
        officialSolution:
          "1) $12 = 2 \\times 6$, donc $a = 2 \\times 18 = 36$.\n2) Effectif total $= 10 + 4 + 6 = 20$, donc $P(\\text{bleue}) = \\frac{4}{20} = \\frac{1}{5}$.\n3) Périmètre $= 2 \\times (10 + 5) = 30\\text{ mm}$.\n4) $\\cos(\\widehat{EDF}) = \\frac{DE}{DF} = \\frac{6}{10} = \\frac{3}{5}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-metropole-ex1',
    title: 'Métropole 2026 — Exercice 1 : Médailles des Jeux Paralympiques (Statistiques & Pourcentages)',
    year: 2026,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'donnees_fonctions',
    totalPoints: 3,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 30 juin 2026, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Le tableau donne les totaux de médailles obtenues par 9 pays aux Jeux Paralympiques de Paris 2024 : Chine (220), Grande-Bretagne (124 ; dont 49 Or, 44 Argent, 31 Bronze), États-Unis (105), Pays-Bas (56), Brésil (89), Italie (71), Ukraine (82), France (75), Australie (63).",
    units: [
      {
        id: 'dnb-2026-metro-ex1-u1',
        exerciseId: 'dnb-2026-metropole-ex1',
        orderIndex: 0,
        label: 'Questions 3 & 5 (Pourcentages & taux d’évolution)',
        prompt:
          "1) Montrer que l'affirmation suivante est vraie : « Plus de $20\\,\\%$ des médailles obtenues par la Grande-Bretagne sont en bronze. »\n2) Aux Jeux de Tokyo 2021, le Brésil avait obtenu $20$ médailles d'argent. À Paris 2024, il en a obtenu $26$. Quel est le pourcentage d'augmentation ?",
        admittedPrerequisites: 'Grande-Bretagne : 31 médailles de bronze sur 124 au total.',
        primaryArchetypeId: 'donnees_pourcentages',
        maxPoints: 1.5,
        hints: [
          'Calcule la proportion $\\frac{31}{124} \\times 100$.',
          'Pour le taux d’évolution : $\\frac{26 - 20}{20} \\times 100$.',
        ],
        officialSolution:
          "1) $\\frac{31}{124} = 0{,}25 = 25\\,\\% > 20\\,\\%$. L'affirmation est vraie.\n2) $\\frac{26 - 20}{20} = \\frac{6}{20} = 0{,}30 = 30\\,\\%$. Le nombre de médailles d'argent a augmenté de $30\\,\\%$.",
      },
      {
        id: 'dnb-2026-metro-ex1-u2',
        exerciseId: 'dnb-2026-metropole-ex1',
        orderIndex: 1,
        label: 'Question 4 (Médiane d’une série statistique)',
        prompt:
          "Déterminer la médiane de la série des nombres totaux de médailles obtenues par ces 9 pays : 220 ; 124 ; 105 ; 56 ; 89 ; 71 ; 82 ; 75 ; 63. Détailler la démarche et interpréter.",
        admittedPrerequisites: 'Série de 9 valeurs.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 1.5,
        hints: [
          'Range d’abord les 9 nombres dans l’ordre croissant !',
          'Pour 9 valeurs, la médiane est la $\\frac{9+1}{2} = 5^\\text{e}$ valeur.',
        ],
        officialSolution:
          "On classe les 9 valeurs par ordre croissant : $56 < 63 < 71 < 75 < 82 < 89 < 105 < 124 < 220$.\nLa médiane est la $5^\\text{e}$ valeur, soit $82$ médailles. Cela signifie qu'au moins la moitié de ces pays ont obtenu $82$ médailles ou plus (et au moins la moitié en ont obtenu $82$ ou moins).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-metropole-ex2',
    title: 'Métropole 2026 — Exercice 2 : Configuration papillon (Pythagore, Thalès & Triangles semblables)',
    year: 2026,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 30 juin 2026, Ex. 2)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Les droites $(BD)$ et $(CE)$ sont sécantes en $A$, et les droites $(BC)$ et $(DE)$ sont parallèles. On donne $AB = 6{,}4\\text{ cm}$, $AC = 4{,}8\\text{ cm}$, $AD = 4{,}8\\text{ cm}$ et $BC = 8\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2026-metro-ex2-u1',
        exerciseId: 'dnb-2026-metropole-ex2',
        orderIndex: 0,
        label: 'Question 1 (Réciproque de Pythagore)',
        prompt: "Montrer que le triangle $ABC$ est rectangle en $A$.",
        admittedPrerequisites: '$AB = 6{,}4\\text{ cm}$, $AC = 4{,}8\\text{ cm}$, $BC = 8\\text{ cm}$.',
        primaryArchetypeId: 'geom_pythagore_reciproque',
        maxPoints: 1,
        hints: [
          'Le plus grand côté est $[BC]$. Calcule séparément $BC^2$ et $AB^2 + AC^2$.',
        ],
        officialSolution:
          "Le plus grand côté est $[BC]$ : $BC^2 = 8^2 = 64$.\nD'autre part : $AB^2 + AC^2 = 6{,}4^2 + 4{,}8^2 = 40{,}96 + 23{,}04 = 64$.\nComme $BC^2 = AB^2 + AC^2$, d'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.",
      },
      {
        id: 'dnb-2026-metro-ex2-u2',
        exerciseId: 'dnb-2026-metropole-ex2',
        orderIndex: 1,
        label: 'Question 2 (Théorème de Thalès)',
        prompt: "Montrer que $DE = 6\\text{ cm}$ et $AE = 3{,}6\\text{ cm}$.",
        admittedPrerequisites: '$(BD)$ et $(CE)$ sécantes en $A$, $(BC) // (DE)$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 1.5,
        hints: [
          'Écris les 3 rapports de Thalès : $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}$.',
        ],
        officialSolution:
          "Les droites $(BD)$ et $(CE)$ sont sécantes en $A$ et $(BC) // (DE)$. D'après le théorème de Thalès :\n$\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}$, soit $\\frac{4{,}8}{6{,}4} = \\frac{AE}{4{,}8} = \\frac{DE}{8}$.\nAinsi $DE = \\frac{4{,}8 \\times 8}{6{,}4} = 6\\text{ cm}$ et $AE = \\frac{4{,}8 \\times 4{,}8}{6{,}4} = 3{,}6\\text{ cm}$.",
      },
      {
        id: 'dnb-2026-metro-ex2-u3',
        exerciseId: 'dnb-2026-metropole-ex2',
        orderIndex: 2,
        label: 'Questions 3–4 (Angles & Triangles semblables)',
        prompt:
          "Montrer que les angles $\\widehat{ABC}$ et $\\widehat{ADE}$ sont égaux, puis en déduire que les triangles $ABC$ et $ADE$ sont semblables.",
        admittedPrerequisites: '$(BC) // (DE)$ et $ABC$ rectangle en $A$.',
        primaryArchetypeId: 'geom_transformations_semblables',
        maxPoints: 1.5,
        hints: [
          'Les angles $\\widehat{ABC}$ et $\\widehat{ADE}$ sont alternes-internes formés par les droites parallèles $(BC)$ et $(DE)$.',
          'De plus $\\widehat{BAC} = \\widehat{DAE} = 90^\\circ$ (angles opposés par le sommet).',
        ],
        officialSolution:
          "Les droites $(BC)$ et $(DE)$ sont parallèles et coupées par la sécante $(BD)$, donc les angles alternes-internes $\\widehat{ABC}$ et $\\widehat{ADE}$ ont la même mesure.\nDe plus, les angles opposés par le sommet $\\widehat{BAC}$ et $\\widehat{DAE}$ sont égaux (à $90^\\circ$).\nAyant deux angles égaux deux à deux, les triangles $ABC$ et $ADE$ sont semblables.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-metropole-ex3',
    title: 'Métropole 2026 — Exercice 3 : Volume d’une boule & Imprimante 3D',
    year: 2026,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'geometrie',
    totalPoints: 3,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 30 juin 2026, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Partie A : On dispose du graphique donnant le volume d'une boule (en $\\text{cm}^3$) en fonction de son rayon $R$ (en $\\text{cm}$), suivant $V(R) = \\frac{4}{3}\\pi R^3$. Partie B : On fabrique avec une imprimante 3D des boules pleines de rayon $2{,}5\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2026-metro-ex3-u1',
        exerciseId: 'dnb-2026-metropole-ex3',
        orderIndex: 0,
        label: 'Partie A (Lecture graphique d’image et d’antécédent)',
        prompt:
          "À l'aide de la formule $V(R) = \\frac{4}{3}\\pi R^3$ :\n1) Donner une valeur approchée de l'image de $3{,}6$ par cette fonction.\n2) Si le volume vaut $660\\text{ cm}^3$, quel est approximativement son rayon ?",
        admittedPrerequisites: '$V(R) = \\frac{4}{3}\\pi R^3$.',
        primaryArchetypeId: 'donnees_fonctions_lecture',
        maxPoints: 1.5,
        hints: [
          'L’image de $3{,}6$ est $V(3{,}6)$.',
          'Pour l’antécédent de $660$, cherche $R$ tel que $\\frac{4}{3}\\pi R^3 \\approx 660$.',
        ],
        officialSolution:
          "1) L'image de $3{,}6$ est environ $195\\text{ cm}^3$ (graphiquement autour de $195$–$200\\text{ cm}^3$).\n2) Un volume de $660\\text{ cm}^3$ correspond à un rayon d'environ $5{,}4\\text{ cm}$.",
      },
      {
        id: 'dnb-2026-metro-ex3-u2',
        exerciseId: 'dnb-2026-metropole-ex3',
        orderIndex: 1,
        label: 'Partie B (Volume d’une boule & masse volumique)',
        prompt:
          "1) Montrer que le volume d'une boule de rayon $2{,}5\\text{ cm}$, arrondi à l'unité, est égal à $65\\text{ cm}^3$.\n2) Avec une bobine de $1\\,000\\text{ cm}^3$ de plastique, combien de boules peut-on fabriquer au maximum ?\n3) La masse volumique est $0{,}9\\text{ g/cm}^3$. Calculer la masse d'une boule (en prenant $65\\text{ cm}^3$).",
        admittedPrerequisites: '$V = \\frac{4}{3} \\times \\pi \\times R^3$.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 1.5,
        hints: [
          'Remplace $R$ par $2{,}5$ : $V = \\frac{4}{3} \\times \\pi \\times 2{,}5^3$.',
          'Pour le nombre maximal de boules, divise $1\\,000$ par $65$ (ou par la valeur exacte) et prends l’entier inférieur.',
        ],
        officialSolution:
          "1) $V = \\frac{4}{3} \\times \\pi \\times 2{,}5^3 = \\frac{62{,}5\\pi}{3} \\approx 65{,}45\\text{ cm}^3$, soit $65\\text{ cm}^3$ arrondi à l'unité.\n2) $1\\,000 \\div 65{,}45 \\approx 15{,}28$ (ou $1\\,000 \\div 65 \\approx 15{,}38$). On peut fabriquer au maximum $15$ boules.\n3) $m = 65 \\times 0{,}9 = 58{,}5\\text{ g}$ (ou $58{,}9\\text{ g}$ avec la valeur exacte).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-metropole-ex4',
    title: 'Métropole 2026 — Exercice 4 : Sachets de bonbons (Facteurs premiers & diviseurs communs)',
    year: 2026,
    center: 'Métropole',
    day: 'Juin',
    exerciseNumber: 5,
    theme: 'nombres',
    totalPoints: 2,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 30 juin 2026, Ex. 4)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "On dispose de $112$ bonbons à la fraise et de $140$ bonbons au caramel. Tous les sachets ont la même composition et tous les bonbons sont utilisés.",
    units: [
      {
        id: 'dnb-2026-metro-ex4-u1',
        exerciseId: 'dnb-2026-metropole-ex4',
        orderIndex: 0,
        label: 'Questions 1–3 (Divisibilité, facteurs premiers, partage maximal)',
        prompt:
          "1) Peut-on constituer $16$ sachets ?\n2) La décomposition en facteurs premiers de $112$ est $2^4 \\times 7$. Quelle est celle de $140$ ?\n3) Quel nombre maximal de sachets pourra-t-on constituer et quelle sera la composition de chaque sachet ?",
        admittedPrerequisites: '$112 = 2^4 \\times 7$.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 2,
        hints: [
          'Teste si $16$ divise à la fois $112$ et $140$.',
          'Pour trouver le plus grand diviseur commun, prends les facteurs premiers communs avec le plus petit exposant entre $2^4 \\times 7$ et $2^2 \\times 5 \\times 7$.',
        ],
        officialSolution:
          "1) $140 = 16 \\times 8 + 12$ : $16$ ne divise pas $140$, donc on ne peut pas faire $16$ sachets.\n2) $140 = 2^2 \\times 5 \\times 7$.\n3) Le plus grand diviseur commun à $112$ et $140$ est $2^2 \\times 7 = 28$. On peut faire au maximum $28$ sachets, contenant chacun $112 \\div 28 = 4$ bonbons à la fraise et $140 \\div 28 = 5$ bonbons au caramel.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:00:00.000Z';

export const BREVET_2025_SUITE: readonly Exercise[] = [
  // ================= ASIE 2025 =================
  {
    id: 'dnb-2025-asie-ex1',
    title: 'Asie 2025 — Exercice 1 : QCM (Probabilité, Pourcentage, Statistiques & Fonction affine)',
    year: 2025,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 16,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 9 juin 2025, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context: "QCM officiel à 4 questions sans justification exigée.",
    units: [
      {
        id: 'dnb-2025-asie-ex1-u1',
        exerciseId: 'dnb-2025-asie-ex1',
        orderIndex: 0,
        label: 'Questions 1–4 (Urne, coefficient 70 %, moyenne de 5 valeurs, fonction affine)',
        prompt:
          "1) Une urne contient $4$ boules bleues, $6$ violettes, $7$ rouges et $3$ jaunes. Probabilité de tirer une boule violette ? (A: $\\frac{6}{14}$ ; B: $\\frac{1}{4}$ ; C: $\\frac{3}{10}$ ; D: $\\frac{14}{20}$)\n2) Prendre $70\\,\\%$ d'un nombre revient à le multiplier par : (A: $0{,}30$ ; B: $0{,}70$ ; C: $1{,}70$ ; D: $1{,}30$)\n3) Série : $7 ; 18 ; 12 ; 13 ; 15$. Laquelle est vraie ? (A: étendue $= 8$ ; B: médiane $= 12$ ; C: moyenne $= 53$ ; D: moyenne $= 13$)\n4) Une droite passe par $(0 ; 4)$ et $(1 ; 2)$. Expression de $f$ ? (A: $2x+4$ ; B: $4x-2$ ; C: $-2x+4$ ; D: $-4x+2$)",
        admittedPrerequisites: 'Aucune justification demandée.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 16,
        hints: ['Pour la série, trie d’abord $7 < 12 < 13 < 15 < 18$.'],
        officialSolution:
          "1) Réponse C ($\\frac{6}{20} = \\frac{3}{10}$).\n2) Réponse B ($0{,}70$).\n3) Réponse D (moyenne $= \\frac{7+18+12+13+15}{5} = 13$).\n4) Réponse C ($f(0)=4$ et pente $\\frac{2-4}{1-0} = -2$, donc $f(x) = -2x+4$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-asie-ex2',
    title: 'Asie 2025 — Exercice 2 : Géométrie (Pythagore, Thalès & Agrandissement k²)',
    year: 2025,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 24,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 9 juin 2025, Ex. 2)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Les points $G, C, E$ sont alignés ; les points $F, C, D$ sont alignés ; $(GF) // (DE)$. Le triangle $CDE$ est rectangle en $D$ avec $CD = 21{,}6\\text{ cm}$, $CE = 29{,}1\\text{ cm}$, $FC = 17{,}2\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2025-asie-ex2-u1',
        exerciseId: 'dnb-2025-asie-ex2',
        orderIndex: 0,
        label: 'Questions 1–2 (Pythagore — longueur DE & aire CDE)',
        prompt: "1) Montrer que $DE = 19{,}5\\text{ cm}$.\n2) Calculer l'aire du triangle $CDE$.",
        admittedPrerequisites: '$CDE$ rectangle en $D$, $CD = 21{,}6$, $CE = 29{,}1$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 10,
        hints: ['$DE^2 = CE^2 - CD^2$.'],
        officialSolution:
          "1) $CDE$ est rectangle en $D$, donc $DE^2 = 29{,}1^2 - 21{,}6^2 = 846{,}81 - 466{,}56 = 380{,}25$, d'où $DE = \\sqrt{380{,}25} = 19{,}5\\text{ cm}$.\n2) Aire $= \\frac{21{,}6 \\times 19{,}5}{2} = 210{,}6\\text{ cm}^2$.",
      },
      {
        id: 'dnb-2025-asie-ex2-u2',
        exerciseId: 'dnb-2025-asie-ex2',
        orderIndex: 1,
        label: 'Question 3 (Thalès — longueur GF)',
        prompt: "Calculer la longueur $GF$ arrondie au millimètre près.",
        admittedPrerequisites: '$G, C, E$ et $F, C, D$ alignés ; $(GF) // (DE)$ ; $DE = 19{,}5$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 7,
        hints: ['$\\frac{GF}{DE} = \\frac{FC}{CD}$.'],
        officialSolution:
          "D'après le théorème de Thalès : $\\frac{GF}{19{,}5} = \\frac{17{,}2}{21{,}6}$, d'où $GF = 19{,}5 \\times \\frac{17{,}2}{21{,}6} \\approx 15{,}5\\text{ cm}$.",
      },
      {
        id: 'dnb-2025-asie-ex2-u3',
        exerciseId: 'dnb-2025-asie-ex2',
        orderIndex: 2,
        label: 'Question 4 (Triangles semblables & rapport des aires k² = 1/9)',
        prompt:
          "Un triangle $ABC$ semblable à $EDC$ a pour aire $23{,}4\\text{ cm}^2$.\n1) Montrer que son aire vaut $\\frac{1}{9}$ de celle de $CDE$.\n2) En déduire la longueur $AB$ (homologue de $DE = 19{,}5\\text{ cm}$).",
        admittedPrerequisites: 'Si les aires sont multipliées par $k^2$, les longueurs sont multipliées par $k$.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 7,
        hints: ['$k^2 = \\frac{1}{9} \\implies k = \\frac{1}{3}$.'],
        officialSolution:
          "1) $\\frac{1}{9} \\times 210{,}6 = 23{,}4\\text{ cm}^2$.\n2) Le rapport des aires vaut $k^2 = \\frac{1}{9}$, donc le rapport de réduction des longueurs vaut $k = \\sqrt{\\frac{1}{9}} = \\frac{1}{3}$. Ainsi $AB = \\frac{1}{3} \\times 19{,}5 = 6{,}5\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-asie-ex3',
    title: 'Asie 2025 — Exercice 3 : Périmètres carré/rectangle (Tableur & Mise en équation)',
    year: 2025,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 9 juin 2025, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Rectangle $ABCD$ : $AD = x$ et $AB = 16 - 2x$. Carré $EFGH$ : $EF = 2x$. Tableur : ligne 1 = $x$ (B1:G1 = 1..6), ligne 2 = périmètre du carré, ligne 3 = périmètre du rectangle.",
    units: [
      {
        id: 'dnb-2025-asie-ex3-u1',
        exerciseId: 'dnb-2025-asie-ex3',
        orderIndex: 0,
        label: 'Partie B Q1 (Formule tableur périmètre du carré)',
        prompt:
          "Quelle formule saisir dans la cellule B2 (périmètre du carré de côté $2x$, avec $x$ en B1) avant de l'étirer jusqu'à G2 ?",
        admittedPrerequisites: 'Périmètre d’un carré = $4 \\times \\text{côté}$.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 8,
        hints: ['4 × 2x = 8x, soit `=8*B1` ou `=4*2*B1`.'],
        officialSolution: "En B2, on saisit `=8*B1` (ou `=4*2*B1`).",
      },
      {
        id: 'dnb-2025-asie-ex3-u2',
        exerciseId: 'dnb-2025-asie-ex3',
        orderIndex: 1,
        label: 'Partie B Q2 (Calcul littéral & équation des périmètres égaux)',
        prompt:
          "1) Montrer que le périmètre du rectangle $ABCD$ s'écrit $-2x + 32$.\n2) Déterminer par le calcul la valeur de $x$ pour laquelle les deux périmètres sont égaux.",
        admittedPrerequisites: 'Périmètre carré $= 8x$.',
        primaryArchetypeId: 'nombres_inequations_problemes',
        maxPoints: 12,
        hints: ['Résous $-2x + 32 = 8x$.'],
        officialSolution:
          "1) $2 \\times (x + 16 - 2x) = 2(16 - x) = -2x + 32$.\n2) $-2x + 32 = 8x \\iff 32 = 10x \\iff x = 3{,}2\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-asie-ex5',
    title: 'Asie 2025 — Exercice 5 : Lots de poissons (Facteurs premiers & diviseurs communs)',
    year: 2025,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 5,
    theme: 'nombres',
    totalPoints: 23,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 9 juin 2025, Ex. 5)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Un magasin a reçu $350$ poissons de type A et $300$ poissons de type B, qu'il veut vendre en lots tous identiques sans aucun reste.",
    units: [
      {
        id: 'dnb-2025-asie-ex5-u1',
        exerciseId: 'dnb-2025-asie-ex5',
        orderIndex: 0,
        label: 'Décomposition en facteurs premiers, plus grand diviseur commun & composition des lots',
        prompt:
          "1) Décomposer $350$ et $300$ en produits de facteurs premiers.\n2) Quel nombre maximal de lots identiques le magasin peut-il réaliser ? Quelle sera la composition de chaque lot ?",
        admittedPrerequisites: 'Partage maximal équitable.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 23,
        hints: ['$350 = 2 \\times 5^2 \\times 7$ et $300 = 2^2 \\times 3 \\times 5^2$.'],
        officialSolution:
          "1) $350 = 2 \\times 5^2 \\times 7$ et $300 = 2^2 \\times 3 \\times 5^2$.\n2) Le plus grand diviseur commun à $350$ et $300$ est $2 \\times 5^2 = 50$. On peut réaliser au maximum $50$ lots contenant chacun $350 \\div 50 = 7$ poissons A et $300 \\div 50 = 6$ poissons B.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= AMÉRIQUE DU SUD 2025 =================
  {
    id: 'dnb-2025-amsud-ex1',
    title: 'Amérique du Sud 2025 — Exercice 1 : 5 situations (Arithmétique, Trigo, Probas, Fonctions, Algèbre)',
    year: 2025,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 24,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, nov. 2025, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context: "Cinq situations indépendantes tirées du sujet officiel Amérique du Sud.",
    units: [
      {
        id: 'dnb-2025-amsud-ex1-u1',
        exerciseId: 'dnb-2025-amsud-ex1',
        orderIndex: 0,
        label: 'Situation 2 (Trigonométrie — cosinus 60°)',
        prompt:
          "$ABC$ est un triangle rectangle en $A$ avec $AB = 10\\text{ cm}$ et $BC = 20\\text{ cm}$. Quelle est la mesure de l'angle $\\widehat{ABC}$ ?",
        admittedPrerequisites: '$ABC$ rectangle en $A$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 8,
        hints: ['$\\cos(\\widehat{ABC}) = \\frac{AB}{BC} = \\frac{10}{20} = 0{,}5$.'],
        officialSolution:
          "Dans $ABC$ rectangle en $A$, $\\cos(\\widehat{ABC}) = \\frac{AB}{BC} = \\frac{10}{20} = \\frac{1}{2}$, donc $\\widehat{ABC} = 60^\\circ$.",
      },
      {
        id: 'dnb-2025-amsud-ex1-u2',
        exerciseId: 'dnb-2025-amsud-ex1',
        orderIndex: 1,
        label: 'Situations 1 & 5 (Facteurs premiers de 390 & développement algébrique)',
        prompt:
          "1) Décomposer $390$ en produit de facteurs premiers.\n2) Montrer que l'égalité $(2x - 3)(4x + 5) = 8x^2 - 2x - 15$ est vraie quelle que soit la valeur de $x$.",
        admittedPrerequisites: 'Double distributivité.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 16,
        hints: ['Pour la 2, développe $(2x - 3)(4x + 5)$.'],
        officialSolution:
          "1) $390 = 2 \\times 3 \\times 5 \\times 13$.\n2) Pour tout $x$, $(2x - 3)(4x + 5) = 8x^2 + 10x - 12x - 15 = 8x^2 - 2x - 15$, donc l'égalité est toujours vraie.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-amsud-ex2',
    title: 'Amérique du Sud 2025 — Exercice 2 : Réseaux sociaux (Moyenne, Étendue & Pourcentages)',
    year: 2025,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 2,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, nov. 2025, Ex. 2)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Durées quotidiennes (en min) de 9 élèves : $135 ; 82 ; 104 ; 200 ; 102 ; 17 ; 143 ; 118 ; 62$. Sur $640$ élèves du collège, $400$ ont répondu, dont $50$ passent moins de 1h et $101$ entre 1h et 1h29.",
    units: [
      {
        id: 'dnb-2025-amsud-ex2-u1',
        exerciseId: 'dnb-2025-amsud-ex2',
        orderIndex: 0,
        label: 'Partie 1 (Moyenne, étendue & proportion > 1h30)',
        prompt:
          "1) Calculer le temps moyen et l'étendue de la série des 9 élèves.\n2) L'affirmation « Plus de $50\\,\\%$ des élèves de ce groupe passent plus de 1 h 30 min par jour » est-elle vraie ?",
        admittedPrerequisites: '1 h 30 min = 90 min.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 12,
        hints: ['Compte les valeurs $> 90$ parmi les 9 durées.'],
        officialSolution:
          "1) Moyenne $= \\frac{135+82+104+200+102+17+143+118+62}{9} = \\frac{963}{9} = 107\\text{ min}$. Étendue $= 200 - 17 = 183\\text{ min}$.\n2) $6$ élèves sur $9$ dépassent $90\\text{ min}$, soit $\\frac{6}{9} \\approx 66{,}7\\,\\% > 50\\,\\%$. L'affirmation est vraie.",
      },
      {
        id: 'dnb-2025-amsud-ex2-u2',
        exerciseId: 'dnb-2025-amsud-ex2',
        orderIndex: 1,
        label: 'Partie 2 (Pourcentage de participation & < 1h30)',
        prompt:
          "1) Vérifier que $400$ répondants sur $640$ représentent plus de $60\\,\\%$.\n2) Quel pourcentage des $400$ répondants passent moins de 1 h 30 min ($50 + 101$ élèves) ?",
        admittedPrerequisites: 'Proportions en pourcentages.',
        primaryArchetypeId: 'donnees_pourcentages',
        maxPoints: 8,
        hints: ['$\\frac{400}{640} = 0{,}625$.'],
        officialSolution:
          "1) $\\frac{400}{640} = 0{,}625 = 62{,}5\\,\\% > 60\\,\\%$.\n2) $\\frac{50 + 101}{400} = \\frac{151}{400} = 0{,}3775 = 37{,}75\\,\\%$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-amsud-ex3',
    title: 'Amérique du Sud 2025 — Exercice 3 : Scratch (Triangles équilatéraux, Rotation & Agrandissement)',
    year: 2025,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 3,
    theme: 'algo',
    totalPoints: 15,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, nov. 2025, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Un bloc « triangle » trace un triangle équilatéral de côté `côté`. Programme C : `mettre côté à 20` ; `répéter 4 fois` [ `triangle` ; `mettre côté à côté * 2` ].",
    units: [
      {
        id: 'dnb-2025-amsud-ex3-u1',
        exerciseId: 'dnb-2025-amsud-ex3',
        orderIndex: 0,
        label: 'Questions 1 & 3 (Boucle triangle & évolution de la variable côté)',
        prompt:
          "1) Compléter le bloc « triangle » : `répéter [...] fois` [ `avancer de côté pas` ; `tourner à gauche de [...] degrés` ].\n2) Dans le Programme C (`mettre côté à 20`, puis `répéter 4 fois` [ `triangle` ; `mettre côté à côté * 2` ]), quelles sont les longueurs des 4 triangles tracés (en pas) ?",
        admittedPrerequisites: '1 pas = 0,1 cm.',
        primaryArchetypeId: 'algo_scratch_variables',
        maxPoints: 15,
        hints: ['À chaque tour de boucle, `côté` est multiplié par 2 : 20, 40, ...'],
        officialSolution:
          "1) `répéter 3 fois` et `tourner de 120 degrés`.\n2) Les 4 triangles ont pour côtés successifs $20$, $40$, $80$ et $160$ pas (soit $2\\text{ cm}$, $4\\text{ cm}$, $8\\text{ cm}$ et $16\\text{ cm}$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-amsud-ex5',
    title: 'Amérique du Sud 2025 — Exercice 5 : Glaçons & Verres cylindriques (Volumes & Conversions)',
    year: 2025,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 5,
    theme: 'geometrie',
    totalPoints: 21,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, nov. 2025, Ex. 5)',
    genericUrl: 'https://www.apmep.fr/Brevet-2025',
    context:
      "Chaque glaçon est un pavé droit de $5\\text{ cm} \\times 2{,}5\\text{ cm} \\times 1{,}5\\text{ cm}$. Un moule fait $20$ glaçons et on a $12$ moules. Chaque verre cylindrique a un rayon de $2{,}5\\text{ cm}$ et une hauteur de $15\\text{ cm}$. ($1\\text{ cm}^3 = 1\\text{ mL}$.)",
    units: [
      {
        id: 'dnb-2025-amsud-ex5-u1',
        exerciseId: 'dnb-2025-amsud-ex5',
        orderIndex: 0,
        label: 'Parties 1 & 2 (Volume pavé, volume cylindre & conversions L/cL/mL)',
        prompt:
          "1) Calculer le volume d'un glaçon en $\\text{mL}$. $5\\text{ L}$ d'eau suffisent-ils pour remplir les $12$ moules ($240$ glaçons) ?\n2) Calculer le volume du verre cylindrique ($R = 2{,}5\\text{ cm}$, $h = 15\\text{ cm}$). Combien de verres de $25\\text{ cL}$ peut-on servir avec $30\\text{ L}$ de cocktail ?",
        admittedPrerequisites: '$V_{\\text{cylindre}} = \\pi R^2 h$ ; $1\\text{ L} = 100\\text{ cL} = 1000\\text{ mL}$.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 21,
        hints: ['$240 \\times 18{,}75 = 4500\\text{ mL} = 4{,}5\\text{ L}$.'],
        officialSolution:
          "1) $V_{\\text{glaçon}} = 5 \\times 2{,}5 \\times 1{,}5 = 18{,}75\\text{ cm}^3 = 18{,}75\\text{ mL}$. Pour $240$ glaçons : $240 \\times 18{,}75 = 4500\\text{ mL} = 4{,}5\\text{ L} < 5\\text{ L}$ : oui, $5\\text{ L}$ suffisent.\n2) $V_{\\text{verre}} = \\pi \\times 2{,}5^2 \\times 15 \\approx 295\\text{ mL}$. Avec $30\\text{ L} = 3000\\text{ cL}$, on sert $3000 \\div 25 = 120$ verres.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

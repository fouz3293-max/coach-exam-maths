import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:00:00.000Z';

export const BREVET_2024_SUITE: readonly Exercise[] = [
  {
    id: 'dnb-2024-asie-ex1',
    title: 'Asie 2024 — Exercice 1 : QCM (Nombre premier, Patron cube, Ratio 16:9 & Médiane)',
    year: 2024,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 20,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 18 juin 2024, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context: "QCM officiel à 5 questions sans justification exigée.",
    units: [
      {
        id: 'dnb-2024-asie-ex1-u1',
        exerciseId: 'dnb-2024-asie-ex1',
        orderIndex: 0,
        label: 'Questions 1–5 (Premier, patron cube, 4x² − 9, ratio 16:9, médiane)',
        prompt:
          "1) Lequel de ces nombres est premier ? (A: 1 ; B: 21 ; C: 37 ; D: 54)\n2) Aire totale du patron d'un cube d'arête $5\\text{ cm}$ ? (A: $125\\text{ cm}^2$ ; B: $150\\text{ cm}^2$ ; C: $120\\text{ cm}^2$ ; D: $100\\text{ cm}^2$)\n3) Forme factorisée de $4x^2 - 9$ ? (A: $(4x-3)(4x+3)$ ; B: $(2x-3)(2x+3)$ ; C: $(2x-3)^2$ ; D: $(4x-9)(4x+9)$)\n4) Écran au ratio $16:9$ de longueur $110\\text{ cm}$. Largeur arrondie ? (A: $62\\text{ cm}$ ; B: $103\\text{ cm}$ ; C: $196\\text{ cm}$ ; D: $94\\text{ cm}$)\n5) Médiane de $4{,}1 ; 3{,}67 ; 4{,}23 ; 4{,}5 ; 3{,}4$ ? (A: $0{,}83$ ; B: $4{,}1$ ; C: $4{,}23$ ; D: $3{,}98$)",
        admittedPrerequisites: 'Aucune justification demandée.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 20,
        hints: ['Un cube a 6 faces carrées : $6 \\times 5^2$. Ratio $16:9$ $\\Rightarrow 110 \\times \\frac{9}{16}$.'],
        officialSolution:
          "1) C ($37$).\n2) B ($6 \\times 25 = 150\\text{ cm}^2$).\n3) B ($(2x - 3)(2x + 3)$).\n4) A ($110 \\times 9 \\div 16 = 61{,}875 \\approx 62\\text{ cm}$).\n5) B ($4{,}1$, 3e valeur après tri : $3{,}4 < 3{,}67 < 4{,}1 < 4{,}23 < 4{,}5$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-asie-ex3',
    title: 'Asie 2024 — Exercice 3 : Secteur circulaire (Pythagore, Trigonométrie 60° & Disque)',
    year: 2024,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 18 juin 2024, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "Trois élèves fabriquent chacun une pièce identique : un secteur circulaire de centre $G$ limité par l'arc $AB$ et les rayons $GA$ et $GB$ ($GA = GB = 20\\text{ cm}$). $C$ est le milieu de $[AB]$, $(AB) \\perp (CG)$ et $CG = 10\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2024-asie-ex3-u1',
        exerciseId: 'dnb-2024-asie-ex3',
        orderIndex: 0,
        label: 'Questions 1–2 (Pythagore — BC ≈ 17,3 cm & aire de BAG)',
        prompt:
          "1) Démontrer que $BC \\approx 17{,}3\\text{ cm}$.\n2) En déduire l'aire du triangle $BAG$ (arrondie à l'unité).",
        admittedPrerequisites: '$BCG$ rectangle en $C$, $CG = 10\\text{ cm}$, $BG = 20\\text{ cm}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 10,
        hints: ['$BC^2 = BG^2 - CG^2 = 20^2 - 10^2 = 300$.'],
        officialSolution:
          "1) Dans $BCG$ rectangle en $C$, $BC^2 = 20^2 - 10^2 = 300$, donc $BC = \\sqrt{300} \\approx 17{,}3\\text{ cm}$.\n2) $AB = 2 \\times BC \\approx 34{,}64\\text{ cm}$, donc $\\text{Aire}(BAG) = \\frac{AB \\times CG}{2} = \\frac{2\\sqrt{300} \\times 10}{2} = 10\\sqrt{300} \\approx 173\\text{ cm}^2$.",
      },
      {
        id: 'dnb-2024-asie-ex3-u2',
        exerciseId: 'dnb-2024-asie-ex3',
        orderIndex: 1,
        label: 'Questions 3–5 (Trigonométrie — 60°, disque complet & aire du secteur)',
        prompt:
          "1) Montrer que $\\widehat{CGB} = 60^\\circ$, puis en déduire $\\widehat{AGB} = 120^\\circ$.\n2) Expliquer pourquoi les 3 pièces forment un disque complet et calculer l'aire de chaque pièce.",
        admittedPrerequisites: '$CG = 10\\text{ cm}$, $BG = 20\\text{ cm}$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 10,
        hints: ['$\\cos(\\widehat{CGB}) = \\frac{10}{20} = 0{,}5$, et $3 \\times 120^\\circ = 360^\\circ$.'],
        officialSolution:
          "1) $\\cos(\\widehat{CGB}) = \\frac{CG}{BG} = \\frac{10}{20} = 0{,}5 \\implies \\widehat{CGB} = 60^\\circ$. Par symétrie, $\\widehat{AGB} = 2 \\times 60^\\circ = 120^\\circ$.\n2) $3 \\times 120^\\circ = 360^\\circ$ : les 3 pièces forment un disque complet de rayon $20\\text{ cm}$. Aire d'une pièce $= \\frac{1}{3} \\times \\pi \\times 20^2 \\approx 419\\text{ cm}^2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-asie-ex2',
    title: 'Asie 2024 — Exercice 2 : Affirmations (Réciproque de Thalès & Probabilités)',
    year: 2024,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 18,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 18 juin 2024, Ex. 2)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "Deux affirmations du Brevet Asie 2024 portant sur le parallélisme (configuration de Thalès) et la comparaison de deux expériences aléatoires.",
    units: [
      {
        id: 'dnb-2024-asie-ex2-u1',
        exerciseId: 'dnb-2024-asie-ex2',
        orderIndex: 0,
        label: 'Affirmation 2 (Réciproque / contraposée de Thalès)',
        prompt:
          "Les droites $(ND)$ et $(UO)$ sont sécantes en $L$ ($N, L, D$ et $U, L, O$ alignés dans cet ordre) avec $LN = 4{,}5\\text{ cm}$, $LD = 6\\text{ cm}$, $LU = 3\\text{ cm}$ et $LO = 4{,}2\\text{ cm}$.\nLes droites $(NU)$ et $(OD)$ sont-elles parallèles ?",
        admittedPrerequisites: 'Points alignés dans le même ordre en $L$.',
        primaryArchetypeId: 'geom_thales_reciproque',
        maxPoints: 9,
        hints: ['Calcule séparément $\\frac{LN}{LD} = \\frac{4{,}5}{6}$ et $\\frac{LU}{LO} = \\frac{3}{4{,}2}$.'],
        officialSolution:
          "D'une part : $\\frac{LN}{LD} = \\frac{4{,}5}{6} = 0{,}75$.\nD'autre part : $\\frac{LU}{LO} = \\frac{3}{4{,}2} = \\frac{5}{7} \\approx 0{,}714$.\nComme $\\frac{LN}{LD} \\neq \\frac{LU}{LO}$, d'après la contraposée du théorème de Thalès, les droites $(NU)$ et $(OD)$ ne sont pas parallèles.",
      },
      {
        id: 'dnb-2024-asie-ex2-u2',
        exerciseId: 'dnb-2024-asie-ex2',
        orderIndex: 1,
        label: 'Affirmation 3 (Probabilité simple — urne vs dé)',
        prompt:
          "Dans une urne il y a $4$ boules rouges et $6$ boules bleues. On lance d'autre part un dé équilibré à $6$ faces.\nLa probabilité d'obtenir une boule bleue est-elle supérieure à celle d'obtenir un nombre pair avec le dé ?",
        admittedPrerequisites: 'Équiprobabilité dans les deux expériences.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 9,
        hints: ['Compare $\\frac{6}{10}$ et $\\frac{3}{6}$.'],
        officialSolution:
          "$P(\\text{bleue}) = \\frac{6}{4+6} = 0{,}6$ et $P(\\text{pair}) = \\frac{3}{6} = 0{,}5$. Comme $0{,}6 > 0{,}5$, l'affirmation est vraie.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-asie-ex4',
    title: 'Asie 2024 — Exercice 4 : Location de voiture & Vitesse de trajet',
    year: 2024,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'donnees_fonctions',
    totalPoints: 26,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 18 juin 2024, Ex. 4)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "Des amis parcourent $1\\,050\\text{ km}$ aller-retour en voiture à une vitesse moyenne de $84\\text{ km/h}$ (hors pauses).",
    units: [
      {
        id: 'dnb-2024-asie-ex4-u1',
        exerciseId: 'dnb-2024-asie-ex4',
        orderIndex: 0,
        label: 'Durée de trajet (v = d/t & conversion heures-minutes)',
        prompt:
          "Calculer la durée du trajet pour parcourir $1\\,050\\text{ km}$ à la vitesse moyenne de $84\\text{ km/h}$ (exprimer en heures et minutes).",
        admittedPrerequisites: '$t = \\frac{d}{v}$.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 13,
        hints: ['$1050 \\div 84 = 12{,}5\\text{ h}$, et $0{,}5\\text{ h} = 30\\text{ min}$.'],
        officialSolution:
          "$t = \\frac{d}{v} = \\frac{1050}{84} = 12{,}5\\text{ h} = 12\\text{ h } 30\\text{ min}$.",
      },
      {
        id: 'dnb-2024-asie-ex4-u2',
        exerciseId: 'dnb-2024-asie-ex4',
        orderIndex: 1,
        label: 'Calculs numériques : fractions & puissances (Annales 2024)',
        prompt:
          "1) Calculer et simplifier : $E = \\frac{5}{4} + \\frac{3}{4} \\times \\frac{2}{9}$.\n2) Écrire en notation scientifique : $F = 0{,}000072 \\times 10^8$.",
        admittedPrerequisites: 'Priorités opératoires et puissances de 10.',
        primaryArchetypeId: 'nombres_fractions_relatifs',
        maxPoints: 13,
        hints: ['Effectue d’abord $\\frac{3}{4} \\times \\frac{2}{9} = \\frac{1}{6}$.'],
        officialSolution:
          "1) $E = \\frac{5}{4} + \\frac{6}{36} = \\frac{5}{4} + \\frac{1}{6} = \\frac{15 + 2}{12} = \\frac{17}{12}$.\n2) $F = 7{,}2 \\times 10^{-5} \\times 10^8 = 7{,}2 \\times 10^3$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-complements-annales',
    title: 'Annales APMEP 2024 — Synthèse (Puissances, Probas 2 épreuves, Réciproque Pythagore, Transformations & Scratch)',
    year: 2024,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 5,
    theme: 'algo',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole Sept. & Polynésie, 2024)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "Série d'applications directes issues des sujets APMEP 2024 couvrant les puissances, deux épreuves indépendantes, la réciproque de Pythagore, la rotation et les boucles/conditions Scratch.",
    units: [
      {
        id: 'dnb-2024-comp-u1',
        exerciseId: 'dnb-2024-complements-annales',
        orderIndex: 0,
        label: 'Puissances de 10 & notation scientifique (données astronomiques)',
        prompt:
          "La lumière parcourt environ $3 \\times 10^8\\text{ m/s}$. Quelle distance (en $\\text{km}$, en notation scientifique) parcourt-elle en $500\\text{ s}$ ?",
        admittedPrerequisites: '$1\\text{ km} = 10^3\\text{ m}$.',
        primaryArchetypeId: 'nombres_puissances_sci',
        maxPoints: 3,
        hints: ['$d = 3 \\times 10^8 \\times 5 \\times 10^2 = 15 \\times 10^{10}\\text{ m}$.'],
        officialSolution:
          "$d = 3 \\times 10^8 \\times 500 = 1500 \\times 10^8 = 1{,}5 \\times 10^{11}\\text{ m} = 1{,}5 \\times 10^8\\text{ km}$.",
      },
      {
        id: 'dnb-2024-comp-u2',
        exerciseId: 'dnb-2024-complements-annales',
        orderIndex: 1,
        label: 'Probabilités à deux épreuves (urne + pièce équilibrée)',
        prompt:
          "On tire une boule dans une urne ($1$ rouge, $2$ vertes) puis on lance une pièce équilibrée (Pile ou Face).\n1) Lister les $6$ issues à l'aide d'un arbre ou d'un tableau.\n2) Quelle est la probabilité d'obtenir une boule verte et Face ?",
        admittedPrerequisites: 'Équiprobabilité à chaque étape.',
        primaryArchetypeId: 'donnees_probabilites_deux_epreuves',
        maxPoints: 3,
        hints: ['2 boules vertes × 1 face = 2 issues favorables sur 6.'],
        officialSolution:
          "1) Il y a $3 \\times 2 = 6$ issues : (R, P), (R, F), (V1, P), (V1, F), (V2, P), (V2, F).\n2) $P(\\text{Verte et Face}) = \\frac{2}{6} = \\frac{1}{3}$.",
      },
      {
        id: 'dnb-2024-comp-u3',
        exerciseId: 'dnb-2024-complements-annales',
        orderIndex: 2,
        label: 'Réciproque de Pythagore (vérifier une équerre)',
        prompt:
          "Une étagère triangulaire a pour côtés $36\\text{ cm}$, $48\\text{ cm}$ et $60\\text{ cm}$. Forme-t-elle un angle droit ?",
        admittedPrerequisites: 'Réciproque du théorème de Pythagore.',
        primaryArchetypeId: 'geom_pythagore_reciproque',
        maxPoints: 4,
        hints: ['Calcule séparément $60^2$ et $36^2 + 48^2$.'],
        officialSolution:
          "Le plus grand côté mesure $60\\text{ cm}$ : $60^2 = 3600$.\nD'autre part : $36^2 + 48^2 = 1296 + 2304 = 3600$.\nComme $60^2 = 36^2 + 48^2$, d'après la réciproque du théorème de Pythagore, l'étagère forme bien un angle droit.",
      },
      {
        id: 'dnb-2024-comp-u4',
        exerciseId: 'dnb-2024-complements-annales',
        orderIndex: 3,
        label: 'Transformations du plan (Rotation sur un octogone régulier)',
        prompt:
          "Sur un octogone régulier $ABCDEFGH$ de centre $O$ (sommets dans le sens horaire), quel est l'angle de la rotation de centre $O$ dans le sens horaire qui transforme $A$ en $D$, et quelle est l'image du segment $[DC]$ par cette rotation ?",
        admittedPrerequisites: 'Angle au centre entre deux sommets consécutifs $= 360^\\circ \\div 8 = 45^\\circ$.',
        primaryArchetypeId: 'geom_transformations_semblables',
        maxPoints: 4,
        hints: ['De $A$ à $D$, on avance de $3$ sommets, soit $3 \\times 45^\\circ = 135^\\circ$.'],
        officialSolution:
          "L'angle vaut $3 \\times 45^\\circ = 135^\\circ$ (sens horaire). L'image de $D$ est $G$ et celle de $C$ est $F$, donc l'image du segment $[DC]$ est $[GF]$.",
      },
      {
        id: 'dnb-2024-comp-u5',
        exerciseId: 'dnb-2024-complements-annales',
        orderIndex: 4,
        label: 'Scratch (boucle hexagone régulier & angle de rotation)',
        prompt:
          "Pour tracer un hexagone régulier de $50$ pas de côté en Scratch, combien de fois faut-il répéter la boucle et de quel angle doit tourner le lutin à chaque sommet ?",
        admittedPrerequisites: 'Hexagone régulier = 6 côtés égaux.',
        primaryArchetypeId: 'algo_scratch_boucles',
        maxPoints: 3,
        hints: ['$360^\\circ \\div 6 = 60^\\circ$.'],
        officialSolution:
          "Il faut `répéter 6 fois` : `avancer de 50 pas` et `tourner de 60 degrés` (car $360^\\circ \\div 6 = 60^\\circ$).",
      },
      {
        id: 'dnb-2024-comp-u6',
        exerciseId: 'dnb-2024-complements-annales',
        orderIndex: 5,
        label: 'Scratch (condition Si ... alors ... sinon ... sur un prix)',
        prompt:
          "Script Scratch : `si prix > 50 alors mettre final à prix * 0.8 sinon mettre final à prix - 5`.\nQue vaut `final` si `prix = 80` ? Et si `prix = 40` ?",
        admittedPrerequisites: 'Bloc conditionnel Si ... alors ... sinon ...',
        primaryArchetypeId: 'algo_scratch_conditions',
        maxPoints: 3,
        hints: ['Teste si $80 > 50$ (vrai) et si $40 > 50$ (faux).'],
        officialSolution:
          "• Pour `prix = 80` ($80 > 50$ est vrai) : `final = 80 × 0,8 = 64`.\n• Pour `prix = 40` ($40 > 50$ est faux) : `final = 40 - 5 = 35`.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T21:45:00.000Z';

export const BREVET_2022_2026_PART5: readonly Exercise[] = [
  {
    id: 'dnb-2022-amsud-ex1',
    title: 'Amérique du Sud Nov. 2022 — Exercice 1 : 6 Affirmations (Urnes, Médiane, Vitesse, Identité)',
    year: 2022,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 25,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, 16 novembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Six affirmations Vrai/Faux avec justification portant sur les probabilités, les statistiques, la vitesse, le calcul littéral et Pythagore.",
    units: [
      {
        id: 'dnb-2022-amsud-ex1-u1',
        exerciseId: 'dnb-2022-amsud-ex1',
        orderIndex: 0,
        label: 'Affirmations 1–3 (Urnes A/B, médiane et vitesse 36 km en 3 h 20)',
        prompt:
          "Vrai ou faux (justifier) :\n1) Urne A : $8$ bleues sur $20$ boules ; Urne B : $11$ bleues et $14$ vertes. « On a plus de chance de tirer une bleue dans B que dans A. »\n2) Série : $14; 12; 3; 14; 7; 11; 7; 12; 14$. « La médiane est $11$. »\n3) Un coureur parcourt $36\\text{ km}$ en $3\\text{ h }20\\text{ min}$. « Sa vitesse moyenne est $11{,}25\\text{ km/h}$. »",
        admittedPrerequisites: 'Calcul de probabilités, médiane ordonnée et conversion h/min.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 13,
        hints: [
          'Ordonne les 9 valeurs avant de chercher la 5e.',
          '$3\\text{ h }20\\text{ min} = 3 + \\frac{1}{3} = \\frac{10}{3}\\text{ h}$.',
        ],
        officialSolution:
          "1) Vrai : $P_A = \\frac{8}{20} = 0{,}40$ et $P_B = \\frac{11}{25} = 0{,}44 > 0{,}40$.\n2) Faux : série ordonnée $3; 7; 7; 11; 12; 12; 14; 14; 14$, la 5e valeur est $12$.\n3) Faux : $v = \\frac{36}{10/3} = 10{,}8\\text{ km/h} \\neq 11{,}25\\text{ km/h}$.",
      },
      {
        id: 'dnb-2022-amsud-ex1-u2',
        exerciseId: 'dnb-2022-amsud-ex1',
        orderIndex: 1,
        label: 'Affirmations 5 & 6 (Identité remarquable (x+5)² − 4 et diagonale carré)',
        prompt:
          "Vrai ou faux (justifier) :\n5) « Pour tout $x$, $(x + 5)^2 - 4 = (x + 1)(x + 9)$. »\n6) « Les diagonales d'un carré de côté $6\\text{ m}$ mesurent $\\sqrt{72}\\text{ m}$. »",
        admittedPrerequisites: 'Identité $a^2 - b^2$ et théorème de Pythagore.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 12,
        hints: [
          '$(x+5)^2 - 2^2 = (x+5-2)(x+5+2)$.',
        ],
        officialSolution:
          "5) Faux : $(x + 5)^2 - 4 = (x + 3)(x + 7) \\neq (x + 1)(x + 9)$.\n6) Vrai : $d^2 = 6^2 + 6^2 = 72 \\implies d = \\sqrt{72}\\text{ m}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-amsud-ex3',
    title: 'Amérique du Sud Nov. 2022 — Exercice 3 : Triangle ADC (Trigonométrie 30° & équilatéral)',
    year: 2022,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, 16 novembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Dans le triangle $ADC$ rectangle en $D$, $\\widehat{DCA} = 30^\\circ$ et $AC = 10\\text{ cm}$. Le point $B \\in [AC]$ vérifie $DB = CB$.",
    units: [
      {
        id: 'dnb-2022-amsud-ex3-u1',
        exerciseId: 'dnb-2022-amsud-ex3',
        orderIndex: 0,
        label: '1–4. Angles, AD = 5 cm, DC ≈ 8,7 cm et nature de ABD',
        prompt:
          "1) Calculer la mesure de l'angle $\\widehat{DBC}$.\n2) Montrer que $AD = 5\\text{ cm}$.\n3) Calculer $DC$ au millimètre près.\n4) Déterminer la nature du triangle $ABD$.",
        admittedPrerequisites: '$ADC$ rectangle en $D$, $\\sin(30^\\circ) = 0{,}5$, $DB = CB$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 20,
        hints: [
          'Le triangle $DBC$ est isocèle en $B$.',
          'Calcule les angles $\\widehat{DBA}$ et $\\widehat{ADB}$ pour trouver la nature de $ABD$.',
        ],
        officialSolution:
          "1) $DBC$ est isocèle en $B$, donc $\\widehat{BDC} = 30^\\circ$ et $\\widehat{DBC} = 180 - 60 = 120^\\circ$.\n2) $\\sin(30^\\circ) = \\frac{AD}{10} \\implies AD = 5\\text{ cm}$.\n3) $DC = \\sqrt{10^2 - 5^2} = \\sqrt{75} \\approx 8{,}7\\text{ cm}$.\n4) $\\widehat{DBA} = 180 - 120 = 60^\\circ$ et $\\widehat{ADB} = 90 - 30 = 60^\\circ$, donc $ABD$ est équilatéral.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-poly-sept-ex1',
    title: 'Polynésie Sept. 2022 — Exercice 1 : 6 Questions (Fractions, Facteurs premiers, Périmètre, +12 %)',
    year: 2022,
    center: 'Polynésie',
    day: 'Septembre',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 22,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 6 septembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Six questions indépendantes sur les fractions, la décomposition en facteurs premiers, le calcul littéral, les équations, les volumes et les pourcentages.",
    units: [
      {
        id: 'dnb-2022-psept-ex1-u1',
        exerciseId: 'dnb-2022-poly-sept-ex1',
        orderIndex: 0,
        label: 'Questions 1–3 (Somme 5/6 + 7/8, fraction 198/84 et développement)',
        prompt:
          "1) Calculer $\\frac{5}{6} + \\frac{7}{8}$ sous forme irréductible.\n2) Décomposer $198$ et $84$ en facteurs premiers, puis simplifier $\\frac{198}{84}$.\n3) Développer et réduire $E = 5(3x - 4) - (2x - 7)$.",
        admittedPrerequisites: 'Opérations sur les fractions et distributivité.',
        primaryArchetypeId: 'nombres_fractions_relatifs',
        maxPoints: 11,
        hints: [
          'Dénominateur commun pour $6$ et $8$ : $24$.',
        ],
        officialSolution:
          "1) $\\frac{20}{24} + \\frac{21}{24} = \\frac{41}{24}$.\n2) $198 = 2 \\times 3^2 \\times 11$ et $84 = 2^2 \\times 3 \\times 7$, donc $\\frac{198}{84} = \\frac{33}{14}$.\n3) $E = 15x - 20 - 2x + 7 = 13x - 13$.",
      },
      {
        id: 'dnb-2022-psept-ex1-u2',
        exerciseId: 'dnb-2022-poly-sept-ex1',
        orderIndex: 1,
        label: 'Questions 4–6 (Équation périmètre, pyramide & évolution +12 %)',
        prompt:
          "4) Un rectangle a pour largeur $4{,}5$ et longueur $3b + 2{,}9$. Trouver $b$ pour que son périmètre vaille $25$.\n5) Calculer le volume d'une pyramide de base rectangulaire $3 \\times 4$ et de hauteur $6$.\n6) Après une hausse de $12\\,\\%$, une ville compte $20\\,692$ habitants en 2020. Quel était son effectif en 2019 ?",
        admittedPrerequisites: 'Pourcentage réciproque : diviser par le coefficient multiplicateur.',
        primaryArchetypeId: 'donnees_pourcentages',
        maxPoints: 11,
        hints: [
          'Pour le 6), divise $20\\,692$ par $1{,}12$.',
        ],
        officialSolution:
          "4) $2(4{,}5 + 3b + 2{,}9) = 14{,}8 + 6b = 25 \\iff 6b = 10{,}2 \\iff b = 1{,}7$.\n5) $V = \\frac{1}{3} \\times (3 \\times 4) \\times 6 = 24$.\n6) $20\\,692 \\div 1{,}12 = 18\\,475$ habitants en 2019.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-poly-sept-ex2',
    title: 'Polynésie Sept. 2022 — Exercice 2 : Poteau & araignées (Pythagore, Thalès & Vitesse)',
    year: 2022,
    center: 'Polynésie',
    day: 'Septembre',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 22,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 6 septembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Un poteau vertical $[BC]$ ($BC = 5{,}2\\text{ m}$) est retenu au sol ($AB = 3{,}9\\text{ m}$, $ABC$ rectangle en $B$) par un câble $[AC]$. Une araignée suit $[CF]$ ($AF = 4\\text{ m}$), descend verticalement selon $[FH]$ ($H \\in [AB]$) puis suit $[HA]$.",
    units: [
      {
        id: 'dnb-2022-psept-ex2-u1',
        exerciseId: 'dnb-2022-poly-sept-ex2',
        orderIndex: 0,
        label: '1–2. Longueur AC = 6,5 m et angle ACB',
        prompt:
          "1) Montrer que la longueur du câble $AC$ vaut $6{,}5\\text{ m}$.\n2) Calculer la mesure de l'angle $\\widehat{ACB}$ au degré près.",
        admittedPrerequisites: '$ABC$ rectangle en $B$, $AB = 3{,}9\\text{ m}$, $BC = 5{,}2\\text{ m}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 10,
        hints: [
          'Pythagore dans $ABC$, puis $\\cos(\\widehat{ACB}) = \\frac{BC}{AC}$.',
        ],
        officialSolution:
          "1) $AC^2 = 3{,}9^2 + 5{,}2^2 = 15{,}21 + 27{,}04 = 42{,}25 \\implies AC = 6{,}5\\text{ m}$.\n2) $\\cos(\\widehat{ACB}) = \\frac{5{,}2}{6{,}5} = 0{,}8 \\implies \\widehat{ACB} \\approx 37^\\circ$.",
      },
      {
        id: 'dnb-2022-psept-ex2-u2',
        exerciseId: 'dnb-2022-poly-sept-ex2',
        orderIndex: 1,
        label: '3–5. Thalès (FH et HA) et comparaison des temps de parcours',
        prompt:
          "1) À l'aide du théorème de Thalès, calculer $FH$ et $HA$ ($AF = 4\\text{ m}$).\n2) L'araignée 1 descend $[AC]$ à $0{,}2\\text{ m/s}$ ($32{,}5\\text{ s}$). L'araignée 2 parcourt $[CF]$ et $[HA]$ à $0{,}2\\text{ m/s}$, et $[FH]$ à $0{,}8\\text{ m/s}$. Qui arrive en $A$ la première ?",
        admittedPrerequisites: '$(FH) \\parallel (BC)$ car toutes deux perpendiculaires à $(AB)$.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 12,
        hints: [
          '$\\frac{FH}{5{,}2} = \\frac{HA}{3{,}9} = \\frac{4}{6{,}5}$.',
        ],
        officialSolution:
          "1) $FH = \\frac{4 \\times 5{,}2}{6{,}5} = 3{,}2\\text{ m}$ et $HA = \\frac{4 \\times 3{,}9}{6{,}5} = 2{,}4\\text{ m}$.\n2) $CF = 6{,}5 - 4 = 2{,}5\\text{ m}$. Temps sur $[CF]$ et $[HA]$ : $\\frac{2{,}5 + 2{,}4}{0{,}2} = 24{,}5\\text{ s}$. Temps sur $[FH]$ : $\\frac{3{,}2}{0{,}8} = 4\\text{ s}$. Total $= 28{,}5\\text{ s} < 32{,}5\\text{ s}$ : la deuxième araignée arrive la première.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-poly-sept-ex4',
    title: 'Polynésie Sept. 2022 — Exercice 4 : Fonctions f, g, h (Tableau, programme & équation x²)',
    year: 2022,
    center: 'Polynésie',
    day: 'Septembre',
    exerciseNumber: 4,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 6 septembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "On étudie trois fonctions : $f$ donnée par un tableau ($f(-2)=5, f(0)=1, f(3)=-5$), $g$ issue d'un programme (« ajouter 1, élever au carré ») et $h(x) = 2x^2 - 3$.",
    units: [
      {
        id: 'dnb-2022-psept-ex4-u1',
        exerciseId: 'dnb-2022-poly-sept-ex4',
        orderIndex: 0,
        label: '1–3. Lecture de tableau, programme g(x) et antécédents de 5 par h',
        prompt:
          "1) D'après le tableau ($x=-2\\mapsto 5$, $x=0\\mapsto 1$, $x=3\\mapsto -5$), quelle est l'image de $3$ et un antécédent de $1$ par $f$ ?\n2) Exprimer $g(x)$ en fonction de $x$ et calculer $g(-2)$.\n3) Calculer $h(-4)$ et trouver tous les antécédents de $5$ par $h(x) = 2x^2 - 3$.",
        admittedPrerequisites: 'Notions d’image et d’antécédent.',
        primaryArchetypeId: 'donnees_fonctions_lecture',
        maxPoints: 20,
        hints: [
          'Résous $2x^2 - 3 = 5 \\iff x^2 = 4$.',
        ],
        officialSolution:
          "1) $f(3) = -5$ et un antécédent de $1$ est $0$.\n2) $g(x) = (x + 1)^2$ et $g(-2) = (-1)^2 = 1$.\n3) $h(-4) = 2\\times 16 - 3 = 29$. $2x^2 - 3 = 5 \\iff x^2 = 4 \\iff x = 2$ ou $x = -2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-s0a-automatismes',
    title: 'Sujet 0A 2026 — Partie 1 : Automatismes (Médiane, Angles, 25 %, Scratch carré)',
    year: 2026,
    center: 'Sujet Zéro A',
    day: 'Sujet 0',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 6,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Sujet Zéro A, 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Première partie sans calculatrice du Sujet Zéro A du Brevet 2026.",
    units: [
      {
        id: 'dnb-2026-s0a-auto-u1',
        exerciseId: 'dnb-2026-s0a-automatismes',
        orderIndex: 0,
        label: 'Questions 1, 2, 3, 5, 8, 9 (Tiers, durées, médiane, angles, 25 %, Scratch)',
        prompt:
          "1) Quel est le tiers de $18$ ?\n2) Convertir $240\\text{ min}$ en heures.\n3) Médiane des notes : $8 ; 12 ; 6 ; 19 ; 15$.\n4) $ABC$ rectangle en $B$ avec $\\widehat{A} = 35^\\circ$. Que vaut $\\widehat{C}$ ?\n5) $25\\,\\%$ des $300$ élèves participent à une olympiade. Combien ne participent pas ?\n6) Compléter pour tracer un carré : `répéter [ ] fois ; avancer de 50 pas ; tourner à gauche de [ ] degrés`.",
        admittedPrerequisites: 'Calcul mental sans calculatrice.',
        primaryArchetypeId: 'algo_automatismes_calcul',
        maxPoints: 6,
        hints: [
          'Les deux angles aigus d’un triangle rectangle sont complémentaires ($\\widehat{A} + \\widehat{C} = 90^\\circ$).',
        ],
        officialSolution:
          "1) $6$.\n2) $4\\text{ h}$.\n3) Série ordonnée $6; 8; 12; 15; 19 \\implies$ médiane $= 12$.\n4) $\\widehat{C} = 90 - 35 = 55^\\circ$.\n5) $75\\,\\%$ de $300 = 225$ élèves.\n6) `répéter 4 fois` et `tourner à gauche de 90 degrés`.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

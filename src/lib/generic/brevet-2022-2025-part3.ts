import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T19:05:00.000Z';

export const BREVET_2022_2025_PART3: readonly Exercise[] = [
  {
    id: 'dnb-2022-amnord-ex1',
    title: 'Amérique du Nord Juin 2022 — Exercice 1 : Triangles MHS & MAT (Pythagore, Thalès, Trigo, Aires)',
    year: 2022,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'geometrie',
    totalPoints: 22,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 3 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Les points $M, A, S$ sont alignés et les points $M, T, H$ sont alignés de part et d'autre de $M$ (configuration papillon). $MHS$ est rectangle en $H$ et $MAT$ est rectangle en $T$ avec $MH = 5\\text{ cm}$, $MS = 13\\text{ cm}$, $MT = 7\\text{ cm}$.",
    units: [
      {
        id: 'dnb-2022-amnord-ex1-u1',
        exerciseId: 'dnb-2022-amnord-ex1',
        orderIndex: 0,
        label: '1–3. HS par Pythagore, AT par Thalès et angle HMS',
        prompt:
          "1) Démontrer que $HS = 12\\text{ cm}$.\n2) En déduire la longueur $AT$ (justifier le parallélisme).\n3) Calculer la mesure de l'angle $\\widehat{HMS}$ au degré près.",
        admittedPrerequisites: '$MHS$ rectangle en $H$, $MAT$ rectangle en $T$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 14,
        hints: [
          'Pythagore dans $MHS$ : $HS^2 = MS^2 - MH^2$.',
          '$(HS) \\perp (HT)$ et $(AT) \\perp (HT)$, donc $(HS) \\parallel (AT)$.',
        ],
        officialSolution:
          "1) $HS^2 = 13^2 - 5^2 = 169 - 25 = 144 \\implies HS = 12\\text{ cm}$.\n2) $(HS) \\parallel (AT)$ car toutes deux perpendiculaires à $(HT)$. Par Thalès : $\\frac{MH}{MT} = \\frac{HS}{AT} \\implies \\frac{5}{7} = \\frac{12}{AT} \\implies AT = \\frac{84}{5} = 16{,}8\\text{ cm}$.\n3) $\\cos(\\widehat{HMS}) = \\frac{5}{13} \\implies \\widehat{HMS} \\approx 67^\\circ$.",
      },
      {
        id: 'dnb-2022-amnord-ex1-u2',
        exerciseId: 'dnb-2022-amnord-ex1',
        orderIndex: 1,
        label: '4–5. Homothétie et rapport des aires',
        prompt:
          "1) Quelle transformation permet d'obtenir $MAT$ à partir de $MHS$ ?\n2) Sachant que $MT = 1{,}4 \\times HM$, un élève affirme : « L'aire de $MAT$ est $1{,}4$ fois plus grande que celle de $MHS$. » A-t-il raison ?",
        admittedPrerequisites: 'Triangles semblables de rapport $k = 1{,}4$.',
        primaryArchetypeId: 'geom_transformations_semblables',
        maxPoints: 8,
        hints: [
          'Quand les longueurs sont multipliées par $k$, les aires sont multipliées par $k^2$.',
        ],
        officialSolution:
          "1) C'est une homothétie (de centre $M$ et de rapport $-\\frac{7}{5} = -1{,}4$).\n2) Faux : l'aire est multipliée par $1{,}4^2 = 1{,}96$ (et non $1{,}4$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-amnord-ex3',
    title: 'Amérique du Nord Juin 2022 — Exercice 3 : Activité physique (Stats, médiane & inéquation)',
    year: 2022,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 3 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Un adolescent note ses durées quotidiennes de sport sur $14$ jours (en min) : $50, 15, 60, 100, 30, 90, 40, 15, 60, 90, 30, 60, 60, 0$. Son objectif est d'atteindre au moins $1\\text{ h}$ par jour en moyenne.",
    units: [
      {
        id: 'dnb-2022-amnord-ex3-u1',
        exerciseId: 'dnb-2022-amnord-ex3',
        orderIndex: 0,
        label: '2. Étendue et médiane des 14 durées',
        prompt:
          "1) Quelle est l'étendue de ces $14$ durées ?\n2) Déterminer la médiane de cette série.",
        admittedPrerequisites: 'Série de 14 valeurs en minutes.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 10,
        hints: [
          'Range les 14 valeurs dans l’ordre croissant : la médiane est la moyenne entre la 7e et la 8e valeur.',
        ],
        officialSolution:
          "1) Étendue $= 100 - 0 = 100\\text{ min}$ ($1\\text{ h }40\\text{ min}$).\n2) Série ordonnée : $0; 15; 15; 30; 30; 40; 50; 60; 60; 60; 60; 90; 90; 100$. La 7e valeur est $50$ et la 8e est $60$, donc la médiane est $55\\text{ min}$.",
      },
      {
        id: 'dnb-2022-amnord-ex3-u2',
        exerciseId: 'dnb-2022-amnord-ex3',
        orderIndex: 1,
        label: '3. Moyenne et durée minimale sur les 7 jours suivants',
        prompt:
          "1) Montrer que l'objectif d'1 h par jour n'est pas atteint sur les $14$ premiers jours.\n2) Quelle durée totale minimale doit-il prévoir sur les $7$ jours suivants pour atteindre une moyenne d'au moins $60\\text{ min/jour}$ sur les $21$ jours ?",
        admittedPrerequisites: 'Total sur les 14 jours = 700 min.',
        primaryArchetypeId: 'nombres_inequations_problemes',
        maxPoints: 10,
        hints: [
          'Résous $\\frac{700 + x}{21} \\geqslant 60$.',
        ],
        officialSolution:
          "1) Somme $= 700\\text{ min}$, moyenne $= \\frac{700}{14} = 50\\text{ min} < 60\\text{ min}$.\n2) Pour $21$ jours, il faut $21 \\times 60 = 1260\\text{ min}$ au total, soit $1260 - 700 = 560\\text{ min}$ ($9\\text{ h }20\\text{ min}$) sur les $7$ derniers jours.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-amnord-ex4',
    title: 'Amérique du Nord Juin 2022 — Exercice 4 : Jeu Scratch aléatoire (Croix / Rectangle)',
    year: 2022,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'algo',
    totalPoints: 21,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 3 juin 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Un programme Scratch répète 3 fois : si `nombre aléatoire entre 1 et 2 = 1` alors tracer `croix` sinon tracer `rectangle`, puis `avancer de 100 pas`. Le bloc `rectangle` trace un rectangle de $60$ pas de large sur $80$ pas de haut et revient au point de départ. Le joueur gagne si les 3 motifs sont identiques.",
    units: [
      {
        id: 'dnb-2022-amnord-ex4-u1',
        exerciseId: 'dnb-2022-amnord-ex4',
        orderIndex: 0,
        label: '2–5. Distance entre rectangles et probabilités de gain',
        prompt:
          "1) Quelle est la distance $d$ entre deux rectangles consécutifs (en pas) ?\n2) Combien d'affichages différents sont possibles ? Quelle est la probabilité que le joueur gagne ?",
        admittedPrerequisites: 'Équiprobabilité à chaque tirage.',
        primaryArchetypeId: 'donnees_probabilites_deux_epreuves',
        maxPoints: 14,
        hints: [
          'Le lutin avance de $100$ pas alors que le rectangle mesure $60$ pas de large.',
          'Sur $2^3 = 8$ issues, seules Croix-Croix-Croix et Rectangle-Rectangle-Rectangle gagnent.',
        ],
        officialSolution:
          "1) $d = 100 - 60 = 40\\text{ pas}$.\n2) Il y a $2 \\times 2 \\times 2 = 8$ affichages possibles, dont $2$ gagnants (3 croix ou 3 rectangles), donc $P(\\text{gagner}) = \\frac{2}{8} = \\frac{1}{4} = 0{,}25$.",
      },
      {
        id: 'dnb-2022-amnord-ex4-u2',
        exerciseId: 'dnb-2022-amnord-ex4',
        orderIndex: 1,
        label: '6. Modifier la condition aléatoire Scratch (ratio 2 pour 1)',
        prompt:
          "On veut qu'il y ait deux fois plus de chances d'obtenir un rectangle qu'une croix. Comment modifier la condition `nombre aléatoire entre [ ] et [ ] = [ ]` ?",
        admittedPrerequisites: 'Instruction Scratch `nombre aléatoire entre a et b`.',
        primaryArchetypeId: 'algo_scratch_conditions',
        maxPoints: 7,
        hints: [
          'Il faut une probabilité de $\\frac{1}{3}$ pour la croix (le bloc `alors`) et $\\frac{2}{3}$ pour le rectangle (le bloc `sinon`).',
        ],
        officialSolution:
          "Il faut écrire `nombre aléatoire entre 1 et 3 = 1` : la croix a $1$ chance sur $3$ et le rectangle $2$ chances sur $3$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-metro-sept-ex1',
    title: 'Métropole Septembre 2022 — Exercice 1 : QCM (Puissances, fraction irréductible, équation)',
    year: 2022,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 12 septembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Questionnaire à choix multiples portant sur les puissances, la simplification de fractions, le développement, l'équation produit nul et les probabilités.",
    units: [
      {
        id: 'dnb-2022-msept-ex1-u1',
        exerciseId: 'dnb-2022-metro-sept-ex1',
        orderIndex: 0,
        label: 'Questions 1–2 (Puissances de 5 et fraction irréductible 630/882)',
        prompt:
          "1) Écrire sous la forme d'une seule puissance : $\\frac{5^7 \\times 5^3}{5^2}$.\n2) Rendre irréductible la fraction $\\frac{630}{882}$.",
        admittedPrerequisites: 'Règles de calcul sur les puissances et critères de divisibilité.',
        primaryArchetypeId: 'nombres_puissances_sci',
        maxPoints: 10,
        hints: [
          'Utilise $a^m \\times a^n = a^{m+n}$ et $\\frac{a^p}{a^q} = a^{p-q}$.',
        ],
        officialSolution:
          "1) $\\frac{5^{7+3}}{5^2} = \\frac{5^{10}}{5^2} = 5^8$.\n2) $\\frac{630}{882} = \\frac{2\\times 3^2 \\times 5 \\times 7}{2\\times 3^2 \\times 7^2} = \\frac{5}{7}$.",
      },
      {
        id: 'dnb-2022-msept-ex1-u2',
        exerciseId: 'dnb-2022-metro-sept-ex1',
        orderIndex: 1,
        label: 'Questions 3–5 (Développement, produit nul et urne)',
        prompt:
          "3) Développer $(x - 2)(3x + 7)$.\n4) Résoudre $(2x + 1)(-x + 3) = 0$.\n5) Une urne contient $3$ boules noires, $4$ blanches et $2$ rouges. Probabilité de ne pas tirer de boule noire ?",
        admittedPrerequisites: 'Distributivité et équation produit nul.',
        primaryArchetypeId: 'nombres_fractions_relatifs',
        maxPoints: 10,
        hints: [
          'Pour le 5), calcule $1 - P(\\text{noire})$.',
        ],
        officialSolution:
          "3) $3x^2 + 7x - 6x - 14 = 3x^2 + x - 14$.\n4) $2x + 1 = 0$ ou $-x + 3 = 0$, soit $x = -\\frac{1}{2}$ ou $x = 3$.\n5) $1 - \\frac{3}{9} = \\frac{6}{9} = \\frac{2}{3}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2022-metro-sept-ex2',
    title: 'Métropole Septembre 2022 — Exercice 2 : Location de voiture (Fonctions affines & comparaison)',
    year: 2022,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 2,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 12 septembre 2022)',
    genericUrl: 'https://www.apmep.fr/Brevet-2022',
    context:
      "Trois tarifs pour $x$ km : Affaire ($0{,}50\\text{ €/km}$), Voyage court ($120\\text{ €} + 0{,}20\\text{ €/km}$), Voyage long ($230\\text{ €}$ forfait illimité).",
    units: [
      {
        id: 'dnb-2022-msept-ex2-u1',
        exerciseId: 'dnb-2022-metro-sept-ex2',
        orderIndex: 0,
        label: '1–3. Comparaison à 450 km et seuil d’égalité',
        prompt:
          "1) Pour $450\\text{ km}$, quel tarif est le plus avantageux ?\n2) Pour quel kilométrage le tarif « Voyage court » ($n(x) = 0{,}2x + 120$) et le tarif « Affaire » ($m(x) = 0{,}5x$) donnent-ils le même prix ?\n3) À partir de combien de kilomètres le tarif « Voyage long » ($230\\text{ €}$) devient-il le plus avantageux ?",
        admittedPrerequisites: 'Modélisation par fonctions linéaires et affines.',
        primaryArchetypeId: 'nombres_inequations_problemes',
        maxPoints: 20,
        hints: [
          'Résous $0{,}5x = 0{,}2x + 120$, puis $0{,}2x + 120 > 230$.',
        ],
        officialSolution:
          "1) À $450\\text{ km}$ : Affaire $= 225\\text{ €}$, Voyage court $= 120 + 90 = 210\\text{ €}$, Voyage long $= 230\\text{ €}$. Le plus avantageux est « Voyage court ».\n2) $0{,}5x = 0{,}2x + 120 \\iff 0{,}3x = 120 \\iff x = 400\\text{ km}$.\n3) $0{,}2x + 120 > 230 \\iff 0{,}2x > 110 \\iff x > 550\\text{ km}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-asie-ex4',
    title: 'Asie Juin 2025 — Exercice 4 : Scratch Hexagone (Script à trous & rotation 60°)',
    year: 2025,
    center: 'Asie',
    day: 'Juin',
    exerciseNumber: 4,
    theme: 'algo',
    totalPoints: 17,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Asie, 9 juin 2025)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Un élève veut tracer un hexagone composé de 6 triangles équilatéraux de 50 pas de côté, puis un hexagone régulier de 50 pas de côté.",
    units: [
      {
        id: 'dnb-2025-asie-ex4-u1',
        exerciseId: 'dnb-2025-asie-ex4',
        orderIndex: 0,
        label: 'Partie A & B : Compléter les boucles Scratch (triangle et hexagone)',
        prompt:
          "1) Pour définir `triangle équilatéral` de côté 50 pas : `répéter [ ] fois` / `avancer de [ ] pas` / `tourner à gauche de [ ] degrés`. Quelles valeurs mettre ?\n2) Pour tracer directement le contour d'un hexagone régulier de côté 50 pas : quelle valeur pour `répéter A fois` et quelles 2 instructions à l'intérieur ?",
        admittedPrerequisites: 'Angles extérieurs d’un polygone régulier.',
        primaryArchetypeId: 'algo_scratch_completer',
        maxPoints: 17,
        hints: [
          'Pour un triangle équilatéral, l’angle de rotation extérieur est $180 - 60 = 120^\\circ$.',
          'Pour un hexagone régulier, $360 \\div 6 = 60^\\circ$.',
        ],
        officialSolution:
          "1) `répéter 3 fois`, `avancer de 50 pas`, `tourner à gauche de 120 degrés`.\n2) `A = 6`, `avancer de 50 pas`, `tourner à gauche de 60 degrés`.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2025-amsud-ex3',
    title: 'Amérique du Sud Nov. 2024 — Exercice 3 : Scratch (Variable côté *= 2 & boucles)',
    year: 2025,
    center: 'Amérique du Sud',
    day: 'Novembre',
    exerciseNumber: 3,
    theme: 'algo',
    totalPoints: 15,
    recommendedMinutes: 14,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Sud, 27 novembre 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2025',
    context:
      "Une élève utilise le bloc `triangle` (qui trace un triangle équilatéral de longueur `côté`) dans un script avec `mettre côté à 20`, puis `répéter 4 fois : triangle ; mettre côté à côté * 2`.",
    units: [
      {
        id: 'dnb-2025-amsud-ex3-u1',
        exerciseId: 'dnb-2025-amsud-ex3',
        orderIndex: 0,
        label: '1 & 3. Évolution de la variable côté et longueurs tracées',
        prompt:
          "1) Quelles valeurs faut-il mettre dans `répéter ... fois` et `tourner à gauche de ... degrés` pour le bloc `triangle` ?\n2) Quelles sont les longueurs des côtés (en pas, puis en cm à l'échelle 1 cm pour 10 pas) des 4 triangles successivement tracés ?",
        admittedPrerequisites: 'Fonctionnement d’une boucle `répéter` et mise à jour d’une variable.',
        primaryArchetypeId: 'algo_scratch_variables',
        maxPoints: 15,
        hints: [
          'À chaque tour de boucle, `côté` est multiplié par 2 : $20 \\to 40 \\to 80 \\to 160$.',
        ],
        officialSolution:
          "1) `répéter 3 fois` et `tourner à gauche de 120 degrés`.\n2) Les 4 triangles ont pour côtés respectifs $20$, $40$, $80$ et $160$ pas (soit $2\\text{ cm}$, $4\\text{ cm}$, $8\\text{ cm}$ et $16\\text{ cm}$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

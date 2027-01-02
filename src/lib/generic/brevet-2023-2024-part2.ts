import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:50:00.000Z';

export const BREVET_2023_2024_PART2: readonly Exercise[] = [
  {
    id: 'dnb-2024-polynesie-ex1',
    title: 'Polynésie Juin 2024 — Exercice 1 : QCM (Pythagore, ratio 10:6:2, diviseurs communs 408 et 168)',
    year: 2024,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 20,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 27 juin 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "Questionnaire à choix multiples portant sur la réciproque du théorème de Pythagore, la proportionnalité (ratio) et les diviseurs communs.",
    units: [
      {
        id: 'dnb-2024-poly-ex1-u1',
        exerciseId: 'dnb-2024-polynesie-ex1',
        orderIndex: 0,
        label: 'Questions 1, 4 et 5 (Triangle 20-21-29, ratio cocktail, diviseur commun 408/168)',
        prompt:
          "1) $ABC$ est un triangle tel que $AB = 20\\text{ cm}$, $BC = 21\\text{ cm}$ et $AC = 29\\text{ cm}$. Est-il rectangle, et en quel sommet ?\n2) Le cocktail Bora-Bora contient ananas, passion et citron dans le ratio $10 : 6 : 2$. Pour $90\\text{ cL}$ de cocktail, quel volume de jus de fruit de la passion faut-il ?\n3) Un maraîcher veut répartir $408$ pommes et $168$ poires en sacs identiques. Quel est le plus grand nombre de sacs possible ?",
        admittedPrerequisites: 'Réciproque de Pythagore, ratio et décomposition en facteurs premiers.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 20,
        hints: [
          'Compare $20^2 + 21^2$ et $29^2$.',
          'Somme des parts du ratio : $10 + 6 + 2 = 18$.',
        ],
        officialSolution:
          "1) $AB^2 + BC^2 = 400 + 441 = 841 = 29^2 = AC^2$. D'après la réciproque de Pythagore, $ABC$ est rectangle en $B$.\n2) $10 + 6 + 2 = 18$ parts ; $90 \\div 18 = 5\\text{ cL}$ par part, donc $6 \\times 5 = 30\\text{ cL}$ de jus de passion.\n3) $408 = 24 \\times 17$ et $168 = 24 \\times 7$, donc le plus grand diviseur commun à $408$ et $168$ est $24$ sacs.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-polynesie-ex3',
    title: 'Polynésie Juin 2024 — Exercice 3 : Centre Aquatique Olympique (Pythagore, Thalès, Trigo, Volume)',
    year: 2024,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 22,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 27 juin 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "Au Centre Aquatique Olympique de Saint-Denis, Alyssa est en $A$ dans les gradins Nord ($ABC$ rectangle en $C$ avec $AC = 15\\text{ m}$ et $BC = 27\\text{ m}$). Jules est en $J$ dans les gradins Sud ($F, J, D$ alignés et $F, H, E$ alignés, $(JH) \\parallel (DE)$ avec $FJ = 15\\text{ m}$, $FH = 7\\text{ m}$, $FE = 18\\text{ m}$).",
    units: [
      {
        id: 'dnb-2024-poly-ex3-u1',
        exerciseId: 'dnb-2024-polynesie-ex3',
        orderIndex: 0,
        label: '1–2. Distance AB (Pythagore), JD (Thalès) et angle ABC',
        prompt:
          "1) Calculer $AB$ (arrondi au mètre près) et vérifier que $JD \\approx 24\\text{ m}$. Qui est le plus proche du bord de la piscine ?\n2) L'angle d'inclinaison $\\widehat{ABC}$ ne doit pas dépasser $35^\\circ$. La norme est-elle respectée ?",
        admittedPrerequisites: '$ABC$ rectangle en $C$, $(JH) \\parallel (DE)$ dans les triangles $FJH$ et $FDE$.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 14,
        hints: [
          'Pythagore dans $ABC$ : $AB^2 = 15^2 + 27^2$.',
          'Thalès : $\\frac{FJ}{FD} = \\frac{FH}{FE}$, puis $JD = FD - FJ$.',
          'Pour l’angle : $\\tan(\\widehat{ABC}) = \\frac{AC}{BC} = \\frac{15}{27}$.',
        ],
        officialSolution:
          "1) $AB^2 = 15^2 + 27^2 = 225 + 729 = 954 \\implies AB = \\sqrt{954} \\approx 31\\text{ m}$.\nPar Thalès, $\\frac{15}{FD} = \\frac{7}{18} \\implies FD = \\frac{270}{7} \\approx 38{,}6\\text{ m}$, donc $JD = FD - 15 \\approx 23{,}6\\text{ m} \\approx 24\\text{ m}$. Jules est le plus proche.\n2) $\\tan(\\widehat{ABC}) = \\frac{15}{27} = \\frac{5}{9} \\implies \\widehat{ABC} \\approx 29{,}1^\\circ < 35^\\circ$. La norme est respectée.",
      },
      {
        id: 'dnb-2024-poly-ex3-u2',
        exerciseId: 'dnb-2024-polynesie-ex3',
        orderIndex: 1,
        label: '3–4. Panneaux solaires (963 200 kWh) et chauffe de la piscine',
        prompt:
          "1) $4678{,}4\\text{ m}^2$ du toit sont couverts de panneaux de $1{,}7\\text{ m}^2$ produisant chacun $350\\text{ kWh/an}$. Vérifier que la production totale est de $963\\,200\\text{ kWh/an}$.\n2) Le bassin mesure $50\\text{ m} \\times 25\\text{ m} \\times 3\\text{ m}$ et chaque $\\text{m}^3$ nécessite $9{,}3\\text{ kWh}$ pour être chauffé. Quelle énergie faut-il pour chauffer la piscine ?",
        admittedPrerequisites: 'Volume d’un pavé droit.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 8,
        hints: [
          'Divise $4678{,}4$ par $1{,}7$ pour trouver le nombre de panneaux.',
        ],
        officialSolution:
          "1) Nombre de panneaux $= \\frac{4678{,}4}{1{,}7} = 2752$. Production $= 2752 \\times 350 = 963\\,200\\text{ kWh}$.\n2) Volume $= 50 \\times 25 \\times 3 = 3750\\text{ m}^3$. Énergie $= 3750 \\times 9{,}3 = 34\\,875\\text{ kWh}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-polynesie-ex5',
    title: 'Polynésie Juin 2024 — Exercice 5 : Équation f(x) = g(x) (Tableur & factorisation)',
    year: 2024,
    center: 'Polynésie',
    day: 'Juin',
    exerciseNumber: 5,
    theme: 'nombres',
    totalPoints: 23,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Polynésie, 27 juin 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "On considère les fonctions $f(x) = (x + 2)^2 - x$ et $g(x) = 7x + 4$.",
    units: [
      {
        id: 'dnb-2024-poly-ex5-u1',
        exerciseId: 'dnb-2024-polynesie-ex5',
        orderIndex: 0,
        label: 'Partie A : Image de −4 et antécédent de 3',
        prompt:
          "1) Calculer $f(-4)$.\n2) Déterminer l'antécédent de $3$ par la fonction $g$.",
        admittedPrerequisites: 'Calcul numérique et équation du 1er degré.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 8,
        hints: [
          'Pour l’antécédent de $3$ par $g$, résous $7x + 4 = 3$.',
        ],
        officialSolution:
          "1) $f(-4) = (-4 + 2)^2 - (-4) = (-2)^2 + 4 = 4 + 4 = 8$.\n2) $7x + 4 = 3 \\iff 7x = -1 \\iff x = -\\frac{1}{7}$.",
      },
      {
        id: 'dnb-2024-poly-ex5-u2',
        exerciseId: 'dnb-2024-polynesie-ex5',
        orderIndex: 1,
        label: 'Partie B : Résolution algébrique de f(x) = g(x)',
        prompt:
          "1) Montrer que l'équation $f(x) = g(x)$ équivaut à $x^2 - 4x = 0$.\n2) Factoriser $x^2 - 4x$.\n3) En déduire toutes les solutions de $f(x) = g(x)$.",
        admittedPrerequisites: 'Identité remarquable $(a+b)^2$ et équation produit nul.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 15,
        hints: [
          'Développe $(x+2)^2 - x = x^2 + 3x + 4$, puis compare à $7x + 4$.',
        ],
        officialSolution:
          "1) $(x + 2)^2 - x = 7x + 4 \\iff x^2 + 4x + 4 - x = 7x + 4 \\iff x^2 + 3x + 4 - 7x - 4 = 0 \\iff x^2 - 4x = 0$.\n2) $x^2 - 4x = x(x - 4)$.\n3) Un produit est nul si et seulement si l'un des facteurs est nul : $x = 0$ ou $x - 4 = 0$, donc $x = 0$ ou $x = 4$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-metro-sept-ex1',
    title: 'Métropole Septembre 2024 — Exercice 1 : 5 Affirmations Vrai/Faux',
    year: 2024,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 19 septembre 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "Dire si chacune des affirmations suivantes est vraie ou fausse, en justifiant.",
    units: [
      {
        id: 'dnb-2024-msept-ex1-u1',
        exerciseId: 'dnb-2024-metro-sept-ex1',
        orderIndex: 0,
        label: 'Affirmations 1–3 (Facteurs premiers 260, probabilités urnes, équation)',
        prompt:
          "1) « La décomposition en produit de facteurs premiers de $260$ est $4 \\times 5 \\times 13$. »\n2) « Une urne contient $3$ blanches, $4$ jaunes, $8$ rouges ; une autre contient $1$ A, $1$ B, $3$ C. La probabilité de tirer une rouge est supérieure à celle de tirer un C. »\n3) « La solution de $7x + 5 = 2x - 2$ est $-1{,}4$. »",
        admittedPrerequisites: 'Définitions de base et résolution d’équation.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 12,
        hints: [
          '$4$ est-il un nombre premier ?',
          'Compare $\\frac{8}{15}$ et $\\frac{3}{5} = \\frac{9}{15}$.',
        ],
        officialSolution:
          "1) Faux : $4$ n'est pas premier ($260 = 2^2 \\times 5 \\times 13$).\n2) Faux : $P(\\text{rouge}) = \\frac{8}{15}$ et $P(C) = \\frac{3}{5} = \\frac{9}{15}$, donc $\\frac{8}{15} < \\frac{9}{15}$.\n3) Vrai : $7x - 2x = -2 - 5 \\iff 5x = -7 \\iff x = -\\frac{7}{5} = -1{,}4$.",
      },
      {
        id: 'dnb-2024-msept-ex1-u2',
        exerciseId: 'dnb-2024-metro-sept-ex1',
        orderIndex: 1,
        label: 'Affirmations 4–5 (Volume cylindre 10 pièces & vitesse 5 m/s vs 17 km/h)',
        prompt:
          "4) « On empile $10$ pièces cylindriques de diamètre $1{,}9\\text{ cm}$ et hauteur $0{,}2\\text{ cm}$. Le volume total arrondi à l'unité est $6\\text{ cm}^3$. »\n5) « Un éléphant à $5\\text{ m/s}$ est plus rapide qu'un cochon à $17\\text{ km/h}$. »",
        admittedPrerequisites: 'Volume du cylindre $= \\pi R^2 h$ et conversions de vitesses.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 8,
        hints: [
          'Rayon $R = 1{,}9 \\div 2 = 0{,}95\\text{ cm}$, hauteur totale $10 \\times 0{,}2 = 2\\text{ cm}$.',
          'Multiplie $5\\text{ m/s}$ par $3{,}6$ pour convertir en $\\text{km/h}$.',
        ],
        officialSolution:
          "4) Vrai : $V = \\pi \\times 0{,}95^2 \\times (10 \\times 0{,}2) \\approx 5{,}67\\text{ cm}^3 \\approx 6\\text{ cm}^3$.\n5) Vrai : $5\\text{ m/s} = 5 \\times 3{,}6 = 18\\text{ km/h} > 17\\text{ km/h}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-metro-sept-ex2',
    title: 'Métropole Septembre 2024 — Exercice 2 : Champ moissonné (Thalès, aire, proportionnalité, Pythagore)',
    year: 2024,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 19 septembre 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "Un champ a la forme d'un triangle $ABC$ rectangle en $B$ avec $AB = 200\\text{ m}$ et $BC = 150\\text{ m}$. La moissonneuse coupe des bandes parallèles à $(AB)$ de $12\\text{ m}$ de large. Après $5$ passages, elle a moissonné $ABGF$ ($G \\in [BC]$, $F \\in [AC]$, $(FG) \\parallel (AB)$).",
    units: [
      {
        id: 'dnb-2024-msept-ex2-u1',
        exerciseId: 'dnb-2024-metro-sept-ex2',
        orderIndex: 0,
        label: '1–2. Longueurs BG, CG et GF par Thalès',
        prompt:
          "1) Montrer que $BG = 60\\text{ m}$, puis en déduire $CG = 90\\text{ m}$.\n2) Démontrer que $GF = 120\\text{ m}$.",
        admittedPrerequisites: '5 passages de 12 m chacun, $(FG) \\parallel (AB)$.',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 10,
        hints: [
          'Applique Thalès dans les triangles $CGF$ et $CBA$.',
        ],
        officialSolution:
          "1) $BG = 5 \\times 12 = 60\\text{ m}$ et $CG = BC - BG = 150 - 60 = 90\\text{ m}$.\n2) Par Thalès dans $CGF$ et $CBA$ : $\\frac{GF}{AB} = \\frac{CG}{CB} \\implies \\frac{GF}{200} = \\frac{90}{150} \\implies GF = \\frac{90 \\times 200}{150} = 120\\text{ m}$.",
      },
      {
        id: 'dnb-2024-msept-ex2-u2',
        exerciseId: 'dnb-2024-metro-sept-ex2',
        orderIndex: 1,
        label: '3–4. Aire de CGF, temps restant et clôture du champ (Pythagore)',
        prompt:
          "1) Calculer l'aire de $CGF$. Sachant que $ABGF$ ($9600\\text{ m}^2$) a pris $80\\text{ min}$, combien de temps faut-il pour moissonner $CGF$ ?\n2) Quelle longueur de clôture faut-il pour entourer tout le champ $ABC$ ?",
        admittedPrerequisites: '$CG = 90\\text{ m}$, $GF = 120\\text{ m}$, $AB = 200\\text{ m}$, $BC = 150\\text{ m}$.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 10,
        hints: [
          'Calcule $AC$ par Pythagore dans $ABC$ rectangle en $B$, puis fais la somme $AB + BC + AC$.',
        ],
        officialSolution:
          "1) Aire$(CGF) = \\frac{120 \\times 90}{2} = 5400\\text{ m}^2$. Par proportionnalité : $\\frac{5400 \\times 80}{9600} = 45\\text{ min}$.\n2) $AC^2 = 200^2 + 150^2 = 62\\,500 \\implies AC = 250\\text{ m}$. Périmètre $= 200 + 150 + 250 = 600\\text{ m}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2024-metro-sept-ex4',
    title: 'Métropole Septembre 2024 — Exercice 4 : Fonction f(x) = x² + 10x + 16 (Tableur & factorisation)',
    year: 2024,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 4,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 15,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Métropole, 19 septembre 2024)',
    genericUrl: 'https://www.apmep.fr/Brevets-2024',
    context:
      "On considère la fonction $f(x) = x^2 + 10x + 16$. Dans un tableur, les valeurs de $x$ de $-4$ à $4$ sont en B1:J1 et les images $f(x)$ en B2:J2 (pour $x = -2$, $f(-2) = 0$).",
    units: [
      {
        id: 'dnb-2024-msept-ex4-u1',
        exerciseId: 'dnb-2024-metro-sept-ex4',
        orderIndex: 0,
        label: '1–2. Image de 6, formule tableur et premier antécédent de 0',
        prompt:
          "1) Vérifier que $f(6) = 112$.\n2) Quelle formule saisir en B2 puis étirer vers la droite : `=B1*B1+10*B1+16` ou `=x*x+10*x+16` ?",
        admittedPrerequisites: 'Expression $f(x) = x^2 + 10x + 16$.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 10,
        hints: [
          'En tableur, on référence la cellule contenant la variable (`B1`), jamais la lettre `x`.',
        ],
        officialSolution:
          "1) $f(6) = 6^2 + 10 \\times 6 + 16 = 36 + 60 + 16 = 112$.\n2) La formule correcte est `=B1*B1+10*B1+16`.",
      },
      {
        id: 'dnb-2024-msept-ex4-u2',
        exerciseId: 'dnb-2024-metro-sept-ex4',
        orderIndex: 1,
        label: '3. Forme factorisée (x + 2)(x + 8) et antécédents de 0',
        prompt:
          "1) Démontrer que $f(x) = (x + 2)(x + 8)$.\n2) En déduire les deux antécédents de $0$ par $f$.",
        admittedPrerequisites: 'Double distributivité et équation produit nul.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 10,
        hints: [
          'Développe $(x+2)(x+8)$ pour retrouver $x^2 + 10x + 16$.',
        ],
        officialSolution:
          "1) $(x + 2)(x + 8) = x^2 + 8x + 2x + 16 = x^2 + 10x + 16 = f(x)$.\n2) $(x + 2)(x + 8) = 0 \\iff x = -2$ ou $x = -8$. L'autre antécédent de $0$ est $-8$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-amnord-ex1',
    title: 'Amérique du Nord Mai 2023 — Exercice 1 : 5 Situations (780, 32 cartes, prisme, agrandissement)',
    year: 2023,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 18,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 31 mai 2023)',
    genericUrl: 'https://www.apmep.fr/Brevets-2023',
    context:
      "Cinq situations indépendantes d'arithmétique, probabilités, calcul littéral et géométrie.",
    units: [
      {
        id: 'dnb-2023-amnord-ex1-u1',
        exerciseId: 'dnb-2023-amnord-ex1',
        orderIndex: 0,
        label: 'Situations 1–3 (780, jeu de 32 cartes, développement)',
        prompt:
          "1) Décomposer $780$ en produit de facteurs premiers.\n2) On tire au hasard une carte d'un jeu de $32$ cartes. Calculer la probabilité d'obtenir le $8$ de pique, puis celle d'obtenir un roi ou un cœur.\n3) Développer et réduire $A = (2x + 5)(3x - 4)$.",
        admittedPrerequisites: 'Un jeu de 32 cartes comporte 4 familles de 8 cartes.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 12,
        hints: [
          'Attention : le roi de cœur appartient à la fois aux rois et aux cœurs, ne le compte qu’une seule fois !',
        ],
        officialSolution:
          "1) $780 = 2^2 \\times 3 \\times 5 \\times 13$.\n2) $P(8\\text{ de pique}) = \\frac{1}{32}$. Pour un roi ou un cœur : $4\\text{ rois} + 8\\text{ cœurs} - 1 = 11$ cartes, donc $P = \\frac{11}{32}$.\n3) $A = 6x^2 - 8x + 15x - 20 = 6x^2 + 7x - 20$.",
      },
      {
        id: 'dnb-2023-amnord-ex1-u2',
        exerciseId: 'dnb-2023-amnord-ex1',
        orderIndex: 1,
        label: 'Situations 4–5 (Prisme droit et agrandissement ×3)',
        prompt:
          "4) Un prisme droit a pour base un triangle rectangle de côtés de l'angle droit $60\\text{ cm}$ et $80\\text{ cm}$, et pour hauteur $120\\text{ cm}$. Calculer son volume en $\\text{cm}^3$ puis en litres.\n5) Un polygone 2 est un agrandissement de coefficient $3$ d'un polygone 1 d'aire $11\\text{ cm}^2$. Quelle est l'aire du polygone 2 ?",
        admittedPrerequisites: '$V_{\\text{prisme}} = \\text{Aire}_{\\text{base}} \\times h$ et $1\\text{ L} = 1000\\text{ cm}^3$.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 8,
        hints: [
          'L’aire est multipliée par $k^2 = 3^2 = 9$.',
        ],
        officialSolution:
          "4) $\\text{Aire}_{\\text{base}} = \\frac{60 \\times 80}{2} = 2400\\text{ cm}^2$. $V = 2400 \\times 120 = 288\\,000\\text{ cm}^3 = 288\\text{ L}$.\n5) $\\text{Aire}_2 = 11 \\times 3^2 = 99\\text{ cm}^2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-amnord-ex2',
    title: 'Amérique du Nord Mai 2023 — Exercice 2 : Triangle LNA (Réciproque Pythagore, Thalès, Semblables)',
    year: 2023,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 22,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 31 mai 2023)',
    genericUrl: 'https://www.apmep.fr/Brevets-2023',
    context:
      "On considère un triangle $LNA$ tel que $AN = 13\\text{ cm}$, $LN = 5\\text{ cm}$, $AL = 12\\text{ cm}$. Le point $O \\in [LN]$ vérifie $ON = 3\\text{ cm}$, et $H \\in [NA]$ est tel que $(OH) \\perp (LN)$.",
    units: [
      {
        id: 'dnb-2023-amnord-ex2-u1',
        exerciseId: 'dnb-2023-amnord-ex2',
        orderIndex: 0,
        label: '1–2. Réciproque de Pythagore (LNA rectangle) et OH = 7,2 cm',
        prompt:
          "1) Montrer que le triangle $LNA$ est rectangle en $L$.\n2) Montrer que $OH = 7{,}2\\text{ cm}$.",
        admittedPrerequisites: '$(OH) \\perp (LN)$, $O \\in [LN]$, $H \\in [NA]$.',
        primaryArchetypeId: 'geom_pythagore_reciproque',
        maxPoints: 10,
        hints: [
          'Vérifie $LN^2 + AL^2 = AN^2$.',
          'Comme $(AL) \\perp (LN)$ et $(OH) \\perp (LN)$, on a $(OH) \\parallel (AL)$, puis Thalès.',
        ],
        officialSolution:
          "1) $AN^2 = 13^2 = 169$ et $LN^2 + AL^2 = 5^2 + 12^2 = 25 + 144 = 169$. D'après la réciproque de Pythagore, $LNA$ est rectangle en $L$.\n2) $(AL) \\parallel (OH)$ car toutes deux perpendiculaires à $(LN)$. Par Thalès : $\\frac{OH}{AL} = \\frac{ON}{LN} \\implies \\frac{OH}{12} = \\frac{3}{5} \\implies OH = 7{,}2\\text{ cm}$.",
      },
      {
        id: 'dnb-2023-amnord-ex2-u2',
        exerciseId: 'dnb-2023-amnord-ex2',
        orderIndex: 1,
        label: '3–5. Angle LNA, triangles semblables et aire de LOHA',
        prompt:
          "1) Calculer la mesure de l'angle $\\widehat{LNA}$ à l'unité près.\n2) Pourquoi les triangles $LNA$ et $ONH$ sont-ils semblables ?\n3) Calculer l'aire du quadrilatère $LOHA$ et la proportion qu'elle représente par rapport à l'aire de $LNA$.",
        admittedPrerequisites: '$LNA$ rectangle en $L$, $OH = 7{,}2\\text{ cm}$, $ON = 3\\text{ cm}$.',
        primaryArchetypeId: 'geom_transformations_semblables',
        maxPoints: 12,
        hints: [
          '$\\cos(\\widehat{LNA}) = \\frac{LN}{AN} = \\frac{5}{13}$.',
          'Aire$(LOHA) = \\text{Aire}(LNA) - \\text{Aire}(OHN)$.',
        ],
        officialSolution:
          "1) $\\cos(\\widehat{LNA}) = \\frac{5}{13} \\implies \\widehat{LNA} \\approx 67^\\circ$.\n2) Ils ont l'angle $\\widehat{LNA}$ en commun et un angle droit ($\\widehat{ALN} = \\widehat{HON} = 90^\\circ$) : ils ont deux paires d'angles égaux, donc ils sont semblables.\n3) $\\text{Aire}(LNA) = \\frac{5\\times 12}{2} = 30\\text{ cm}^2$ et $\\text{Aire}(OHN) = \\frac{3\\times 7{,}2}{2} = 10{,}8\\text{ cm}^2$. Donc $\\text{Aire}(LOHA) = 30 - 10{,}8 = 19{,}2\\text{ cm}^2$. Proportion $= \\frac{19{,}2}{30} = 0{,}64 = 64\\,\\%$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2023-amnord-ex5',
    title: 'Amérique du Nord Mai 2023 — Exercice 5 : Hippodrome (Périmètre, vitesse, coût gazon)',
    year: 2023,
    center: 'Amérique du Nord',
    day: 'Juin',
    exerciseNumber: 5,
    theme: 'donnees_fonctions',
    totalPoints: 18,
    recommendedMinutes: 16,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 31 mai 2023)',
    genericUrl: 'https://www.apmep.fr/Brevets-2023',
    context:
      "La piste d'un hippodrome est composée de deux lignes droites de $850\\text{ m}$ et de deux demi-cercles de rayon $40\\text{ m}$. Sa surface totale à engazonner est d'environ $73\\,027\\text{ m}^2$.",
    units: [
      {
        id: 'dnb-2023-amnord-ex5-u1',
        exerciseId: 'dnb-2023-amnord-ex5',
        orderIndex: 0,
        label: '1–2. Longueur du tour de piste et vitesse du cheval',
        prompt:
          "1) Montrer qu'un tour de piste mesure environ $1951\\text{ m}$.\n2) Un cheval parcourt un tour en $2\\text{ min }9\\text{ s}$. Calculer sa vitesse moyenne en $\\text{m/s}$ (à l'unité près) puis en $\\text{km/h}$.",
        admittedPrerequisites: 'Périmètre d’un cercle $= 2\\pi R$.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 10,
        hints: [
          'Les deux demi-cercles forment un cercle complet de rayon $40\\text{ m}$.',
          '$2\\text{ min }9\\text{ s} = 129\\text{ s}$.',
        ],
        officialSolution:
          "1) $L = 2 \\times 850 + 2\\pi \\times 40 \\approx 1700 + 251{,}3 \\approx 1951\\text{ m}$.\n2) $v = \\frac{1951}{129} \\approx 15\\text{ m/s}$, soit $15 \\times 3{,}6 = 54\\text{ km/h}$.",
      },
      {
        id: 'dnb-2023-amnord-ex5-u2',
        exerciseId: 'dnb-2023-amnord-ex5',
        orderIndex: 1,
        label: '3. Comparaison des tarifs de gazon (73 027 m²)',
        prompt:
          "On compare trois marques de gazon pour couvrir $73\\,027\\text{ m}^2$ : Marque A ($500\\text{ m}^2$/sac à $141{,}95\\text{ €}$), Marque B ($400\\text{ m}^2$/sac à $87{,}90\\text{ €}$), Marque C ($300\\text{ m}^2$/sac à $66{,}50\\text{ €}$). Quel est le tarif le moins cher ?",
        admittedPrerequisites: 'On ne peut acheter qu’un nombre entier de sacs.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 8,
        hints: [
          'Arrondis toujours le nombre de sacs à l’entier supérieur !',
        ],
        officialSolution:
          "Marque A : $73027 \\div 500 \\approx 146{,}1 \\implies 147$ sacs $\\times 141{,}95 = 20\\,866{,}65\\text{ €}$.\nMarque B : $73027 \\div 400 \\approx 182{,}6 \\implies 183$ sacs $\\times 87{,}90 = 16\\,085{,}70\\text{ €}$.\nMarque C : $73027 \\div 300 \\approx 243{,}4 \\implies 244$ sacs $\\times 66{,}50 = 16\\,226{,}00\\text{ €}$.\nLe tarif le moins cher est la Marque B ($16\\,085{,}70\\text{ €}$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

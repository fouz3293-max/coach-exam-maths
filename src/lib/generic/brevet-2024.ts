import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T10:00:00.000Z';

export const BREVET_2024: readonly Exercise[] = [
  // ================= AMÉRIQUE DU NORD 2024 — Ex 5 : Scratch (boucles & script à trous) =================
  {
    id: 'dnb-2024-amnord-ex5',
    title: 'Amérique du Nord 2024 — Exercice 5 : Programme Scratch (Triangles équilatéraux & variables)',
    year: 2024,
    center: 'Amérique du Nord',
    day: 'Mai',
    exerciseNumber: 5,
    theme: 'algo',
    totalPoints: 19,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Amérique du Nord, 29 mai 2024, Ex. 5)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "On considère le bloc « triangle » : stylo en position d'écriture ; répéter 3 fois [avancer de « côté » pas ; tourner à gauche de 120°] ; relever le stylo.\nProgramme principal : quand drapeau vert cliqué ; aller à x : -180, y : -150 ; s'orienter à 90° ; mettre « côté » à [...] ; triangle ; tourner à gauche de 60° ; avancer de 240 ; mettre « côté » à « côté / 3 » ; triangle.\nOn précise que 1 pas = 1 mm et que le grand triangle équilatéral a un côté de 240 mm.",
    units: [
      {
        id: 'dnb-2024-amnord-ex5-u1',
        exerciseId: 'dnb-2024-amnord-ex5',
        orderIndex: 0,
        label: 'Bloc triangle (Boucles & angle extérieur de 120°)',
        prompt:
          "1) Quelle figure géométrique trace le bloc « triangle » et pourquoi l'angle de rotation vaut-il $120^\\circ$ ?\n2) Quelle est la longueur totale tracée par le bloc « triangle » quand `côté = 240` ?",
        admittedPrerequisites: 'Répéter 3 fois : avancer de côté, tourner de 120°.',
        primaryArchetypeId: 'algo_scratch_boucles',
        maxPoints: 9,
        hints: [
          'Un triangle équilatéral a des angles intérieurs de $60^\\circ$, donc l’angle extérieur de rotation vaut $180^\\circ - 60^\\circ = 120^\\circ$.',
        ],
        officialSolution:
          "1) Le bloc « triangle » trace un triangle équilatéral de côté `côté`. Le lutin tourne de $120^\\circ$ car l'angle extérieur vaut $180^\\circ - 60^\\circ = 120^\\circ$ (et $3 \\times 120^\\circ = 360^\\circ$).\n2) Longueur totale $= 3 \\times 240 = 720\\text{ pas} = 720\\text{ mm}$.",
      },
      {
        id: 'dnb-2024-amnord-ex5-u2',
        exerciseId: 'dnb-2024-amnord-ex5',
        orderIndex: 1,
        label: 'Questions 1, 2 & 4 (Compléter le script & variable côté / 3)',
        prompt:
          "1) Quelles sont les coordonnées du point de départ du lutin ?\n2) Quelle valeur doit être saisie à la ligne `mettre côté à [...]` ?\n3) Expliquer l'instruction `mettre côté à côté / 3` pour le tracé du second triangle.",
        admittedPrerequisites: 'Le grand triangle a un côté de 240 mm ; 1 pas = 1 mm.',
        primaryArchetypeId: 'algo_scratch_completer',
        maxPoints: 10,
        hints: [
          'Lis directement `aller à x : -180 y : -150`.',
          'Le premier triangle a un côté de $240$ pas, et le second est trois fois plus petit.',
        ],
        officialSolution:
          "1) Les coordonnées de départ sont $(-180 ; -150)$.\n2) On doit saisir $240$ dans `mettre côté à 240`.\n3) L'instruction `côté / 3` divise la longueur du côté par $3$ ($240 \\div 3 = 80\\text{ mm}$), afin de tracer le petit triangle équilatéral au sommet avec un côté trois fois plus petit.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= CENTRES ÉTRANGERS 2024 — Ex 3 : Calcul littéral & Équation produit nul =================
  {
    id: 'dnb-2024-ce-ex3',
    title: 'Centres Étrangers 2024 — Exercice 3 : Calcul littéral, développement, factorisation & équation',
    year: 2024,
    center: 'Centres Étrangers',
    day: 'Juin',
    exerciseNumber: 3,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres Étrangers, juin 2024, Ex. 3)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "On considère les expressions algébriques suivantes : $A = (x - 2)(x + 1)$ et $B = x^2 - 9 - (x - 3)(2x + 1)$.",
    units: [
      {
        id: 'dnb-2024-ce-ex3-u1',
        exerciseId: 'dnb-2024-ce-ex3',
        orderIndex: 0,
        label: 'Développer, réduire et factoriser (identités remarquables)',
        prompt:
          "1) Développer et réduire $A = (x - 2)(x + 1)$.\n2) Factoriser $x^2 - 9$ à l'aide d'une identité remarquable, puis factoriser $B = (x - 3)(x + 3) - (x - 3)(2x + 1)$.",
        admittedPrerequisites: 'Identité remarquable $a^2 - b^2 = (a - b)(a + b)$.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 12,
        hints: [
          'Pour $A$, utilise la double distributivité.',
          'Pour $B$, remarque $x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$, puis mets $(x - 3)$ en facteur commun.',
        ],
        officialSolution:
          "1) $A = x^2 + x - 2x - 2 = x^2 - x - 2$.\n2) $x^2 - 9 = (x - 3)(x + 3)$.\n$B = (x - 3)[(x + 3) - (2x + 1)] = (x - 3)(x + 3 - 2x - 1) = (x - 3)(-x + 2)$.",
      },
      {
        id: 'dnb-2024-ce-ex3-u2',
        exerciseId: 'dnb-2024-ce-ex3',
        orderIndex: 1,
        label: 'Résoudre l’équation produit nul (x - 2)(x + 1) = 0',
        prompt: "Résoudre l'équation $(x - 2)(x + 1) = 0$.",
        admittedPrerequisites: 'Règle du produit nul.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 8,
        hints: [
          'Un produit de facteurs est nul si et seulement si au moins un de ses facteurs est nul.',
        ],
        officialSolution:
          "Un produit de facteurs est nul si et seulement si au moins un de ses facteurs est nul :\nSoit $x - 2 = 0$, donc $x = 2$.\nSoit $x + 1 = 0$, donc $x = -1$.\nLes solutions de l'équation sont $-1$ et $2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= CENTRES ÉTRANGERS 2024 — Ex 1 : Fractions, Puissances, Probas =================
  {
    id: 'dnb-2024-ce-ex1',
    title: 'Centres Étrangers 2024 — Exercice 1 : Fractions, Puissances & Équilibre des proportions',
    year: 2024,
    center: 'Centres Étrangers',
    day: 'Juin',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 20,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Centres Étrangers, juin 2024, Ex. 1)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "Cet exercice regroupe des calculs numériques classiques du Brevet (fractions et puissances de 10).",
    units: [
      {
        id: 'dnb-2024-ce-ex1-u1',
        exerciseId: 'dnb-2024-ce-ex1',
        orderIndex: 0,
        label: 'Fractions & priorités opératoires (vélo électrique)',
        prompt:
          "1) Léa achète un vélo électrique. Elle paye $\\frac{1}{5}$ du prix à la réservation, puis le reste en $3$ paiements égaux. Quelle fraction du prix total représente un de ces $3$ paiements ?\n2) Calculer et donner sous forme irréductible : $C = \\frac{2}{3} - \\frac{5}{3} \\times \\frac{9}{10}$.",
        admittedPrerequisites: 'Priorités opératoires et fractions.',
        primaryArchetypeId: 'nombres_fractions_relatifs',
        maxPoints: 10,
        hints: [
          'Reste à payer $= 1 - \\frac{1}{5} = \\frac{4}{5}$, à diviser par $3$.',
          'Pour $C$, effectue d’abord la multiplication $\\frac{5}{3} \\times \\frac{9}{10}$.',
        ],
        officialSolution:
          "1) Après réservation il reste $1 - \\frac{1}{5} = \\frac{4}{5}$ du prix. Chaque paiement représente $\\frac{4}{5} \\div 3 = \\frac{4}{15}$ du prix.\n2) $C = \\frac{2}{3} - \\frac{45}{30} = \\frac{2}{3} - \\frac{3}{2} = \\frac{4 - 9}{6} = -\\frac{5}{6}$.",
      },
      {
        id: 'dnb-2024-ce-ex1-u2',
        exerciseId: 'dnb-2024-ce-ex1',
        orderIndex: 1,
        label: 'Puissances de 10 & notation scientifique',
        prompt:
          "Écrire en notation scientifique le nombre $D = \\frac{4{,}5 \\times 10^6 \\times 2 \\times 10^{-2}}{3 \\times 10^2}$.",
        admittedPrerequisites: '$10^a \\times 10^b = 10^{a+b}$ et $\\frac{10^a}{10^b} = 10^{a-b}$.',
        primaryArchetypeId: 'nombres_puissances_sci',
        maxPoints: 10,
        hints: [
          'Regroupe les nombres décimaux d’un côté et les puissances de $10$ de l’autre.',
        ],
        officialSolution:
          "$D = \\frac{4{,}5 \\times 2}{3} \\times \\frac{10^6 \\times 10^{-2}}{10^2} = 3 \\times \\frac{10^4}{10^2} = 3 \\times 10^2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ================= EXERCICES COMPLÉMENTAIRES APMEP (Couverture complète des 28 archétypes) =================
  {
    id: 'dnb-2024-synthese-alg-probas',
    title: 'Annales APMEP — Problèmes d’inéquations, Probabilités à 2 épreuves & Scratch',
    year: 2024,
    center: 'Polynésie',
    day: 'Septembre',
    exerciseNumber: 4,
    theme: 'donnees_fonctions',
    totalPoints: 20,
    recommendedMinutes: 25,
    genericSourceLabel: 'Source : APMEP — Annales DNB (Polynésie & Métropole, 2024)',
    genericUrl: 'https://www.apmep.fr/Brevet-2024',
    context:
      "Recueil d'exercices types du Brevet portant sur la comparaison de tarifs par inéquation, les probabilités à deux épreuves et l'algorithmique Scratch (variables et conditions).",
    units: [
      {
        id: 'dnb-2024-synth-u1',
        exerciseId: 'dnb-2024-synthese-alg-probas',
        orderIndex: 0,
        label: 'Mise en équation / inéquation (comparaison de tarifs)',
        prompt:
          "Un club propose deux tarifs : Tarif A = $12\\text{ €}$ la séance ; Tarif B = abonnement annuel de $40\\text{ €}$ puis $7\\text{ €}$ la séance.\nÀ partir de combien de séances le Tarif B est-il strictement plus avantageux que le Tarif A ?",
        admittedPrerequisites: 'Poser $x$ le nombre de séances.',
        primaryArchetypeId: 'nombres_inequations_problemes',
        maxPoints: 6,
        hints: [
          'Résous l’inéquation $40 + 7x < 12x$.',
        ],
        officialSolution:
          "Soit $x$ le nombre de séances ($x \\in \\mathbb{N}$). On résout $40 + 7x < 12x \\iff 40 < 5x \\iff x > 8$.\nLe Tarif B devient strictement plus avantageux à partir de $9$ séances.",
      },
      {
        id: 'dnb-2024-synth-u2',
        exerciseId: 'dnb-2024-synthese-alg-probas',
        orderIndex: 1,
        label: 'Probabilités à deux épreuves (deux dés tétraédriques)',
        prompt:
          "On lance deux dés équilibrés à $4$ faces numérotées de $1$ à $4$ et on additionne les deux résultats obtenus.\n1) Combien y a-t-il d'issues possibles au total ?\n2) Quelle est la probabilité d'obtenir une somme égale à $5$ ?",
        admittedPrerequisites: 'Tableau à double entrée $4 \\times 4$.',
        primaryArchetypeId: 'donnees_probabilites_deux_epreuves',
        maxPoints: 6,
        hints: [
          'Construis un tableau $4 \\times 4$ et compte les couples $(a, b)$ tels que $a + b = 5$ : $(1,4), (2,3), (3,2), (4,1)$.',
        ],
        officialSolution:
          "1) Il y a $4 \\times 4 = 16$ issues équiprobables.\n2) Les couples donnant une somme de $5$ sont $(1;4)$, $(2;3)$, $(3;2)$ et $(4;1)$, soit $4$ issues favorables.\nDonc $P(\\text{somme} = 5) = \\frac{4}{16} = \\frac{1}{4} = 0{,}25$.",
      },
      {
        id: 'dnb-2024-synth-u3',
        exerciseId: 'dnb-2024-synthese-alg-probas',
        orderIndex: 2,
        label: 'Scratch (variables & affectations)',
        prompt:
          "On exécute le script Scratch suivant : `demander un nombre` (l'utilisateur saisit $5$) ; `mettre x à réponse` ; `mettre y à x * 2` ; `ajouter 3 à y` ; `mettre x à y - x` ; `dire x`.\nQuel nombre le lutin dit-il à la fin ?",
        admittedPrerequisites: 'Suivi séquentiel des variables.',
        primaryArchetypeId: 'algo_scratch_variables',
        maxPoints: 4,
        hints: [
          'Suis les valeurs étape par étape : $x = 5 \\to y = 10 \\to y = 13 \\to x = 13 - 5$.',
        ],
        officialSolution:
          "• $x = 5$\n• $y = 5 \\times 2 = 10$\n• $y = 10 + 3 = 13$\n• $x = 13 - 5 = 8$\nLe lutin dit $8$.",
      },
      {
        id: 'dnb-2024-synth-u4',
        exerciseId: 'dnb-2024-synthese-alg-probas',
        orderIndex: 3,
        label: 'Scratch (condition Si ... alors ... sinon ... & modulo)',
        prompt:
          "Un script Scratch contient : `si (n modulo 3) = 0 alors dire \"Gagné\" sinon dire \"Perdu\"`.\n1) Que dit le lutin pour $n = 24$ ?\n2) Que dit le lutin pour $n = 25$ ?",
        admittedPrerequisites: 'Opérateur modulo = reste de la division euclidienne.',
        primaryArchetypeId: 'algo_scratch_conditions',
        maxPoints: 4,
        hints: [
          '$24 = 3 \\times 8 + 0$ et $25 = 3 \\times 8 + 1$.',
        ],
        officialSolution:
          "1) Pour $n = 24$, le reste de $24 \\div 3$ est $0$ (`24 modulo 3 = 0`), la condition est vraie, le lutin dit « Gagné ».\n2) Pour $n = 25$, `25 modulo 3 = 1 ≠ 0`, la condition est fausse, le lutin dit « Perdu ».",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

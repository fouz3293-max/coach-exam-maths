import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T18:40:00.000Z';

export const BREVET_2026_PART2: readonly Exercise[] = [
  {
    id: 'dnb-2026-sujet0b-automatismes',
    title: 'Sujet 0B 2026 — Partie 1 : Automatismes (Calculs, vitesse, Scratch)',
    year: 2026,
    center: 'Sujet Zéro B',
    day: 'Sujet 0',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 6,
    recommendedMinutes: 20,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Sujet Zéro B, 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Première partie du Sujet Zéro B du nouveau Brevet 2026 : automatismes de calcul numérique, équation, pourcentage, vitesse, géométrie et algorithme Scratch sans calculatrice.",
    units: [
      {
        id: 'dnb-2026-s0b-auto-u1',
        exerciseId: 'dnb-2026-sujet0b-automatismes',
        orderIndex: 0,
        label: 'Questions 1–5 (Moyenne, pourcentage, équation, vitesse)',
        prompt:
          "1) Calculer la moyenne des quatre notes : $8$, $10$, $11$ et $11$.\n2) Calculer $25\\,\\%$ de $800$.\n3) Une voiture roule à la vitesse constante de $90\\text{ km/h}$. Combien de temps met-elle pour parcourir $45\\text{ km}$ ?\n4) Résoudre l'équation $4x - 3 = 20$.",
        admittedPrerequisites: 'Calcul mental sans calculatrice.',
        primaryArchetypeId: 'algo_automatismes_calcul',
        maxPoints: 3,
        hints: [
          '$25\\,\\%$ correspond à $\\frac{1}{4}$ (diviser par $4$).',
          'Pour $4x - 3 = 20$, isole $4x$ puis divise par $4$.',
        ],
        officialSolution:
          "1) Moyenne $= \\frac{8 + 10 + 11 + 11}{4} = \\frac{40}{4} = 10$.\n2) $25\\,\\%$ de $800$ vaut $\\frac{800}{4} = 200$.\n3) $45\\text{ km}$ est la moitié de $90\\text{ km}$, donc le trajet dure $0{,}5\\text{ h} = 30\\text{ min}$.\n4) $4x = 23$, donc $x = \\frac{23}{4} = 5{,}75$.",
      },
      {
        id: 'dnb-2026-s0b-auto-u2',
        exerciseId: 'dnb-2026-sujet0b-automatismes',
        orderIndex: 1,
        label: 'Questions 6–9 (Losange, angle droit, Thalès, Scratch)',
        prompt:
          "1) Un losange a un côté de longueur $7{,}5\\text{ cm}$. Quel est son périmètre ?\n2) Quelle est la mesure d'un angle droit ?\n3) Dans un programme Scratch, on exécute : `mettre a à 1`, `mettre b à 8`, `mettre c à 10`, `dire (a * b + c / 2)`. Quel nombre est affiché ?",
        admittedPrerequisites: 'Propriétés élémentaires des figures et priorité des opérations.',
        primaryArchetypeId: 'algo_automatismes_geo_stats',
        maxPoints: 3,
        hints: [
          'Un losange a 4 côtés de même longueur.',
          'Dans Scratch, la multiplication et la division sont prioritaires sur l’addition.',
        ],
        officialSolution:
          "1) Périmètre du losange $= 4 \\times 7{,}5 = 30\\text{ cm}$.\n2) Un angle droit mesure $90^\\circ$.\n3) $1 \\times 8 + 10 \\div 2 = 8 + 5 = 9$ (attention : $1 \\times 8 = 8$, et si l’expression est $a \\times b + c / 2$ avec $c = 10$ : $8 + 5 = 13$, ou si $(a\\times b + c)/2 = (8+10)/2 = 9$). Dans le sujet 0B : `1 * 8 + 10 / 2` donne $8 + 5 = 13$ (ou $9$ selon le parenthésage $(1\\times 8 + 10)/2$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-sujet0b-ex2',
    title: 'Sujet 0B 2026 — Exercice 2 : Probabilités (21 jetons et diviseurs de 24)',
    year: 2026,
    center: 'Sujet Zéro B',
    day: 'Sujet 0',
    exerciseNumber: 2,
    theme: 'donnees_fonctions',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Sujet Zéro B, 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un sac opaque contient $21$ jetons indiscernables au toucher numérotés de $1$ à $21$. On tire un jeton au hasard et on observe son numéro.",
    units: [
      {
        id: 'dnb-2026-s0b-ex2-u1',
        exerciseId: 'dnb-2026-sujet0b-ex2',
        orderIndex: 0,
        label: '1–2. Probabilité simple et multiple de 5',
        prompt:
          "1) Quelle est la probabilité d'obtenir le numéro $14$ ?\n2) Quelle est la probabilité d'obtenir un multiple de $5$ ?",
        admittedPrerequisites: 'Équiprobabilité sur les 21 jetons.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 2,
        hints: [
          'Liste les multiples de $5$ compris entre $1$ et $21$.',
        ],
        officialSolution:
          "1) Il y a $1$ jeton portant le numéro $14$ sur $21$ jetons : $P(14) = \\frac{1}{21}$.\n2) Les multiples de $5$ entre $1$ et $21$ sont $5, 10, 15, 20$ (soit $4$ issues). Donc $P(\\text{multiple de } 5) = \\frac{4}{21}$.",
      },
      {
        id: 'dnb-2026-s0b-ex2-u2',
        exerciseId: 'dnb-2026-sujet0b-ex2',
        orderIndex: 1,
        label: '3. Diviseurs de 24 et comparaison',
        prompt:
          "A-t-on plus de chances d'obtenir un diviseur de $24$ qu'un multiple de $5$ ? Justifier.",
        admittedPrerequisites: 'Liste des multiples de 5 obtenue à la question précédente.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 2,
        hints: [
          'Cherche tous les diviseurs de $24$ qui sont inférieurs ou égaux à $21$.',
        ],
        officialSolution:
          "Les diviseurs de $24$ sont $1, 2, 3, 4, 6, 8, 12, 24$. Parmi eux, ceux compris entre $1$ et $21$ sont $1, 2, 3, 4, 6, 8, 12$, soit $7$ jetons.\nLa probabilité d'obtenir un diviseur de $24$ est donc $\\frac{7}{21} = \\frac{1}{3}$, ce qui est supérieur à $\\frac{4}{21}$. Oui, on a plus de chances d'obtenir un diviseur de $24$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-sujet0b-ex3',
    title: 'Sujet 0B 2026 — Exercice 3 : Boîte de lessive (Volume pavé droit & fonction affine)',
    year: 2026,
    center: 'Sujet Zéro B',
    day: 'Sujet 0',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 14,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Sujet Zéro B, 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Une boîte de lessive en poudre a la forme d'un pavé droit de longueur $12\\text{ cm}$, largeur $8\\text{ cm}$ et hauteur $15\\text{ cm}$. La masse totale (boîte vide + lessive) en fonction du nombre $x$ de lavages restants est modélisée par la fonction affine $f(x) = 1{,}5x + 200$ (en grammes).",
    units: [
      {
        id: 'dnb-2026-s0b-ex3-u1',
        exerciseId: 'dnb-2026-sujet0b-ex3',
        orderIndex: 0,
        label: '1. Volume de la boîte en cm³ et en litres',
        prompt:
          "Calculer le volume de la boîte de lessive en $\\text{cm}^3$, puis le convertir en litres ($1\\text{ L} = 1000\\text{ cm}^3$).",
        admittedPrerequisites: 'Formule du volume d’un pavé droit : $V = L \\times \\ell \\times h$.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 2,
        hints: [
          'Multiplie $12 \\times 8 \\times 15$.',
        ],
        officialSolution:
          "$V = 12 \\times 8 \\times 15 = 96 \\times 15 = 1440\\text{ cm}^3$.\nEn litres : $1440 \\div 1000 = 1{,}44\\text{ L}$.",
      },
      {
        id: 'dnb-2026-s0b-ex3-u2',
        exerciseId: 'dnb-2026-sujet0b-ex3',
        orderIndex: 1,
        label: '2. Fonction affine : masse de la boîte vide et nombre de lavages',
        prompt:
          "1) Quelle est la masse de la boîte vide ($x = 0$) ?\n2) Lorsque la boîte pèse $290\\text{ g}$, combien de lavages reste-t-il ?",
        admittedPrerequisites: 'On admet $f(x) = 1{,}5x + 200$.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 2,
        hints: [
          'Calcule $f(0)$ pour la boîte vide, puis résous $1{,}5x + 200 = 290$.',
        ],
        officialSolution:
          "1) $f(0) = 1{,}5 \\times 0 + 200 = 200\\text{ g}$ (masse de la boîte vide).\n2) $1{,}5x + 200 = 290 \\iff 1{,}5x = 90 \\iff x = \\frac{90}{1{,}5} = 60$. Il reste $60$ lavages.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-2026-sujet0b-ex4',
    title: 'Sujet 0B 2026 — Exercice 4 : Équipes mixtes (Facteurs premiers & diviseurs communs)',
    year: 2026,
    center: 'Sujet Zéro B',
    day: 'Sujet 0',
    exerciseNumber: 4,
    theme: 'nombres',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Source : APMEP — DNB Série générale (Sujet Zéro B, 2026)',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un tournoi sportif réunit $91$ filles et $77$ garçons. Les organisateurs veulent constituer le plus grand nombre possible d'équipes identiques en utilisant tous les participants (chaque équipe a le même nombre de filles et le même nombre de garçons).",
    units: [
      {
        id: 'dnb-2026-s0b-ex4-u1',
        exerciseId: 'dnb-2026-sujet0b-ex4',
        orderIndex: 0,
        label: '1. Décomposition en facteurs premiers de 91 et 77',
        prompt:
          "Décomposer $91$ et $77$ en produits de facteurs premiers.",
        admittedPrerequisites: 'Définition des nombres premiers.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 2,
        hints: [
          'Teste la divisibilité de $91$ et $77$ par $7$.',
        ],
        officialSolution:
          "$91 = 7 \\times 13$ (avec $7$ et $13$ premiers).\n$77 = 7 \\times 11$ (avec $7$ et $11$ premiers).",
      },
      {
        id: 'dnb-2026-s0b-ex4-u2',
        exerciseId: 'dnb-2026-sujet0b-ex4',
        orderIndex: 1,
        label: '2. Nombre maximal d’équipes et composition',
        prompt:
          "Quel est le plus grand nombre d'équipes que l'on peut constituer ? Donner la composition de chaque équipe.",
        admittedPrerequisites: 'Décompositions : $91 = 7 \\times 13$ et $77 = 7 \\times 11$.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 2,
        hints: [
          'Le nombre maximal d’équipes est le plus grand diviseur commun à $91$ et $77$.',
        ],
        officialSolution:
          "Le plus grand diviseur commun à $91$ et $77$ est $7$.\nOn peut donc constituer au maximum $7$ équipes.\nChaque équipe sera composée de $\\frac{91}{7} = 13$ filles et $\\frac{77}{7} = 11$ garçons (soit $24$ participants par équipe).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

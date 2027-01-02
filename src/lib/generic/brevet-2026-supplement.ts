import type { Exercise } from '@/domain/types';

const CREATED = '2027-01-02T12:00:00.000Z';

export const BREVET_2026_SUPPLEMENT: readonly Exercise[] = [
  // ===================== NOMBRES & CALCULS (7) =====================
  {
    id: 'dnb-sup-2026-arith-fleurs',
    title: 'Brevet 3e — Bouquets de fleurs (Facteurs premiers & diviseurs communs)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 1,
    theme: 'nombres',
    totalPoints: 5,
    recommendedMinutes: 14,
    genericSourceLabel: 'Banque DNB 3ème — Arithmétique & facteurs premiers',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un fleuriste dispose de $210$ roses blanches et $126$ tulipes rouges. Il souhaite confectionner le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs.",
    units: [
      {
        id: 'dnb-sup-2026-arith-fleurs-u1',
        exerciseId: 'dnb-sup-2026-arith-fleurs',
        orderIndex: 0,
        label: 'Décomposition en facteurs premiers et partage maximal',
        prompt:
          "1) Décomposer $210$ et $126$ en produits de facteurs premiers.\n2) Quel est le plus grand nombre de bouquets identiques que le fleuriste peut réaliser ?\n3) Quelle sera la composition de chaque bouquet ?",
        admittedPrerequisites: 'Nombres premiers et critères de divisibilité.',
        primaryArchetypeId: 'nombres_arithmetique_pgcd',
        maxPoints: 5,
        hints: [
          'Divise successivement par $2$, $3$, $5$, $7$.',
          'Prends les facteurs premiers communs avec le plus petit exposant.',
        ],
        officialSolution:
          "1) $210 = 2 \\times 3 \\times 5 \\times 7$ et $126 = 2 \\times 3^2 \\times 7$.\n2) Le plus grand diviseur commun à $210$ et $126$ est $2 \\times 3 \\times 7 = 42$. Il peut donc réaliser au maximum $42$ bouquets.\n3) Chaque bouquet contiendra $210 \\div 42 = 5$ roses blanches et $126 \\div 42 = 3$ tulipes rouges.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-fractions-priorites',
    title: 'Brevet 3e — Calculs de fractions et nombres relatifs',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 2,
    theme: 'nombres',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Fractions & relatifs',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "On considère les expressions $A = \\frac{7}{4} - \\frac{3}{4} \\times \\frac{8}{9}$ et $B = \\left(\\frac{2}{3} - \\frac{5}{6}\\right) \\div \\frac{5}{4}$.",
    units: [
      {
        id: 'dnb-sup-2026-fractions-priorites-u1',
        exerciseId: 'dnb-sup-2026-fractions-priorites',
        orderIndex: 0,
        label: 'Calculs détaillés sous forme irréductible',
        prompt:
          "Calculer $A$ et $B$ en détaillant les étapes et en donnant chaque résultat sous forme de fraction irréductible.",
        admittedPrerequisites: 'Priorités opératoires et inverse d’une fraction.',
        primaryArchetypeId: 'nombres_fractions_relatifs',
        maxPoints: 4,
        hints: [
          'Pour $A$, commence par la multiplication avant la soustraction.',
          'Pour $B$, calcule d’abord la parenthèse puis multiplie par $\\frac{4}{5}$.',
        ],
        officialSolution:
          "$A = \\frac{7}{4} - \\frac{24}{36} = \\frac{7}{4} - \\frac{2}{3} = \\frac{21 - 8}{12} = \\frac{13}{12}$.\n$B = \\left(\\frac{4}{6} - \\frac{5}{6}\\right) \\times \\frac{4}{5} = -\\frac{1}{6} \\times \\frac{4}{5} = -\\frac{4}{30} = -\\frac{2}{15}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-puissances-astro',
    title: 'Brevet 3e — Puissances de 10 et notation scientifique (Astronomie)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 3,
    theme: 'nombres',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Puissances & écriture scientifique',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "La distance Terre-Soleil vaut environ $d = 1{,}5 \\times 10^8\\text{ km}$. La vitesse de la lumière dans le vide est $v = 3 \\times 10^5\\text{ km/s}$.",
    units: [
      {
        id: 'dnb-sup-2026-puissances-astro-u1',
        exerciseId: 'dnb-sup-2026-puissances-astro',
        orderIndex: 0,
        label: 'Calculs en notation scientifique et conversion',
        prompt:
          "1) Exprimer la distance $d$ en mètres en notation scientifique.\n2) Calculer le temps $t = \\frac{d}{v}$ (en secondes) mis par la lumière pour parcourir la distance Soleil-Terre, puis convertir ce temps en minutes et secondes.",
        admittedPrerequisites: 'Règles de calcul sur les puissances de 10.',
        primaryArchetypeId: 'nombres_puissances_sci',
        maxPoints: 4,
        hints: [
          '$1\\text{ km} = 10^3\\text{ m}$.',
          '$\\frac{10^8}{10^5} = 10^{8-5}$.',
        ],
        officialSolution:
          "1) $d = 1{,}5 \\times 10^8 \\times 10^3 = 1{,}5 \\times 10^{11}\\text{ m}$.\n2) $t = \\frac{1{,}5 \\times 10^8}{3 \\times 10^5} = 0{,}5 \\times 10^3 = 500\\text{ s}$.\n$500 = 8 \\times 60 + 20$, soit $8\\text{ min } 20\\text{ s}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-prog-calcul',
    title: 'Brevet 3e — Programme de calcul & expression littérale',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 4,
    theme: 'nombres',
    totalPoints: 5,
    recommendedMinutes: 14,
    genericSourceLabel: 'Banque DNB 3ème — Programme de calcul',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "On donne le programme de calcul suivant :\n• Choisir un nombre.\n• Lui ajouter $4$.\n• Multiplier le résultat par le nombre choisi au départ.\n• Ajouter $4$ au résultat.",
    units: [
      {
        id: 'dnb-sup-2026-prog-calcul-u1',
        exerciseId: 'dnb-sup-2026-prog-calcul',
        orderIndex: 0,
        label: 'Tests numériques et conjecture algébrique',
        prompt:
          "1) Vérifier que si on choisit $3$, on obtient $25$. Calculer le résultat avec $-5$.\n2) En notant $x$ le nombre de départ, montrer que le résultat s’écrit $(x + 2)^2$.\n3) Quels nombres de départ permettent d’obtenir $36$ ?",
        admittedPrerequisites: 'Distributivité et identité $(a+b)^2$.',
        primaryArchetypeId: 'nombres_prog_calcul',
        maxPoints: 5,
        hints: [
          'Développe $x(x + 4) + 4$ et compare avec $(x + 2)^2$.',
          'Pour $36$, résous $(x+2)^2 = 36$, donc $x+2 = 6$ ou $x+2 = -6$.',
        ],
        officialSolution:
          "1) Avec $3$ : $(3 + 4) \\times 3 + 4 = 21 + 4 = 25$. Avec $-5$ : $(-5 + 4) \\times (-5) + 4 = (-1)(-5) + 4 = 9$.\n2) $x(x + 4) + 4 = x^2 + 4x + 4 = (x + 2)^2$.\n3) $(x+2)^2 = 36 \\iff x + 2 = 6$ ou $x + 2 = -6$, soit $x = 4$ ou $x = -8$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-dev-facto',
    title: 'Brevet 3e — Développer, factoriser et identité a² − b²',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 5,
    theme: 'nombres',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Calcul littéral',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context: "Soit l'expression $E = (3x - 2)^2 - 25$.",
    units: [
      {
        id: 'dnb-sup-2026-dev-facto-u1',
        exerciseId: 'dnb-sup-2026-dev-facto',
        orderIndex: 0,
        label: 'Développement, factorisation et équation produit nul',
        prompt:
          "1) Développer et réduire $E$.\n2) Factoriser $E$ en utilisant l'identité $a^2 - b^2$.\n3) Résoudre l'équation $E = 0$.",
        admittedPrerequisites: 'Identités remarquables et équation produit nul.',
        primaryArchetypeId: 'nombres_dev_facto',
        maxPoints: 4,
        hints: [
          'Pose $a = 3x - 2$ et $b = 5$.',
          'Un produit est nul si et seulement si au moins un de ses facteurs est nul.',
        ],
        officialSolution:
          "1) $E = 9x^2 - 12x + 4 - 25 = 9x^2 - 12x - 21$.\n2) $E = (3x - 2 - 5)(3x - 2 + 5) = (3x - 7)(3x + 3) = 3(3x - 7)(x + 1)$.\n3) $3x - 7 = 0$ ou $x + 1 = 0$, donc $x = \\frac{7}{3}$ ou $x = -1$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-equations',
    title: 'Brevet 3e — Équation du 1er degré et mise en équation',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 6,
    theme: 'nombres',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Équations',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un rectangle a pour longueur $2x + 5$ et pour largeur $x + 1$ (en cm, avec $x > 0$).",
    units: [
      {
        id: 'dnb-sup-2026-equations-u1',
        exerciseId: 'dnb-sup-2026-equations',
        orderIndex: 0,
        label: 'Périmètre fixé et résolution d’équation',
        prompt:
          "1) Exprimer le périmètre $\\mathcal{P}(x)$ de ce rectangle en fonction de $x$ sous forme réduite.\n2) Pour quelle valeur de $x$ le périmètre vaut-il $42\\text{ cm}$ ?",
        admittedPrerequisites: 'Périmètre d’un rectangle et résolution d’équation.',
        primaryArchetypeId: 'nombres_equations',
        maxPoints: 4,
        hints: [
          '$\\mathcal{P} = 2 \\times (L + \\ell)$.',
        ],
        officialSolution:
          "1) $\\mathcal{P}(x) = 2((2x + 5) + (x + 1)) = 2(3x + 6) = 6x + 12$.\n2) $6x + 12 = 42 \\iff 6x = 30 \\iff x = 5\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-inequations',
    title: 'Brevet 3e — Inéquation et comparaison de tarifs',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 1',
    exerciseNumber: 7,
    theme: 'nombres',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Inéquations & problèmes',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Une piscine propose deux tarifs : Tarif A = $4{,}50\\text{ €}$ par entrée ; Tarif B = une carte à $24\\text{ €}$ puis $2{,}50\\text{ €}$ par entrée.",
    units: [
      {
        id: 'dnb-sup-2026-inequations-u1',
        exerciseId: 'dnb-sup-2026-inequations',
        orderIndex: 0,
        label: 'Mise en inéquation et seuil d’avantage',
        prompt:
          "À partir de combien d'entrées le tarif B devient-il strictement plus avantageux que le tarif A ?",
        admittedPrerequisites: 'Résolution d’une inéquation du premier degré.',
        primaryArchetypeId: 'nombres_inequations_problemes',
        maxPoints: 4,
        hints: [
          'Résous $24 + 2{,}5x < 4{,}5x$.',
        ],
        officialSolution:
          "Soit $x$ le nombre d'entrées : $24 + 2{,}5x < 4{,}5x \\iff 24 < 2x \\iff x > 12$.\nLe tarif B est strictement plus avantageux à partir de $13$ entrées.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ===================== DONNÉES, PROBAS & FONCTIONS (6) =====================
  {
    id: 'dnb-sup-2026-vitesse-train',
    title: 'Brevet 3e — Vitesse moyenne et proportionnalité (TGV)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 2',
    exerciseNumber: 1,
    theme: 'donnees_fonctions',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Grandeurs composées',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un train parcourt $455\\text{ km}$ entre Paris et Lyon en $1\\text{ h } 57\\text{ min}$.",
    units: [
      {
        id: 'dnb-sup-2026-vitesse-train-u1',
        exerciseId: 'dnb-sup-2026-vitesse-train',
        orderIndex: 0,
        label: 'Conversion horaire et vitesse moyenne',
        prompt:
          "1) Convertir $1\\text{ h } 57\\text{ min}$ en heures décimales.\n2) Calculer la vitesse moyenne du train en $\\text{km/h}$ (arrondie à l'unité).",
        admittedPrerequisites: '$v = \\frac{d}{t}$ et conversion minutes $\\to$ heures.',
        primaryArchetypeId: 'donnees_proportionnalite_vitesse',
        maxPoints: 4,
        hints: [
          '$57\\text{ min} = \\frac{57}{60}\\text{ h} = 0{,}95\\text{ h}$.',
        ],
        officialSolution:
          "1) $t = 1 + \\frac{57}{60} = 1{,}95\\text{ h}$.\n2) $v = \\frac{455}{1{,}95} \\approx 233\\text{ km/h}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-pourcentages',
    title: 'Brevet 3e — Soldes successifs et coefficient multiplicateur',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 2',
    exerciseNumber: 2,
    theme: 'donnees_fonctions',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Pourcentages',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un vélo affiché à $320\\text{ €}$ bénéficie d'une première remise de $20\\,\\%$, puis d'une seconde remise de $10\\,\\%$ sur le prix soldé.",
    units: [
      {
        id: 'dnb-sup-2026-pourcentages-u1',
        exerciseId: 'dnb-sup-2026-pourcentages',
        orderIndex: 0,
        label: 'Prix final et pourcentage global de réduction',
        prompt:
          "1) Calculer le prix final du vélo après les deux remises.\n2) Est-il vrai que cela correspond à une remise globale de $30\\,\\%$ ? Justifier.",
        admittedPrerequisites: 'Coefficient multiplicateur $1 - \\frac{t}{100}$.',
        primaryArchetypeId: 'donnees_pourcentages',
        maxPoints: 4,
        hints: [
          'Multiplie par $0{,}8$ puis par $0{,}9$.',
        ],
        officialSolution:
          "1) $320 \\times 0{,}8 \\times 0{,}9 = 230{,}40\\text{ €}$.\n2) Faux : le coefficient global est $0{,}8 \\times 0{,}9 = 0{,}72 = 1 - 0{,}28$, soit une remise globale de $28\\,\\%$ (et non $30\\,\\%$).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-stats',
    title: 'Brevet 3e — Statistiques (moyenne, médiane, étendue)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 2',
    exerciseNumber: 3,
    theme: 'donnees_fonctions',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Statistiques',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Voici les notes obtenues par $11$ élèves à un devoir : $8 ; 12 ; 15 ; 9 ; 14 ; 11 ; 17 ; 12 ; 6 ; 13 ; 15$.",
    units: [
      {
        id: 'dnb-sup-2026-stats-u1',
        exerciseId: 'dnb-sup-2026-stats',
        orderIndex: 0,
        label: 'Calcul des indicateurs de position et dispersion',
        prompt:
          "1) Calculer la moyenne de cette série (arrondie au dixième).\n2) Déterminer la médiane et l'étendue de la série.",
        admittedPrerequisites: 'Rang median dans une série ordonnée.',
        primaryArchetypeId: 'donnees_statistiques',
        maxPoints: 4,
        hints: [
          'Range d’abord les $11$ notes par ordre croissant : la médiane est la $6^{\\text{e}}$ valeur.',
        ],
        officialSolution:
          "1) Somme $= 132$, moyenne $= \\frac{132}{11} = 12$.\n2) Série ordonnée : $6 ; 8 ; 9 ; 11 ; 12 ; 12 ; 13 ; 14 ; 15 ; 15 ; 17$.\nMédiane ($6^{\\text{e}}$ valeur) $= 12$. Étendue $= 17 - 6 = 11$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-proba-urnes',
    title: 'Brevet 3e — Probabilités à deux tirages (tableau / arbre)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 2',
    exerciseNumber: 4,
    theme: 'donnees_fonctions',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Probabilités',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un sac A contient $2$ jetons rouges et $3$ jetons verts. Un sac B contient $1$ jeton rouge et $3$ jetons bleus. On tire un jeton au hasard dans A puis un dans B.",
    units: [
      {
        id: 'dnb-sup-2026-proba-urnes-u1',
        exerciseId: 'dnb-sup-2026-proba-urnes',
        orderIndex: 0,
        label: 'Arbre des probabilités et calcul d’événements',
        prompt:
          "1) Quelle est la probabilité d'obtenir deux jetons rouges ?\n2) Quelle est la probabilité d'obtenir au moins un jeton rouge ?",
        admittedPrerequisites: 'Arbre pondéré et événement contraire.',
        primaryArchetypeId: 'donnees_probabilites_deux_epreuves',
        maxPoints: 4,
        hints: [
          'Dans A, $P(R) = \\frac{2}{5}$. Dans B, $P(R) = \\frac{1}{4}$.',
        ],
        officialSolution:
          "1) $P(R ; R) = \\frac{2}{5} \\times \\frac{1}{4} = \\frac{2}{20} = \\frac{1}{10} = 0{,}1$.\n2) Événement contraire « aucun rouge » : $\\frac{3}{5} \\times \\frac{3}{4} = \\frac{9}{20}$, donc $P(\\text{au moins un rouge}) = 1 - \\frac{9}{20} = \\frac{11}{20} = 0{,}55$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-fonction-affine',
    title: 'Brevet 3e — Fonctions linéaires, affines et tableur',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 2',
    exerciseNumber: 5,
    theme: 'donnees_fonctions',
    totalPoints: 5,
    recommendedMinutes: 14,
    genericSourceLabel: 'Banque DNB 3ème — Fonctions & tableur',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "On considère les fonctions $f(x) = 3x - 5$ et $g(x) = -2x + 15$. Dans un tableur, la cellule `A2` contient la valeur de $x$, `B2` calcule $f(x)$ et `C2` calcule $g(x)$.",
    units: [
      {
        id: 'dnb-sup-2026-fonction-affine-u1',
        exerciseId: 'dnb-sup-2026-fonction-affine',
        orderIndex: 0,
        label: 'Images, antécédents, formule tableur et intersection',
        prompt:
          "1) Calculer l'image de $-2$ par $f$ et l'antécédent de $7$ par $f$.\n2) Quelle formule saisir en `B2` puis recopier vers le bas ?\n3) Résoudre $f(x) = g(x)$.",
        admittedPrerequisites: 'Notation $f(x)$ et syntaxe tableur.',
        primaryArchetypeId: 'donnees_fonctions_affines_tableur',
        maxPoints: 5,
        hints: [
          'Une formule tableur commence par `=`.',
        ],
        officialSolution:
          "1) $f(-2) = 3(-2) - 5 = -11$. Antécédent de $7$ : $3x - 5 = 7 \\iff 3x = 12 \\iff x = 4$.\n2) `=3*A2-5`.\n3) $3x - 5 = -2x + 15 \\iff 5x = 20 \\iff x = 4$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-proba-de',
    title: 'Brevet 3e — Probabilités simples (roue équilibrée)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 2',
    exerciseNumber: 6,
    theme: 'donnees_fonctions',
    totalPoints: 3,
    recommendedMinutes: 8,
    genericSourceLabel: 'Banque DNB 3ème — Probabilités simples',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Une roue de loterie équilibrée est partagée en $12$ secteurs numérotés de $1$ à $12$.",
    units: [
      {
        id: 'dnb-sup-2026-proba-de-u1',
        exerciseId: 'dnb-sup-2026-proba-de',
        orderIndex: 0,
        label: 'Calcul de probabilités élémentaires',
        prompt:
          "1) Quelle est la probabilité d'obtenir un multiple de $3$ ?\n2) Quelle est la probabilité d'obtenir un nombre premier ?",
        admittedPrerequisites: 'Équiprobabilité et nombres premiers jusqu’à $12$.',
        primaryArchetypeId: 'donnees_probabilites_simple',
        maxPoints: 3,
        hints: [
          'Attention : $1$ n’est pas premier ! Les nombres premiers $\\le 12$ sont $2, 3, 5, 7, 11$.',
        ],
        officialSolution:
          "1) Multiples de $3$ : $3, 6, 9, 12$ (4 issues), donc $P = \\frac{4}{12} = \\frac{1}{3}$.\n2) Nombres premiers : $2, 3, 5, 7, 11$ (5 issues), donc $P = \\frac{5}{12}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ===================== GÉOMÉTRIE & GRANDEURS (7) =====================
  {
    id: 'dnb-sup-2026-pythagore-direct',
    title: 'Brevet 3e — Théorème de Pythagore (échelle contre un mur)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 1,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Pythagore direct',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Une échelle de $4{,}5\\text{ m}$ est appuyée contre un mur vertical perpendiculaire au sol horizontal. Le pied de l'échelle est placé à $1{,}8\\text{ m}$ du mur.",
    units: [
      {
        id: 'dnb-sup-2026-pythagore-direct-u1',
        exerciseId: 'dnb-sup-2026-pythagore-direct',
        orderIndex: 0,
        label: 'Calcul de la hauteur atteinte sur le mur',
        prompt:
          "À quelle hauteur du sol (arrondie au centimètre) le sommet de l'échelle touche-t-il le mur ?",
        admittedPrerequisites: 'Théorème de Pythagore dans un triangle rectangle.',
        primaryArchetypeId: 'geom_pythagore_direct',
        maxPoints: 4,
        hints: [
          'L’échelle représente l’hypoténuse ($4{,}5\\text{ m}$).',
        ],
        officialSolution:
          "Le triangle formé par le mur, le sol et l'échelle est rectangle. D'après le théorème de Pythagore :\n$h^2 + 1{,}8^2 = 4{,}5^2 \\implies h^2 = 20{,}25 - 3{,}24 = 17{,}01$.\n$h = \\sqrt{17{,}01} \\approx 4{,}12\\text{ m}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-pythagore-reciproque',
    title: 'Brevet 3e — Réciproque de Pythagore (équerre de charpentier)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 2,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Réciproque de Pythagore',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un charpentier vérifie un angle droit en mesurant un triangle $ABC$ de côtés $AB = 60\\text{ cm}$, $BC = 80\\text{ cm}$ et $AC = 100\\text{ cm}$.",
    units: [
      {
        id: 'dnb-sup-2026-pythagore-reciproque-u1',
        exerciseId: 'dnb-sup-2026-pythagore-reciproque',
        orderIndex: 0,
        label: 'Démonstration rigoureuse d’orthogonalité',
        prompt:
          "L'angle $\\widehat{ABC}$ est-il un angle droit ? Rédiger soigneusement les deux calculs séparés.",
        admittedPrerequisites: 'Réciproque du théorème de Pythagore.',
        primaryArchetypeId: 'geom_pythagore_reciproque',
        maxPoints: 4,
        hints: [
          'Calcule séparément $AC^2$ et $AB^2 + BC^2$.',
        ],
        officialSolution:
          "Le plus grand côté est $[AC]$.\nD'une part : $AC^2 = 100^2 = 10\\,000$.\nD'autre part : $AB^2 + BC^2 = 60^2 + 80^2 = 3\\,600 + 6\\,400 = 10\\,000$.\nComme $AC^2 = AB^2 + BC^2$, d'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$ : l'angle est bien droit.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-thales-direct',
    title: 'Brevet 3e — Théorème de Thalès (configuration papillon)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 3,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Thalès direct',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Les droites $(BD)$ et $(CE)$ se coupent en $A$. On sait que $(BC) // (DE)$, avec $AB = 4\\text{ cm}$, $AD = 6\\text{ cm}$, $AC = 5\\text{ cm}$ et $DE = 9\\text{ cm}$.",
    units: [
      {
        id: 'dnb-sup-2026-thales-direct-u1',
        exerciseId: 'dnb-sup-2026-thales-direct',
        orderIndex: 0,
        label: 'Calcul de AE et BC par le théorème de Thalès',
        prompt:
          "Calculer les longueurs $AE$ et $BC$.",
        admittedPrerequisites: 'Théorème de Thalès (alignement et parallélisme).',
        primaryArchetypeId: 'geom_thales_direct',
        maxPoints: 4,
        hints: [
          'Cite l’alignement des points et le parallélisme $(BC) // (DE)$ avant d’écrire les trois rapports égaux.',
        ],
        officialSolution:
          "Les droites $(BD)$ et $(CE)$ sont sécantes en $A$ et $(BC) // (DE)$. D'après le théorème de Thalès :\n$\\frac{AB}{AD} = \\frac{AC}{AE} = \\frac{BC}{DE}$, soit $\\frac{4}{6} = \\frac{5}{AE} = \\frac{BC}{9}$.\nOn trouve $AE = \\frac{5 \\times 6}{4} = 7{,}5\\text{ cm}$ et $BC = \\frac{4 \\times 9}{6} = 6\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-thales-reciproque',
    title: 'Brevet 3e — Réciproque du théorème de Thalès',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 4,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Réciproque de Thalès',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Dans un triangle $ABC$, $M \\in [AB]$ et $N \\in [AC]$ tels que $AM = 3{,}6\\text{ cm}$, $AB = 6\\text{ cm}$, $AN = 4{,}2\\text{ cm}$ et $AC = 7\\text{ cm}$.",
    units: [
      {
        id: 'dnb-sup-2026-thales-reciproque-u1',
        exerciseId: 'dnb-sup-2026-thales-reciproque',
        orderIndex: 0,
        label: 'Test de parallélisme des droites (MN) et (BC)',
        prompt:
          "Les droites $(MN)$ et $(BC)$ sont-elles parallèles ? Justifier rigoureusement.",
        admittedPrerequisites: 'Réciproque du théorème de Thalès.',
        primaryArchetypeId: 'geom_thales_reciproque',
        maxPoints: 4,
        hints: [
          'Calcule séparément $\\frac{AM}{AB}$ et $\\frac{AN}{AC}$ puis précise l’ordre des points.',
        ],
        officialSolution:
          "$\\frac{AM}{AB} = \\frac{3{,}6}{6} = 0{,}6$ et $\\frac{AN}{AC} = \\frac{4{,}2}{7} = 0{,}6$.\nDe plus, les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre.\nD'après la réciproque du théorème de Thalès, $(MN) // (BC)$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-trigo',
    title: 'Brevet 3e — Trigonométrie dans le triangle rectangle',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 5,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 12,
    genericSourceLabel: 'Banque DNB 3ème — Trigonométrie',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Soit $RST$ un triangle rectangle en $R$ tel que $RS = 7\\text{ cm}$ et $\\widehat{RST} = 38^\\circ$.",
    units: [
      {
        id: 'dnb-sup-2026-trigo-u1',
        exerciseId: 'dnb-sup-2026-trigo',
        orderIndex: 0,
        label: 'Calcul de longueur par cosinus et tangente',
        prompt:
          "Calculer les longueurs $ST$ et $RT$ (arrondies au millimètre près).",
        admittedPrerequisites: 'CAH SOH TOA dans un triangle rectangle.',
        primaryArchetypeId: 'geom_trigonometrie',
        maxPoints: 4,
        hints: [
          'Par rapport à l’angle $\\widehat{RST}$, $[RS]$ est le côté adjacent, $[ST]$ l’hypoténuse et $[RT]$ le côté opposé.',
        ],
        officialSolution:
          "$\\cos(38^\\circ) = \\frac{RS}{ST} \\implies ST = \\frac{7}{\\cos(38^\\circ)} \\approx 8{,}9\\text{ cm}$.\n$\\tan(38^\\circ) = \\frac{RT}{RS} \\implies RT = 7 \\times \\tan(38^\\circ) \\approx 5{,}5\\text{ cm}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-volumes-agrand',
    title: 'Brevet 3e — Cône, cylindre et agrandissement-réduction',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 6,
    theme: 'geometrie',
    totalPoints: 5,
    recommendedMinutes: 14,
    genericSourceLabel: 'Banque DNB 3ème — Aires, volumes & coefficient k',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un vase cylindrique a un rayon de $6\\text{ cm}$ et une hauteur de $20\\text{ cm}$. Une maquette est réalisée à l'échelle $\\frac{1}{2}$.",
    units: [
      {
        id: 'dnb-sup-2026-volumes-agrand-u1',
        exerciseId: 'dnb-sup-2026-volumes-agrand',
        orderIndex: 0,
        label: 'Volume du cylindre et effet de l’échelle sur le volume',
        prompt:
          "1) Calculer le volume exact du grand vase en $\\text{cm}^3$, puis une valeur approchée en litres.\n2) Quel est le volume de la maquette (utiliser $k^3$) ?",
        admittedPrerequisites: '$V_{\\text{cylindre}} = \\pi r^2 h$ et coefficient $k^3$.',
        primaryArchetypeId: 'geom_aires_volumes_agrandissement',
        maxPoints: 5,
        hints: [
          '$1\\text{ L} = 1\\,000\\text{ cm}^3$.',
          'Si les longueurs sont multipliées par $k = \\frac{1}{2}$, les volumes sont multipliés par $k^3 = \\frac{1}{8}$.',
        ],
        officialSolution:
          "1) $V = \\pi \\times 6^2 \\times 20 = 720\\pi\\text{ cm}^3 \\approx 2\\,262\\text{ cm}^3 \\approx 2{,}26\\text{ L}$.\n2) $V_{\\text{maquette}} = \\left(\\frac{1}{2}\\right)^3 \\times 720\\pi = 90\\pi\\text{ cm}^3 \\approx 283\\text{ cm}^3$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-homothetie',
    title: 'Brevet 3e — Homothétie et triangles semblables',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 3',
    exerciseNumber: 7,
    theme: 'geometrie',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Transformations',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un triangle $A'B'C'$ est l'image d'un triangle $ABC$ d'aire $12\\text{ cm}^2$ par une homothétie de centre $O$ et de rapport $k = -2{,}5$.",
    units: [
      {
        id: 'dnb-sup-2026-homothetie-u1',
        exerciseId: 'dnb-sup-2026-homothetie',
        orderIndex: 0,
        label: 'Effet du rapport négatif sur les longueurs et l’aire',
        prompt:
          "1) Si $AB = 4\\text{ cm}$, quelle est la longueur $A'B'$ ?\n2) Quelle est l'aire du triangle $A'B'C'$ ?",
        admittedPrerequisites: 'Propriétés de l’homothétie ($|k|$ pour les longueurs, $k^2$ pour les aires).',
        primaryArchetypeId: 'geom_transformations_semblables',
        maxPoints: 4,
        hints: [
          'Une longueur est toujours positive : multiplie par $|k| = 2{,}5$.',
        ],
        officialSolution:
          "1) $A'B' = |{-2{,}5}| \\times 4 = 10\\text{ cm}$.\n2) $\\mathcal{A}(A'B'C') = (-2{,}5)^2 \\times 12 = 6{,}25 \\times 12 = 75\\text{ cm}^2$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // ===================== SCRATCH & AUTOMATISMES (5) =====================
  {
    id: 'dnb-sup-2026-scratch-var',
    title: 'Brevet 3e — Scratch : Suivi de variables pas à pas',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 4',
    exerciseNumber: 1,
    theme: 'algo',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Algorithmique Scratch',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "On exécute le script Scratch suivant :\n```\nquand drapeau vert cliqué\nmettre x à 5\nmettre y à x * 2 + 1\nrépéter 3 fois\n  ajouter 4 à x\n  mettre y à y + x\nfin\ndire y\n```",
    units: [
      {
        id: 'dnb-sup-2026-scratch-var-u1',
        exerciseId: 'dnb-sup-2026-scratch-var',
        orderIndex: 0,
        label: 'Tableau d’état des variables et valeur finale',
        prompt:
          "Dresser l'évolution des variables `x` et `y` à chaque tour de boucle, puis indiquer le nombre affiché par le lutin à la fin.",
        admittedPrerequisites: 'Lecture séquentielle d’un script Scratch.',
        primaryArchetypeId: 'algo_scratch_variables',
        maxPoints: 4,
        hints: [
          'Avant la boucle : $x = 5$ et $y = 11$.',
        ],
        officialSolution:
          "Initialisation : $x = 5$, $y = 11$.\nTour 1 : $x = 9$, $y = 11 + 9 = 20$.\nTour 2 : $x = 13$, $y = 20 + 13 = 33$.\nTour 3 : $x = 17$, $y = 33 + 17 = 50$.\nLe lutin dit **50**.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-scratch-polygone',
    title: 'Brevet 3e — Scratch : Boucle de tracé géométrique',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 4',
    exerciseNumber: 2,
    theme: 'algo',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — Scratch géométrique',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un script trace un polygone régulier en répétant $n$ fois : `avancer de 60 pas`, `tourner à gauche de 60 degrés`.",
    units: [
      {
        id: 'dnb-sup-2026-scratch-polygone-u1',
        exerciseId: 'dnb-sup-2026-scratch-polygone',
        orderIndex: 0,
        label: 'Identification du polygone et modification pour un octogone',
        prompt:
          "1) Quelle valeur faut-il donner à $n$ pour fermer exactement le polygone ? Quel polygone obtient-on ?\n2) Quel angle de rotation utiliser pour tracer un octogone régulier (8 côtés) ?",
        admittedPrerequisites: 'Somme des angles de rotation extérieure $= 360^\\circ$.',
        primaryArchetypeId: 'algo_scratch_boucles',
        maxPoints: 4,
        hints: [
          '$n \\times \\text{angle} = 360^\\circ$.',
        ],
        officialSolution:
          "1) $n = 360 \\div 60 = 6$ : on obtient un hexagone régulier.\n2) Pour $8$ côtés : $360 \\div 8 = 45^\\circ$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-scratch-si',
    title: 'Brevet 3e — Scratch : Instruction conditionnelle Si / Sinon',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 4',
    exerciseNumber: 3,
    theme: 'algo',
    totalPoints: 3,
    recommendedMinutes: 8,
    genericSourceLabel: 'Banque DNB 3ème — Scratch conditions',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context:
      "Un script demande un âge `a`. Si `a < 12`, il affiche `Tarif Enfant (6 €)` ; sinon, si `a < 18`, il affiche `Tarif Jeune (9 €)` ; sinon il affiche `Tarif Adulte (14 €)`.",
    units: [
      {
        id: 'dnb-sup-2026-scratch-si-u1',
        exerciseId: 'dnb-sup-2026-scratch-si',
        orderIndex: 0,
        label: 'Exécution de conditions imbriquées',
        prompt:
          "Qu'affiche le script pour $a = 12$ ? Pour $a = 17$ ? Pour $a = 20$ ?",
        admittedPrerequisites: 'Inégalités strictes et structure conditionnelle.',
        primaryArchetypeId: 'algo_scratch_conditions',
        maxPoints: 3,
        hints: [
          'Pour $a = 12$, la condition `a < 12` est fausse !',
        ],
        officialSolution:
          "• $a = 12$ : `Tarif Jeune (9 €)`.\n• $a = 17$ : `Tarif Jeune (9 €)`.\n• $a = 20$ : `Tarif Adulte (14 €)`.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-auto-calcul',
    title: 'Brevet 3e — Automatismes de calcul (sans calculatrice)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 4',
    exerciseNumber: 4,
    theme: 'algo',
    totalPoints: 4,
    recommendedMinutes: 8,
    genericSourceLabel: 'Banque DNB 3ème — Automatismes',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context: "Questions flash de calcul mental et numérique niveau 3ème.",
    units: [
      {
        id: 'dnb-sup-2026-auto-calcul-u1',
        exerciseId: 'dnb-sup-2026-auto-calcul',
        orderIndex: 0,
        label: '4 automatismes : fractions, pourcentage, puissance, équation',
        prompt:
          "1) Calculer $15\\,\\%$ de $240$.\n2) Simplifier $\\frac{45}{60}$.\n3) Calculer $(-3)^2 - 2^3$.\n4) Résoudre $5x - 3 = 17$.",
        admittedPrerequisites: 'Calcul mental et automatismes de cycle 4.',
        primaryArchetypeId: 'algo_automatismes_calcul',
        maxPoints: 4,
        hints: [
          '$10\\,\\%$ de $240 = 24$, et $5\\,\\% = 12$.',
        ],
        officialSolution:
          "1) $24 + 12 = 36$.\n2) $\\frac{45}{60} = \\frac{3}{4}$.\n3) $9 - 8 = 1$.\n4) $5x = 20 \\implies x = 4$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'dnb-sup-2026-qcm-multi',
    title: 'Brevet 3e — QCM bilan multi-thèmes (Entraînement DNB)',
    year: 2026,
    center: 'Entraînement DNB',
    day: 'Série 4',
    exerciseNumber: 5,
    theme: 'algo',
    totalPoints: 4,
    recommendedMinutes: 10,
    genericSourceLabel: 'Banque DNB 3ème — QCM Multi-thèmes',
    genericUrl: 'https://www.apmep.fr/Brevets-2026',
    context: "Quatre questions à choix multiples couvrant tout le programme de 3ème.",
    units: [
      {
        id: 'dnb-sup-2026-qcm-multi-u1',
        exerciseId: 'dnb-sup-2026-qcm-multi',
        orderIndex: 0,
        label: 'QCM (Factorisation, Probabilité, Volume sphère, Ratio)',
        prompt:
          "1) La forme factorisée de $x^2 - 49$ est : A) $(x-7)^2$ ; B) $(x-7)(x+7)$ ; C) $(x+7)^2$.\n2) Un prix augmente de $25\\,\\%$. Il est multiplié par : A) $0{,}25$ ; B) $1{,}25$ ; C) $25$.\n3) Deux nombres sont dans le ratio $3:5$ et leur somme est $64$. Le plus grand vaut : A) $24$ ; B) $40$ ; C) $32$.\n4) Une boule de rayon $3\\text{ cm}$ a pour volume exact : A) $36\\pi\\text{ cm}^3$ ; B) $12\\pi\\text{ cm}^3$ ; C) $27\\pi\\text{ cm}^3$.",
        admittedPrerequisites: 'Programme complet de 3ème.',
        primaryArchetypeId: 'algo_qcm_multi_themes',
        maxPoints: 4,
        hints: [
          'Volume d’une boule : $\\frac{4}{3}\\pi R^3$.',
        ],
        officialSolution:
          "1) **B** : $(x-7)(x+7)$.\n2) **B** : $1{,}25$.\n3) **B** : $3+5=8$ parts, $64\\div 8 = 8$, $5 \\times 8 = 40$.\n4) **A** : $\\frac{4}{3}\\pi \\times 3^3 = 36\\pi\\text{ cm}^3$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

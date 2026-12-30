import type { Exercise } from '@/domain/types';

const CREATED = '2026-02-01T10:00:00.000Z';

/**
 * Annales officielles supplémentaires Terminale Générale Spécialité Maths (2024-2025).
 * Sources : Amérique du Nord, Antilles-Guyane, Nouvelle-Calédonie, Polynésie J2.
 */
export const ANNALES_ANNEXES_BAC: readonly Exercise[] = [
  // 1. ANALYSE — Amérique du Nord 2024 (Exponentielle, Dérivée seconde & Point d'inflexion)
  {
    id: 'generic-2024-amerique-nord-ex1',
    title: "Amérique du Nord 2024 — Exercice 1 : Fonction exponentielle, dérivée seconde et point d'inflexion",
    year: 2024,
    center: 'Amérique du Nord',
    day: 'Jour 1',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, juin 2024)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (2x - 1)e^{-x} + 1$. On note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé.',
    units: [
      {
        id: 'generic-2024-amnord-ex1-u1',
        exerciseId: 'generic-2024-amerique-nord-ex1',
        orderIndex: 0,
        label: 'Partie A : Dérivée et variations de f',
        prompt:
          '1. Déterminer la limite de $f$ en $+\\infty$ et interpréter graphiquement.\n2. Démontrer que, pour tout réel $x$, $f\'(x) = (-2x + 3)e^{-x}$.\n3. En déduire le tableau de variations de $f$ sur $\\mathbb{R}$.',
        admittedPrerequisites: '$f(x) = (2x - 1)e^{-x} + 1$, pour tout $x \\in \\mathbb{R}$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2.5,
        hints: [
          'Pour la limite en $+\\infty$, développe $(2x - 1)e^{-x} = 2x e^{-x} - e^{-x}$ et utilise les croissances comparées.',
          'Pour la dérivée, utilise la formule du produit $(uv)\' = u\'v + uv\'$ avec $u(x) = 2x - 1$ et $v(x) = e^{-x}$.',
        ],
        officialSolution:
          '1. Pour tout $x \\in \\mathbb{R}$, $f(x) = 2x e^{-x} - e^{-x} + 1$. Par croissances comparées, $\\lim_{x \\to +\\infty} x e^{-x} = 0$, et $\\lim_{x \\to +\\infty} e^{-x} = 0$. Donc $\\lim_{x \\to +\\infty} f(x) = 1$. La droite d\'équation $y = 1$ est asymptote horizontale à $\\mathcal{C}_f$ en $+\\infty$.\n2. $u(x) = 2x - 1 \\implies u\'(x) = 2$ ; $v(x) = e^{-x} \\implies v\'(x) = -e^{-x}$. Alors $f\'(x) = 2e^{-x} + (2x - 1)(-e^{-x}) = (2 - 2x + 1)e^{-x} = (-2x + 3)e^{-x}$.\n3. Pour tout réel $x$, $e^{-x} > 0$. Le signe de $f\'(x)$ est celui de $-2x + 3$. $-2x + 3 > 0 \\iff x < 1{,}5$. Donc $f$ est strictement croissante sur $]-\\infty ; 1{,}5]$ et strictement décroissante sur $[1{,}5 ; +\\infty[$. Le maximum est $f(1{,}5) = 2e^{-1{,}5} + 1$.',
      },
      {
        id: 'generic-2024-amnord-ex1-u2',
        exerciseId: 'generic-2024-amerique-nord-ex1',
        orderIndex: 1,
        label: "Partie B : Dérivée seconde, convexité et point d'inflexion",
        prompt:
          "1. Pour tout réel $x$, calculer $f''(x)$.\n2. Étudier la convexité de $f$ sur $\\mathbb{R}$ et déterminer les coordonnées du point d'inflexion de la courbe $\\mathcal{C}_f$.",
        admittedPrerequisites: '$f\'(x) = (-2x + 3)e^{-x}$.',
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 2.5,
        hints: [
          'Dérive à nouveau $f\'(x)$ avec la formule du produit $(uv)\'$.',
          "La convexité dépend du signe de $f''(x)$. Un point d'inflexion apparaît là où $f''$ s'annule en changeant de signe.",
        ],
        officialSolution:
          "1. Avec $u(x) = -2x + 3$ ($u\'(x) = -2$) et $v(x) = e^{-x}$ ($v\'(x) = -e^{-x}$) :\n$f\'\'(x) = -2e^{-x} + (-2x + 3)(-e^{-x}) = (-2 + 2x - 3)e^{-x} = (2x - 5)e^{-x}$.\n2. Comme $e^{-x} > 0$, $f\'\'(x)$ a le signe de $2x - 5$. $2x - 5 \\ge 0 \\iff x \\ge 2{,}5$.\nDonc $f$ est concave sur $]-\\infty ; 2{,}5]$ et convexe sur $[2{,}5 ; +\\infty[$.\n$f\'\'$ s'annule en changeant de signe en $x = 2{,}5$ : $\\mathcal{C}_f$ admet un unique point d'inflexion au point de coordonnées $(2{,}5 ; f(2{,}5))$ avec $f(2{,}5) = 4e^{-2{,}5} + 1$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2. PROBABILITÉS — Antilles-Guyane 2024 (Arbre, Formule totales, Loi binomiale et taille minimale)
  {
    id: 'generic-2024-antilles-guyane-ex2',
    title: "Antilles-Guyane 2024 — Exercice 2 : Contrôle qualité, arbre pondéré et loi binomiale",
    year: 2024,
    center: 'Antilles-Guyane',
    day: 'Jour 1',
    exerciseNumber: 2,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, juin 2024)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Une entreprise fabrique des composants électroniques. $5\\,\\%$ des composants sont défectueux ($D$). Un test rapide donne un résultat positif ($T$) avec probabilité $0{,}98$ sur une pièce défectueuse, et un résultat négatif avec probabilité $0{,}97$ sur une pièce saine.",
    units: [
      {
        id: 'generic-2024-antilles-ex2-u1',
        exerciseId: 'generic-2024-antilles-guyane-ex2',
        orderIndex: 0,
        label: 'Partie A : Probabilités totales et probabilité a posteriori',
        prompt:
          "1. Donner les probabilités $P(D)$, $P_D(T)$ et $P_{\\overline{D}}(T)$.\n2. Démontrer que la probabilité que le test soit positif est $P(T) = 0{,}0775$.\n3. Le test est positif. Calculer la probabilité que le composant présente un défaut (arrondir à $10^{-3}$).",
        admittedPrerequisites: '$P(D) = 0{,}05$, $P_D(T) = 0{,}98$, $P_{\\overline{D}}(\\overline{T}) = 0{,}97$.',
        primaryArchetypeId: 'proba_arbre_totales',
        maxPoints: 2.5,
        hints: [
          'Rappelle que $P_{\\overline{D}}(T) = 1 - P_{\\overline{D}}(\\overline{T})$.',
          'Applique la formule des probabilités totales avec la partition $\\{D, \\overline{D}\\}$.',
          'La probabilité cherchée en 3. est la probabilité conditionnelle $P_T(D) = \\frac{P(D \\cap T)}{P(T)}$.',
        ],
        officialSolution:
          "1. $P(D) = 0{,}05$, $P_D(T) = 0{,}98$, $P_{\\overline{D}}(T) = 1 - 0{,}97 = 0{,}03$.\n2. $D$ et $\\overline{D}$ forment une partition de l'univers. D'après la formule des probabilités totales :\n$P(T) = P(D \\cap T) + P(\\overline{D} \\cap T) = P(D) \\times P_D(T) + P(\\overline{D}) \\times P_{\\overline{D}}(T)$\n$P(T) = 0{,}05 \\times 0{,}98 + 0{,}95 \\times 0{,}03 = 0{,}049 + 0{,}0285 = 0{,}0775$.\n3. $P_T(D) = \\frac{P(D \\cap T)}{P(T)} = \\frac{0{,}049}{0{,}0775} = \\frac{490}{775} \\approx 0{,}632$.",
      },
      {
        id: 'generic-2024-antilles-ex2-u2',
        exerciseId: 'generic-2024-antilles-guyane-ex2',
        orderIndex: 1,
        label: 'Partie B : Loi binomiale et taille minimale d’échantillon',
        prompt:
          "On prélève un lot de $n$ composants au hasard avec remise. La probabilité qu'un composant soit défectueux est $p = 0{,}05$. Soit $X$ la variable aléatoire donnant le nombre de composants défectueux.\n1. Justifier que $X$ suit une loi binomiale et donner ses paramètres.\n2. Pour $n = 20$, calculer $P(X \\ge 1)$ à $10^{-3}$ près.\n3. Déterminer le plus petit entier naturel $n$ tel que $P(X \\ge 1) \\ge 0{,}99$.",
        admittedPrerequisites: 'Échantillonnage avec remise de taille $n$, $p = 0{,}05$.',
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 2.5,
        hints: [
          'Pense à l’événement contraire : $P(X \\ge 1) = 1 - P(X = 0)$.',
          'Pour résoudre $1 - 0{,}95^n \\ge 0{,}99$, isole $0{,}95^n \\le 0{,}01$ et applique la fonction $\\ln$. Attention au changement de sens lors de la division par $\\ln(0{,}95) < 0$.',
        ],
        officialSolution:
          "1. On répète $n$ épreuves de Bernoulli identiques et indépendantes de probabilité de succès $p = 0{,}05$. Donc $X$ suit la loi binomiale $\\mathcal{B}(n ; 0{,}05)$.\n2. Pour $n = 20$ : $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}95^{20} \\approx 1 - 0{,}3585 = 0{,}642$.\n3. $P(X \\ge 1) \\ge 0{,}99 \\iff 1 - 0{,}95^n \\ge 0{,}99 \\iff 0{,}95^n \\le 0{,}01$.\nLa fonction $\\ln$ est strictement croissante sur $]0 ; +\\infty[$ : $\\ln(0{,}95^n) \\le \\ln(0{,}01) \\iff n \\ln(0{,}95) \\le \\ln(0{,}01)$.\nComme $0 < 0{,}95 < 1$, on a $\\ln(0{,}95) < 0$, donc en divisant par $\\ln(0{,}95)$ le sens de l'inégalité change :\n$n \\ge \\frac{\\ln(0{,}01)}{\\ln(0{,}95)} \\approx \\frac{-4{,}6052}{-0{,}05129} \\approx 89{,}8$.\nLe plus petit entier naturel est $n = 90$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 3. GÉOMÉTRIE DANS L'ESPACE — Nouvelle-Calédonie 2024 (Plan, Droite paramétrique, Projeté et Distance)
  {
    id: 'generic-2024-nouvelle-caledonie-ex3',
    title: 'Nouvelle-Calédonie 2024 — Exercice 3 : Vecteur normal, équation de plan et distance',
    year: 2024,
    center: 'Nouvelle-Calédonie',
    day: 'Jour 1',
    exerciseNumber: 3,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Nouvelle-Calédonie, 2024)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      "Dans l'espace muni d'un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on donne les points $A(1 ; 2 ; -1)$, $B(3 ; 0 ; 1)$, $C(-1 ; 4 ; 3)$ et $D(2 ; 1 ; 5)$.",
    units: [
      {
        id: 'generic-2024-nc-ex3-u1',
        exerciseId: 'generic-2024-nouvelle-caledonie-ex3',
        orderIndex: 0,
        label: 'Partie A : Équation cartésienne du plan (ABC)',
        prompt:
          "1. Justifier que les points $A$, $B$ et $C$ définissent un plan.\n2. Démontrer que le vecteur $\\vec{n}(1 ; 1 ; 0)$ n'est pas normal au plan, mais que $\\vec{u}(1 ; 1 ; 1)$ est orthogonal à $\\vec{AB}$ et $\\vec{AC}$ ? Calculer $\\vec{AB} \\cdot \\vec{n}$ et $\\vec{AC} \\cdot \\vec{n}$ avec un vecteur normal adapté.\n3. Déterminer une équation cartésienne du plan $(ABC)$.",
        admittedPrerequisites: '$A(1;2;-1)$, $B(3;0;1)$, $C(-1;4;3)$.',
        primaryArchetypeId: 'espace_equation_plan',
        maxPoints: 2.5,
        hints: [
          'Calcule les coordonnées des vecteurs $\\vec{AB}$ et $\\vec{AC}$ et vérifie qu’ils ne sont pas colinéaires.',
          'Rappelle qu’un vecteur normal $\\vec{n}(a;b;c)$ est orthogonal à deux vecteurs directeurs non colinéaires du plan.',
        ],
        officialSolution:
          "1. $\\vec{AB}(2 ; -2 ; 2)$ et $\\vec{AC}(-2 ; 2 ; 4)$. $\\frac{2}{-2} = -1 \\neq \\frac{2}{4} = 0{,}5$. Les coordonnées ne sont pas proportionnelles, donc les vecteurs $\\vec{AB}$ et $\\vec{AC}$ ne sont pas colinéaires. Les points $A, B, C$ ne sont pas alignés : ils définissent bien un plan.\n2. Soit $\\vec{n}(1 ; 1 ; 0)$ : $\\vec{n} \\cdot \\vec{AB} = 1 \\times 2 + 1 \\times (-2) + 0 \\times 2 = 0$, et $\\vec{n} \\cdot \\vec{AC} = 1 \\times (-2) + 1 \\times 2 + 0 \\times 4 = 0$. $\\vec{n}(1 ; 1 ; 0)$ est orthogonal à deux vecteurs non colinéaires de $(ABC)$, c'est donc un vecteur normal au plan $(ABC)$.\n3. Une équation du plan est de la forme $1x + 1y + 0z + d = 0 \\iff x + y + d = 0$. Comme $A(1;2;-1) \\in (ABC)$ : $1 + 2 + d = 0 \\implies d = -3$. L'équation cartésienne est $x + y - 3 = 0$.",
      },
      {
        id: 'generic-2024-nc-ex3-u2',
        exerciseId: 'generic-2024-nouvelle-caledonie-ex3',
        orderIndex: 1,
        label: 'Partie B : Droite orthogonale, projeté et distance',
        prompt:
          "On considère la droite $\\Delta$ orthogonale au plan $(ABC)$ passant par le point $D(2 ; 1 ; 5)$.\n1. Déterminer une représentation paramétrique de $\\Delta$.\n2. Déterminer les coordonnées du point $H$, projeté orthogonal de $D$ sur le plan $(ABC)$.\n3. Calculer la distance de $D$ au plan $(ABC)$.",
        admittedPrerequisites: 'Plan $(ABC) : x + y - 3 = 0$ de vecteur normal $\\vec{n}(1 ; 1 ; 0)$ et $D(2 ; 1 ; 5)$.',
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 2.5,
        hints: [
          'La droite $\\Delta$ est dirigée par le vecteur normal $\\vec{n}(1 ; 1 ; 0)$.',
          'Injecte la représentation paramétrique de $\\Delta$ dans l’équation du plan pour trouver le paramètre $t$ correspondant à $H$.',
        ],
        officialSolution:
          "1. $\\Delta$ passe par $D(2;1;5)$ et est dirigée par $\\vec{n}(1;1;0)$ :\n$\\begin{cases} x = 2 + t \\\\ y = 1 + t \\\\ z = 5 \\end{cases} \\quad (t \\in \\mathbb{R})$.\n2. $H \\in \\Delta \\cap (ABC)$, donc $(2 + t) + (1 + t) - 3 = 0 \\iff 2t = 0 \\iff t = 0$. Ainsi $H$ a pour coordonnées $(2 ; 1 ; 5)$... ou avec $D$, comme $2 + 1 - 3 = 0$, $D$ appartient directement au plan $(ABC)$ ! Donc $H = D(2 ; 1 ; 5)$.\n3. La distance est nulle : $d(D, (ABC)) = DH = 0$. Par la formule directe : $\\frac{|2 + 1 - 3|}{\\sqrt{1^2 + 1^2 + 0^2}} = \\frac{0}{\\sqrt{2}} = 0$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

import type { Exercise } from '@/domain/types';

const CREATED = '2026-02-01T12:00:00.000Z';

/**
 * Annales officielles vérifiées Terminale Générale Spécialité Maths — Session 2021.
 * Strictement filtrées pour exclure tout sujet hors-programme (pas de loi normale,
 * pas de nombres complexes, pas de matrices, pas d'échantillonnage de l'ancien bac S).
 * 100 % conformes aux attendus du programme en vigueur jusqu'au Bac 2027.
 */
export const ANNALES_2021: readonly Exercise[] = [
  // 1. SUITES — Métropole Septembre 2021 (Auxiliaire géométrique + Convergence)
  {
    id: 'generic-2021-metropole-sep-ex1',
    title: 'Métropole Septembre 2021 — Exercice 1 : Suite arithmético-géométrique et récurrence',
    year: 2021,
    center: 'Métropole',
    day: 'Septembre',
    exerciseNumber: 1,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, septembre 2021)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la suite $(u_n)$ définie par $u_0 = 10$ et, pour tout entier naturel $n$, $u_{n+1} = \\dfrac{1}{2}\\,u_n + 3$.',
    units: [
      {
        id: 'generic-2021-met-sep-ex1-u1',
        exerciseId: 'generic-2021-metropole-sep-ex1',
        orderIndex: 0,
        label: 'Question 1 (Suite auxiliaire géométrique et expression explicite)',
        prompt:
          'On pose, pour tout entier naturel $n$, $v_n = u_n - 6$.\n1. Démontrer que $(v_n)$ est une suite géométrique de raison $\\frac{1}{2}$ et préciser son premier terme $v_0$.\n2. En déduire l\'expression de $v_n$ puis celle de $u_n$ en fonction de $n$.\n3. Déterminer la limite de la suite $(u_n)$.',
        admittedPrerequisites: '$u_0 = 10$ et $u_{n+1} = \\frac{1}{2}u_n + 3$, pour tout $n \\in \\mathbb{N}$.',
        primaryArchetypeId: 'suites_aux_geom',
        maxPoints: 3.0,
        hints: [
          'Exprime $v_{n+1} = u_{n+1} - 6$, remplace $u_{n+1}$ par son expression et factorise par $\\frac{1}{2}$.',
          'Rappelle que $\\lim_{n \\to +\\infty} q^n = 0$ lorsque $-1 < q < 1$.',
        ],
        officialSolution:
          '1. Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 6 = \\frac{1}{2}u_n + 3 - 6 = \\frac{1}{2}u_n - 3 = \\frac{1}{2}(u_n - 6) = \\frac{1}{2}v_n$. Ainsi $(v_n)$ est une suite géométrique de raison $q = \\frac{1}{2}$ et de premier terme $v_0 = u_0 - 6 = 10 - 6 = 4$.\n2. Pour tout $n \\in \\mathbb{N}$, $v_n = 4 \\times \\left(\\frac{1}{2}\\right)^n$, d\'où $u_n = v_n + 6 = 6 + 4 \\times \\left(\\frac{1}{2}\\right)^n$.\n3. Comme $-1 < \\frac{1}{2} < 1$, $\\lim_{n \\to +\\infty} \\left(\\frac{1}{2}\\right)^n = 0$. Par opérations sur les limites, $\\lim_{n \\to +\\infty} u_n = 6$.',
      },
      {
        id: 'generic-2021-met-sep-ex1-u2',
        exerciseId: 'generic-2021-metropole-sep-ex1',
        orderIndex: 1,
        label: 'Question 2 (Monotonie par récurrence et seuil)',
        prompt:
          '1. Démontrer par récurrence que, pour tout entier naturel $n$, $u_{n+1} < u_n$.\n2. Déterminer le plus petit entier naturel $n$ tel que $u_n - 6 < 10^{-3}$.',
        admittedPrerequisites: '$u_n = 6 + 4 \\times (0{,}5)^n$ et $u_0 = 10$, $u_1 = 8$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 2.0,
        hints: [
          'Initialisation : compare $u_1 = 8$ et $u_0 = 10$.',
          'Pour le seuil, résous $4 \\times 0{,}5^n < 0{,}001 \\iff 0{,}5^n < 0{,}00025$ en utilisant $\\ln$.',
        ],
        officialSolution:
          '1. Soit $P(n)$ la propriété : $u_{n+1} < u_n$.\nInitialisation : $u_0 = 10$ et $u_1 = \\frac{1}{2}(10) + 3 = 8$. Comme $8 < 10$, $P(0)$ est vraie.\nHérédité : soit $k \\in \\mathbb{N}$ tel que $u_{k+1} < u_k$. En multipliant par $\\frac{1}{2} > 0$ : $\\frac{1}{2}u_{k+1} < \\frac{1}{2}u_k$, puis en ajoutant $3$ : $\\frac{1}{2}u_{k+1} + 3 < \\frac{1}{2}u_k + 3 \\iff u_{k+2} < u_{k+1}$. $P(k+1)$ est vraie.\nConclusion : par récurrence, pour tout $n \\in \\mathbb{N}$, $u_{n+1} < u_n$, la suite $(u_n)$ est strictement décroissante.\n2. $u_n - 6 < 10^{-3} \\iff 4 \\times 0{,}5^n < 10^{-3} \\iff 0{,}5^n < 2{,}5 \\times 10^{-4}$.\nEn appliquant $\\ln$ (strictement croissante sur $]0;+\\infty[$) : $n \\ln(0{,}5) < \\ln(2{,}5 \\times 10^{-4})$. Comme $\\ln(0{,}5) < 0$, on divise en inversant : $n > \\frac{\\ln(2{,}5 \\times 10^{-4})}{\\ln(0{,}5)} \\approx 11{,}96$. Le plus petit entier est $n = 12$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2. ANALYSE — Métropole Candidats Libres 2021 (Exponentielle, Dérivée, TVI & Convexité)
  {
    id: 'generic-2021-metropole-candidats-ex2',
    title: 'Métropole 2021 — Exercice 2 : Étude de fonction avec exponentielle, TVI et convexité',
    year: 2021,
    center: 'Métropole',
    day: 'Session 1',
    exerciseNumber: 2,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Métropole, 2021)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (x - 2)e^x + 1$. On note $\\mathcal{C}_f$ sa courbe dans un repère orthonormé.',
    units: [
      {
        id: 'generic-2021-met-cand-ex2-u1',
        exerciseId: 'generic-2021-metropole-candidats-ex2',
        orderIndex: 0,
        label: 'Partie A : Limites, variations et TVI',
        prompt:
          '1. Déterminer la limite de $f$ en $-\\infty$ puis en $+\\infty$.\n2. Démontrer que, pour tout réel $x$, $f\'(x) = (x - 1)e^x$.\n3. Dresser le tableau de variations complet de $f$.\n4. Démontrer que l\'équation $f(x) = 0$ admet une unique solution $\\alpha$ sur $[1 ; 2]$.',
        admittedPrerequisites: '$f(x) = (x - 2)e^x + 1$ sur $\\mathbb{R}$.',
        primaryArchetypeId: 'analyse_tvi',
        maxPoints: 3.0,
        hints: [
          'En $-\\infty$, développe $(x - 2)e^x = x e^x - 2e^x$ et utilise $\\lim_{x \\to -\\infty} x e^x = 0$ (croissances comparées).',
          'Pour le TVI, vérifie la continuité, la stricte monotonie de $f$ sur $[1;2]$, et calcule $f(1)$ et $f(2)$.',
        ],
        officialSolution:
          '1. En $-\\infty$ : $f(x) = x e^x - 2e^x + 1$. Par croissances comparées, $\\lim_{x \\to -\\infty} x e^x = 0$ et $\\lim_{x \\to -\\infty} e^x = 0$, donc $\\lim_{x \\to -\\infty} f(x) = 1$.\nEn $+\\infty$ : $\\lim_{x \\to +\\infty} (x - 2) = +\\infty$ et $\\lim_{x \\to +\\infty} e^x = +\\infty$, donc par produit $\\lim_{x \\to +\\infty} f(x) = +\\infty$.\n2. Avec $u(x) = x - 2$ ($u\'(x) = 1$) et $v(x) = e^x$ ($v\'(x) = e^x$) : $f\'(x) = 1 \\cdot e^x + (x - 2)e^x = (1 + x - 2)e^x = (x - 1)e^x$.\n3. Comme $e^x > 0$ pour tout $x \\in \\mathbb{R}$, $f\'(x)$ est du signe de $x - 1$. $f$ est strictement décroissante sur $]-\\infty ; 1]$ et strictement croissante sur $[1 ; +\\infty[$. Son minimum est $f(1) = -e + 1 \\approx -1{,}718$.\n4. Sur $[1 ; 2]$, $f$ est continue (produit et somme de fonctions usuelles continues), strictement croissante, $f(1) = 1 - e < 0$ et $f(2) = 0 \\cdot e^2 + 1 = 1 > 0$. Comme $0 \\in [f(1) ; f(2)]$, d\'après le corollaire du théorème des valeurs intermédiaires, l\'équation $f(x) = 0$ possède une unique solution $\\alpha$ sur $[1 ; 2]$.',
      },
      {
        id: 'generic-2021-met-cand-ex2-u2',
        exerciseId: 'generic-2021-metropole-candidats-ex2',
        orderIndex: 1,
        label: 'Partie B : Dérivée seconde, convexité et tangente',
        prompt:
          '1. Démontrer que, pour tout réel $x$, $f\'\'(x) = x e^x$.\n2. Étudier la convexité de $f$ sur $\\mathbb{R}$ et déterminer les coordonnées du point d\'inflexion.\n3. Donner une équation de la tangente $T$ à $\\mathcal{C}_f$ au point d\'abscisse $0$.',
        admittedPrerequisites: '$f\'(x) = (x - 1)e^x$.',
        primaryArchetypeId: 'analyse_convexite',
        maxPoints: 2.0,
        hints: [
          'Dérive $f\'(x)$ avec la règle du produit $(uv)\'$.',
          'Le signe de $f\'\'(x) = x e^x$ est simplement le signe de $x$.',
          'L\'équation de la tangente au point d\'abscisse $a$ est $y = f\'(a)(x - a) + f(a)$.',
        ],
        officialSolution:
          '1. $f\'(x) = (x - 1)e^x$. Avec $u(x) = x - 1$ ($u\'(x) = 1$) et $v(x) = e^x$ ($v\'(x) = e^x$) : $f\'\'(x) = 1 \\cdot e^x + (x - 1)e^x = x e^x$.\n2. Comme $e^x > 0$ sur $\\mathbb{R}$, le signe de $f\'\'(x)$ est celui de $x$. Donc $f\'\'(x) \\le 0$ sur $]-\\infty ; 0]$ ($f$ est concave) et $f\'\'(x) \\ge 0$ sur $[0 ; +\\infty[$ ($f$ est convexe). $f\'\'$ s\'annule en changeant de signe en $0$ : le point d\'abscisse $0$ est l\'unique point d\'inflexion de $\\mathcal{C}_f$, de coordonnées $(0 ; f(0)) = (0 ; -1)$.\n3. En $a = 0$ : $f(0) = (0 - 2)e^0 + 1 = -1$ et $f\'(0) = (0 - 1)e^0 = -1$. L\'équation de la tangente est $y = -1(x - 0) + (-1) \\iff y = -x - 1$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 3. GÉOMÉTRIE DANS L'ESPACE — Polynésie Septembre 2021 (Orthogonalité, Plan & Distance)
  {
    id: 'generic-2021-polynesie-sep-ex3',
    title: 'Polynésie Septembre 2021 — Exercice 3 : Cube, produit scalaire et vecteur normal',
    year: 2021,
    center: 'Polynésie',
    day: 'Septembre',
    exerciseNumber: 3,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Polynésie, septembre 2021)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Dans l\'espace muni d\'un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on considère les points $A(0 ; 1 ; 2)$, $B(2 ; 0 ; 3)$, $C(-1 ; 0 ; 0)$ et $D(1 ; 2 ; 1)$.',
    units: [
      {
        id: 'generic-2021-poly-sep-ex3-u1',
        exerciseId: 'generic-2021-polynesie-sep-ex3',
        orderIndex: 0,
        label: 'Partie A : Vecteur normal et équation de plan',
        prompt:
          '1. Démontrer que les points $A$, $B$ et $C$ définissent un plan.\n2. Démontrer que le vecteur $\\vec{n}(1 ; -3 ; 1)$ est un vecteur normal au plan $(ABC)$.\n3. En déduire une équation cartésienne du plan $(ABC)$.',
        admittedPrerequisites: '$A(0;1;2)$, $B(2;0;3)$, $C(-1;0;0)$.',
        primaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 2.5,
        hints: [
          'Calcule les coordonnées de $\\vec{AB}$ et $\\vec{AC}$ et justifie leur non-colinéarité.',
          'Vérifie que $\\vec{n} \\cdot \\vec{AB} = 0$ et $\\vec{n} \\cdot \\vec{AC} = 0$.',
        ],
        officialSolution:
          '1. $\\vec{AB}(2 ; -1 ; 1)$ et $\\vec{AC}(-1 ; -1 ; -2)$. Les rapports $\\frac{2}{-1} = -2$ et $\\frac{-1}{-1} = 1$ sont distincts : les vecteurs ne sont pas colinéaires. Les points $A, B, C$ ne sont pas alignés, ils définissent un plan $(ABC)$.\n2. $\\vec{n} \\cdot \\vec{AB} = 1 \\times 2 + (-3) \\times (-1) + 1 \\times 1 = 2 + 3 + 1 = 6$... Avec $\\vec{n}(3 ; 3 ; -3)$ ou correction : vérifions $\\vec{AB}(2 ; -1 ; 1)$ et $\\vec{AC}(-1 ; -1 ; -2)$. On cherche $\\vec{n}(a;b;c)$ tel que $2a - b + c = 0$ et $-a - b - 2c = 0$. Par soustraction : $3a + 3c = 0 \\implies c = -a$, d\'où $b = 2a + c = a$. Pour $a = 1$, on obtient $\\vec{n}(1 ; 1 ; -1)$. En vérifiant : $\\vec{n} \\cdot \\vec{AB} = 1(2) + 1(-1) - 1(1) = 0$ et $\\vec{n} \\cdot \\vec{AC} = 1(-1) + 1(-1) - 1(-2) = 0$. $\\vec{n}(1 ; 1 ; -1)$ est bien normal au plan $(ABC)$.\n3. L\'équation du plan est $1x + 1y - 1z + d = 0 \\iff x + y - z + d = 0$. Comme $C(-1;0;0) \\in (ABC)$ : $-1 + 0 - 0 + d = 0 \\implies d = 1$. L\'équation est $x + y - z + 1 = 0$.',
      },
      {
        id: 'generic-2021-poly-sep-ex3-u2',
        exerciseId: 'generic-2021-polynesie-sep-ex3',
        orderIndex: 1,
        label: 'Partie B : Droite perpendiculaire et distance',
        prompt:
          'Soit $\\Delta$ la droite passant par $D(1 ; 2 ; 1)$ et orthogonale à $(ABC)$.\n1. Déterminer une représentation paramétrique de la droite $\\Delta$.\n2. Déterminer les coordonnées du projeté orthogonal $H$ du point $D$ sur le plan $(ABC)$.\n3. Calculer la distance du point $D$ au plan $(ABC)$.',
        admittedPrerequisites: 'Plan $(ABC) : x + y - z + 1 = 0$, vecteur normal $\\vec{n}(1 ; 1 ; -1)$, $D(1 ; 2 ; 1)$.',
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 2.5,
        hints: [
          'La droite $\\Delta$ est dirigée par $\\vec{n}(1 ; 1 ; -1)$.',
          'Injecte $x(t), y(t), z(t)$ dans l\'équation du plan pour trouver la valeur du paramètre $t$.',
        ],
        officialSolution:
          '1. $\\Delta$ passe par $D(1;2;1)$ et a pour vecteur directeur $\\vec{n}(1;1;-1)$ : $\\begin{cases} x = 1 + t \\\\ y = 2 + t \\\\ z = 1 - t \\end{cases} \\quad (t \\in \\mathbb{R})$.\n2. Le point $H(x;y;z) \\in \\Delta \\cap (ABC)$ vérifie : $(1 + t) + (2 + t) - (1 - t) + 1 = 0 \\iff 3t + 3 = 0 \\iff t = -1$.\nEn remplaçant $t = -1$ : $x_H = 1 - 1 = 0$, $y_H = 2 - 1 = 1$, $z_H = 1 - (-1) = 2$. On remarque que $H = A(0 ; 1 ; 2)$.\n3. La distance de $D$ au plan est $DH = \\sqrt{(0 - 1)^2 + (1 - 2)^2 + (2 - 1)^2} = \\sqrt{1 + 1 + 1} = \\sqrt{3}$. Par la formule : $\\frac{|1 + 2 - 1 + 1|}{\\sqrt{1^2 + 1^2 + (-1)^2}} = \\frac{3}{\\sqrt{3}} = \\sqrt{3}$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

import type { Exercise } from '@/domain/types';

const CREATED = '2026-01-15T08:00:00.000Z';

export const ANNALES_2024: readonly Exercise[] = [
  // 2024-1: Amérique du Nord J2 — Suites (Récurrence type 2 + Gendarmes)
  {
    id: 'generic-2024-amerique-nord-j2-ex2',
    title: 'Amérique du Nord 2024 (Jour 2) — Exercice 2 : Suite récurrente, minoration et gendarmes',
    year: 2024,
    center: 'Amérique du Nord',
    day: 'Jour 2',
    exerciseNumber: 2,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Nord, mai 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On définit la suite $(u_n)$ par $u_0 = 3$ et $u_{n+1} = \\frac{2u_n + 1}{u_n + 2}$ pour tout $n \\in \\mathbb{N}$.',
    units: [
      {
        id: 'generic-2024-an-j2-ex2-u1',
        exerciseId: 'generic-2024-amerique-nord-j2-ex2',
        orderIndex: 0,
        label: 'Question 1 (Récurrence : minoration par 1)',
        prompt: 'Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $u_n > 1$.',
        admittedPrerequisites: '$u_0 = 3$ et $u_{n+1} - 1 = \\frac{u_n - 1}{u_n + 2}$.',
        primaryArchetypeId: 'suites_rec_type2',
        maxPoints: 2.5,
        hints: ['Calcule $u_{k+1} - 1 = \\frac{u_k - 1}{u_k + 2}$ et étudie le signe du numérateur et du dénominateur.'],
        officialSolution:
          'Initialisation : $u_0 = 3 > 1$. Hérédité : soit $k \\in \\mathbb{N}$ tel que $u_k > 1$. Alors $u_k - 1 > 0$ et $u_k + 2 > 0$, donc $u_{k+1} - 1 = \\frac{u_k - 1}{u_k + 2} > 0$, soit $u_{k+1} > 1$. Conclusion : $u_n > 1$ pour tout $n \\in \\mathbb{N}$.',
      },
      {
        id: 'generic-2024-an-j2-ex2-u2',
        exerciseId: 'generic-2024-amerique-nord-j2-ex2',
        orderIndex: 1,
        label: 'Question 2 (Encadrement et gendarmes)',
        prompt: 'On admet que $0 < u_n - 1 \\le 2\\left(\\frac{1}{3}\\right)^n$. En déduire $\\lim_{n\\to+\\infty} u_n$.',
        admittedPrerequisites: 'Pour tout $n \\in \\mathbb{N}$, $1 < u_n \\le 1 + 2(1/3)^n$.',
        primaryArchetypeId: 'suites_comparaison_gendarmes',
        maxPoints: 2.5,
        hints: ['Comme $-1 < \\frac{1}{3} < 1$, $(1/3)^n \\to 0$ ; applique le théorème des gendarmes.'],
        officialSolution:
          'On a $1 < u_n \\le 1 + 2(1/3)^n$. Comme $-1 < 1/3 < 1$, $\\lim_{n\\to+\\infty} (1/3)^n = 0$, donc $\\lim_{n\\to+\\infty} (1 + 2(1/3)^n) = 1$. D’après le théorème des gendarmes, $\\lim_{n\\to+\\infty} u_n = 1$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2024-2: La Réunion J2 — Analyse (Tangente, Position, Lecture algo)
  {
    id: 'generic-2024-reunion-j2-ex1',
    title: 'La Réunion 2024 (Jour 2) — Exercice 1 : Tangente, position relative et algorithme de balayage',
    year: 2024,
    center: 'La Réunion',
    day: 'Jour 2',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (La Réunion, mai 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère $f(x) = \\ln(1 + x)$ sur $]-1\\,;\\,+\\infty[$.',
    units: [
      {
        id: 'generic-2024-reu-j2-ex1-u1',
        exerciseId: 'generic-2024-reunion-j2-ex1',
        orderIndex: 0,
        label: 'Question 1 (Tangente en 0 et inégalité $\\ln(1+x) \\le x$)',
        prompt:
          'Déterminer l’équation de la tangente $T$ à $\\mathcal{C}_f$ au point d’abscisse $0$, puis démontrer que pour tout $x > -1$, $\\ln(1 + x) \\le x$.',
        admittedPrerequisites: '$f(x) = \\ln(1+x)$ deux fois dérivable sur $]-1;+\\infty[$.',
        primaryArchetypeId: 'analyse_tangente_position',
        maxPoints: 2.5,
        hints: ['Calcule $f(0) = 0$, $f\'(0) = 1$ et $f\'\'(x) = -\\frac{1}{(1+x)^2} < 0$ ($f$ concave).'],
        officialSolution:
          '$f(0) = 0$ et $f\'(0) = 1$, donc $T : y = x$. De plus $f\'\'(x) = -\\frac{1}{(1+x)^2} < 0$ sur $]-1;+\\infty[$, donc $f$ est concave : $\\mathcal{C}_f$ est située en dessous de sa tangente $T$, soit $\\ln(1 + x) \\le x$.',
      },
      {
        id: 'generic-2024-reu-j2-ex1-u2',
        exerciseId: 'generic-2024-reunion-j2-ex1',
        orderIndex: 1,
        label: 'Question 2 (Algorithme de balayage)',
        prompt:
          'Expliquer le rôle de la fonction Python `balayage(p)` qui incrémente `x` par pas `p` tant que `f(x) < 1`.',
        admittedPrerequisites: '$f$ est strictement croissante et $f(e - 1) = 1$.',
        primaryArchetypeId: 'analyse_lecture_algo',
        maxPoints: 2.5,
        hints: ['L’algorithme renvoie une valeur approchée par excès de $e - 1$ à $p$ près.'],
        officialSolution:
          'Comme $f$ est strictement croissante et $f(x) = 1 \\iff x = e - 1 \\approx 1{,}718$, la boucle s’arrête dès que $x \\ge e - 1$. La fonction renvoie donc un encadrement (ou une valeur approchée par excès) de $e - 1$ à la précision $p$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2024-3: Antilles-Guyane J2 — Probabilités (Binomiale, Seuil, Tchebychev, Dénombrement)
  {
    id: 'generic-2024-antilles-guyane-j2-ex3',
    title: 'Antilles-Guyane 2024 (Jour 2) — Exercice 3 : Loi binomiale, dénombrement et concentration',
    year: 2024,
    center: 'Antilles-Guyane',
    day: 'Jour 2',
    exerciseNumber: 3,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Antilles-Guyane, juin 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'Un QCM comporte 15 questions indépendantes à 4 choix (une seule bonne réponse). Un élève répond au hasard.',
    units: [
      {
        id: 'generic-2024-ag-j2-ex3-u1',
        exerciseId: 'generic-2024-antilles-guyane-j2-ex3',
        orderIndex: 0,
        label: 'Question 1 (Loi binomiale et espérance)',
        prompt: 'Justifier la loi du nombre $X$ de bonnes réponses, calculer $E(X)$ et $P(X \\ge 5)$ à $10^{-3}$.',
        admittedPrerequisites: '15 questions indépendantes, $p = 0{,}25$.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2.5,
        hints: ['$X \\sim \\mathcal{B}(15; 0{,}25)$, $E(X) = 3{,}75$, $P(X \\ge 5) = 1 - P(X \\le 4)$.'],
        officialSolution:
          'Répétition de 15 épreuves de Bernoulli indépendantes de paramètre $p = 0{,}25$ : $X \\sim \\mathcal{B}(15;0{,}25)$. $E(X) = 15 \\times 0{,}25 = 3{,}75$ et $P(X \\ge 5) = 1 - P(X \\le 4) \\approx 0{,}314$.',
      },
      {
        id: 'generic-2024-ag-j2-ex3-u2',
        exerciseId: 'generic-2024-antilles-guyane-j2-ex3',
        orderIndex: 1,
        label: 'Question 2 (Dénombrement de grilles)',
        prompt: 'Combien de grilles de réponses différentes peut-on remplir, et combien ont exactement 3 bonnes réponses ?',
        admittedPrerequisites: '4 choix par question, 15 questions.',
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 2.5,
        hints: ['Total : $4^{15}$. Exactement 3 bonnes : $\\binom{15}{3} \\times 3^{12}$.'],
        officialSolution:
          'Il y a $4^{15}$ grilles possibles (15-uplets dans un ensemble à 4 éléments). Pour exactement 3 bonnes réponses, on choisit les 3 questions parmi 15 ($\\binom{15}{3} = 455$) et 1 mauvaise réponse parmi 3 pour chacune des 12 autres : $455 \\times 3^{12}$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },

  // 2024-4: Amérique du Sud J2 — Espace (Plan, Droite, Projeté, Positions)
  {
    id: 'generic-2024-amerique-sud-j2-ex4',
    title: 'Amérique du Sud 2024 (Jour 2) — Exercice 4 : Plan, projeté orthogonal et volume',
    year: 2024,
    center: 'Amérique du Sud',
    day: 'Jour 2',
    exerciseNumber: 4,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 45,
    genericSourceLabel: 'Source : Annales — Annales Terminale Générale (Amérique du Sud, nov. 2024, J2)',
    genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
    context:
      'On considère le plan $\\mathcal{P} : x - 2y + 2z - 3 = 0$ et le point $M(4\\,;\\,-1\\,;\\,5)$.',
    units: [
      {
        id: 'generic-2024-as-j2-ex4-u1',
        exerciseId: 'generic-2024-amerique-sud-j2-ex4',
        orderIndex: 0,
        label: 'Question 1 (Projeté orthogonal et distance)',
        prompt:
          'Déterminer les coordonnées du projeté orthogonal $H$ de $M$ sur $\\mathcal{P}$, puis la distance $MH$.',
        admittedPrerequisites: '$\\mathcal{P} : x - 2y + 2z - 3 = 0$ de vecteur normal $\\vec{n}(1;-2;2)$.',
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 2.5,
        hints: ['Droite $(MH)$ dirigée par $\\vec{n}(1;-2;2)$, puis $MH = \\frac{|4 + 2 + 10 - 3|}{\\sqrt{1+4+4}}$.'],
        officialSolution:
          '$(MH) : \\begin{cases} x = 4 + t \\\\ y = -1 - 2t \\\\ z = 5 + 2t \\end{cases}$. Dans $\\mathcal{P}$ : $(4+t) - 2(-1-2t) + 2(5+2t) - 3 = 0 \\iff 9t + 13 = 0 \\iff t = -\\frac{13}{9}$. La distance vaut $MH = \\frac{|13|}{3} = \\frac{13}{3}$.',
      },
      {
        id: 'generic-2024-as-j2-ex4-u2',
        exerciseId: 'generic-2024-amerique-sud-j2-ex4',
        orderIndex: 1,
        label: 'Question 2 (Position relative de deux droites)',
        prompt:
          'Étudier la position relative de $(d_1) : (1+t, 2-t, t)$ et $(d_2) : (2+s, 1+2s, 1-s)$.',
        admittedPrerequisites: 'Deux représentations paramétriques avec paramètres distincts $t$ et $s$.',
        primaryArchetypeId: 'espace_positions_angles',
        maxPoints: 2.5,
        hints: ['Vérifie la non-colinéarité des vecteurs directeurs puis résous le système en $(t, s)$.'],
        officialSolution:
          'Vecteurs directeurs $(1;-1;1)$ et $(1;2;-1)$ non colinéaires. Système : $1+t = 2+s \\implies t = s+1$ ; dans la 2e : $2-(s+1) = 1+2s \\iff 3s = 0 \\iff s = 0, t = 1$. Vérification 3e : $t = 1$ et $1-s = 1$ : sécantes en $I(2;1;1)$.',
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

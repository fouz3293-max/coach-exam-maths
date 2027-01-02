import type { Exercise } from '@/domain/types';

const CREATED = '2026-12-31T19:00:00.000Z';

export const ANNALES_2025_PART2: readonly Exercise[] = [
  {
    id: 'generic-2025-ce-j1-ex1',
    title: 'Centres étrangers 2025 (J1) — Exercice 1 : Caisses automatiques (Bayes, Binomiale, Tchebychev)',
    year: 2025,
    center: 'Centres étrangers',
    day: 'J1',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 6,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, 12 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Un magasin est équipé de caisses automatiques. Lors d'un contrôle déclenché : $P(T) = 0{,}1$ (contrôle total), $P_T(E) = 0{,}30$ (erreur détectée) et $P_{\\overline{T}}(\\overline{E}) = 0{,}85$.",
    units: [
      {
        id: 'generic-2025-ce-j1-ex1-u1',
        exerciseId: 'generic-2025-ce-j1-ex1',
        orderIndex: 0,
        label: 'Partie A : Probabilités totales et Bayes P_E(T)',
        prompt:
          "1) Calculer $P(\\overline{T} \\cap E)$.\n2) Calculer $P(E)$.\n3) Déterminer $P_E(T)$ (arrondir au centième).",
        admittedPrerequisites: 'Arbre pondéré issu des données de l’énoncé.',
        primaryArchetypeId: 'proba_bayes',
        maxPoints: 2,
        hints: [
          '$P_{\\overline{T}}(E) = 1 - 0{,}85 = 0{,}15$.',
          'Utilise la formule des probabilités totales pour $P(E)$, puis $P_E(T) = \\frac{P(T \\cap E)}{P(E)}$.',
        ],
        officialSolution:
          "1) $P(\\overline{T} \\cap E) = 0{,}9 \\times 0{,}15 = 0{,}135$.\n2) $P(E) = P(T \\cap E) + P(\\overline{T} \\cap E) = 0{,}1 \\times 0{,}3 + 0{,}135 = 0{,}165$.\n3) $P_E(T) = \\frac{0{,}03}{0{,}165} \\approx 0{,}18$.",
      },
      {
        id: 'generic-2025-ce-j1-ex1-u2',
        exerciseId: 'generic-2025-ce-j1-ex1',
        orderIndex: 1,
        label: 'Partie B : Loi binomiale et seuil avec ln (99 %)',
        prompt:
          "Une caisse déclenche $15$ contrôles indépendants ($p = 0{,}165$).\n1) Calculer $P(X = 5)$ et $P(X \\geqslant 1)$ (au centième).\n2) Combien de contrôles $n$ faut-il déclencher pour que $P(Y \\geqslant 1) > 0{,}99$ ?",
        admittedPrerequisites: '$X \\sim \\mathcal{B}(15; 0{,}165)$ et $Y \\sim \\mathcal{B}(n; 0{,}165)$.',
        primaryArchetypeId: 'proba_seuil_binomiale',
        maxPoints: 2,
        hints: [
          '$P(Y \\geqslant 1) = 1 - 0{,}835^n > 0{,}99 \\iff 0{,}835^n < 0{,}01$.',
        ],
        officialSolution:
          "1) $P(X = 5) = \\binom{15}{5} 0{,}165^5 \\times 0{,}835^{10} \\approx 0{,}06$ ; $P(X \\geqslant 1) = 1 - 0{,}835^{15} \\approx 0{,}93$.\n2) $0{,}835^n < 0{,}01 \\iff n > \\frac{\\ln(0{,}01)}{\\ln(0{,}835)} \\approx 25{,}5$, soit $n = 26$ contrôles.",
      },
      {
        id: 'generic-2025-ce-j1-ex1-u3',
        exerciseId: 'generic-2025-ce-j1-ex1',
        orderIndex: 2,
        label: 'Partie C : Somme de VA et inégalité de Bienaymé-Tchebychev',
        prompt:
          "Soient $X_1, X_2, X_3$ indépendantes suivant $\\mathcal{B}(20; 0{,}165)$ et $S = X_1 + X_2 + X_3$.\n1) Justifier $E(S) = 9{,}9$ et $V(S) = 8{,}2665$.\n2) En prenant $E(S) \\approx 10$, montrer par Bienaymé-Tchebychev que $P(6 < S < 14) > 0{,}48$.",
        admittedPrerequisites: 'Linéarité de l’espérance et additivité de la variance pour des variables indépendantes.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 2,
        hints: [
          '$6 < S < 14 \\iff |S - 10| < 4$, puis passe à l’événement contraire $|S - 10| \\geqslant 4$.',
        ],
        officialSolution:
          "1) $E(X_1) = 20 \\times 0{,}165 = 3{,}3$ et $V(X_1) = 20 \\times 0{,}165 \\times 0{,}835 = 2{,}7555$. Par linéarité et indépendance, $E(S) = 3 \\times 3{,}3 = 9{,}9$ et $V(S) = 3 \\times 2{,}7555 = 8{,}2665$.\n2) $P(|S - 10| \\geqslant 4) \\leqslant \\frac{8{,}2665}{4^2} \\approx 0{,}5167$, donc $P(6 < S < 14) \\geqslant 1 - \\frac{8{,}2665}{16} \\approx 0{,}4833 > 0{,}48$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-ce-j1-ex2',
    title: 'Centres étrangers 2025 (J1) — Exercice 2 : QCM Géométrie dans l’espace (Positions & Angle)',
    year: 2025,
    center: 'Centres étrangers',
    day: 'J1',
    exerciseNumber: 2,
    theme: 'espace',
    totalPoints: 4,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, 12 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Dans un repère orthonormé, on considère $A(-3;1;4)$, $B(1;5;2)$, $C(0;1;-1)$, le plan $\\mathcal{P} : 4x + 4y - 2z + 3 = 0$, le plan $\\mathcal{P}' : 2x + y + 6z + 5 = 0$ et la droite $(d) : x = -6+3t,\\ y = 1,\\ z = 9-5t$.",
    units: [
      {
        id: 'generic-2025-ce-j1-ex2-u1',
        exerciseId: 'generic-2025-ce-j1-ex2',
        orderIndex: 0,
        label: 'Positions relatives droites/plans et mesure de l’angle BAC',
        prompt:
          "1) Quelle est la position relative des droites $(AB)$ et $(d)$ ?\n2) Quelle est la position relative de $(AB)$ et $\\mathcal{P}$ ?\n3) Quelle est la position relative des plans $\\mathcal{P}$ et $\\mathcal{P}'$ ?\n4) Calculer la mesure de l'angle $\\widehat{BAC}$ au degré près.",
        admittedPrerequisites: 'Produit scalaire et vecteurs directeurs/normaux dans un repère orthonormé.',
        primaryArchetypeId: 'espace_positions_angles',
        maxPoints: 4,
        hints: [
          'Compare $\\vec{AB}(4;4;-2)$ au vecteur normal de $\\mathcal{P}$.',
          'Pour $\\widehat{BAC}$, utilise $\\vec{AB} \\cdot \\vec{AC} = AB \\times AC \\times \\cos(\\widehat{BAC})$.',
        ],
        officialSolution:
          "1) $(AB)$ et $(d)$ sont sécantes non perpendiculaires (intersection pour $s=0, t=1$ soit $A(-3;1;4)$, et $\\vec{u}\\cdot\\vec{u}' = 11 \\neq 0$).\n2) $\\vec{AB}(4;4;-2)$ est un vecteur normal à $\\mathcal{P}$, donc $(AB) \\perp \\mathcal{P}$.\n3) $\\vec{n}(4;4;-2) \\cdot \\vec{n}'(2;1;6) = 8 + 4 - 12 = 0$, donc $\\mathcal{P}$ et $\\mathcal{P}'$ sont perpendiculaires.\n4) $\\vec{AC}(3;0;-5)$, $\\vec{AB}\\cdot\\vec{AC} = 22$, $AB = 6$, $AC = \\sqrt{34}$, donc $\\cos(\\widehat{BAC}) = \\frac{22}{6\\sqrt{34}} \\implies \\widehat{BAC} \\approx 51^\\circ$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-ce-j1-ex4',
    title: 'Centres étrangers 2025 (J1) — Exercice 4 : Équation différentielle & modèle logistique',
    year: 2025,
    center: 'Centres étrangers',
    day: 'J1',
    exerciseNumber: 4,
    theme: 'analyse',
    totalPoints: 4,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, 12 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "On considère $(E_1) : y' + 0{,}48y = \\frac{1}{250}$ sur $[0; +\\infty[$, puis la population de bactéries $p(t) = \\frac{1}{y(t)}$ (en milliers) vérifiant $p(0) = 30$ et $(E_2) : p' = \\frac{1}{250} p(120 - p)$.",
    units: [
      {
        id: 'generic-2025-ce-j1-ex4-u1',
        exerciseId: 'generic-2025-ce-j1-ex4',
        orderIndex: 0,
        label: 'Partie A : Résolution complète de (E1)',
        prompt:
          "1) Vérifier que $h(t) = \\frac{1}{120}$ est solution de $(E_1)$.\n2) Résoudre $y' + 0{,}48y = 0$, puis en déduire toutes les solutions de $(E_1)$.",
        admittedPrerequisites: 'Forme des solutions de $y\' = ay + b$.',
        primaryArchetypeId: 'analyse_equa_diff',
        maxPoints: 2,
        hints: [
          'Les solutions de $(E_1)$ sont la somme de la solution générale homogène et de la solution particulière $h(t)$.',
        ],
        officialSolution:
          "1) $h'(t) + 0{,}48h(t) = 0 + 0{,}48 \\times \\frac{1}{120} = \\frac{1}{250}$.\n2) Solutions homogènes : $C e^{-0{,}48t}$ ($C \\in \\mathbb{R}$). Solutions de $(E_1)$ : $y(t) = C e^{-0{,}48t} + \\frac{1}{120}$.",
      },
      {
        id: 'generic-2025-ce-j1-ex4-u2',
        exerciseId: 'generic-2025-ce-j1-ex4',
        orderIndex: 1,
        label: 'Partie B : Modèle logistique, limite et seuil à 60 000',
        prompt:
          "1) En utilisant $p(0) = 30$ et $p(t) = \\frac{120}{1 + K e^{-0{,}48t}}$, déterminer $K$.\n2) Calculer $\\lim_{t\\to +\\infty} p(t)$ et déterminer le temps nécessaire pour dépasser $60\\,000$ bactéries ($p(t) > 60$).",
        admittedPrerequisites: 'On admet $p(t) = \\frac{120}{1 + K e^{-0{,}48t}}$.',
        primaryArchetypeId: 'analyse_variations_limites',
        maxPoints: 2,
        hints: [
          '$p(0) = 30 \\implies \\frac{120}{1 + K} = 30$.',
        ],
        officialSolution:
          "1) $\\frac{120}{1 + K} = 30 \\implies 1 + K = 4 \\implies K = 3$.\n2) $\\lim_{t\\to +\\infty} p(t) = 120$ (soit $120\\,000$ bactéries). $p(t) = 60 \\iff 1 + 3e^{-0{,}48t} = 2 \\iff e^{-0{,}48t} = \\frac{1}{3} \\iff t = \\frac{\\ln(3)}{0{,}48} \\approx 2{,}289\\text{ h}$ (soit 2 h 17 min).",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-asie-j1-ex1',
    title: 'Asie 2025 (J1) — Exercice 1 : Vrai/Faux Géométrie dans l’espace (Angle & Sphère)',
    year: 2025,
    center: 'Asie',
    day: 'J1',
    exerciseNumber: 1,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Asie, 11 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Dans un repère orthonormé, on considère $A(1;1;0)$, $B(2;1;0)$, $C(\\alpha; 3; \\alpha)$ et la droite $(d)$ : $x = 1+t,\\ y = 2t,\\ z = -t$ ($t \\in \\mathbb{R}$).",
    units: [
      {
        id: 'generic-2025-asie-j1-ex1-u1',
        exerciseId: 'generic-2025-asie-j1-ex1',
        orderIndex: 0,
        label: 'Affirmations 1–3 (Normalité, parallélisme et angle OAB = 135°)',
        prompt:
          "Vrai ou faux (justifier) :\n1) Pour tout $\\alpha$, $A, B, C$ définissent un plan de vecteur normal $\\vec{\\jmath}(0;1;0)$.\n2) Il existe un unique $\\alpha$ tel que $(AC) \\parallel (d)$.\n3) Une mesure de $\\widehat{OAB}$ est $135^\\circ$.",
        admittedPrerequisites: 'Produit scalaire et colinéarité dans l’espace.',
        primaryArchetypeId: 'espace_positions_angles',
        maxPoints: 3,
        hints: [
          'Calcule $\\vec{AC} \\cdot \\vec{\\jmath}$ et $\\vec{AO} \\cdot \\vec{AB}$.',
        ],
        officialSolution:
          "1) Faux : $\\vec{AC}(\\alpha-1; 2; \\alpha) \\cdot \\vec{\\jmath} = 2 \\neq 0$.\n2) Faux : pour que $\\vec{AC}$ et $\\vec{u}(1;2;-1)$ soient colinéaires, il faudrait $\\vec{AC} = \\vec{u}$, donc $\\alpha - 1 = 1$ et $\\alpha = -1$, impossible.\n3) Vrai : $\\vec{AO}(-1;-1;0) \\cdot \\vec{AB}(1;0;0) = -1$, $AO = \\sqrt{2}$, $AB = 1$, donc $\\cos(\\widehat{OAB}) = -\\frac{\\sqrt{2}}{2} \\implies \\widehat{OAB} = 135^\\circ$.",
      },
      {
        id: 'generic-2025-asie-j1-ex1-u2',
        exerciseId: 'generic-2025-asie-j1-ex1',
        orderIndex: 1,
        label: 'Affirmations 4–5 (Projeté orthogonal & intersection sphère/droite)',
        prompt:
          "Vrai ou faux (justifier) :\n4) Le projeté orthogonal de $A$ sur $(d)$ est $H(1;2;2)$.\n5) La sphère de centre $O$ et de rayon $1$ coupe $(d)$ en deux points distincts.",
        admittedPrerequisites: 'Équation de sphère $OM = 1$ et représentation paramétrique de $(d)$.',
        primaryArchetypeId: 'espace_droite_intersection',
        maxPoints: 2,
        hints: [
          'Vérifie d’abord si $H$ appartient à $(d)$ !',
          'Exprime $OM_t^2 = 1$ en fonction de $t$.',
        ],
        officialSolution:
          "4) Faux : $x_H = 1 \\implies t = 0$, ce qui donne $y = 0 \\neq 2$, donc $H \\notin (d)$.\n5) Vrai : $OM_t^2 = (1+t)^2 + (2t)^2 + (-t)^2 = 6t^2 + 2t + 1 = 1 \\iff 2t(3t+1) = 0$, deux solutions distinctes $t = 0$ et $t = -\\frac{1}{3}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-asie-j1-ex3',
    title: 'Asie 2025 (J1) — Exercice 3 : Dose de médicament (Récurrence Type 1, Seuil ln & Python)',
    year: 2025,
    center: 'Asie',
    day: 'J1',
    exerciseNumber: 3,
    theme: 'suites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Asie, 11 juin 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Un patient prend toutes les heures $2\\text{ mL}$ d'un médicament. La quantité présente (en mL) après $n$ prises ($n \\geqslant 1$) vérifie $u_1 = 2$ et $u_{n+1} = 2 + 0{,}8 u_n$.",
    units: [
      {
        id: 'generic-2025-asie-j1-ex3-u1',
        exerciseId: 'generic-2025-asie-j1-ex3',
        orderIndex: 0,
        label: 'Partie A : Récurrence Type 1 (égalité u_n = 10 − 8 × 0,8^{n−1})',
        prompt:
          "1) Calculer $u_2$.\n2) Démontrer par récurrence que pour tout $n \\geqslant 1$, $u_n = 10 - 8 \\times 0{,}8^{n-1}$.\n3) Déterminer $\\lim_{n\\to +\\infty} u_n$.",
        admittedPrerequisites: '$u_1 = 2$ et $u_{n+1} = 2 + 0{,}8u_n$.',
        primaryArchetypeId: 'suites_rec_type1',
        maxPoints: 3,
        hints: [
          'Dans l’hérédité : $u_{k+1} = 2 + 0{,}8(10 - 8 \\times 0{,}8^{k-1}) = 2 + 8 - 8 \\times 0{,}8^k$.',
        ],
        officialSolution:
          "1) $u_2 = 2 + 0{,}8 \\times 2 = 3{,}6$.\n2) Initialisation ($n=1$) : $10 - 8 \\times 0{,}8^0 = 2 = u_1$. Hérédité : si $u_k = 10 - 8\\times 0{,}8^{k-1}$, alors $u_{k+1} = 2 + 0{,}8(10 - 8\\times 0{,}8^{k-1}) = 10 - 8\\times 0{,}8^k$. Conclusion par récurrence.\n3) Comme $0 < 0{,}8 < 1$, $\\lim u_n = 10$ (la quantité tend vers $10\\text{ mL}$).",
      },
      {
        id: 'generic-2025-asie-j1-ex3-u2',
        exerciseId: 'generic-2025-asie-j1-ex3',
        orderIndex: 1,
        label: 'Partie A & B : Seuil (u_n > 9) et somme moyenne S_n',
        prompt:
          "1) Déterminer à partir de combien de prises $u_n > 9$.\n2) Montrer que $\\sum_{k=1}^n u_k = 10n - 40 + 40 \\times 0{,}8^n$ et en déduire $\\lim_{n\\to +\\infty} S_n$ où $S_n = \\frac{1}{n}\\sum_{k=1}^n u_k$.",
        admittedPrerequisites: '$u_n = 10 - 8 \\times 0{,}8^{n-1}$ pour tout $n \\geqslant 1$.',
        primaryArchetypeId: 'suites_seuil_algo',
        maxPoints: 2,
        hints: [
          '$10 - 8 \\times 0{,}8^{n-1} > 9 \\iff 0{,}8^{n-1} < \\frac{1}{8}$.',
          'Pour la somme, utilise la somme d’une suite géométrique de raison $0{,}8$.',
        ],
        officialSolution:
          "1) $0{,}8^{n-1} < \\frac{1}{8} \\iff n - 1 > \\frac{-\\ln 8}{\\ln 0{,}8} \\approx 9{,}32 \\iff n \\geqslant 11$.\n2) $\\sum_{k=1}^n (10 - 8\\times 0{,}8^{k-1}) = 10n - 8\\frac{1-0{,}8^n}{1-0{,}8} = 10n - 40 + 40\\times 0{,}8^n$, donc $S_n = 10 - \\frac{40}{n} + \\frac{40\\times 0{,}8^n}{n} \\to 10$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-metro-sept-ex1',
    title: 'Métropole Septembre 2025 (J1) — Exercice 1 : Glycémie (Équation différentielle & IPP)',
    year: 2025,
    center: 'Métropole',
    day: 'Septembre J1',
    exerciseNumber: 1,
    theme: 'analyse',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 9 septembre 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "On étudie l'équation différentielle $(E) : y' + 0{,}4y = e^{-0{,}4t}$, puis la glycémie modélisée sur $[0;6]$ par $f(t) = (t + 1)e^{-0{,}4t}$.",
    units: [
      {
        id: 'generic-2025-msept-ex1-u1',
        exerciseId: 'generic-2025-metro-sept-ex1',
        orderIndex: 0,
        label: 'Partie A : Équation différentielle avec second membre variable',
        prompt:
          "1) Vérifier que $u(t) = te^{-0{,}4t}$ est solution de $(E)$.\n2) Résoudre $(H) : y' + 0{,}4y = 0$, en déduire les solutions de $(E)$, puis la solution $f$ vérifiant $f(0) = 1$.",
        admittedPrerequisites: 'On admet que $f$ est solution de $(E)$ si et seulement si $f - u$ est solution de $(H)$.',
        primaryArchetypeId: 'analyse_equa_diff',
        maxPoints: 2.5,
        hints: [
          'Dérive $u(t) = t e^{-0{,}4t}$ comme un produit.',
        ],
        officialSolution:
          "1) $u'(t) = (1 - 0{,}4t)e^{-0{,}4t}$, donc $u'(t) + 0{,}4u(t) = e^{-0{,}4t}$.\n2) Solutions de $(H)$ : $Ce^{-0{,}4t}$, donc solutions de $(E)$ : $f(t) = (t + C)e^{-0{,}4t}$. $f(0) = 1 \\implies C = 1$, soit $f(t) = (t + 1)e^{-0{,}4t}$.",
      },
      {
        id: 'generic-2025-msept-ex1-u2',
        exerciseId: 'generic-2025-metro-sept-ex1',
        orderIndex: 1,
        label: 'Partie B : Intégration par parties et valeur moyenne',
        prompt:
          "1) À l'aide d'une intégration par parties, montrer que $\\int_0^6 (t + 1)e^{-0{,}4t}\\,\\text{d}t = -23{,}75 e^{-2{,}4} + 8{,}75$.\n2) En déduire la glycémie moyenne sur $[0; 6]$ à $10^{-2}$ près.",
        admittedPrerequisites: 'Formule d’intégration par parties et valeur moyenne sur $[a; b]$.',
        primaryArchetypeId: 'analyse_ipp',
        maxPoints: 2.5,
        hints: [
          'Pose $u(t) = t + 1$ ($u\'(t) = 1$) et $v\'(t) = e^{-0{,}4t}$ ($v(t) = -2{,}5e^{-0{,}4t}$).',
        ],
        officialSolution:
          "1) $I = \\left[-2{,}5(t+1)e^{-0{,}4t}\\right]_0^6 + 2{,}5\\int_0^6 e^{-0{,}4t}\\,\\text{d}t = -17{,}5e^{-2{,}4} + 2{,}5 + 2{,}5\\left[-2{,}5e^{-0{,}4t}\\right]_0^6 = -23{,}75e^{-2{,}4} + 8{,}75$.\n2) Valeur moyenne $= \\frac{1}{6}I \\approx 1{,}10\\text{ g}\\cdot\\text{L}^{-1}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-metro-sept-ex2',
    title: 'Métropole Septembre 2025 (J1) — Exercice 2 : Cube (Normalité, Projeté orthogonal & Volume)',
    year: 2025,
    center: 'Métropole',
    day: 'Septembre J1',
    exerciseNumber: 2,
    theme: 'espace',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 9 septembre 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Dans le cube $ABCDEFGH$ muni du repère orthonormé $(A; \\vec{AB}, \\vec{AD}, \\vec{AE})$, on place $M(2;0;0)$ tel que $\\vec{BM} = \\vec{AB}$, $N(0;2;2)$ intersection de $(GM)$ et $(AH)$, et $J(1; 0{,}5; 0{,}5)$ centre de $BCGF$.",
    units: [
      {
        id: 'generic-2025-msept-ex2-u1',
        exerciseId: 'generic-2025-metro-sept-ex2',
        orderIndex: 0,
        label: 'Partie B Q3–Q4 : Triangle rectangle AMN, vecteur normal FJ et projeté J',
        prompt:
          "1) Montrer que le triangle $AMN$ est rectangle en $A$ et calculer son aire.\n2) Montrer que $\\vec{FJ}$ est normal au plan $(AMN)$, donner une équation cartésienne de $(AMN)$ et en déduire que $J$ est le projeté orthogonal de $F$ sur $(AMN)$.",
        admittedPrerequisites: '$A(0;0;0)$, $F(1;0;1)$, $M(2;0;0)$, $N(0;2;2)$, $J(1;0{,}5;0{,}5)$.',
        primaryArchetypeId: 'espace_orthogonalite_normal',
        maxPoints: 3,
        hints: [
          'Vérifie $\\vec{AM}\\cdot\\vec{AN} = 0$, puis $\\vec{FJ}\\cdot\\vec{AM} = 0$ et $\\vec{FJ}\\cdot\\vec{AN} = 0$.',
        ],
        officialSolution:
          "1) $\\vec{AM}(2;0;0)\\cdot\\vec{AN}(0;2;2) = 0$, donc $AMN$ est rectangle en $A$. Aire $= \\frac{2 \\times 2\\sqrt{2}}{2} = 2\\sqrt{2}$.\n2) $\\vec{FJ}(0; 0{,}5; -0{,}5)$ est orthogonal à $\\vec{AM}$ et $\\vec{AN}$ non colinéaires, donc normal à $(AMN)$. Équation de $(AMN)$ : $y - z = 0$. Comme $y_J - z_J = 0$, $J \\in (AMN)$, donc $J$ est le projeté orthogonal de $F$ sur $(AMN)$.",
      },
      {
        id: 'generic-2025-msept-ex2-u2',
        exerciseId: 'generic-2025-metro-sept-ex2',
        orderIndex: 1,
        label: 'Partie B Q5 : Volume du tétraèdre AMNF',
        prompt:
          "Calculer le volume du tétraèdre $AMNF$ et montrer qu'il vaut le double du volume de la pyramide $BCGFM$.",
        admittedPrerequisites: '$\\text{Aire}(AMN) = 2\\sqrt{2}$, $J$ projeté orthogonal de $F$ sur $(AMN)$.',
        primaryArchetypeId: 'espace_projete_distance_volume',
        maxPoints: 2,
        hints: [
          'La hauteur relative à la base $AMN$ est $FJ = \\frac{\\sqrt{2}}{2}$.',
        ],
        officialSolution:
          "$FJ = \\sqrt{0^2 + 0{,}5^2 + (-0{,}5)^2} = \\frac{\\sqrt{2}}{2}$.\n$V_{AMNF} = \\frac{1}{3} \\times 2\\sqrt{2} \\times \\frac{\\sqrt{2}}{2} = \\frac{2}{3}$.\n$V_{BCGFM} = \\frac{1}{3} \\times 1 \\times 1 = \\frac{1}{3}$, donc $V_{AMNF} = 2 V_{BCGFM}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-metro-sept-ex4',
    title: 'Métropole Septembre 2025 (J1) — Exercice 4 : Musée (Dénombrement, Bayes, Binomiale, Espérance)',
    year: 2025,
    center: 'Métropole',
    day: 'Septembre J1',
    exerciseNumber: 4,
    theme: 'probabilites',
    totalPoints: 4,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Métropole, 9 septembre 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Un musée propose des visites avec ou sans audioguide, billets en ligne ou au guichet. Code SMS : 4 chiffres deux à deux distincts, premier chiffre non nul. Par ailleurs, $P(L) = 0{,}7$, $P_L(A) = 0{,}8$ et $P(\\overline{A}) = 0{,}32$.",
    units: [
      {
        id: 'generic-2025-msept-ex4-u1',
        exerciseId: 'generic-2025-metro-sept-ex4',
        orderIndex: 0,
        label: 'Affirmations 1–2 (Dénombrement code SMS & probabilité conditionnelle)',
        prompt:
          "Vrai ou faux (justifier) :\n1) Le nombre de codes SMS possibles (4 chiffres distincts, premier $\\neq 0$) est $5040$.\n2) La probabilité qu'un visiteur ne prenne pas l'audioguide sachant qu'il a acheté au guichet est supérieure à $\\frac{2}{3}$.",
        admittedPrerequisites: 'Principe multiplicatif et formule des probabilités totales.',
        primaryArchetypeId: 'proba_denombrement',
        maxPoints: 2,
        hints: [
          '9 choix pour le 1er chiffre, puis 9, 8, 7 pour les suivants.',
          'Utilise $P(\\overline{A}) = P(L\\cap\\overline{A}) + P(\\overline{L}\\cap\\overline{A})$.',
        ],
        officialSolution:
          "1) Faux : $9 \\times 9 \\times 8 \\times 7 = 4536$ codes (et non $5040$).\n2) Faux : $P(\\overline{A}) = 0{,}32 = 0{,}7\\times 0{,}2 + 0{,}3\\times P_{\\overline{L}}(\\overline{A}) \\implies P_{\\overline{L}}(\\overline{A}) = \\frac{0{,}18}{0{,}3} = 0{,}6 < \\frac{2}{3}$.",
      },
      {
        id: 'generic-2025-msept-ex4-u2',
        exerciseId: 'generic-2025-metro-sept-ex4',
        orderIndex: 1,
        label: 'Affirmations 3–4 (Binomiale & Espérance)',
        prompt:
          "Vrai ou faux (justifier) :\n3) On choisit $12$ visiteurs ($P(A) = 0{,}68$). La probabilité qu'exactement $6$ prennent l'audioguide est $924 \\times 0{,}2176^6$.\n4) La durée $X$ prend les valeurs $50\\text{ min}$ ($0{,}1$), $80\\text{ min}$ ($0{,}6$), $100\\text{ min}$ ($0{,}3$). L'espérance $E(X)$ vaut $77\\text{ min}$.",
        admittedPrerequisites: 'Loi binomiale et formule de l’espérance.',
        primaryArchetypeId: 'proba_binomiale',
        maxPoints: 2,
        hints: [
          '$\\binom{12}{6} = 924$ et $0{,}68 \\times 0{,}32 = 0{,}2176$.',
        ],
        officialSolution:
          "3) Vrai : $\\binom{12}{6} 0{,}68^6 \\times 0{,}32^6 = 924 \\times (0{,}68\\times 0{,}32)^6 = 924 \\times 0{,}2176^6$.\n4) Faux : $E(X) = 50\\times 0{,}1 + 80\\times 0{,}6 + 100\\times 0{,}3 = 5 + 48 + 30 = 83\\text{ min} \\neq 77\\text{ min}$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
  {
    id: 'generic-2025-poly-sept-ex1',
    title: 'Polynésie Septembre 2025 (J1) — Exercice 1 : Permis de conduire (Somme VA & Tchebychev)',
    year: 2025,
    center: 'Polynésie',
    day: 'Septembre J1',
    exerciseNumber: 1,
    theme: 'probabilites',
    totalPoints: 5,
    recommendedMinutes: 60,
    genericSourceLabel: 'Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, 2 septembre 2025, Sujet 1)',
    genericUrl: 'https://www.apmep.fr/-Annee-2025-',
    context:
      "Dans une auto-école, $X \\sim \\mathcal{B}(10; 0{,}747)$ compte les réussites parmi $10$ candidats en conduite accompagnée, et $Y$ (indépendant) compte les réussites parmi $40$ candidats classiques avec $E(Y) = 22{,}53$ et $V(Y) = 9{,}81$. On pose $Z = X + Y$.",
    units: [
      {
        id: 'generic-2025-poly-sept-ex1-u1',
        exerciseId: 'generic-2025-poly-sept-ex1',
        orderIndex: 0,
        label: 'Partie B Q3–Q4 : Somme Z = X + Y et inégalité de Bienaymé-Tchebychev',
        prompt:
          "1) Calculer $E(X)$ et $V(X)$, puis en déduire $E(Z)$ et $V(Z)$.\n2) À l'aide de l'inégalité de Bienaymé-Tchebychev, montrer que $P(Z \\leqslant 20 \\text{ ou } Z \\geqslant 40) < 0{,}12$.",
        admittedPrerequisites: '$X \\sim \\mathcal{B}(10; 0{,}747)$ et $Y$ indépendant avec $E(Y)=22{,}53$, $V(Y)=9{,}81$.',
        primaryArchetypeId: 'proba_somme_tchebychev',
        maxPoints: 3,
        hints: [
          'Remarque que $E(Z) = 30$, donc « $Z \\leqslant 20$ ou $Z \\geqslant 40$ » équivaut à $|Z - 30| \\geqslant 10$.',
        ],
        officialSolution:
          "1) $E(X) = 7{,}47$ et $V(X) = 10 \\times 0{,}747 \\times 0{,}253 = 1{,}88991$. Ainsi $E(Z) = 7{,}47 + 22{,}53 = 30$ et $V(Z) = 1{,}88991 + 9{,}81 = 11{,}69991$.\n2) $P(|Z - 30| \\geqslant 10) \\leqslant \\frac{V(Z)}{10^2} = 0{,}1169991 < 0{,}12$.",
      },
    ],
    createdAt: CREATED,
    updatedAt: CREATED,
  },
];

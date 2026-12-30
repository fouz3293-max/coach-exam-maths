export interface SampleExamTex {
  readonly id: string;
  readonly title: string;
  readonly year: number;
  readonly center: string;
  readonly day: string;
  readonly theme: 'analyse' | 'probabilites' | 'espace' | 'suites';
  readonly subjectTex: string;
  readonly solutionTex: string;
}

export const SAMPLE_ANNALES_TEX: readonly SampleExamTex[] = [
  {
    id: 'bac-2024-amerique-nord',
    title: 'Amérique du Nord 2024 — Exercice 1 (Fonction exponentielle & Convexité)',
    year: 2024,
    center: 'Amérique du Nord',
    day: 'Jour 1',
    theme: 'analyse',
    subjectTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 1}} \\quad (5 points) \\quad \\textbf{Amérique du Nord, juin 2024}

On considère la fonction $f$ définie sur $\\mathbb{R}$ par :
\\[ f(x) = (2x - 1)e^{-x} + 1 \\]

\\textbf{Partie A : Étude de la fonction $f$}
1. Déterminer la limite de $f$ en $-\\infty$ puis en $+\\infty$. Interpréter graphiquement.
2. Démontrer que, pour tout réel $x$, $f'(x) = (-2x + 3)e^{-x}$.
3. Dresser le tableau de variations complet de $f$ sur $\\mathbb{R}$.

\\textbf{Partie B : Convexité et point d'inflexion}
1. Calculer $f''(x)$ pour tout réel $x$.
2. Étudier la convexité de la fonction $f$ sur $\\mathbb{R}$ et déterminer les coordonnées du point d'inflexion.

\\end{document}`,
    solutionTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 1}} \\quad \\textbf{Corrigé officiel}

\\textbf{Partie A}
1. Limite en $-\\infty$ : $\\lim_{x \\to -\\infty} (2x - 1) = -\\infty$ et $\\lim_{x \\to -\\infty} e^{-x} = +\\infty$, donc par produit $\\lim_{x \\to -\\infty} f(x) = -\\infty$.
En $+\\infty$ : par croissances comparées $\\lim_{x \\to +\\infty} x e^{-x} = 0$, donc $\\lim_{x \\to +\\infty} f(x) = 1$. Asymptote horizontale d'équation $y = 1$.
2. Dérivée : $(uv)' = u'v + uv'$ avec $u(x) = 2x - 1$ et $v(x) = e^{-x}$.
$f'(x) = 2e^{-x} - (2x - 1)e^{-x} = (-2x + 3)e^{-x}$.
3. Comme $e^{-x} > 0$, $f'(x)$ a le signe de $-2x + 3$. $f$ est strictement croissante sur $]-\\infty ; 1{,}5]$ et strictement décroissante sur $[1{,}5 ; +\\infty[$.

\\textbf{Partie B}
1. $f''(x) = -2e^{-x} - (-2x + 3)e^{-x} = (2x - 5)e^{-x}$.
2. $f''(x) \\le 0$ sur $]-\\infty ; 2{,}5]$ ($f$ concave) et $f''(x) \\ge 0$ sur $[2{,}5 ; +\\infty[$ ($f$ convexe).
Point d'inflexion en $x = 2{,}5$, de coordonnées $(2{,}5 ; 4e^{-2{,}5} + 1)$.

\\end{document}`,
  },
  {
    id: 'bac-2024-antilles-guyane',
    title: 'Antilles-Guyane 2024 — Exercice 2 (Probabilités, Arbre & Loi binomiale)',
    year: 2024,
    center: 'Antilles-Guyane',
    day: 'Jour 1',
    theme: 'probabilites',
    subjectTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 2}} \\quad (5 points) \\quad \\textbf{Antilles-Guyane, juin 2024}

Une entreprise fabrique des composants électroniques. $5\\,\\%$ des pièces présentent un défaut.
Un test est positif avec probabilité $0{,}98$ si la pièce a un défaut, et négatif avec probabilité $0{,}97$ si elle n'a pas de défaut.
On note $D$ l'événement « pièce défectueuse » et $T$ « test positif ».

\\textbf{Partie A : Arbre et probabilités conditionnelles}
1. Représenter la situation par un arbre pondéré.
2. Démontrer que $P(T) = 0{,}0775$ par la formule des probabilités totales.
3. Calculer la probabilité que la pièce soit défectueuse sachant que le test est positif.

\\textbf{Partie B : Loi binomiale et seuil}
On prélève un lot de $n$ pièces de manière indépendante. $X$ compte les pièces défectueuses.
1. Justifier que $X \\sim \\mathcal{B}(n ; 0{,}05)$.
2. Pour $n = 20$, calculer $P(X \\ge 1)$ au millième.
3. Trouver le plus petit entier $n$ tel que $P(X \\ge 1) \\ge 0{,}99$.

\\end{document}`,
    solutionTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 2}} \\quad \\textbf{Corrigé officiel}

\\textbf{Partie A}
1. $P(D) = 0{,}05$, $P_D(T) = 0{,}98$, $P_{\\overline{D}}(T) = 0{,}03$.
2. Formule des probabilités totales : $P(T) = P(D \\cap T) + P(\\overline{D} \\cap T) = 0{,}05 \\times 0{,}98 + 0{,}95 \\times 0{,}03 = 0{,}0775$.
3. $P_T(D) = \\frac{P(D \\cap T)}{P(T)} = \\frac{0{,}049}{0{,}0775} \\approx 0{,}632$.

\\textbf{Partie B}
1. Répétition de $n$ épreuves de Bernoulli identiques et indépendantes de paramètre $p = 0{,}05$. Donc $X \\sim \\mathcal{B}(n ; 0{,}05)$.
2. Pour $n = 20$, $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}95^{20} \\approx 0{,}642$.
3. $P(X \\ge 1) \\ge 0{,}99 \\iff 1 - 0{,}95^n \\ge 0{,}99 \\iff 0{,}95^n \\le 0{,}01 \\iff n \\ge \\frac{\\ln(0{,}01)}{\\ln(0{,}95)} \\approx 89{,}8$. Soit $n = 90$.

\\end{document}`,
  },
  {
    id: 'bac-2024-nouvelle-caledonie',
    title: 'Nouvelle-Calédonie 2024 — Exercice 3 (Géométrie 3D, Plan & Distance)',
    year: 2024,
    center: 'Nouvelle-Calédonie',
    day: 'Jour 1',
    theme: 'espace',
    subjectTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 3}} \\quad (5 points) \\quad \\textbf{Nouvelle-Calédonie, 2024}

Dans l'espace muni d'un repère orthonormé $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on considère les points :
$A(1 ; 2 ; -1)$, $B(3 ; 0 ; 1)$, $C(-1 ; 4 ; 3)$ et $D(2 ; 1 ; 5)$.

1. Démontrer que les points $A$, $B$ et $C$ définissent un plan.
2. Démontrer que le vecteur $\\vec{n}(1 ; 1 ; 0)$ est un vecteur normal au plan $(ABC)$.
3. En déduire une équation cartésienne du plan $(ABC)$.
4. Déterminer une représentation paramétrique de la droite $\\Delta$ perpendiculaire à $(ABC)$ passant par le point $D$.
5. Calculer la distance du point $D$ au plan $(ABC)$.

\\end{document}`,
    solutionTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 3}} \\quad \\textbf{Corrigé officiel}

1. $\\vec{AB}(2 ; -2 ; 2)$ et $\\vec{AC}(-2 ; 2 ; 4)$. Non colinéaires : $A, B, C$ définissent le plan $(ABC)$.
2. $\\vec{n}(1 ; 1 ; 0)$ : $\\vec{n} \\cdot \\vec{AB} = 2 - 2 = 0$ et $\\vec{n} \\cdot \\vec{AC} = -2 + 2 = 0$. $\\vec{n}$ est normal au plan.
3. Équation du plan : $x + y - 3 = 0$.
4. $\\Delta : x = 2 + t, y = 1 + t, z = 5$ ($t \\in \\mathbb{R}$).
5. Distance point-plan : $d(D, (ABC)) = 0$ car $D \\in (ABC)$.

\\end{document}`,
  },
  {
    id: 'bac-2022-metropole-j1',
    title: 'Métropole Mai 2022 — Exercice 1 (Probabilités, Arbre & Loi binomiale)',
    year: 2022,
    center: 'Métropole',
    day: 'Jour 1',
    theme: 'probabilites',
    subjectTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 1}} \\quad (5 points) \\quad \\textbf{Métropole, mai 2022, Jour 1}

Dans une entreprise, $60\\,\\%$ des employés sont des techniciens ($T$) et les autres des cadres ($C$).
$10\\,\\%$ des techniciens et $5\\,\\%$ des cadres parlent couramment anglais ($A$).

\\textbf{Partie A : Probabilités totales}
1. Représenter la situation par un arbre pondéré.
2. Démontrer que $P(A) = 0{,}08$.
3. Sachant que l'employé parle anglais, quelle est la probabilité que ce soit un cadre ?

\\textbf{Partie B : Loi binomiale}
On choisit un groupe de $20$ employés de manière indépendante. $X$ donne le nombre d'employés parlant anglais.
1. Justifier que $X \\sim \\mathcal{B}(20 ; 0{,}08)$.
2. Calculer $P(X = 2)$ à $10^{-3}$ près.
3. Calculer $P(X \\ge 1)$ à $10^{-3}$ près.

\\end{document}`,
    solutionTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 1}} \\quad \\textbf{Corrigé officiel}

\\textbf{Partie A}
1. Arbre pondéré : branches $T$ ($0{,}60$) et $C$ ($0{,}40$). Sous-branches $A$ et $\\overline{A}$.
2. Probabilités totales : $P(A) = 0{,}60 \\times 0{,}10 + 0{,}40 \\times 0{,}05 = 0{,}06 + 0{,}02 = 0{,}08$.
3. $P_A(C) = \\frac{0{,}02}{0{,}08} = 0{,}25$.

\\textbf{Partie B}
1. $20$ épreuves de Bernoulli identiques et indépendantes à deux issues, succès $p = 0{,}08$. Donc $X \\sim \\mathcal{B}(20 ; 0{,}08)$.
2. $P(X = 2) = \\binom{20}{2} \\times 0{,}08^2 \\times 0{,}92^{18} \\approx 0{,}271$.
3. $P(X \\ge 1) = 1 - 0{,}92^{20} \\approx 0{,}811$.

\\end{document}`,
  },
  {
    id: 'bac-2021-metropole-sep',
    title: 'Métropole Septembre 2021 — Exercice 1 (Suites récurrentes & Seuil)',
    year: 2021,
    center: 'Métropole',
    day: 'Septembre',
    theme: 'suites',
    subjectTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 1}} \\quad (5 points) \\quad \\textbf{Métropole, septembre 2021}

Soit $(u_n)$ définie par $u_0 = 10$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\frac{1}{2}u_n + 3$.

1. Soit $v_n = u_n - 6$. Démontrer que $(v_n)$ est géométrique de raison $\\frac{1}{2}$ et préciser $v_0$.
2. En déduire $v_n$ puis $u_n$ en fonction de $n$, et la limite de $(u_n)$.
3. Démontrer par récurrence que $(u_n)$ est strictement décroissante.
4. Déterminer le plus petit entier $n$ tel que $u_n - 6 < 10^{-3}$.

\\end{document}`,
    solutionTex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath,amssymb}
\\begin{document}

\\textbf{\\textsc{Exercice 1}} \\quad \\textbf{Corrigé officiel}

1. $v_{n+1} = \\frac{1}{2}u_n + 3 - 6 = \\frac{1}{2}(u_n - 6) = \\frac{1}{2}v_n$. Raison $q = \\frac{1}{2}$, $v_0 = 4$.
2. $v_n = 4 \\times (0{,}5)^n$ et $u_n = 6 + 4 \\times (0{,}5)^n$. Limite : comme $|0{,}5| < 1$, $\\lim u_n = 6$.
3. Récurrence : $u_1 = 8 < u_0 = 10$. Si $u_{k+1} < u_k$ alors $\\frac{1}{2}u_{k+1} + 3 < \\frac{1}{2}u_k + 3 \\iff u_{k+2} < u_{k+1}$.
4. $4 \\times 0{,}5^n < 10^{-3} \\iff n > \\frac{\\ln(0{,}00025)}{\\ln(0{,}5)} \\approx 11{,}96$. Soit $n = 12$.

\\end{document}`,
  },
];

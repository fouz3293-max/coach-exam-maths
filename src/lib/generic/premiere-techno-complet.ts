import type { Exercise } from '@/domain/types';

export const PREMIERE_TECHNO_COMPLET: readonly Exercise[] = [
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex1",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex1-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Au $1{ }^{\\text {er }}$ janvier 2025, une famille installe des éoliennes domestiques qui produiront une quantité d'énergie de \\np[kWh]{3000} en 2025.\n\n\tOn constate que chaque année, la quantité d'énergie produite par cette installation baisse de 5\\,\\%.\n\n\tPour tout entier $n \\geqslant  0$, on note $u_{n}$ la quantité d'énergie (en kWh) produite par l'installation durant l'année $(2025+n)$.\n\n\tOn a donc $u_{0}=3000$.\n\n\t\n\t\t\n• \n• Quelle sera la quantité d'énergie produite par l'installation durant l'année 2026 ?\n\n\t\t\tDétailler les calculs.\n\n\t\t\t\n• Justifier que, pour tout entier naturel $n$,\n\t\t\t\\[u_{n+1}=0,95 \\times u_{n}.\\]\n\n\t\t\t\n• Quelle est la nature de la suite $(u_{n})$ ?\n\n\t\t\tPréciser sa raison.\n\t\t\n\t\n\n\tÀ l'aide d'un tableur, on a obtenu les valeurs successives des termes de la suite $(u_{n})$.\n\n\tOn donne ci-contre un extrait de la feuille de calculs.\n\n\t\n\t\t\n• Vous répondrez aux questions suivantes à l'aide du tableau ci-contre.\n\n\t\t\n\t\t\t\n• Déterminer à partir de quelle année la quantité d'énergie produite sera inférieure à \\np[kWh]{1000}.\n\n\t\t\t\n• Après 25 ans de fonctionnement, le fabricant affirme que la quantité d'énergie produite s'élèvera à plus de $30\\,\\%$ de la quantité produite initialement.\n\n\t\t\tCette affirmation est-elle vraie ou fausse ?\n\n\t\t\tJustifier.\n\t\t\n\t\n\t\n\t\n\t\\begin{tblr}[T]{hlines, vlines, rowsep=0.5pt, columns={c,font=\\sffamily},column{1}={wd=7mm,colsep=2pt},\n\t\trow{1}={rowsep=0pt,bg=gray9,rowsep =0pt},\n\t\tcolumn{1}={colsep=0pt,7mm,bg=gray9},\n\t\tcell{1}{1}={gray9,halign=r,valign=b,cmd={\\tikz{\\fill[gray!50] (0,0)--(0.4,0.4)--(0.4,0);\\clip (0,0) rectangle (0.5,0.45);}}}}\n& A           & B                                   \n\n\t\t1  & Valeur de n & Valeur de u\\textsubscript{n} \n\n\t\t2  & 0           & 3000,00                             \n\n\t\t3  & 1           &                                     \n\n\t\t4  & 2           & 2707,50                             \n\n\t\t5  & 3           & 2572,13                             \n\n\t\t6  & 4           & 2443,52                             \n\n\t\t7  & 5           & 2321,34                             \n\n\t\t8  & 6           & 2205,28                             \n\n\t\t9  & 7           & 2095,01                             \n\n\t\t10 & 8           & 1990,26                             \n\n\t\t11 & 9           & 1890,75                             \n\n\t\t12 & 10          & 1796,21                             \n\n\t\t13 & 11          & 1706,40                             \n\n\t\t14 & 12          & 1621,08                             \n\n\t\t15 & 13          & 1540,03                             \n\n\t\t16 & 14          & 1463,02                             \n\n\t\t17 & 15          & 1389,87                             \n\n\t\t18 & 16          & 1320,38                             \n\n\t\t19 & 17          & 1254,36                             \n\n\t\t20 & 18          & 1191,64                             \n\n\t\t21 & 19          & 1132,06                             \n\n\t\t22 & 20          & 1075,46                             \n\n\t\t23 & 21          & 1021,68                             \n\n\t\t24 & 22          & 970,60                              \n\n\t\t25 & 23          & 922,07                              \n\n\t\t26 & 24          & 875,97                              \n\n\t\t27 & 25          & 832,17                              \n\n\t\t28 & 26          & 790,56                              \n\n\t\t29 & 27          & 751,03                              \n\n\t\t30 & 28          & 713,48                              \n\n\t\t31 & 29          & 677,81                              \n\n\t\t32 & 30          & 643,92                              \n\n\t\t33 & 31          & 611,72                              \n\n\t\t34 & 32          & 581,13\n\t\\end{tblr}\n\n\t\n\t\n\t\t\\setcounter{enumi}{2}\n\t\t\n• On a représenté ci-dessous deux suites.\n\n\t\tIndiquer le graphique correspondant à la représentation de la suite $\\left(u_n\\right) $.\n\n\t\tJustifier votre réponse.\n\n\t\t\n[Figure]\n\n\t\t\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• \n• En 2026, la production diminue de 5~\\% par rapport à celle de 2025, elle est donc multipliée par 0.95.\n\n\t\t\t$3000 \\times 0,95 = 3 \\times 1000 \\times 0,95 = 3 \\times 950 = 3\\times (1000 - 50) = 3000 - 150 = 2850$.\n\n\t\t\tLa production en 2026 sera donc de \\np[~kWh]{2850}.\n\n\t\t\t\n• Diminuer une quantité de 5~\\% revient à multiplier celle-ci par 0.95.\n\n\t\t\tPuisque la production de l'année $n+1$ baisse de 5~\\% par rapport à celle de l'année $n$, on a donc, pour tout entier naturel  \\quad \\mbox{$n, u_{n+1} = 0.95 \\times u_n$}.\n\n\t\t\t\n• La relation de récurrence de la suite $(u_n)$ est celle d'une suite géométrique de raison 0.95.\n\t\t\n\n\t\t\n• \n• On lit dans le tableau (ligne 24) que la valeur de $u_n$ est inférieure à 1000 lorsque $n$ devient supérieur ou égal à $22$.\n\n\t\t\t$2025 + 22 = 2047$.\n\n\t\t\tC'est donc à partir de 2047 que la production sera inférieure à \\np[~kWh]{1000}.\n\n\t\t\t\n• D'après le tableau (ligne 27), la production sera de \\np[~kWh]{832.17} au bout de 25 années, soit environ 28~\\% de la quantité initiale, donc l'affirmation du fabricant est fausse.\n\t\t\n\n\t\t\n• Le graphique 1 ne peut pas représenter $(u_n)$. En effet, les points sont alignés, ce qui caractérise une suite arithmétique, alors que $(u_n)$ est une suite géométrique.\n\n\t\tC'est donc le graphique 2 qui représente $(u_n)$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex2",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex2-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "En France, en 2021, une étude portant sur 100 personnes locataires du parc social (HLM) montre que :\n\n\t\n\t\t\n• 70 sont des personnes qui ne vivent pas en couple et parmi elles, la moitié est sans enfant ;\n\t\t\n• Parmi les personnes vivant en couple, 12 n'ont pas d'enfant.\n\t\n\n\t\n\t\t\\begin{tblr}{|c|c|c|c|}\n\t\t\t\n\t\t\t& sans enfant & au moins un enfant & Total \n\n\t\t\t\n\t\t\tpersonne vivant en couple & 12 & 18 & 30 \n\n\t\t\t\n\t\t\tpersonne ne vivant pas en couple & 35 & 35 & 70 \n\n\t\t\t\n\t\t\tTotal & 47 & 53 & 100 \n\n\t\t\t\n\t\t\\end{tblr}\n\t\n\n\tOn interroge une de ces personnes au hasard et on considère les évènements suivants :\n\n\t\n\t\t\n• $C$ : «\\,la personne vit en couple\\,»;\n\t\t\n• $E$ : «\\,la personne a au moins un enfant\\,».\n\t\n\n\t\n\t\t\n• Calculer la probabilité que la personne interrogée soit une personne sans enfant et ne vivant pas en couple.\n\n\t\t\n• Calculer la probabilité de l'évènement $C \\cap \\overline{E}$ puis interpréter.\n\n\t\t\n• Calculer la probabilité que la personne interrogée ne vive pas en couple sachant qu'elle a au moins un enfant.\n\n\t\t\n• Dans cette question, on s'intéresse au nombre de pièces par logement dans le parc social.\n\n\t\tUne autre étude donne la répartition suivante :\n\t\t\n\t\t\t\n• $8\\,\\%$ des logements possèdent 5 pièces;\n\t\t\t\n• $25\\,\\%$ ont 4 pièces;\n\t\t\t\n• $40\\,\\%$ ont 3 pièces;\n\t\t\t\n• $20\\,\\%$ ont deux pièces;\n\t\t\t\n• et $7\\,\\%$ ont une seule pièce.\n\t\t\n\t\tOn choisit un logement au hasard et on note $X$ la variable aléatoire associant à chaque logement, son nombre de pièce(s).\n\n\t\t\n\t\t\t\n• Déterminer la loi de probabilité de $X$.\n\n\t\t\t\n• Calculer $P(X \\geqslant  2)$.\n\n\t\t\tInterpréter ce résultat dans le contexte de l'exercice.\n\n\t\t\t\n• Montrer que $\\mathrm{E}(X)=3,07$.\n\n\t\t\tInterpréter ce résultat.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Puisqu'on interroge une personne au hasard, on est en situation d'équiprobabilité, et les proportions sont donc assimilables à des probabilités.\n\n\t\n\t\t\n• Il y a au total 100 personnes, dont 35 ne vivant pas en couple et n'ayant pas d'enfant,\n\n \t\tdonc \\mbox{$P\\big(\\overline{C}\\cap\\overline{E}\\big) = \\dfrac{35}{100} = 0.35$.}\n\n\t\t\n• \\mbox{$P\\big(C\\cap\\overline{E}\\big) = \\dfrac{12}{100} = 0.12$} : \\quad la probabilité de choisir au hasard une personne vivant en couple et n'ayant pas d'enfant est 0.12.\n\n\t\t\n• On cherche \\mbox{$P_{E}\\big(\\overline{C}\\big)$}.\n\n\t\tPar définition des probabilités conditionnelles, \\mbox{$P_{E}\\big(\\overline{C}\\big) = \\dfrac{P\\big(E\\cap\\overline{C}\\big)}{P\\big(E\\big)}$}.\n\n\t\t53 personnes sur les 100 étudiées ont au moins un enfant, donc \\mbox{$P\\big(E\\big) = 0.53$}.\n\n\t\tParmi les personnes interrogées, 35 ne vivent pas en couple mais ont au moins un enfant, donc \\mbox{$P\\big(E\\cap\\overline{C}\\big) = 0.35$}\n\n\t\tLa probabilité que la personne ne vive pas en couple sachant qu'elle a au moins un enfant est donc \\mbox{$P_{E}\\big(\\overline{C}\\big) = \\dfrac{35}{53}$.}\n\n\t\tNB : on peut retrouver plus simplement ce résultat en observant que, parmi les 53 personnes ayant au moins un enfant, 35 ne vivent pas en couple.\n\n\t\t\n• \n• Un logement peut donc avoir 1, 2, 3, 4 ou 5 pièces, et les probabilités sont les pourcentages respectifs.\n\n\t\t\tOn a donc la loi de probabilité de $X$ :\n\n\t\t\t\n\t\t\t\\begin{tblr}{colspec={X[l,2cm]*{5}{X[c,1.5cm]}},hlines, vlines}\n\t\t\t\t$x_i$        & $1$  & $2$ & $3$ & $4$  & $5$  \n\n\t\t\t\t$P(X = x_i)$ & 0,07 & 0,2 & 0,4 & 0,25 & 0,08\n\n\t\t\t\\end{tblr}\n\t\t\t\n\n\t\t\t\n• \\mbox{$P(X\\geqslant 2)$} est l'évènement contraire de \\mbox{$P(X = 1)$}, donc \\quad \\mbox{$P(X\\geqslant 2) = 1-0.07 = 0.93$.}\n\n\t\t\tcela signifie que la probabilité qu'un logement ait un nombre de pièces supérieur ou égal à 2 est 0.93.\n\n\t\t\t\n• L'espérance de $X$ est égale à \\quad $\\ds \\mathrm{E}(X) = \\sum_{i = 1}^5 P(X = x_i)\\times x_i$.\n\n\t\t\t$\\ds \\mathrm{E}(X) = 0,07 \\times 1 + 0,2 \\times 2 + 0,4 \\times 3 + 0,25 \\times 4 + 0,08 \\times 5 = 0,07 + 0,4 + 1,2 + 1 + 0,4 = 0,47 + 2,2 + 0,4 = 0,47 + 2,6 = 3,07$.\n\n\t\t\tdonc \\mbox{$E(X) = 3.07$}.\n\n\t\t\tCela signifie que les logements étudiés ont en moyenne 3,07 pièces.\n\n\t\t\t*Remarque :* Ici, le 3,07 s'interprète comme une moyenne, il n'y a donc pas de raison d'arrondir le résultat à un nombre entier."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex3",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex3-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-antilles-guya-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant votre réponse.\n\n\tDans tout l'exercice, on se place dans un repère orthonormé.\n\n\t\n\t\t\n• Soit $f$ la fonction définie sur $\\R$ par \\[f(x)=2(x+1)(x-3)(x-5).\\]\n\n\t\t**Affirmation 1 :** La fonction $f$ est négative sur l'intervalle $[-1 ; 3]$.\n\n\t\t\n• Soit $h$ la fonction définie sur $\\R$ par\n\t\t\\[h(x)=-3 x^{2}+12 x-4.\\]\n\n\t\tOn note $\\mathcal{C}_{h}$ sa courbe représentative.\n\n\t\t\n\t\t\t\n• **Affirmation 2 :** L'équation réduite de la tangente à $\\mathcal{C}_{h}$ au point d'abscisse 1 est :\n\t\t\t\\[y=6 x-1\\]\n\n\t\t\t\n• **Affirmation 3 :** La fonction $h$ est croissante sur l'intervalle $[2 ; +\\infty[$.\n\t\t\n\n\t\t\n• On considère la fonction polynôme de degré 2 définie sur $\\R$ par :\n\t\t\\[g(x)=\\left(x-x_{1}\\right)\\left(x-x_{2}\\right)\\]\n\n\t\toù $x_{1}$ et $x_{2}$ sont des réels.\n\n\t\tOn note $\\mathcal{C}_{g}$ sa courbe représentative.\n\n\t\tOn sait que :\n\n\t\t\n\t\t\t\n• 2 est une racine de $g$;\n\t\t\t\n• la droite d'équation $x=2,5$ est l'axe de symétrie de $\\mathcal{C}_{g}$.\n\t\t\n\n\t\t**Affirmation 4 :** $g(0)=6$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_tangente_cout_marginal",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• **Affirmation 1 : Fausse.**\n\n\t\tOn construit rapidement le tableau de signes de $f$ :\n\t\t\n\t\t\n[Figure]\n\n\t\t\n\t\tDonc $f$ est positive sur \\mbox{$[-1;3]$}.\n\n\t\t\n• \n• **Affirmation 2 : Vraie.**\n\n\t\t\tPour tout $x$ réel, on a :\\quad \\mbox{$h'(x) = -6x+12$},\n\n\t\t\tdonc \\quad \\mbox{$h'(1) = 6$} : \\quad la pente  de la tangente est $6$.\n\n\t\t\tDonc son équation est du type \\quad \\mbox{$y = 6x+b$}, \\quad où $b$ désigne l'ordonnée à l'origine.\n\n\t\t\tComme \\quad \\mbox{$h(1) = 5$},\\quad la tangente doit passer par ce point. On écrit \\mbox{$6\\times1+b = 5$}, donc \\mbox{$b = -1$}.\n\n\t\t\tL'équation de la tangente en $1$ est effectivement \\mbox{$y = 6x-1$}.\n\n\t\t\t*Remarque :* On peut aussi utiliser directement la formule qui donne l'équation de la tangente : \\quad $y = h'(a)(x - a) + h(a)$\n\n\t\t\tIci, on veut la tangente au point d'abscisse 1, donc $a = 1$.\n\n\t\t\t$y = h'(1)(x - 1) + h(1)$.\n\n\t\t\tEn remplaçant les valeurs connues :\\quad $y = 6(x - 1) + 5$\n\n\t\t\tOn simplifie : \\quad $y = 6x - 6 + 5$\\quad soit \\quad $y = 6x - 1$.\n\n\t\t\t\n• **Affirmation 3 : Fausse.**\n\n\t\t\tSur $[2 ; +\\infty[$, on a : \\quad $\\begin{aligned}[t]\n\t\t\t\tx \\geqslant 2\n\t\t\t\t&\\implies -6x \\leqslant -12 \\quad \\text{car } -6 < 0\n\n\t\t\t\t&\\implies -6x + 12 \\leqslant 0\n\t\t\t\\end{aligned}$\n\n\t\t\t$h'$ change de signe en 2 : la dérivée de $h$ est négative sur \\mbox{$[2;+\\infty[$}, $h$ est donc décroissante sur cet intervalle (elle est même strictement décroissante sur l'intervalle, car la dérivée ne s'annule que pour $x = 2$), c'est la stricte décroissance qui garantit que la fonction n'est pas croissante.\n\n\t\t\t*Remarque :* On peut aussi ici justifier cela sans la fonction dérivée : on sait que la fonction $h$ a un coefficient dominant strictement négatif (c'est $-3$), et donc, par propriété du cours, on sait que la fonction sera d'abord croissante, puis décroissante, avec un changement de variation pour $x = \\dfrac{-b}{2a} = \\dfrac{-12}{2\\times (-3)} = 2$.\n\n\t\t\tSans même savoir où la fonction va changer de sens, on peut dire que de toutes façons, sur un intervalle non majoré, la fonction ne peut pas être croissante sur l'intervalle, à cause du coefficient dominant négatif.\n\t\t\n\n\t\t\n• **Affirmation 4 : Vraie.**\n\n\t\tPuisque $2$ est une racine de $g$ et que l'axe de symétrie est la droite $x = 2.5$, cela signifie que l'autre racine de $g$ est $3$ : en effet les deux racines sont à la même distance de l'axe de symétrie.\n\n\t\tDonc \\quad \\mbox{$g(x) = (x-2)(x-3)$} \\quad et \\quad $g(0) = (-2)\\times(-3) = 6$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex1",
    "title": "Polynésie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex1-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un marchand de glaces donne le choix à ses clients d'acheter la glace dans un cornet ou un pot.\n\nTrois types de glaces sont proposés : sorbet, glace au lait et crème glacée.\n\nLe tableau suivant donne les effectifs des choix de 200 clients ayant acheté une seule boule de glace.\n\nLes réponses aux questions suivantes seront données sous forme de fractions non nécessairement simplifiées.\n\nOn interroge un client au hasard.\n\nOn admet que tous les clients ont la même probabilité d'être interrogés.\n\n\\begin{tblr}{colspec = {X[m,c]X[m,c]X[m,c]X[m,c]X[m,c]},hline{1}={2-Z}{solid},hline{2-Z}={solid},vline{1}={2-Z}{solid},vline{2-Z}={solid}}\n\t               & Sorbet & Glace au lait & Crème glacée & **Total** \n\n\tCornet         & 16     & 64            & 80           & 160            \n\n\tPot            & 12     & 4             & 24           & 40             \n\n\t**Total** & 28     & 68            & 104          & 200\n\\end{tblr}\n\n• Donner la probabilité que ce client ait choisi un sorbet.\n\n• Donner la probabilité que ce client ait choisi un sorbet dans un pot.\n\n• Sachant que le client interrogé a choisi un cornet, quelle est la probabilité qu'il ait choisi une glace au lait ?\n\n• Sachant que le client interrogé a choisi une crème glacée, quelle est la probabilité qu'il ait choisi un pot ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "On nomme les évènements suivants :\n\n\t\n• $S$ : «~le client choisit un sorbet~»\n\t\n• $L$ : «~le client choisit une glace au lait~»\n\t\n• $G$ : «~le client choisit une crème glacée~»\n\t\n• $C$ : «~le client choisit un cornet~»\n\n\tAinsi $\\overline{C}$ : «~le client choisit un pot~»\n\n\t\n• $P\\left(S\\right) = \\dfrac{28}{200} = \\dfrac{7}{50}$.\n\n\t\n• $P\\left(S\\cap \\overline{C}\\right) = \\dfrac{12}{200} = \\dfrac{3}{50}$.\n\n\t\n• $P_{C}\\left(L\\right) = \\dfrac{64}{160} = \\dfrac{2}{5}$.\n\n\t\n• $P_{G}\\left(\\overline{C}\\right) = \\dfrac{24}{104} = \\dfrac{3}{13}$.\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex2",
    "title": "Polynésie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex2-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une personne souhaite emprunter 10000~€{}, remboursables en six versements annuels.\n\nUn établissement de crédit propose les deux formules.\n\n• **Formule 1 :** Le premier versement est 1025~€{} et les versements annuels suivants augmentent de 400~€{} chaque année par rapport au versement précédent.\n\n• **Formule 2 :** le premier versement est 1550~€{} et les versements annuels suivants augmentent de 10~\\% chaque année par rapport au versement précédent.\n\n\\subsection*{Partie A}\n\nOn se place dans le cas de la **formule 1**.\n\nÉtant donné un entier naturel $n$, on appelle $u_n$ le versement, exprimé en euros, de l'année $2025+n$.\n\nOn a \\quad $u_0=1025$.\n\n• Calculer $u_1$.\n\n• Donner la nature de la suite $(u_n)$ et donner sa raison.\n\n• Donner la valeur du dernier versement $u_5$.\n\n\\subsubsection*{Partie B}\n\nOn se place dans le cas de la **formule 2**.\n\nÉtant donné un entier naturel $n$, on appelle $v_n$ le versement, exprimé en euros, de l'année $2025+n$.\n\nOn a \\quad $v_0=1550$.\n\n• Quel calcul permet d'obtenir $v_1=1705$ ?\n\n• Quelle est la nature de la suite $(v_n)$ et donner sa raison.\n\n\\subsubsection*{Partie C}\n\nLa feuille de calcul suivante présente, pour chaque année et pour chaque formule, le cumul des montants remboursés depuis le début du crédit.\n\nLe montant final en gras dans le tableau, en ligne 7, correspond à la somme des 10000~€{} empruntés et des intérêts perçus par l'établissement de crédit.\n\n\\helvbx\n\\begin{tblr}{\n\tcolspec={c},\n\trow{1} = {gray9,c},\n\tcolumn{1} = {gray9,c,5mm},\n\tcolumn{2} = {c,15mm},\n\tcolumn{3} = {c,25mm},\n\tcolumn{4} = {c,25mm},\n\thlines,vlines,\n\t}\n \t& \tA \t& \tB \t\t\t\t\t\t\t\t& \tC \t\t\t\t\t\t\t\t\n\n1\t&\t$n$\t&\t**Formule 1**\t\t\t\t&\t**Formule 2** \t\t\t\t\n\n2\t&\t0\t&\t1025.00~€{}\t\t\t\t&\t1550.00~€{}\t\t\t\t\n\n3\t&\t1\t&\t2450.00~€{}\t\t\t\t&\t3255.00~€{}\t\t\t\t\n\n4\t&\t2\t&\t4275.00~€{}\t\t\t\t&\t5130.50~€{}\t\t\t\t\n\n5\t&\t3\t&\t6500.00~€{}\t\t\t\t&\t7193.55~€{}\t\t\t\t\n\n6\t&\t4\t&\t9125.00~€{}\t\t\t\t&\t9462.91~€{}\t\t\t\t\n\n7\t&\t5\t&\t\\textbf{12150.00~€{}}\t&\t\\textbf{11959.20~€{}}\t\n\n\\end{tblr}\n\nQuelle est la formule la plus avantageuse pour la personne qui emprunte ?\n\nJustifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\\subsection*{Partie A}\n\t\n\t\t\n• On a :\\quad\n\t\t$u_1 =  u_0 + 400 = 1025 +1025 = 1425 $.\n\n\t\t\n• Pour calculer un terme de la suite $(u_n)$ on ajoute 400 au terme précédent. Ainsi $(u_n)$ est une suite **arithmétique** de raison 400.\n\n\t\t\n• \\begin{tblr}[T]{colspec={*3{c}},vlines, hline{1,2,Z}={solid}}\n\t\t\t$n$ & $ u_n $ & calcul \n\n\t\t\t0 & 1025 & \n\n\t\t\t1 & 1425 & 1025 + 400\n\n\t\t\t2 & 1825 & 1425 + 400\n\n\t\t\t3 & 2225 & 1825 + 400\n\n\t\t\t4 & 2625 & 2225 + 400\n\n\t\t\t5 & 3025 & 2625 + 400\n\n\t\t\\end{tblr}\n\n\t\t Le dernier versement $u_5$ est une somme de \\np[€{}]{3025}.\n\t\n\n\\subsection*{Partie B}\n\n\t\n\t\t\n• Augmenter de 10~\\% c'est multiplier par $1,1$.\n\n\t\t$v_1 = 1,1\\times 1550 = 1550 + 155 = 1705$.\n\n\t\t\n• Pour calculer un terme de la suite $(v_n)$ on multiplie le terme précédent par $1,1$.\n\n\t\tAinsi $(v_n)$ est une suite **géométrique** de raison $1,1$.\n\t\n\n\\subsection*{Partie C}\n\tPour la formule~1 les intérêts sont égaux à \\quad $12150.00 - 10000.00 = 2150.00~€{}$.\n\n\tPour la formule~2 les intérêts sont égaux à \\quad $11959.20 - 10000.00 = 1959.20~€{}$.\n\n\t$1929.20 < 2150$. \\quad Ainsi la formule~2 est plus avantageuse pour l'emprunteur car le montant des intérêts est moins important."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex3",
    "title": "Polynésie 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex3-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-polynesie-ap--ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On considère la fonction $f$ définie et dérivable sur $[-4 ; 6]$ par\n\\[f(x) = -0,5x^2 +  x + 7,5.\\]\n\nOn note $f'$ la fonction dérivée de $f$.\n\nDans le repère ci-dessous, on a tracé la courbe représentative de la fonction $f$ et sa tangente au point d'abscisse 3 qui passe par les points de coordonnées $(3 ; 6)$, $(4 ; 4)$ et $(6 ; 0)$.\n\n[Figure]\n\n• Montrer que, pour tout $x$ appartenant à l'intervalle $[-4 ; 6]$,\n\\[\nf(x)=(0,5x + 1,5)(-x+5)\n\\]\n\n\\textbf{*Les justifications demandées pour les trois questions suivantes peuvent se faire par des calculs ou par des lectures graphiques.*}\n\n• Déterminer le nombre dérivé en 3.\n\n• Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.\n\nChaque réponse doit être justifiée.\n\nUne réponse non justifiée ne rapporte aucun point.\n\n• **Affirmation a.** : les solutions de l'inéquation $f(x)\\leqslant 0$ sur $[-4 ; 6]$ sont les nombres réels appartenant à l'intervalle $[-3 ; 5]$.\n\n• **Affirmation b.** : $f'(x)$ est positif sur l'intervalle $[1 ; 4]$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_tangente_cout_marginal",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• On développe l'expression factorisée proposée :\n\n\t$(0,5x + 1,5)(-x+5) = 0,5x \\times (-x) + 0,5x \\times 5 + 1,5 \\times (-x) + 1,5 \\times 5 $\n\n\tOn réduit les produits :\n\n\t$(0,5x + 1,5)(-x+5) = -0,5x^2 + 2,5x - 1,5x + 7,5 $\n\n\tOn réduit les sommes :\n\n\t$(0,5x + 1,5)(-x+5) = -0,5x^2 + x + 7,5 $\n\n\tOn obtient bien l'expression de $f(x)$ donnée dans le sujet.\n\n\tPour tout $x$ appartenant à l'intervalle $[-4 ; 6]$,\n\t\\[\n\tf(x)=(0,5x + 1,5)(-x+5) = -0,5x^2 +  x + 7,5.\n\t\\]\n\n\t\n• Le nombre dérivé en 3 est la pente de la tangente à la courbe au point d'abscisse 3.\n\n\tPar lecture graphique, \\quad $f'(3) = \\dfrac{4 - 6}{4 - 3} = \\dfrac{-2}{1} = -2$.\n\n\tEn donnant l'expression de la fonction dérivée : \\quad $f'(x) = -0,5 \\times (2x) + 1 = -x+1$.\n\n\tOn détermine \\quad $f'(3) = -3  + 1 = -2$.\n\n\t\n• \n• Graphiquement, les points de la courbe d'ordonnée inférieure ou égal à 0 sont les points d'abscisse appartenant à $\\left[-4 ; -3\\right]\\cup\\left[5 ; 6\\right]$.\n\n\t\tAlgébriquement, on utilise la forme factorisée pour déterminer le signe.\n\n\t\t$\\begin{aligned}[t]\n\t\t\t0,5x + 1,5 = 0\n\t\t\t&\\iff 0,5x = -1,5 \n\n\t\t\t&\\iff x = -3\n\t\t\\end{aligned}$\n\t\t\\quad et \\quad\n\t\t$\\begin{aligned}[t]\n\t\t\t0,5x + 1,5 > 0\n\t\t\t&\\iff 0,5x > -1,5 \n\n\t\t\t&\\iff x > -3\n\t\t\\end{aligned}$\n\n\t\t$-x+5 = 0 \\iff x = 5$\\quad  et  \\quad $\\begin{aligned}[t]\n\t\t\t-x+5 > 0 &\\iff 5 > x \n&\\iff x < 5.\n\t\t\\end{aligned}$\n\n\tSur l'intervalle $[-3 ; 5]$,\\quad $0,5x + 1,5 \\geqslant 0$ \\quad  et \\quad $-x+5 \\geqslant 0$\n\n\tdonc le produit \\quad $(0,5x + 1,5)(-x+5)$ \\quad est positif.\n\n\t**L'affirmation~a est fausse.**\n\n\t\n• Graphiquement, on voit que la fonction est décroissante sur l'intervalle $[1 ; 4]$, donc le nombre dérivé $f'(x)$ est négatif sur l'intervalle $[1 ; 4]$.\n\n\tOn a vu que \\quad $f'(3) = -2$ \\quad donc $f'(x)$ n'est pas positif sur l'intervalle $[1 ; 4]$.\n\n\t**L'affirmation~b est fausse.**"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex1",
    "title": "Métropole 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex1-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "[Figure]\n\nOn considère la courbe représentative $\\mathcal{C}_f$ d'une fonction $f$ définie sur l'intervalle $[-3\\,;\\,4]$.\\par\nOn note $f'$ la fonction dérivée de la fonction $f$.\n\nOn précise que :\n\n• la droite $(d)$ est tangente à la courbe $\\mathcal{C}_f$ au point A et passe par le point C ;\n\n• la tangente à $\\mathcal{C}_f$ au point B est parallèle à l'axe des abscisses.\n\n**Par lecture graphique :**\n\n• Déterminer $f(-2)$ et $f(1)$.\n\n• Déterminer $f'(-2)$ et $f'(1)$.\n\n• Résoudre l'équation $f(x)=0$.\n\n• Dresser le tableau de variation de $f$.\n\n**On admet que $f(x)=-x^2+2x+3$ sur l'intervalle $[-3\\,;\\,4]$.**\n\n• Retrouver par le calcul les résultats de la question 1.\n\n• \n• Déterminer $f'(x)$ puis retrouver les résultats de la question 2.\n\n• Vérifier par le calcul que $f(x)=(x+1)(-x+3)$.\\par Retrouver les résultats de la question 3.\n\n• Dresser le tableau de signes de $f'(x)$ sur l'intervalle $[-3\\,;\\,4]$.\\par En déduire les variations de la fonction $f$ sur cet intervalle.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "[Figure]\n\nOn considère la courbe représentative $\\mathcal{C}_f$ d'une fonction $f$ définie sur l'intervalle $[-3\\,;\\,4]$.\\par\nOn note $f'$ la fonction dérivée de la fonction $f$.\n\nOn précise que :\n\n• la droite $(d)$ est tangente à la courbe $\\mathcal{C}_f$ au point A et passe par le point C ;\n\n• la tangente à $C_f$ au point B est parallèle à l'axe des abscisses.\n\n**Par lecture graphique :**\n\n• Déterminer $f(-2)$ et $f(1)$.\n\n• Déterminer $f'(-2)$ et $f'(1)$.\n\n• Résoudre l'équation $f(x)=0$.\n\n• Dresser le tableau de variation de $f$.\n\n\\begin{Solution}\n\n• $f(-2) = -5$ (coordonnées de A) et $f(1) = 4$ (coordonnées de B).\n\n• $f'(-2) = 6$ (pente de la droite $(d)$ tangente de $\\mathcal{C}_f$ au point A d'abscisse $-2$) et $f'(1) = 0$ (pente de la droite $T$ tangente de $\\mathcal{C}_f$ au point B d'abscisse $1$).\n\n• Les solutions de l'équation $f(x)=0$ sont $-1$ et $3$ car $\\mathcal{C}_f$ coupe l'axe des abscisses aux points d'abscisses  $-1$ et $3$.\n\n• \\ {}\n\n[Figure]\n\n\\end{Solution}\n\n**On admet que $f(x)=-x^2+2x+3$ sur l'intervalle $[-3\\,;\\,4]$.**\n\n• Retrouver par le calcul les résultats de la question 1.\n\n\\begin{Solution}\n$f(-2)=-(-2)^2+2\\times(-2)+3 = -4 - 4 + 3 = -5$.\n\n$f(1)=-1^2+2\\times 1 +3 = -1  + 2 + 3 = 4$.\n\\end{Solution}\n\n• \n• Déterminer $f'(x)$ puis retrouver les résultats de la question 2.\n\n\\begin{Solution}\nPour tout $x$ sur l'intervalle $[-3;4]$, $f'(x) = (-1) \\times 2\\times x + 2 = -2x+2 $.\n\n$f'(-2)=-2\\times (-2) + 2  = 4 + 2 = 6$.\n\n$f'(1)=-2\\times 1 + 2  = -2 + 2 = 0$.\n\n\\end{Solution}\n\n• Vérifier par le calcul que $f(x)=(x+1)(-x+3)$.\\par Retrouver les résultats de la question 3.\n\n\\begin{Solution}\nOn développe l'expression $(x+1)(-x+3)$ :\n\n$(x+1)(-x+3) = x\\times(-x) + 1\\times (-x) +x\\times 3 + 1\\times 3$\n\nOn réduit les produits :\n\n$(x+1)(-x+3) = -x^2 - x + 3x + 3$\n\nOn réduit les sommes :\n\n$(x+1)(-x+3) = -x^2 + 2x + 3$\n\nAinsi on retrouve l'expression de $f(x)$. $f(x)=(x+1)(-x+3)$.\n\n$(x+1)(-x+3) = 0 \\iff (x+1) = 0 \\text{ ou } (-x+3) = 0 $\n\n$(x+1)(-x+3) = 0 \\iff x = -1 \\text{ ou } x = 3 $\n\\end{Solution}\n\n• Dresser le tableau de signes de $f'(x)$ sur l'intervalle $[-3\\,;\\,4]$.\\par En déduire les variations de la fonction $f$ sur cet intervalle.\n\n\\begin{Solution}\n\n$f'(x) =  -2x+2 $ \n\n$-2x+2 = 0 \\iff x = 1$ et $-2x+2 > 0 \\iff 1 > x$ (comme le taux d'accroissements de la fonction affine $x\\longmapsto -2x+2 $ vaut $-2$, alors $-2x+2$ est positif pour les valeurs de $x$ inférieures à la racine).\n\nOn établit le tableau de signes de $f'(x)$ sur l'intervalle $[-3\\,;\\,4]$ :\n\n[Figure]\n\nLa fonction $f$ est croissante sur les intervalles où $f'(x)\\geqslant 0$, donc sur l'intervalle $[-3\\,;\\,1]$.\n\nLa fonction $f$ est décroissante sur les intervalles où $f'(x)\\leqslant 0$, donc sur l'intervalle $[1\\,;\\,4]$.\n\n\\end{Solution}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex2",
    "title": "Métropole 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex2-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une salle de sport propose deux offres d'abonnement :\n\nAbonnement n°1 : 250 €{} en 2026 puis une augmentation de 30 €{} par an.\n\nAbonnement n°2 : 200 €{} en 2026 puis une augmentation de 10\\% par an.\n\n**Les parties A et B sont indépendantes.**\n\n\\subsection*{PARTIE A : Abonnement n°1.}\n\nPour tout entier naturel $n$, on note $a_n$ le montant de l'abonnement n°1 pour l'année $2026+n$.\n\nOn a ainsi $a_0=250$.\n\n• \n• Calculer le montant de l'abonnement pour 2027.\n\n• Calculer $a_2$ et interpréter le résultat dans le contexte de l'exercice.\n\n• Exprimer, pour tout entier naturel $n$, $a_{n+1}$ en fonction de $a_n$.\n\n• En déduire la nature de la suite $(a_n)$ et\npréciser sa raison.\n\n\\subsection*{PARTIE B : Abonnement n°2.}\n\nPour tout entier naturel $n$, on note $b_n$ le montant de l'abonnement n°2 pour l'année $2026+n$.\n\nOn a ainsi $b_0=200$.\n\n• Justifier que le montant de l'abonnement en 2027 s'élève à 220 €{}.\n\n• Exprimer, pour tout entier naturel $n$, $b_{n+1}$ en fonction de $b_n$.\n\n• En déduire la nature de la suite $(b_n)$ et préciser sa raison.\n\n\\subsection*{PARTIE C : Comparaison des offres}\n\nPour tout entier naturel $n$ on note $c_n=a_n-b_n$.\n\nLes premiers termes des suites $(a_n)$, $(b_n)$ et $(c_n)$ sont donnés sur la feuille de calcul ci-contre.\n\n• Quelle formule, destinée à être étirée vers le bas, doit-on écrire dans la cellule {\\helvbx D2} ?\n\n• À partir de quelle année le montant de l'abonnement n°2 devient-il plus élevé que le montant de l'abonnement n°1 ?\n\n\\scriptsize\\renewcommand{\\arraystretch}{1.15}\n\\helvbx\n\\begin{tblr}{\n\n\trow{1} = {gray9,c},\n\trow{2} = {c},\n\trow{3-16} = {r},\n\tcolumn{1} = {gray9,c},\n\thlines,vlines,\n\t}\n & ~A~ & ~B~ & ~C~ & ~D~\n\n1&$n$&~$a_n$~&~$b_n$~&~$c_n$~\n\n2&0&250 €{}&200 €{}&50 €{}\n\n3&1&280 €{}&220 €{}&60 €{}\n\n4&2&310 €{}&242,00 €{}&68 €{}\n\n5&3&340 €{}&266,20 €{}&73,80 €{}\n\n6&4&370 €{}&292,82 €{}&77,18 €{}\n\n7&5&400 €{}&322,10 €{}&77,90 €{}\n\n8&6&430 €{}&354,31 €{}&75,69 €{}\n\n9&7&460 €{}&389,74 €{}&70,26 €{}\n\n10&8&490 €{}&428,72 €{}&61,28 €{}\n\n11&9&520 €{}&471,59 €{}&48,41 €{}\n\n12&10&550 €{}&518,75 €{}&31,25 €{}\n\n13&11&580 €{}&570,62 €{}&9,38 €{}\n\n14&12&610 €{}&627,69 €{}&$-17,69$ €{}\n\n15&13&640 €{}&690,45 €{}&$-50,45$ €{}\n\n16&14&670 €{}&759,50 €{}&$-89,50$ €{}\n\n\\end{tblr}",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Une salle de sport propose deux offres d'abonnement :\n\nAbonnement n°1 : 250 €{} en 2026 puis une augmentation de 30 €{} par an.\n\nAbonnement n°2 : 200 €{} en 2026 puis une augmentation de 10\\% par an.\n\n**Les parties A et B sont indépendantes.**\n\n\\subsection*{PARTIE A : Abonnement n°1.}\n\nPour tout entier naturel $n$, on note $a_n$ le montant de l'abonnement n°1 pour l'année $2026+n$.\n\nOn a ainsi $a_0=250$.\n\n• \n• Calculer le montant de l'abonnement pour 2027.\n\n• Calculer $a_2$ et interpréter le résultat dans le contexte de l'exercice.\n\n• Exprimer, pour tout entier naturel $n$, $a_{n+1}$ en fonction de $a_n$.\n\n• En déduire la nature de la suite $(a_n)$ et \npréciser sa raison.\n\n\\begin{Solution}\n\n• \n• $2027=2026+1$ on doit déterminer $a_{1}=a_{0} + 30 = 250 + 30 = 280$. En 2027 l'abonnement n°1 sera 30~€{} plus cher qu'en 2026, soit $250+30=280$.\n\n• $a_{2}=a_{1} + 30 = 280 + 30 = 310$. En 2028 ($2028=2026+2$), l'abonnement n°1 sera de 310~€{}.\n\n• Pour tout entier naturel $n$, $a_{n+1} = a_n + 30 $.\n\n• $(a_n)$ est une suite arithmétique de raison 30 (on passe d'un terme au suivant en ajoutant le même nombre 30).\n\n\\end{Solution}\n\n\\subsection*{PARTIE B : Abonnement n°2.}\n\nPour tout entier naturel $n$, on note $b_n$ le montant de l'abonnement n°2 pour l'année $2026+n$.\n\nOn a ainsi $b_0=200$.\n\n• Justifier que le montant de l'abonnement en 2027 s'élève à 220 €{}.\n\n• Exprimer, pour tout entier naturel $n$, $b_{n+1}$ en fonction de $b_n$.\n\n• En déduire la nature de la suite $(b_n)$ et préciser sa raison.\n\n\\begin{Solution}\n\n• Augmenter de 10~\\% revient à multiplier par 1.1. $200\\times 1.1 = 220$. En 2027 après l'augmentation de 10~\\%, le montant de l'abonnement s'élève à 220 €{}.\n\n• Pour tout entier naturel $n$, $b_{n+1} = 1.1\\times b_n$.\n\n• $(b_n)$ est une suite géométrique de raison 1.1 (on passe d'un terme au suivant en multipliant par le même nombre 1.1).\n\n\\end{Solution}\n\n\\subsection*{PARTIE C : Comparaison des offres}\n\nPour tout entier naturel $n$ on note $c_n=a_n-b_n$.\n\nLes premiers termes des suites $(a_n)$, $(b_n)$ et $(c_n)$ sont donnés sur la feuille de calcul ci-contre.\n\n• Quelle formule, destinée à être étirée vers le bas, doit-on écrire dans la cellule {\\helvbx D2} ?\n\n• À partir de quelle année le montant de l'abonnement n°2 devient-il plus élevé que le montant de l'abonnement n°1 ?\n\n\\scriptsize\\renewcommand{\\arraystretch}{1.15}\n\\helvbx\n\\begin{tblr}{\n\n\trow{1} = {gray9,c},\n\trow{2} = {c},\n\trow{3-16} = {r},\n\tcolumn{1} = {gray9,c},\n\thlines,vlines,\n\t}\n & ~A~ & ~B~ & ~C~ & ~D~\n\n1&$n$&~$a_n$~&~$b_n$~&~$c_n$~\n\n2&0&250 €{}&200 €{}&50 €{}\n\n3&1&280 €{}&220 €{}&60 €{}\n\n4&2&310 €{}&242,00 €{}&68 €{}\n\n5&3&340 €{}&266,20 €{}&73,80 €{}\n\n6&4&370 €{}&292,82 €{}&77,18 €{}\n\n7&5&400 €{}&322,10 €{}&77,90 €{}\n\n8&6&430 €{}&354,31 €{}&75,69 €{}\n\n9&7&460 €{}&389,74 €{}&70,26 €{}\n\n10&8&490 €{}&428,72 €{}&61,28 €{}\n\n11&9&520 €{}&471,59 €{}&48,41 €{}\n\n12&10&550 €{}&518,75 €{}&31,25 €{}\n\n13&11&580 €{}&570,62 €{}&9,38 €{}\n\n14&12&610 €{}&627,69 €{}&$-17,69$ €{}\n\n15&13&640 €{}&690,45 €{}&$-50,45$ €{}\n\n16&14&670 €{}&759,50 €{}&$-89,50$ €{}\n\n\\end{tblr}\n\n\\begin{Solution}\n\n• Dans la cellule {\\helvbx D2}, on saisit la formule \\fbox{\\helvbx = B2 - C2}\n\n• En {\\helvbx D14} on observe que la valeur est négative. À partir de $n=12$, $c_{n} <0$. Cela signifie qu'à partir de 2038 ($2038=2026+12$), l'abonnement n°1 sera plus intéressant que l'abonnement n°2.\n\n\\end{Solution}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex3",
    "title": "Métropole 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex3-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-06-12-metropole-sg--ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "**Cet exercice contient quatre affirmations.**\\par\n**Pour chaque affirmation, répondre par VRAI ou FAUX, en justifiant la réponse.**\\par\nToute absence de justification ou justification incorrecte ne sera pas prise en compte dans la notation.\n\nUne enquête est réalisée sur l'équipement informatique des 400 élèves d'un collège.\n\\renewcommand{\\arraystretch}{1.35}\n|c|c|c|}\n& Ont une adresse mail & N'ont pas d'adresse mail & Total\n\nOnt un équipement individuel & 50 & 210 & 260\n\nN'ont pas d'équipement individuel & 40 & 100 & 140\n\nTotal & 90 & 310 & 400\n\n• \\underline{Affirmation}\n\n50\\% des élèves du collège possèdent une adresse mail et un équipement individuel.\n\n• \\underline{Affirmation}\n\nAu moins 50\\% des élèves du collège ne possèdent pas d'adresse mail.\n\n• \\underline{Affirmation}\n\nOn choisit un élève au hasard dans le collège. La probabilité qu'il ne possède ni adresse mail ni équipement individuel est égale à 25\\%.\n\n• \\underline{Affirmation}\n\nAu moins $\\dfrac{1}{5}$ des élèves ayant un équipement individuel possèdent également une adresse mail.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Cet exercice contient quatre affirmations.**\\par\n**Pour chaque affirmation, répondre par VRAI ou FAUX, en justifiant la réponse.**\\par\nToute absence de justification ou justification incorrecte ne sera pas prise en compte dans la notation.\n\nUne enquête est réalisée sur l'équipement informatique des 400 élèves d'un collège.\n\\renewcommand{\\arraystretch}{1.35}\n|c|c|c|}\n& Ont une adresse mail & N'ont pas d'adresse mail & Total\n\nOnt un équipement individuel & 50 & 210 & 260\n\nN'ont pas d'équipement individuel & 40 & 100 & 140\n\nTotal & 90 & 310 & 400\n\n• \\underline{Affirmation}\n\n50\\% des élèves du collège possèdent une adresse mail et un équipement individuel.\n\n• \\underline{Affirmation}\n\nAu moins 50\\% des élèves du collège ne possèdent pas d'adresse mail.\n\n• \\underline{Affirmation}\n\nOn choisit un élève au hasard dans le collège. La probabilité qu'il ne possède ni adresse mail ni équipement individuel est égale à 25\\%.\n\n• \\underline{Affirmation}\n\nAu moins $\\dfrac{1}{5}$ des élèves ayant un équipement individuel possèdent également une adresse mail.\n\n\\begin{Solution}\n\n• 50 élèves du collège possèdent une adresse mail et un équipement individuel sur 400 élèves au total. Cela correspond à une proportion de $\\dfrac{50}{400} = \\dfrac{12,5}{100} = 12,5~\\% \\neq 50~\\% $.\n\n**L'affirmation est fausse.**\n\n• 310 élèves du collège ne possèdent pas d'adresse mail. $310>200$, la moitié de 400.\n\n**L'affirmation est vraie.**\n\n• 100 élèves du collège ne possèdent ni d'adresse mail ni d'équipement individuel sur 400 élèves au total. Cela correspond à une proportion de $\\dfrac{100}{400} = \\dfrac{25}{100} = 25~\\% $. Si on choisit un élève au hasard parmi les élèves du collège, avec l'hypothèse d'équiprobabilité, la probabilité qu'il ne possède ni adresse mail ni équipement individuel est égale à 25\\%.\n\n**L'affirmation est vraie.**\n\n• 260 élèves possèdent un équipement individuel. Parmi ceux-ci, 50 ont une adresse mail. La proportion d'élèves ayant une adresse mail parmi les élèves ayant un équipement individuel est $\\dfrac{50}{260}=\\dfrac{5}{26}$ et $\\dfrac{5}{26}<\\dfrac{5}{25}$. Comme $\\dfrac{5}{25}=\\dfrac{1}{5}$, $\\dfrac{50}{260}<\\dfrac{1}{5}$.\n\n**L'affirmation est fausse.**\n\n\\end{Solution}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-centres-etranger-sg-ex1",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-centres-etranger-sg-ex1-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-centres-etranger-sg-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Pour chacune des affirmations suivantes, indiquer si elle est VRAIE ou FAUSSE en justifiant la réponse.\n\n*Toutes les affirmations sont indépendantes.*\n\n• On considère la suite $(u_n)$ définie sur $\\mathbb{N}$ par $u_0=5$ et $u_{n+1}=2u_n+1$.\n\n**Affirmation 1 :** $u_3=47$.\n\n• Mathétix anime une chaîne vidéo sur le thème des mathématiques.\n\nIl observe qu'entre deux mois consécutifs, il perd un dixième de ses abonnés mais il en gagne 200.\n\nOn modélise cette évolution par la suite $(V_n)$, avec $V_n$ le nombre d'abonnés le $n$-ième mois.\n\n**Affirmation 2 :** On a : $V_{n+1}=1{,}1V_n+200$ pour tout entier naturel $n$.\n\n• On considère la suite $(w_n)$ définie sur $\\mathbb{N}$ par $w_n=\\dfrac{n+4}{3}$.\n\n**Affirmation 3 :** La suite $(w_n)$ est une suite arithmétique de premier terme 4 et de raison $\\dfrac{1}{3}$.\n\n• On interroge 200 élèves sur leur moyen de transport pour venir au lycée.\n\n & **Filles** & **Garçons** & **Total**\n\n**Bus** & 90 &  & 150\n\n**Autre** & 15 & 35 & 50\n\n**Total** & 105 & 95 & 200\n\nOn utilisera ce tableau pour les affirmations 4 \\underline{et} 5.\n\nOn choisit un élève au hasard.\n\n**Affirmation 4 :** La probabilité qu'il se rende au lycée en bus est de $\\dfrac{3}{4}$.\n\n**Affirmation 5 :** Sachant que l'élève a pris le bus, la probabilité que ce soit un garçon est de $0{,}6$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• On considère la suite $(u_n)$ définie sur $\\mathbb{N}$ par $u_0=5$ et $u_{n+1}=2u_n+1$.\n\n**Affirmation 1 :** $u_3=47$.\n\n\\begin{color}{blue2}\n On calcule les premiers termes de la suite :\n\\[\nu_1=2u_0+1=2\\times 5+1=11,\n\\]\n\\[\nu_2=2u_1+1=2\\times 11+1=23,\n\\]\n\\[\nu_3=2u_2+1=2\\times 23+1=47.\n\\]\nL'affirmation 1 est donc **vraie**.\n\\end{color}\n\n• Mathétix anime une chaîne vidéo sur le thème des mathématiques.\n\nIl observe qu'entre deux mois consécutifs, il perd un dixième de ses abonnés mais il en gagne 200.\n\nOn modélise cette évolution par la suite $(V_n)$, avec $V_n$ le nombre d'abonnés le $n$-ième mois.\n\n**Affirmation 2 :** On a : $V_{n+1}=1{,}1V_n+200$ pour tout entier naturel $n$.\n\n\\begin{color}{blue2}\nPerdre un dixième de ses abonnés revient à conserver les neuf dixièmes, c'est-à-dire multiplier par :\n\\[\n1-\\dfrac{1}{10}=\\dfrac{9}{10}=0{,}9.\n\\]\nPuis Mathétix gagne 200 abonnés. On a donc, pour tout entier naturel $n$ :\n\\[\nV_{n+1}=0{,}9V_n+200.\n\\]\nLa formule proposée $V_{n+1}=1{,}1V_n+200$ correspondrait à une augmentation de $10\\,\\%$, et non à une perte d'un dixième.\n\nL'affirmation 2 est donc **fausse**.\n\\end{color}\n\n• On considère la suite $(w_n)$ définie sur $\\mathbb{N}$ par $w_n=\\dfrac{n+4}{3}$.\n\n**Affirmation 3 :** La suite $(w_n)$ est une suite arithmétique de premier terme 4 et de raison $\\dfrac{1}{3}$.\n\n\\begin{color}{blue2}\nLe premier terme de la suite $(w_n)$ est : $w_0=\\dfrac{0+4}{3}=\\dfrac{4}{3}$, et non 4.\n\nL'affirmation 3 est donc **fausse**.\n\\end{color}\n\n• On interroge 200 élèves sur leur moyen de transport pour venir au lycée.\n\n & **Filles** & **Garçons** & **Total**\n\n**Bus** & 90 &  & 150\n\n**Autre** & 15 & 35 & 50\n\n**Total** & 105 & 95 & 200\n\nOn utilisera ce tableau pour les affirmations 4 \\underline{et} 5.\n\nOn choisit un élève au hasard.\n\n**Affirmation 4 :** La probabilité qu'il se rende au lycée en bus est de $\\dfrac{3}{4}$.\n\n\\begin{color}{blue2}\nLa probabilité qu'un élève choisi au hasard se rende au lycée en bus est :\n\\[P(B)=\\dfrac{150}{200}=\\dfrac{15}{20}=\\dfrac{3}{4}.\\]\n\nL'affirmation 4 est donc **vraie**.\n\\end{color}\n\n**Affirmation 5 :** Sachant que l'élève a pris le bus, la probabilité que ce soit un garçon est de $0{,}6$.\n\n\\begin{color}{blue2}\nOn trouve d'abord la valeur manquante dans case du tableau : il y a 150 élèves qui prennent le bus, dont 90 filles. Il y a donc $150-90=60$ garçons qui prennent le bus.\n\nLa probabilité cherchée est donc :\n\\[P_B(G)=\\dfrac{60}{150}=\\dfrac{2}{5}=0{,}4\\neq0{,}6.\\]\n\nL'affirmation 5 est donc **fausse**.\n\\end{color}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-2026-centres-etranger-sg-ex2",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-2026-centres-etranger-sg-ex2-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-2026-centres-etranger-sg-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Soit $f$ une fonction définie et dérivable sur l'intervalle $[0\\,;\\,4]$, dont la courbe représentative $\\mathcal{C}_f$ est représentée ci-dessous.\n\nLa droite $T$ est la tangente à la courbe au point d'abscisse 3.\n\n• Par lecture graphique, déterminer :\n\n• l'image de 3 par la fonction $f$ ;\n\n• le nombre dérivé $f'(3)$.\n\n• Soit la fonction $f$ définie sur l'intervalle $[0\\,;\\,4]$ par :\n\\[\nf(x)=-x^3+9x^2-24x+16\n\\]\n\n• Calculer $f(0)$.\n\n• Soit $f'$ la fonction dérivée de la fonction $f$.\n\nCalculer $f'(x)$ pour tout réel $x$ de l'intervalle $[0\\,;\\,4]$, en détaillant les calculs.\n\n• Vérifier que pour tout réel $x$,\n\\[f'(x)=-3(x-2)(x-4).\\]\n\n[Figure]\n\n• \n• Étudier le signe de $f'(x)$ et établir le tableau de variation de la fonction $f$ sur l'intervalle $[0\\,;\\,4]$, en y faisant figurer les extrémums.\n\n• Quel est le minimum de la fonction $f$ sur l'intervalle $[0\\,;\\,4]$ ?\n\nEn quelle valeur est-il atteint ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Soit $f$ une fonction définie et dérivable sur l'intervalle $[0\\,;\\,4]$, dont la courbe représentative $\\mathcal{C}_f$ est représentée ci-dessous.\n\nLa droite $T$ est la tangente à la courbe au point d'abscisse 3.\n\n• Par lecture graphique, déterminer :\n\n• l'image de 3 par la fonction $f$ ;\n\n\\begin{color}{blue2}\nLe point A de la courbe d'abscisse 3 a pour ordonnée $-2$; donc : $f(3)=-2$.\n\\end{color}\n\n• le nombre dérivé $f'(3)$.\n\n\\begin{color}{blue2}\nLe nombre dérivé $f'(3)$ est le coefficient directeur de la tangente $T$ au point d'abscisse 3.\n\nLa droite $T$ passe par le point $(3\\,;\\,-2)$ et, par lecture graphique, par le point $(4\\,;\\,1)$.\n\nSon coefficient directeur est donc : \n\n$\\dfrac{1-(-2)}{4-3}=\\dfrac{3}{1}=3$.\n\nAinsi : $f'(3)=3$.\n\\end{color}\n\n\\def\\xmin{-1.5}   \\def\\xmax{4.9} \\def\\ymin{-4.5}   \\def\\ymax{4.5}\n\n[Figure]\n\n• Soit la fonction $f$ définie sur l'intervalle $[0\\,;\\,4]$ par :\n\\[\nf(x)=-x^3+9x^2-24x+16\n\\]\n\n• Calculer $f(0)$.\n\n\\begin{color}{blue2}\nOn calcule : $f(0)=-0^3+9\\times 0^2-24\\times 0+16=16$.\n\\end{color}\n\n• Soit $f'$ la fonction dérivée de la fonction $f$.\n\nCalculer $f'(x)$ pour tout réel $x$ de l'intervalle $[0\\,;\\,4]$, en détaillant les calculs.\n\n\\begin{color}{blue2}\nPour tout réel $x$ de l'intervalle $[0\\,;\\,4]$ :\n\\[f'(x)=-1\\times3x^2+9\\times 2x-24+0=-3x^2+18x-24.\\]\n\\end{color}\n\n• Vérifier que pour tout réel $x$,\n\\[f'(x)=-3(x-2)(x-4).\\]\n\n\\begin{color}{blue2}\n\nOn développe le deuxième produit, on réduit, on développe le premier produit, on réduit :\n\\[-3(x-2)(x-4)=-3(x^2-4x-2x+8)=-3(x^2-6x+8)=-3x^2+18x-24.\\]\nOn retrouve bien l'expression de $f'(x)$ donnée.\n\\end{color}\n\n• \n• Étudier le signe de $f'(x)$ et établir le tableau de variation de la fonction $f$ sur l'intervalle $[0\\,;\\,4]$, en y faisant figurer les extrémums.\n\n\\begin{color}{blue2}\nOn utilise la forme factorisée : $f'(x)=-3(x-2)(x-4)$.\n\nLe facteur $x-2$ est nul en 2, le facteur $x-4$ est nul en 4.\n\n$x-2 > 0$ pour $x>2$, $x-4 > 0$ pour $x>4$\n\nCalculons les valeurs utiles :\n\\[\\text{On a déjà : } f(0)=16,\\]\n\\[f(2)=-2^3+9\\times 2^2-24\\times 2+16=-8+36-48+16=-4,\\]\n\\[f(4)=-4^3+9\\times 4^2-24\\times 4+16=-64+144-96+16=0.\\]\n\nOn obtient :\n\n\\[\\renewcommand{\\fleche}{\\ncline[linewidth=1.2pt,arrowsize=2pt 3, linecolor=blue2, nodesep=2.5pt]{->}}\n\\begin{tablvar}[stretch=1.6,intervalwidth=8em]{2}\n\nx & 0 && 2 && 4\n\n-3 & & - & \\barre[] & - & \n\nx-2 & & - & \\barre[0] & + & \n\nx-4 & & - & \\barre[] & - & \\barre[0] \n\nf'(x) & & - & \\barre[0] & + & \\barre[0] \n\n\\variations{\\mil{f} & \\haut{16} && \\bas{-4} &&  \\haut{0}}\n\n\\end{tablvar}\\]\n\n\\end{color}\n\n• Quel est le minimum de la fonction $f$ sur l'intervalle $[0\\,;\\,4]$ ?\n\nEn quelle valeur est-il atteint ?\n\n\\begin{color}{blue2}\nD'après le tableau de variation, le minimum de la fonction $f$ sur l'intervalle $[0\\,;\\,4]$ est $y=-4$, il est atteint pour $x=2$.\n\\end{color}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex1",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex1-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une entreprise peut produire entre 0 et $40$ tonnes de compote par mois.\n\nLe coût de production de $x$ tonnes de compote, exprimé en euros, est donné par la fonction $C$ définie sur $[0~;~40]$.\n\nLa recette réalisée pour $x$ tonnes de compote vendues, exprimée en euros, est donnée par la fonction $R$ définie sur $[0~;~40]$.\n\nDans cet exercice on s'intéresse à la différence entre la recette et le coût de production. Lorsque cette différence est positive on l'appelle le bénéfice.\n\n\\subsection*{Partie A -- Étude graphique}\n\nLes représentations graphiques $\\mathcal{C}_C$ et $\\mathcal{C}_R$ des fonctions $C$ et $R$ sont données ci-dessous.\n\n\t\n[Figure]\n\nVous répondrez aux trois questions suivantes en vous appuyant uniquement sur ce graphique.\n\n\t\n• Déterminer l'expression $R(x)$ de la recette réalisée pour $x$ tonnes de compote vendues.\n\t\n• Pour quelle(s) valeur(s) de $x$ l'entreprise réalise-t-elle un bénéfice ? On donnera des valeurs approchées à l'entier près.\n\t\n• Avec la précision permise par le graphique, évaluer le bénéfice maximal réalisé par l'entreprise.\n\n\\subsection*{Partie B -- Étude du résultat}\n\nOn admet que le résultat réalisé pour $x$ tonnes de compote fabriquées et vendues, exprimé en euro, est donné par la fonction $B$ définie sur l'intervalle $[0~;~40]$ par :\n\\[ B(x) = -x^3+54x^2-540x-2000 \\]\n\nOn donne les valeurs suivantes :\n\\[B(0) = -2000 \\,;\\quad B(6) = -3512 \\,;\\quad B(30) = 3400 \\,;\\quad B(40) = -1200\\]\n\n\t\n• On note $B'$ la fonction dérivée de la fonction $B$.\n\n\tCalculer $B'(x)$ et montrer que $B'(x)$ peut s'écrire sous la forme :\n\t\\[ B'(x) = (-3x + 18)(x - 30) \\]\n\t\n• Étudier le signe de $B'$ sur l'intervalle $[0~;~40]$ et en déduire les variations de la fonction $B$ sur ce même intervalle.\n\t\n• Pour quelle quantité de compote le bénéfice réalisé par l'entreprise est-il maximal ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\\subsection*{Partie A}\n\n\t\n• $\\mathcal{C}_R$ est une droite passant par l'origine : $R$ est donc une fonction linéaire, de la forme $R(x) = ax$.\n\n\tD'après les deux points de coordonnées $(20~;~6000)$ et $(40~;~12000)$ marqués sur le graphique :\n\t\\[a = \\dfrac{12000 - 6000}{40 - 20} = \\dfrac{6000}{20} = 300.\\]\n\t\nPour tout $x$ de $[0~;~40]$ : $R(x) = 300x$.\n\n\t\n• L'entreprise réalise un bénéfice lorsque la recette dépasse le coût, c'est-à-dire lorsque\n\t$\\mathcal{C}_R$ est au-dessus de $\\mathcal{C}_C$.\n\n\tPar lecture graphique, $\\mathcal{C}_R$ est au-dessus de $\\mathcal{C}_C$ entre les deux\n\tpoints d'intersection des courbes, d'abscisses environ 18 et 39.\n\tL'entreprise réalise donc un bénéfice pour $x$ compris entre environ\n\t18 et 39 tonnes.\n\n\t\n• Le bénéfice est maximal lorsque l'écart vertical\n\tentre $\\mathcal{C}_R$ (au-dessus) et $\\mathcal{C}_C$ (en dessous) est le plus grand.\n\n\tAvec la précision permise par le graphique, cet écart est maximal pour\n\t$x \\approx 30$ ; le bénéfice maximal est alors d'environ 3400~€.\n\n\\subsection*{Partie B}\n\n\\emph{Pour $x \\in [0~;~40]$, $B(x) = -x^3+54x^2-540x-2000$.}\n\n\t\n• Pour tout réel $x$ de $[0~;~40]$ :\n\t\\[B'(x) = -3x^2 + 54 \\times 2x - 540 = -3x^2 + 108x - 540.\\]\n\tD'autre part :\n\t\\[(-3x+18)(x-30) = -3x^2 - 90x + 18x - 540 = -3x^2 + 108x - 540.\\]\n\tDonc, pour tout $x$ de $[0 ; 40]$, $B'(x) = (-3x+18)(x-30)$.\n\n\t\n• $-3x + 18 = 0 \\iff x = 6$ (coefficient $-3 < 0$ : positif avant, négatif après) ;\n\n\t$x - 30 = 0 \\iff x = 30$ (coefficient $1 > 0$ : négatif avant, positif après).\n\n\t\n\t\t\n[Figure]\n\n\t\n\nLa fonction $B$ est décroissante sur $[0~;~6]$, croissante sur\n\t$[6~;~30]$, puis décroissante sur $[30~;~40]$.\n\n\t\n• D'après le tableau de variations, le bénéfice est maximal pour $x = 30$ tonnes de compote produites et vendues. Il vaut alors $B(30) = 3400$~(€)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex2",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex2-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**Cet exercice contient quatre affirmations.**\n\n**Pour chaque affirmation, répondre par VRAI ou FAUX, en justifiant la réponse.**\n\n\tAu 1\\up{er} janvier 2025, un étang contient 3000~m$^3$ d'eau.\n\n\tChaque année, l'étang perd 10\\,\\% de son volume d'eau.\n\n\tOn modélise l'évolution du volume d'eau de cet étang par une suite $\\left(u_n\\right)$ où, pour tout entier naturel $n$, $u_n$ désigne la quantité d'eau, en mètre cube, contenue dans l'étang, le 1\\up{er} janvier de l'année $2025+n$.\n\n\tAinsi, on a $u_0 = 3000$.\n\n\tLa feuille de calcul ci-contre donne les valeurs des premiers termes de cette suite $\\left(u_n\\right)$.\n\n\t\n\t\n[Figure]\n\n\t\n• **Affirmation**\n\n\tPour obtenir les termes de la suite $\\left(u_n\\right)$, la formule saisie dans la cellule \\textsf{B3} puis étirée vers le bas est : \\fbox{\\small\\textsf{= 0,90 * A3}}\n\n\t\n• **Affirmation**\n\n\tLa suite $\\left(u_n\\right)$ est une suite arithmétique de raison $r = 0,90$ et de 1\\up{er} terme $u_0 = 3000$.\n\n\tAu 1\\up{er} janvier 2025, un second étang contient quant à lui 4000~m$^3$ d'eau. Chaque année, cet étang perd 20\\,\\% de son volume d'eau initial mais il est naturellement alimenté par un cours d'eau qui augmente son volume d'eau de 140~m$^3$ par an.\n\n\tOn peut également modéliser l'évolution du volume d'eau de cet étang par une suite $\\left(v_n\\right)$ où, pour tout entier naturel $n$, $v_n$ désigne la quantité d'eau, en mètre cube, contenue dans l'étang, le 1\\up{er} janvier de l'année $2025+n$.\n\n\tAinsi, on a $v_0 = 4000$.\n\n\tLa feuille de calcul ci-contre donne les valeurs des premiers termes de cette suite $\\left(v_n\\right)$.\n\n\t\n\t\n[Figure]\n\n\t\n• **Affirmation**\n\n\tOn a $v_1 = 3340$.\n\n\t\n• **Affirmation**\n\n\tLes volumes des deux étangs passeront simultanément en dessous de 1000~m$^3$ à partir de 2036.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\\emph{Premier étang : $u_0 = 3000$, perte de 10\\,\\% du volume chaque année. Second étang :\n$v_0 = 4000$, perte de 20\\,\\% du volume chaque année, compensée par un apport\nde 140~m$^3$ par an.}\n\n\t\n• **Affirmation fausse.**\n\n\tPerdre 10\\,\\% de son volume chaque année revient à multiplier le volume de l'année\n\tprécédente par $0,90$. La formule doit donc faire référence à la valeur de $u_n$ de la\n\tligne précédente (colonne B), et non à la colonne A qui contient\n\tles valeurs de $n$. La formule correcte est \\texttt{= 0,90 * B2}.\n\n\t\n• **Affirmation fausse.**\n\n\t $u_1 - u_0 = 2700 - 3000 = -300$.\n\n\t $u_2 - u_1 = 2430 - 2700 =  -270$.\n\nLa différence de deux termes consécutifs n'est pas constante donc la suite $(u_n)$ n'est pas arithmétique.\n\n\t\n• **Affirmation vraie.**\n\n\tPerdre 20\\,\\% du volume revient à multiplier par $0,8$ ; l'apport annuel de 140~m$^3$\n\ts'ajoute ensuite :\n\t\\[v_1 = 0,8 \\times v_0 + 140 = 0,8 \\times 4000 + 140 = 3200 + 140 = 3340.\\]\n\n\t\n• **Affirmation vraie.**\n\n\tPour le premier étang : $u_{10} \\approx 1046 \\geqslant 1000$ et\n\t$u_{11} \\approx 941 < 1000$.\n\n\tPour le second étang : $v_{10} \\approx 1054 \\geqslant 1000$\n\tet $v_{11} \\approx 983 < 1000$.\n\n\tDans les deux cas, c'est au rang $n = 11$, c'est-à-dire à partir\n\tde l'année $2025 + 11 = 2036$, que le volume d'eau passe sous\n\t1000~m$^3$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex3",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex3-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-antilles-guyane-11-09-20-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "*Les parties A et B sont indépendantes.*\n\n\\subsection*{Partie A}\n\nLe tableau suivant donne la répartition de 100 personnes ayant obtenu le bac STMG en 2020 par sexe et par mention.\n\n\t\\begin{tblr}{hlines, vlines, colspec={l*{3}{X[c,35mm]}}}\n\t\t& Mention B ou TB & Sans mention ou AB & Total \n\n\t\tFille & 13 & $x$ & 52 \n\n\t\tGarçon & 7 & 41 & 48 \n\n\t\tTotal & 20 & 80 & 100 \n\n\t\\end{tblr}\n\n\t{\\footnotesize*Source : MENJS-Depp*}\n\n\t\n• Décrire par une phrase ce que représente le nombre $x$ et déterminer sa valeur.\n\t\n• On choisit au hasard une personne ayant obtenu le bac STMG en 2020.\n\t\n\t\t\n• Quelle est la probabilité qu'il s'agisse d'un garçon ?\n\t\t\n• Quelle est la probabilité qu'il s'agisse d'une fille et qu'elle ait obtenu son bac avec « mention B ou TB  »{} ?\n\t\n\t\n• On choisit au hasard une fille ayant obtenu le bac STMG en 2020.\n\n\tEst-il vrai que la probabilité qu'elle ait obtenu une « mention B ou TB  »{} est égale à $0,25$ ?\n\n\tJustifier votre réponse.\n\n\\subsection*{Partie B}\n\nÀ la rentrée 2020, la part des filles en classe de terminale STI2D était de 10\\,\\%.\n\nOn choisit au hasard et successivement deux personnes inscrites en terminale STI2D à la rentrée 2020.\n\nOn admet que :\n\n\t\n• les tirages sont indépendants ;\n\t\n• la probabilité qu'une personne choisie au hasard soit une fille est égale à $0,1$.\n\nQuelle est la probabilité que l'on choisisse deux garçons ? On pourra s'aider d'un arbre de probabilités.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_arbre_pondere",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\\subsection*{Partie A}\n\n\t\n• Le nombre $x$ représente le nombre de filles ayant obtenu le bac STMG en 2020\n\tsans mention ou avec la mention assez bien.\n\n\\[x = 52 - 13 = 39.\\]\n\n\t\n• La personne est choisie au hasard : on est en situation d'équiprobabilité.\n\t\n\t\t\n• La probabilité qu'il s'agisse d'un garçon est égale à $\\dfrac{48}{100} = 0,48$.\n\n\t\t\n• La probabilité qu'il s'agisse d'une fille ayant obtenu la mention B ou TB est égale à\n\t\t$\\dfrac{13}{100} = 0,13$.\n\t\n\n\t\n• Parmi les 52 filles, 13 ont obtenu la mention B ou TB :\n\t\\[\\dfrac{13}{52} = \\dfrac{13\\times 1}{13 \\times 4} = \\dfrac{1}{4} = 0,25.\\]\n\tL'affirmation est vraie.\n\n\\subsection*{Partie B}\n\nLa probabilité de choisir une fille est $0,1$ et celle de choisir un garçon est $1 - 0,1 = 0,9$.\n\n\t\n[Figure]\n\nLes choix étant indépendants :\n\\[P(\\text{deux garçons}) = 0,9 \\times 0,9 = 0,81.\\]\n\nLa probabilité que l’on choisisse deux garçons est égale à $0,81$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex1",
    "title": "Métropole 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex1-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une maladie contagieuse se répand chez les bovins.\n\nAfin de détecter cette maladie, un laboratoire élabore un test de dépistage.\n\nLes essais de ce test sur un groupe témoin de 1000 bovins sont résumés dans le tableau suivant :\n\n\t\\begin{tblr}{hlines, vlines, colspec={l*{3}{X[c,40mm]}}}\n\t\t& Test positif à la maladie & Test négatif à la maladie & Total \n\n\t\tMalade & 180 & 20 & 200 \n\n\t\tNon malade & 45 & 755 & 800 \n\n\t\tTotal & 225 & 775 & 1000 \n\n\t\\end{tblr}\n\nOn choisit au hasard un bovin ayant participé à l'essai et on note :\n\n\t\n• $M$ l'évènement « le bovin est malade  »{} ;\n\t\n• $T$ l'évènement « le test est positif  ».\n\nOn exprimera tous les résultats sous forme décimale.\n\n\t\n\t\t\n• Montrer que la probabilité de l'évènement $M$ est $0,2$.\n\t\t\n• Décrire par une phrase l'évènement $M \\cap T$, puis calculer la probabilité de cet évènement.\n\t\t\n• Calculer la probabilité $P_M(T)$.\n\t\n\n\\fbox{\n\t\n\t\t**Aide au calcul :**\n[0.5em]\n\t\t$225 = 5 \\times 45$\n\t\n}\n\n\t\n• Un test est dit fiable si la probabilité de ne pas être atteint par la maladie sachant que le test est positif est inférieure ou égale à $0,15$.\n\n\tEn se basant sur les résultats de cet essai, le test du laboratoire est-il fiable ? Justifier la réponse.\n\t\n• À présent, on choisit deux bovins parmi ceux ayant participé à l'essai. Le nombre de bovins est suffisamment grand pour considérer cette expérience comme un tirage avec remise. On souhaite déterminer la probabilité de l'évènement $A$ : « les deux bovins sont malades  ».\n\t\n\t\t\n• Représenter la situation par un arbre pondéré.\n\t\t\n• En déduire la probabilité de l'évènement $A$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_arbre_pondere",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\\emph{Groupe témoin de 1000 bovins : 200 malades (180 testés positifs, 20 négatifs) et\n800 non malades (45 positifs, 755 négatifs) ; au total 225 tests positifs.\nOn note $M$ l'évènement « le bovin est malade  »{} et $T$ l'évènement « le test est positif  ».}\n\n\t\n• Le bovin est choisi au hasard : on est en situation d'équiprobabilité.\n\t\\[P(M) = \\dfrac{200}{1000} = 0,2.\\]\n\n\t\n• $M \\cap T$ : « le bovin est malade et son test est positif  ».\n\t\\[P(M \\cap T) = \\dfrac{180}{1000} = 0,18.\\]\n\tLa probabilité que le bovin soit malade et que son test soit positif est égale à $0,18$.\n\n\t\n• Parmi les 200 bovins malades, 180 ont un test positif :\n\t\\[P_M(T) = \\dfrac{180}{200} = 0,9.\\]\n\n\t\n• « Ne pas être atteint sachant que le test est positif  »{} se traduit par\n\t$P_T\\left(\\overline{M}\\right)$. Parmi les 225 bovins testés positifs, 45 ne sont pas malades :\n\t\\[P_T\\left(\\overline{M}\\right) = \\dfrac{45}{225} = \\dfrac{45}{5 \\times 45} = \\dfrac{1}{5} = 0,2.\\]\n\tOr $0,2 > 0,15$ : le test **n'est pas fiable**.\n\n\t\n• \n• Le tirage est assimilé à un tirage avec remise : à chaque niveau,\n\t\t$P(M) = 0,2$ et $P\\left(\\overline{M}\\right) = 1 - 0,2 = 0,8$.\n\n\t\t\n\t\t\t\n[Figure]\n\n\t\t\n\n\t\t\n• L'évènement $A$ correspond au chemin $M$ -- $M$ de l'arbre :\n\t\t\\[P(A) = 0,2 \\times 0,2 = 0,04.\\]\n\t\tLa probabilité que les deux bovins choisis soient malades est égale à $0,04$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex2",
    "title": "Métropole 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex2-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "\\subsection*{Partie A}\n\n\tSoit $f$ la fonction définie pour tout nombre réel $x$ par $f(x) = (12x-480)(x-10)$.\n\n\tÉtablir le tableau de signes de la fonction $f$ sur $\\R$.\n\n\\fbox{\n\t\n\t\t**Aide au calcul :**\n[0.5em]\n\t\t$480 = 40 \\times 12$\n\t\n}\n\n\\subsection*{Partie B}\n\nOn s'intéresse dans cette partie à une usine qui fabrique des tracteurs. Chaque mois elle en vend entre 0 et 18. On note $x$ le nombre de tracteurs vendus par mois.\n\nOn modélise alors le bénéfice de cette entreprise, \\textbf{\\uline{en centaines d'euros}}, par la fonction $B$ définie sur l'intervalle $[0~;~18]$ par \n\n\\[ B(x) = 4x^3 - 300x^2 + 4800x - 10000. \\]\n\n\t\n• Calculer $B(0)$.\n\t\n• On donne $B(18) = 2528$. Interpréter ce résultat dans le contexte de l'exercice.\n\t\n• \n• Pour tout réel $x$ de l'intervalle $[0 ~;~18]$, calculer $B'(x)$ puis montrer que $B'(x) = f(x)$, où $f$ est la fonction définie dans la partie A.\n\t\t\n• En déduire le tableau de variations de la fonction $B$ sur l'intervalle $[0~;~18]$.\n\t\t\n• À l'aide du tableau de variations, déterminer combien de tracteurs l'entreprise doit produire et vendre afin d'obtenir un bénéfice maximal. Quelle sera la valeur de ce bénéfice maximal ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\\subsection*{Partie A}\n\n*Pour tout réel $x$, $f(x) = (12x - 480)(x - 10)$.*\n\n$12x - 480 = 0 \\iff x = \\dfrac{480}{12} = 40$ \\quad et \\quad $x - 10 = 0 \\iff x = 10$.\n\nLes deux coefficients de $x$ (12 et 1) sont positifs : chaque\nfacteur est négatif avant sa racine et positif après.\n\n\t\n[Figure]\n\n\\subsection*{Partie B}\n\n\\emph{Pour $x \\in [0 ; 18]$, $B(x) = 4x^3 - 300x^2 + 4800x - 10000$, où $x$ est le nombre de\ntracteurs vendus par mois et $B(x)$ le bénéfice en centaines d'euros.}\n\n\t\n• $B(0) = 4 \\times 0 - 300 \\times 0 + 4800 \\times 0 - 10000 = -10000$.\n\n\tSi l'usine ne vend aucun tracteur dans le mois, elle subit une perte\n\tde 10000 centaines d'euros, soit 1000000~€.\n\n\t\n• Lorsque l'usine vend 18 tracteurs dans le mois, elle réalise un bénéfice de 2528\n\tcentaines d'euros, soit 252800~€.\n\n\t\n• \n• Pour tout réel $x$ de $[0~;~18]$ :\n\t\t\\[B'(x) = 4 \\times 3x^2 - 300 \\times 2x + 4800 = 12x^2 - 600x + 4800.\\]\n\t\tD'autre part :\n\t\t\\[f(x) = (12x - 480)(x - 10) = 12x^2 - 120x - 480x + 4800 = 12x^2 - 600x + 4800.\\]\n\nDonc, pour tout réel $x$ de $[0 ; 18]$, $B'(x) = f(x)$.\n\n\t\t\n• Le signe de $B'(x) = f(x)$ se lit dans le tableau de la partie A, restreint à\n\t\tl'intervalle $[0 ; 18]$ : seule la racine 10 s'y trouve ($40 > 18$).\n\n\t\t$B(10) = 4000 - 30000 + 48000 - 10000 = 12000$.\n\n\t\t\n\t\t\t\n[Figure]\n\n\t\t\n\n\t\t\n• D'après le tableau de variations, $B$ atteint son maximum pour $x = 10$ : l'entreprise\n\t\tdoit produire et vendre **10 tracteurs** par mois. Le bénéfice maximal est alors\n\t\t$B(10) = 12000$ centaines d'euros, soit 1200000~€."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex3",
    "title": "Métropole 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex3-u1",
        "exerciseId": "premiere_techno-2026-eam-technologique-sujet-metropole-11-09-2026-fb-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse.*\n\n\t\n• On considère la suite arithmétique $\\left(u_n\\right)$ de raison $r=5$ et telle que $u_5=10$.\n\n\t**Affirmation :** $u_7 = 250$.\n\n\t\n• Soit $\\left(u_n\\right)$ la suite définie pour tout entier naturel $n$ par $u_n = 2n^2+1$.\n\n\t**Affirmation :** la suite $\\left(u_n\\right)$ est une suite géométrique.\n\n\t\n• Soit $f$ la fonction définie pour tout nombre réel $x$ par $f(x) = 5x^2-2x+3$.\n\n\t**Affirmation :** une équation de la tangente à la courbe représentative de $f$ au point d'abscisse 1 est donnée par :\n\t\\[y = 8x-2.\\]\n\n\t\n• Avec la chaleur et la surpêche, une association de pêcheurs constate chaque année que le nombre de truites présentes dans l'étang de leur commune diminue de 15\\,\\%. À partir de 2024, pour enrayer ce phénomène, ils décident de réintroduire chaque année 100 truites dans l'étang. Pour tout entier naturel $n$, $u_n$ désigne le nombre de truites en $2024+n$.\n\n\t**Affirmation :** pour tout entier naturel $n$, $u_{n+1} = 0,15\\,u_n + 100$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• **Affirmation fausse.**\n\n\tDans une suite arithmétique de raison $r$, on passe d'un terme au suivant en\n\tajoutant $r$ :\n\t\\[u_6 = u_5 + 5 = 15 \\qquad\\text{et}\\qquad u_7 = u_6 + 5 = 20.\\]\n\n\t\n• **Affirmation fausse.**\n\n\tOn calcule les premiers termes : $u_0 = 1$, $u_1 = 3$, $u_2 = 9$, $u_3 = 19$.\n\t\\[\\dfrac{u_1}{u_0} = 3, \\qquad \\dfrac{u_2}{u_1} = 3 \\qquad\n\t\\text{mais} \\qquad \\dfrac{u_3}{u_2} = \\dfrac{19}{9} \\neq 3.\\]\n\tLe quotient de deux termes consécutifs n'est pas constant : la suite $(u_n)$ n'est pas géométrique.\n\n\t\n• **Affirmation vraie.**\n\n\tL'équation de la tangente au point d'abscisse $a$ est $y = f'(a)(x - a) + f(a)$.\n\n\t$f(1) = 5 - 2 + 3 = 6$ ; $f'(x) = 10x - 2$, donc $f'(1) = 8$. La tangente a pour équation\n\t\\[y = 8(x - 1) + 6 \\]\n\t\\[ y = 8x - 8 + 6 \\]\n\t\\[ y = 8x - 2\\]\n\n\t\n• **Affirmation fausse.**\n\n\tUne diminution de 15\\,\\% correspond au coefficient multiplicateur\n\t$1 - \\dfrac{15}{100} = 0,85$.\n\n\tChaque année, il reste 85\\,\\% des truites de l'année précédente, auxquelles on ajoute les\n\t100 truites réintroduites : pour tout entier naturel $n$, $u_{n+1} = 0,85u_n + 100$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-1-dv-2-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-1-dv-2-ex1-u1",
        "exerciseId": "premiere_techno-2026-techno-1-dv-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une biologiste désire étudier l'évolution de la population de singes sur une île.\n\nEn 2025, elle estime qu'il y a 1000 singes sur l'île.\n\n**A. Premier modèle**\n\nChaque année, la population de singes baisse de $10\\,\\%$.\n\n• Montrer qu'en 2026, il y aura $900$ singes sur l'île.\n\n• Pour tout entier naturel $n$, on note $u_n$ le nombre de singes sur l'île pour l'année $2025 + n$.\n\nOn a donc $u_0 = 1000$.\n\n\t\n\t\t\n• Indiquer ce que représente $u_2$ et calculer sa valeur.\n\t\t\n• Déterminer la nature de la suite $(u_n)$ et préciser sa raison.\n\t\t\n• Donner les variations de cette suite.\n\t\n\n• Selon ce modèle, la population de singes est-elle menacée d'extinction ? Justifier.\n\n**B. Second modèle**\n\nOn admet que l'évolution du nombre de singes est modélisée par la suite $(v_n)$ ainsi définie :\n\n\\[\\left\\{\\begin{array}{l c l}\nv_{n+1}& =& 0,9v_n + 150\\quad ;\\quad n \\in \\N\n\nv_0 &=&1000\n\\end{array}\\right.,\\]\noù $v_n$ désigne le nombre de singes sur l'île pour l'année $2025 + n$.\n\n• Avec ce modèle, quelle sera la population de singes en 2026 ?\n\nDétailler le calcul.\n\n• La feuille de calcul ci-contre donne les valeurs arrondies à l'unité des premiers termes de la suite $(v_n)$.\n\nQuelle formule, destinée à être étirée vers le bas, faut-il saisir dans la cellule B3 pour obtenir les termes de la suite $(v_n)$ ?\n\n• Indiquer en quelle année, la population de singes dépassera pour la première fois 1400 individus.\n\n\\renewcommand\\arraystretch{1}\n}c |*{2}{>{ \\arraybackslash}X|}}\n\\rowcolor{lightgray}\t&A\t&B\n \n1\t&$n$&$v_n$\n \n2\t&0&1000\n \n3 \t&1&1050\n \n4 \t&2&1095\n \n5\t &3&1136\n \n6\t&4&1172\n \n7 \t&5&1205\n \n8\t&6&1234\n \n9 \t&7&1261\n \n10 \t&8&1285\n \n11 \t&9&1306\n \n12 \t&10&1326\n \n13 \t&11&1343\n \n14 \t&12&1359\n \n15 \t&13&1373\n \n16 \t&14&1386\n \n17 \t&15&1397\n \n18 \t&16&1407\n \n19 \t&17&1417\n \n20 \t&18&1425\n \n21\t&19&1432",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Premier modèle**\n\n• Effectuer une baisse de $10\\,\\%$ revient à multiplier par $1 - \\dfrac{10}{100} = \\dfrac{90}{\n100} = 0,9$.\n\nIl y aura un an plus tard en 2026 : $1000 \\times 0,9 = 900$ (singes).\n\n• \n• $u_2$ est égal au nombre de singes en 2025 + 2.\nComme $u_2 = u_1 \\times 0,9$ et que $u_1 = 900$, on a $u_2 = 900 \\times 0,9 = 810$ (singes).\n\t\t\n• On a donc d’une année $2025 + n$ à l’année suivante $2025 + n + 1$ :\n$u_{n+1} = 0,9u_n$ : cette égalité montre que la suite $(u_n)$ est une suite géométrique\nde raison 0,9 et de premier terme 1000.\n\t\t\n• Comme $0 < 0,9 < 1$, la suite $(u_n)$ est décroissante.\n\t\n\n• La suite est décroissante et chaque année 10\\,\\% de la population disparait : à terme\nla population va diminuer (de plus en plus lentement) mais sera inférieure à 1 : la\npopulation est menacée d’extinction.\n\n**Second modèle**\n\n• la population en 2026 est :\n\n$v_2 = 0,9 \\times v_1 + 150 = 0,9 \\times 1000 + 150 = 900 + 150 = 1050$ (singes).\n\n• On saisit dans la case B3 : $\\fbox{=0.9*B2+150}$.\n\n• On lit dans le tableau $v_{16} \\approx 1 417 > 1400$.\n\nLa population devrait dépasser 1400 individus en 2025 + 16 = 2041."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-1-dv-2-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-1-dv-2-ex2-u1",
        "exerciseId": "premiere_techno-2026-techno-1-dv-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On considère une fonction $f$ définie et dérivable sur l'intervalle $[-2~;~6]$.\n\nSa courbe représentative, notée $\\mathcal{C}$ est donnée ci-contre.\n\n• On sait que la courbe $\\mathcal{C}$ passe par les points de coordonnées $(0~;~8)$, $(2~;~0)$ et $(4~;~-8)$.\n\n• On note $T$ la tangente à la courbe $\\mathcal{C}$ au point d'abscisse $x = 2$.\n\n• On sait que la tangente $T$ coupe l'axe des ordonnées en $y = 12$.\n\nOn note $f'$ la fonction dérivée de $f$.\n\n \n\n\\scalebox{0.9}{\n\n[Figure]\n\n}\n\n\t\n• \n• Déterminer les valeurs de $f(2)$ et $f'(2)$.\n\n• Donner une équation de la tangente $T$.\n\n• Recopier et compléter le tableau de variation ci-dessous en utilisant le graphique.\n\n\\[\\begin{tablvar}[stretch=1.2]{3}\n\nx & -2 && 0 && 4 && 6\n\n\\variations[2]{\\mil{\\makecell{\\mbox{variations}\n\\mbox{de } f}} & && && && }\n\n\\end{tablvar}\n\\]\n\n\t\n\n• On admet que la fonction $f$ est définie sur l'intervalle $[-2~;~6]$ par \n\\[f(x) = 0,5 x^{3}- 3 x^{2} + 8.\\]\n\n\t\n\t\t\n• Montrer que, pour tout réel $x$ de l'intervalle $[-2\\;;\\; 6]$, on a $f'(x)=1,5 x(x - 4)$.\n\n• Étudier le signe de $f'(x)$ et retrouver le tableau de variation de la fonction $f$ sur l'intervalle $[-2~;~6]$.\n\n• On admet que, pour tout réel $x$ de l'intervalle $[0~;~2]$ on a $f(x) \\leqslant -6 x + 12$.\n\nQue peut-on en déduire pour la courbe $\\mathcal{C}$ et la tangente $T$ sur l'intervalle $[0~;~2]$ ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• \n• $\\bullet~$ La courbe $C$ contient le point de coordonnées (0~;~2), donc $f(2) = 0$.\n\n$\\bullet~$ La tangente $T$ contient les points (0~;~12) et (2~;~0) ; son coefficient directeur\négal au nombre dérivé $f'(2)$ est donc $\\dfrac{0 - 12}{\n2 - 0} = \\dfrac{-12}{2} = - 6$.\n\t\t\n• L’ordonnée à l’origine est égale à 12 et le coefficient directeur est égal à $- 6$,\ndonc :\n\n$M (x~;~y) \\in T$ si $y = - 6x + 12$.\n\n\t\t\n• ~\n\n[Figure]\n\n\t\n\n• \n• $f$ est une fonction polynôme dérivable pour tout réel $x$ et :\n\n$f'(x) = 3 \\times 0,5 \\times x^2 - 2 \\times 3x = 1,5x^2 - 6x = 1,5x(x - 4)$.\n\t\t\n• On établit le tableau de signes de cette fonction dérivée :\n\n[Figure]\n\n\t\n\n• $f(x) \\leqslant - 6x + 12$ sur l’intervalle [0~;~2] : géométriquement la courbe $C$ est au-dessous de la tangente $T$ (en rouge) sur l’intervalle [0~;~2]."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-1-dv-2-ex3",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-1-dv-2-ex3-u1",
        "exerciseId": "premiere_techno-2026-techno-1-dv-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Indiquer, en justifiant, si les affirmations suivantes sont vraies ou fausses.\n\n*Les questions $1$ et $2$ sont indépendantes.*\n\n  \n• Afin de lutter contre le dopage dans le sport, un test a été mis en place.\n\nEn principe, ce test est POSITIF lorsque le sportif est dopé, et NÉGATIF lorsqu'il n'est pas dopé. Toutefois, ce test peut commettre des erreurs : il peut être positif lorsque le sportif n'est pas dopé, et négatif lorsque le sportif est dopé.\n\nLe tableau ci-dessous donne les résultats recueillis auprès de 200 coureurs ayant participé à un marathon.\n\n\\renewcommand{\\arraystretch}{1.4}\n\n\\cline{2-4}\n\\multicolumn{1}{c|}{~~} & Coureur non dopé & Coureur dopé & Total\n\nTest positif & 15 & 5 & 20\n\nTest négatif & 178 & 2 & 180 \n\nTotal & 193 & 7 & 200 \n\n• On choisit un coureur au hasard parmi les 200 coureurs testés.\n\n l @{~} X}\n**Affirmation 1:** & La probabilité que le coureur ne soit pas dopé ou soit testé positif est égale à $\\dfrac{213}{200}$.\n\n• On choisit un coureur au hasard parmi ceux ayant eu un test positif.\n\n l @{~} X}\n**Affirmation 2:** & Il y a $7\\,5\\%$ de chances que le coureur ne soit pas dopé.\n\n• On choisit un coureur au hasard parmi les $200$~coureurs testés.\n\n l @{~} X}\n**Affirmation 3:**&La probabilité que le coureur soit concerné par une erreur de test est égale à $8,5\\,\\%$.\n\n• Au tennis, un SERVICE peut être réussi ou manqué. Une joueuse de tennis s'entraîne à faire des services. On admet que :\n\n• la probabilité que son service soit réussi est égale à 0,9.\n\n• les services sont indépendants les uns des autres.\n\nLa joueuse fait deux services.\n\n l @{~} X}\n**Affirmation 4 :** La probabilité qu'exactement un service soit réussi sur les deux est égale à 0,09 .",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• \n• L’affirmation est fausse puisque la probabilité est supérieure à 1.\n\t\t\n• Il y a 15 positifs non dopés sur 20 positifs, soit une probabilité de $\\dfrac{15}{\n20} = \\dfrac{3 \\times 5}{4 \\times 5} =$\n\n$\\dfrac{3 \\times 5 \\times 5}{4 \\times 5 \\times 5} = \\dfrac{75}{100}$ : affirmation exacte.\n\t\t\n• IL y a 15 positifs non dopés et 2 négatifs et dopés : il y a donc en tout $15 + 2$\nerreurs, soit une proportion de $\\dfrac{17}{200} = \\dfrac{8,5}{100} = 8,5\\,\\%$ : affirmation exacte.\n\t\n\n• $\\bullet~$la probabilité de réussir les deux services est égale à $0,9 \\times 0,9 = 0,81$ ;\n\n$\\bullet~$la probabilité de rater les deux services est égale à $0,1 \\times 0,1 = 0,01$.\n\nConclusion : la probabilité de réussir un seul service est donc \n\n$1 - (0,81 + 0,01) = 1 - 0,82 = 0,18$ : l'affirmation est fausse."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-2-0-2026-dv-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-2-0-2026-dv-ex1-u1",
        "exerciseId": "premiere_techno-2026-techno-2-0-2026-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Pour chacune des quatre affirmations suivantes, indiquer si elle est VRAIE ou FAUSSE en justifiant la réponse.\n\n• On considère une suite arithmétique $\\left(u_{n}\\right)$ de raison $r=\\dfrac{1}{2}$.\n\nOn sait que $u_{50}= 1000$.\n\n**Affirmation 1: **$u_{60}= 1005$.\n\n• On considère une suite géométrique $\\left(u_{n}\\right)$ de raison $q$ positive.\n\nOn sait que $u_{100}=5$ et que $u_{102}=20$.\n\n**Affirmation 2: **$u_{99}=2,5$.\n\n• ** Affirmation 3:** II est possible de trouver au moins un réel $x$ tel que $x+x=x^{2}$.\n\n• On lance deux pièces équilibrées.\n\nOn gagne si les deux pièces tombent du même côté, c'est-à-dire si elles tombent toutes les deux sur PILE ou si elles tombent toutes les deux sur FACE.\n\n**Affirmation 4 :** On a une chance sur quatre de gagner.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Premier modèle**\n\n• Effectuer une baisse de $10\\,\\%$ revient à multiplier par $1 - \\dfrac{10}{100} = \\dfrac{90}{\n100} = 0,9$.\n\nIl y aura un an plus tard en 2026 : $1000 \\times 0,9 = 900$ (singes).\n\n• \n• $u_2$ est égal au nombre de singes en 2025 + 2.\nComme $u_2 = u_1 \\times 0,9$ et que $u_1 = 900$, on a $u_2 = 900 \\times 0,9 = 810$ (singes).\n\t\t\n• On a donc d’une année $2025 + n$ à l’année suivante $2025 + n + 1$ :\n$u_{n+1} = 0,9u_n$ : cette égalité montre que la suite $(u_n)$ est une suite géométrique\nde raison 0,9 et de premier terme 1000.\n\t\t\n• Comme $0 < 0,9 < 1$, la suite $(u_n)$ est décroissante.\n\t\n\n• La suite est décroissante et chaque année 10\\,\\% de la population disparait : à terme\nla population va diminuer (de plus en plus lentement) mais sera inférieure à 1 : la\npopulation est menacée d’extinction.\n\n**Second modèle**\n\n• la population en 2026 est :\n\n$v_2 = 0,9 \\times v_1 + 150 = 0,9 \\times 1000 + 150 = 900 + 150 = 1050$ (singes).\n\n• On saisit dans la case B3 : $\\fbox{=0.9*B2+150}$.\n\n• On lit dans le tableau $v_{16} \\approx 1 417 > 1400$.\n\nLa population devrait dépasser 1400 individus en 2025 + 16 = 2041."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-2-0-2026-dv-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-2-0-2026-dv-ex2-u1",
        "exerciseId": "premiere_techno-2026-techno-2-0-2026-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On considère la fonction $f$ définie pour tout réel $x$ par $f(x) = - x^{2} + 6 x - 5$.\n\n• Calculer l'image de 0 et de 3 par la fonction $f$.\n\n• Montrer que, pour tout réel $x$, on a : $(x - 1)(5 - x) = -x^{2} + 6 x - 5$.\n\n• En déduire les antécédents de 0 par la fonction $f$.\n\n• Montrer que pour tout réel $x$, on a : $4-(x - 3)^{2} = - x^{2}+6 x - 5$.\n\n• Est-il possible de trouver un réel $x$, tel que $f(x) > 4$ ? Justifier.\n\n• Réaliser un schéma donnant l'allure la courbe de la fonction $f$ sur lequel apparaîtront les résultats des questions **1., 3. et 5.**",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_fonctions_second_troisieme_degre",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• \n• $\\bullet~$ La courbe $C$ contient le point de coordonnées (0~;~2), donc $f(2) = 0$.\n\n$\\bullet~$ La tangente $T$ contient les points (0~;~12) et (2~;~0) ; son coefficient directeur\négal au nombre dérivé $f'(2)$ est donc $\\dfrac{0 - 12}{\n2 - 0} = \\dfrac{-12}{2} = - 6$.\n\t\t\n• L’ordonnée à l’origine est égale à 12 et le coefficient directeur est égal à $- 6$,\ndonc :\n\n$M (x~;~y) \\in T$ si $y = - 6x + 12$.\n\n\t\t\n• ~\n\n[Figure]\n\n\t\n\n• \n• $f$ est une fonction polynôme dérivable pour tout réel $x$ et :\n\n$f'(x) = 3 \\times 0,5 \\times x^2 - 2 \\times 3x = 1,5x^2 - 6x = 1,5x(x - 4)$.\n\t\t\n• On établit le tableau de signes de cette fonction dérivée :\n\n[Figure]\n\n\t\n\n• $f(x) \\leqslant - 6x + 12$ sur l’intervalle [0~;~2] : géométriquement la courbe $C$ est au-dessous de la tangente $T$ (en rouge) sur l’intervalle [0~;~2]."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-2-0-2026-dv-ex3",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-2-0-2026-dv-ex3-u1",
        "exerciseId": "premiere_techno-2026-techno-2-0-2026-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un club d'escalade propose à ses $100$ adhérents deux séances par semaine : lundi, jeudi. À chacune des séances, chaque adhérent est libre de venir ou pas.\n\nLe tableau ci-dessous récapitule les choix des adhérents une semaine donnée.\n\n\\begin{tblr}{hlines,\n\tvlines,\n\tcolumns={27mm,m,c}\n\t}\n &\nPrésent le JEUDI &Absent le JEUDI & Total \n\nPrésent le LUNDI &45 & $x$ & 75 \n\nAbsent le \nLUNDI & 20 & 5 & 25 \n\nTotal & 65 & 35 & 100 \n\n\\end{tblr}\n \n[Figure]\n\n**Exemple :** le tableau montre que 45 adhérents sont venus lundi et jeudi.\n\n• Décrire par une phrase ce que représente le nombre $x$ et déterminer sa valeur.\n\n• On choisit un adhérent au hasard.\n\t\n\t\t\n• Quelle est la probabilité qu'il s'agisse d'un adhérent qui n'est venu ni le lundi ni le jeudi?\n\t\t\n• Quelle est la probabilité qu'il s'agisse d'un adhérent qui n'est venu qu'un seul jour?\n\t\t\n• On sait à présent que l'adhérent choisi est venu le lundi. Quelle est la probabilité qu'il soit également venu le jeudi?\n\t\n\n• Chacun des adhérents verse au club une cotisation annuelle de 100 euros.\n\t\n\t\t\n• En 2026, le club compte 100 adhérents.\n\nQuel est le montant total des cotisations versées au club en 2026 ?\n\t\t\n• On suppose que, de 2026 (inclus) à 2041 (inclus) le montant de la cotisation reste stable, mais que le nombre d'adhérents augmente régulièrement de 5 unités chaque année. Ainsi, en 2026, il y a 100 adhérents, en 2027, il y a 105 adhérents, en 2028, il y a 110 adhérents, en 2029, il y a 115 adhérents, etc.\n\nQuel sera le montant total des cotisations versées au club entre 2026 et 2041 ?\n\t\n*Indication *: on pourra utiliser la formule ci-dessous :\n\n\\[a+(a+ r)+(a+ 2r)+(a+ 3r)+\\cdots+(a+ nr)=\\dfrac{2 a+ nr}{2} \\times(n + 1)\\]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• \n• L’affirmation est fausse puisque la probabilité est supérieure à 1.\n\t\t\n• Il y a 15 positifs non dopés sur 20 positifs, soit une probabilité de $\\dfrac{15}{\n20} = \\dfrac{3 \\times 5}{4 \\times 5} =$\n\n$\\dfrac{3 \\times 5 \\times 5}{4 \\times 5 \\times 5} = \\dfrac{75}{100}$ : affirmation exacte.\n\t\t\n• IL y a 15 positifs non dopés et 2 négatifs et dopés : il y a donc en tout $15 + 2$\nerreurs, soit une proportion de $\\dfrac{17}{200} = \\dfrac{8,5}{100} = 8,5\\,\\%$ : affirmation exacte.\n\t\n\n• $\\bullet~$la probabilité de réussir les deux services est égale à $0,9 \\times 0,9 = 0,81$ ;\n\n$\\bullet~$la probabilité de rater les deux services est égale à $0,1 \\times 0,1 = 0,01$.\n\nConclusion : la probabilité de réussir un seul service est donc \n\n$1 - (0,81 + 0,01) = 1 - 0,82 = 0,18$ : l'affirmation est fausse."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-0-2020-ex1",
    "title": "Sujet Zéro 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Sujet Zéro",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-0-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-0-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\\setlength\\parindent{0mm}\n\n\\rhead{\\textbf{A. P{}. M. E. P{}.}}\n\\lhead{\\small Baccalauréat  Sciences et Technologies du Management et de la Gestion (STMG)}\n\\lfoot{\\small{Métropole-La Réunion}}\n\\rfoot{\\small{janvier 2020}}\n\\pagestyle{fancy}\n\\thispagestyle{empty}\n{\\Large \\decofourleft~**Baccalauréat STMG Métropole-La Réunion~e3c Sujet 0~\\decofourright\n[5pt] janvier 2020 **}\n\n**ÉPREUVE DE MATHÉMATIQUES - Séries technologiques**\n\nUne compagnie d’assurance auto propose deux types de contrat :\n\n• un contrat « Tous risques  » dont le montant annuel est de 500~€{} ;\n\n• un contrat « de base  » dont le montant annuel est de 400~€.\n\nEn consultant le fichier clients de la compagnie, on recueille les données suivantes :\n\n• 60\\,\\% des clients possèdent un véhicule récent (moins de 5 ans). Les autres clients ont un véhicule ancien ;\n\n• parmi les clients possédant un véhicule récent, 70\\,\\% ont souscrit au contrat « Tous risques  »{} ;\n\n• parmi les clients possédant un véhicule ancien, 50\\,\\% ont souscrit au contrat « Tous risques  ».\n\nOn considère un client choisi au hasard.\n\nD’une manière générale, la probabilité d’un évènement $A$\n est notée $P(A)$ et son évènement contraire est noté $\\overline{A}$.\n\nOn note les évènements suivants :\n\n• $R$ : « le client possède un véhicule récent  »{} ;\n\n• $T$ : « le client a souscrit au contrat « Tous risques  ».\n \n \nOn note $X$  la variable aléatoire qui donne le montant du contrat souscrit par un client.\n\n• Recopier et compléter l’arbre pondéré de probabilité traduisant les données de l’exercice.\n\n• Calculer la probabilité qu’un client pris au hasard possède un véhicule récent et ait souscrit au contrat « Tous risques  », c’est-à-dire calculer $P(R \\cap T)$.\n\n• Montrer que $P(T)=0,62$.\n\n• La variable aléatoire $X$ ne prend que deux valeurs $a$  et $b$.\n\nDéterminer ces deux valeurs, les probabilités $P(X=a)$\n et $P(X=b)$, puis l’espérance de $X$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_arbre_pondere",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-1092-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-1092-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-1092-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "« En 2017, les français ont en moyenne produit $513$ kg de déchets ménagers par habitant. »  ()ource site internet planetescope . \n\nEn 2017, le maire d'une commune obtient 530 kg de déchets ménagers en moyenne par habitant.\n\n L'objectif du maire est de réduire la production de déchets de 1,7\\,\\% par an pendant 5 ans, en espérant atteindre la moyenne nationale de 2017.\n\nOn modélise la situation par la suite $(d(n))$ où $d(n)$ représente pour tout entier naturel $n$ la quantité en kg de déchets ménagers moyenne produite par habitant de cette ville durant l'année $2017 + n$. \n\n• Justifier que $d(0) = 530$ et que pour tout entier naturel $n$ on a : $d(n + 1) = 0,983 d(n)$ \n\n• Le tableur nous donne les premières valeurs de la suite et permet de les représenter graphiquement: \n\n\\parbox{0.3\\linewidth}{X|}}\n&A&B\n \n1&$n$&$d(n)$\n \n2&0&530\n \n3&1&\n \n4&2&\n \n5&3&\n \n6&4&\n \n7&5&\n \n\n}\n\\parbox{0.6\\linewidth}{\n\n[Figure]\n\n}\n\n\t\n\t\t\n• Quelle formule destinée à être recopiée vers le bas, peut-on saisir dans la cellule B3 pour obtenir les valeurs de la suite $d$ ? \n\t\t\n• Quelle devrait être à ce rythme-là, la production en kilogramme de déchets ménagers par habitant dans cette ville en 2019 ? \n\t\t\nLa campagne de sensibilisation du maire a-t-il permis au maire d'atteindre son objectif ? \n\t\n\n• Le maire souhaite maintenant atteindre la moyenne européenne de 2017 qui était de $487$ kg de déchets ménagers par habitant. \n\t\n\t\t\n• Recopier et compléter l'algorithme ci-dessous permettant d'obtenir l'année à partir de laquelle l'objectif du maire sera atteint. \n\n1&$n=0$\n\n2&$d=530$\n\n3&while $d > .\\ldots$\n\n4&$n = \\ldots$\n\n5&$d = \\ldots$\n\n6&return$(n)$\n \n\n\t\t\n• En quelle année l'objectif du maire est-il atteint ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-1092-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-1092-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-1092-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "\\parbox{0.5\\linewidth}{Durant une balade en forêt, un enfant se fabrique un arc et des flèches. Il s'intéresse à la trajectoire d'une de ses flèches. \n\nL'enfant décide de tirer sa flèche par dessus un hangar désaffecté. La trajectoire est une portion de la courbe représentative de la fonction $f$ située dans le quart de plan rapporté au repère \n\n(O, I, J) ci-contre et définie pour tout réel $\nx$ , par $f(x) = -0,2(x - 5)^2 + 6,5$. \n\nUne unité graphique correspond à 1 mètre dans la réalité.}\n\n\\parbox{0.45\\linewidth}{\n\n[Figure]\n}\n\n• \n• De quelle hauteur, en mètre, la flèche est-elle tirée ? Justifier la réponse. \n\t\t\n• Quelle hauteur maximale, en mètre, atteint-elle ? Justifier la réponse. \n\t\n\n• On s'intéresse au pan du toit représenté par le segment [AB], où A(10 ; 2) et B(6 ; 5,6) dans le repère (O, I, J). \n\nDémontrer qu'une équation de la droite (AB) est $y = - 0,9x + 11$. \n\nOn appelle $g$ la fonction affine définie sur $\\R$ par $g(x) = - 0,9x + 11$. \n\n• Démontrer que pour tout réel $x$, \\:$f(x) - g(x) = - 0,2(x - 5)(x - 9,5)$. \n\n• Quelles sont les coordonnées exactes du point d'impact sur le toit ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_fonctions_second_troisieme_degre",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-1092-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-1092-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-1092-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une usine d'horlogerie fabrique une série de montres. Au cours de la fabrication, il apparaît deux types de défauts, le défaut mécanique A et le défaut esthétique B. \n\nSur un lot de $200$ montres, 2\\,\\% des montres fabriquées présentent le défaut A, 10\\,\\% le défaut B et $178$ montres ne présentent aucun des deux défauts.\n\n• \n• Combien de montres fabriquées présentent le défaut A ? \n\t\t\n• Combien de montres fabriquées présentent le défaut B ? \n\t\t\n• Recopier et compléter sur votre copie le tableau croisé des effectifs suivant: \n\nX|}c|}\nNombre de montres&Présentant le défaut A&Ne présentant pas le défaut A&  Total\n \nPrésentant le défaut B&&&\n \nNe présentant pas le défaut B&&&\n \nTotal&&&200\n \n\n\t\n\n• \n• Quelle est la fréquence $f$ des montres présentant les deux défauts ? \n\t\t\n• Parmi les montres présentant le défaut B, quel est le pourcentage de celles présentant le défaut A ? \n\t\t\n• Le directeur de l'usine affirme: « Il y a plus de 9\\,\\% des montres qui ne présentent aucun des deux défauts  ». A-t-il raison ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-118-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-118-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-118-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un restaurateur a produit 2500~kg de déchets non recyclables en 2017 et 2350~kg en 2018.\n\n• Déterminer le pourcentage de réduction de la masse de déchets non recyclables entre 2017 et 2018.\n\n• À partir de 2018, le restaurateur prévoit, chaque année, de réduire de 5\\,\\% la masse de déchets non recyclables.\n\nPour tout entier naturel $n$, on modélise la masse, exprimée en kg, de déchets non\nrecyclables pour l'année $2018 + n$ à l'aide d'une suite notée $\\left(D_n\\right)$.\n\nAinsi $D_0 = 2350$.\n\t\n\t\t\n• Calculer $D_1$ puis $D_2$.\n\t\t\n• On admet que la suite $\\left(D_n\\right)$ est géométrique. Donner sa raison.\n\t\n\n• On admet que, pour tout entier naturel $n$,\\: $D_n = 2350 \\times  0,95^n$.\n\nDéterminer la masse de déchets non recyclables en 2025. On donnera le résultat arrondi en kg.\n\n• Recopier et compléter l'algorithme suivant pour qu'à la fin de son exécution la variable $D$ contienne le terme de rang 15 de la suite $\\left(D_n\\right)$.\n\n$D = 2350$\n\nfor $n$ in range(15):\n\n $D =  \\ldots$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-118-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-118-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-118-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une entreprise produit mensuellement entre 200 et 3000 panneaux solaires.\nOn modélise le résultat de l'entreprise réalisé sur la vente de $x$ centaines de panneaux solaires par la fonction $f$ définie sur l'intervalle [2~;~30] par : \n\n\\[f(x) = - 2x^2+ 90x - 400.\\]\n\n• On admet que, pour tout $x$ de l'intervalle [2~;~30], on a $f(x) = - 2(x - 40)(x - 5)$.\n \nDonner le tableau de signes de la fonction $f$ sur l'intervalle [2~;~30].\n\n• À partir de quel volume de production de panneaux solaires le résultat réalisé par l'entreprise est positif ?\n\n• On note $f'$ la fonction dérivée de la fonction $f$ sur l'intervalle [2~;~30] Donner l'expression de $f'(x)$ en fonction de $x$.\n\n• Donner le tableau de variations de la fonction $f$ sur l'intervalle [2~;~30].\n\n• Déterminer la valeur du bénéfice maximal et le volume de production correspondant.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-118-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-118-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-118-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Le gérant d'un restaurant développe une nouvelle formule de restauration rapide le midi. Il propose un menu comprenant un plat et un dessert. Les clients ont le choix entre deux plats (viande ou poisson) et trois desserts (pâtisserie, laitage ou fruit). \n\nIl teste sa formule pendant un mois et étudie toutes les commandes pour mieux connaître les souhaits de sa clientèle. \n\n\\setlength\\parindent{8mm}\n\n• Parmi les $600$ commandes faites au cours de ce mois, 72\\,\\% comprenaient un plat de viande. \n\n• 4$5\\,\\%$ des clients ont pris une pâtisserie et, parmi eux, $44$ avaient choisi le plat de poisson. \n\n• Parmi les $138$ commandes comprenant un fruit comme dessert, $73$ comprenaient le plat de poisson. \n\n\\setlength\\parindent{0mm}\n\n• Recopier et compléter le tableau suivant qui récapitule les résultats de l'enquête. \n\nX|}}\n\t\t&Pâtisserie\t&Laitage&Fruit\t&Total\n \nViande\t&\t\t\t&\t\t&\t\t&\n \nPoisson\t&44\t\t\t&\t\t&73\t\t&\n \nTotal\t&\t\t\t&\t\t&\t\t&600\n \n\nOn choisit une commande au hasard parmi celles faites pendant le mois de l'enquête. \n\nOn note: \n\n\\setlength\\parindent{8mm}\n\n• $A$ : l'évènement « La commande comprend du poisson »\n\n• $B$ : l'évènement « La commande comprend une pâtisserie  » \n\n\\setlength\\parindent{0mm}\n\n• Calculer la probabilité de l'évènement $A$. \n\n• Calculer la probabilité de l'évènement $B$. \n\n• Calculer la probabilité, arrondie à $10^{-2}$, que la commande comprenne à la fois du poisson et une pâtisserie. \n\n• Calculer la probabilité, arrondie à $10^{-2}$, que la commande comprenne de la viande sachant qu'il comprend une pâtisserie.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-124-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-124-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-124-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "En 2019, le chiffre d'affaires d'un restaurant gastronomique était de 300000~€.\n\nOn modélise le chiffre d'affaires de ce restaurant (exprimé en milliers d'euros) pendant l'année $2019 +n$ par le $n$-ième terme, $u_n$ de la suite $\\left(u_n\\right)$ définie par :\n\n\\[u_0 =300 \\quad \\text{et}\\quad u_{n+1} = 1,2 \\times  u_n - 50.\\]\n\n• Montrer que, selon ce modèle, le chiffre d'affaires du restaurant sera de 310000~€{} en 2020.\n\n• Calculer $u_2$ et interpréter le résultat obtenu.\n\n• Faire une conjecture sur le sens de variations de la suite $\\left(u_n\\right)$. Expliquer la démarche.\n\n• Montrer que la suite $\\left(u_n\\right)$ n'est ni arithmétique, ni géométrique.\n\n• ~\n\n \\parbox{0.7\\linewidth}{Si on exécute l'algorithme ci-contre, à la fin de l'algorithme, $k$ a pour valeur 9.\n\nComment peut-on interpréter ce résultat ?}\n\\parbox{0.25\\linewidth}{\n$u =300$\n\n$k = 0$\n\nwhile $u < 500 :$\n\n$u=1,2*u - 50$\n\n$k = k + 1$\n \n}",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-124-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-124-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-124-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Soit $f$ la fonction définie sur $\\R$ par:\n\n\\[f(x)= -2x^2 + 6x + 8.\\]\n\n• Montrer que : $f(x) = - 2(x + 1)(x - 4)$. \n\n• Résoudre l'équation $f(x) =0$.\n\n• Faire un schéma à main levée de l'allure de la courbe représentative de dans un repère orthonormé.\n\n• Expliquer pourquoi le maximum de la fonction $f$ est atteint lorsque $x = 1,5$. \n\n• Dresser le tableau de variation de la fonction $f$ sur l'intervalle $[-1~;~ 4]$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-124-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-124-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-124-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un hôtel propos~ trois formules d'hébergement:\n\n\\setlength\\parindent{0.8cm}\n\n• nuit avec petit-déjeuner\n\n• demi-pension\n\n• pension complète\n\n\\setlength\\parindent{0cm}\n\nla directrice de l'hôtel s'intéresse aux durées des séjours de ses clients pendant l'année 2019 et les classe en deux catégories:\n\n\\setlength\\parindent{0.8cm}\n\n• séjour d'une semaine ou moins\n\n• séjour de plus d'une semaine\n\n\\setlength\\parindent{0cm}\n\nVoici quelques-unes des informations dont elle dispose:\n\n\\setlength\\parindent{0.8cm}\n\n• 5000 clients ont fréquenté l'hôtel en 2019.\n\n• 3100 clients ont séjourné une semaine ou moins. $750$ clients ont séjourné en pension complète.\n\n• 3500 clients ont choisi la demi-pension et. parmi ceux-ci, 1050 sont restés plus d'une semaine.\n\n• 420 clients ont séjourné en pension complète pendant plus d'une semaine.\n\n\\setlength\\parindent{0cm}\n\n• Combien de clients ont séjourné plus d'une semaine à l'hôtel ?\n\n• Recopier sur la copie et compléter le tableau ci-dessous. On ne demande pas le détail des calculs.\n\nX|}}\nSéjours &Nuit avec petit-déjeuner&Demi-pension&Pension complète&Total\n \nUne semaine ou moins&&&&\n \nPlus d'une semaine&&&&\n \nTotal&&&&5000\n \n\n• Quel pourcentage de clients a séjourné plus d'une semaine ?\n\n• Parmi les clients qui ont séjourné une semaine ou moins, quelle est la proportion de ceux qui ont choisi la demi-pension ? \n\nArrondir à l'unité de pourcentage.\n\n• On interroge au hasard un des clients de l'hôtel en 2019.\n\nQuelle est la probabilité qu'il ait séjourné à l'hôtel en pension complète sachant qu'il est resté plus d'une semaine ? \n\nArrondir au centième.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-125-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-125-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-125-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un architecte souhaite dessiner la vitrine d'une bijouterie. Cette vitrine, représentée sur le schéma ci-dessous par le rectangle ABCD, mesure 5 mètres de longueur et 3 mètres de hauteur. Elle sera constituée de deux matières, du verre transparent représenté en blanc sur le schéma et du verre teinté représenté en gris.\n\nLes points de fixation E, F{}, G et H du verre teinté forment le parallélogramme EFGH.\n\n[Figure]\n\nOn note $x$ un nombre appartenant à l'intervalle [0~;~3].\n\nLes longueurs, exprimées en mètre, AH, DG, CF et BE sont égales à $x$.\n\n• \n• Calculer l'aire, exprimée en m$^2$, du rectangle ABCD. \n\t\t\n• Exprimer les longueur DH et AE en fonction de $x$.\n\t\n\n• On admet que l'aire du triangle AEH est donnée par $\\dfrac{x(5-x)}{2}$.\n\t\n\t\t\n• Déterminer l'expression de l'aire du triangle BEF.\n\t\t\n• Montrer que l'aire du quadrilatère EFGH est donnée par:\n\n\\[f(x)= 2x^2 - 8x + 15.\\]\n\n\t\n\n• On admet que la parabole qui représente graphiquement la fonction $f$ dans un repère orthogonal a pour sommet le point d'abscisse $2$.\n\nEn déduire le tableau de variations de la fonction $f$ sur l'intervalle [0~;~3].",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-125-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-125-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-125-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un motif est créé afin d'orner une vitrine. Celui-ci est construit à partir d'un pentagone régulier ABCDE de centre O représenté en annexe 1.\n\n\r\n\n• Placer les points C, D, E sur l'annexe 1 à rendre avec la copie.\r\n• Les points F, G, H, I et J sont obtenus par symétries respectives du point O par rapport aux points A, B, C, D et E.\n\rConstruire les points H, I, J sur l'annexe 1 à rendre avec la copie.\r\n• Les points K, L, M, N et P sont les milieux respectifs de [AF], [BG], [CH], [EI] et [FJ].\n\rOn dessine ensuite les cinq cercles de centre K, L, M, N et P de rayon AK et enfin une\rpartie de chacun des cinq cercles de centre A, B, C, D et E de rayon OA.\n\rPlacer les points M, N et P et tracer les segments [AO], [BO], [CO], [DO] et [EO] sur la\rfigure en annexe 1 à rendre avec la copie.\r\n• Déterminer la mesure en degrés de l'angle $\\widehat{\\text{AOB}}$ en expliquant la réponse.\r\n• Calculer la mesure en degrés de l'angle $\\widehat{\\text{AOB}}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-125-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-125-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-125-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "En 2018 et 2019, une galerie a recensé le nombre de tableaux et sculptures exposés pour\rchacune de ces deux années. Chaque œuvre, tableau ou sculpture, est recensée à l'aide d'un\rformulaire de renseignements fourni avant son exposition par son créateur.\n\rOn choisit au hasard un formulaire de renseignements parmi ceux des années 2018 et 2019.\n\rOn note:\n\r$\\bullet~~$ $T$ l'évènement : « Le formulaire prélevé correspond à un tableau  ».\n\r$\\bullet~~$ $H$ l'évènement: « Le formulaire prélevé correspond à une oeuvre de 2018 ».\n\rSelon les données recensées, on sait que:\n\n• L'effectif total des oeuvres est de 3000, dont ±np{1530} sont des tableaux;\r\n• 74\\,\\% des oeuvres sont des oeuvres présentées en 2019 ;\r\n• Parmi les oeuvres de 2018, $351$ sont des tableaux.\n\n\r\n\n• Justifier que le nombre de formulaires correspondant à des oeuvres de 2019 est égal à\r2220.\r\n• Compléter le tableau en annexe 2 à rendre avec la copie.\r\n• Dans les questions suivantes, les résultats seront arrondis au millième.\r\t\n\t\t\n• Calculer la probabilité de l'évènement $T$.\r\t\t\n• Décrire par une phrase l'évènement $T \\cap H$ puis calculer la probabilité de cet\révènement.\n \t\r\n• Calculer la probabilité que le formulaire choisi corresponde à un tableau sachant qu'il est daté de l'année 2019.\n\n\\begin {center}\n**\\large Annexe 1**\n\n[Figure]\n\n\r**\\large Annexe 2**\n\nX|}}\r&Œuvres de 2018 &Œuvres de 201|9& Total\n \rTableaux \t\t&351&\t\t\t&1530\n \rSculptures\t\t&\t&\t\t\t&\n \rTotal \t\t\t&\t&2220\t& 3000",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-166-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-166-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-166-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une entreprise fabrique des lampes solaires. Elle ne peut pas produire plus de 5000 lampes par mois.\n\nLe résultat qu'elle peut réaliser en un mois, exprimé en centaines d'euros, est modélisé par une fonction $b$ dont la représentation graphique est donnée ci-dessous. Si ce résultat est positif, on l'appelle bénéfice. \n\nL'axe des abscisses indique le nombre de lampes produites et vendues exprimé en centaines.\n\n[Figure]\n\nEn utilisant le graphique:\n\n• Lire $b(10)$ et interpréter ce résultat dans le contexte de l'exercice .\n\n• Déterminer avec la précision que la lecture graphique permet, le bénéfice maximal que peut réaliser l'entreprise et les quantités de lampes à fabriquer correspondantes.\n\n• La fonction $b$ définie sur l'intervalle $[0~;~+ \\infty[$ est définie par l'expression suivante : $b(x)= -3x^2 +160x - 1600$.\n\t\n\t\t\n• Montrer que $b(x) = (x - 40)(-3x + 40)$. \n\t\t\n• Résoudre l'équation $b(x) = 0$.\n\t\t\n• Donner la valeur exacte du maximum de la fonction $b$ ,et en quel nombre il est atteint.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-166-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-166-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-166-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On souhaite réaliser une frise sur un tissu à partir d'un motif élémentaire A assemblant un demi-cercle de rayon $R$ et la moitié d'un hexagone régulier inscrit dans un cercle de même rayon Le motif élémentaire A est représenté ci-dessous:\n\n[Figure]\n\n• Le contour du motif A dans la frise sera brodé, Déterminer le périmètre de ce motif A sachant que le rayon du cercle est égal à 4 cm.\n\n• L'intérieur du motif A de la frise sera peint.\n\t\n\t\t\n• Calculer la hauteur OM du triangle  constituant le demi-hexagone.\n\t\t\n• Déterminer l'aire de ce motif A.\n\t\n\n• À partir de ce motif élémentaire A, construire sur la feuille annexe à rendre avec la copie un second motif par symétrie centrale de centre M.\n\n• La frise est obtenue par translation de vecteur \n$\\vect{\\text{EH}}$ à partir de ces deux motifs (A et son symétrique).\n\nConstruire sur la frise en annexe le prochain motif élémentaire A.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_fonctions_second_troisieme_degre",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-166-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-166-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-166-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un restaurant propose dans son menu trois formules:\n\n• formule A : entrée + plat\n\n• Formule B : plat + dessert\n\n• Formule C : entrée + plat + dessert\n\nOn note le choix des clients venus pour déjeuner à midi (ensemble noté $M$) ou pour diner le soir (ensemble noté $S$). les effectifs sont répertoriés dans le tableau ci-dessous.\n\nX|}}\n\t\t\t&Formule $A$&Formule $A$&Formule $A$&Total\n \nDéjeuner $M$&27\t\t\t&31\t\t\t&\t\t\t&75\n \nDîner $S$\t&12\t\t\t&20\t\t\t&53\t\t\t&85\n \nTotal\t\t&39\t\t\t&51\t\t\t&70\t\t\t&160\n \n\n• Quel effectif doit-on écrire dans la case vide du tableau ?\n\n• \n• Calculer la fréquence en.pourcentage des clients ayant choisi la formule A parmi ceux qui sont venus déjeuner le midi.\n\t\t\n• Montrer que la fréquence en pourcentage-de clients venus diner le soir parmi ceux qui ont choisi la formule $B$ est au dixième près égale à $39,2\\,\\%$.\n \t\n\n• Calculer la fréquence en pourcentage des clients ayant déjeuné le midi dans ce restaurant.\n\n• Le patron du restaurant déclare : « J'ai une carte des desserts très attractive car plus des trois quarts des clients choisissent une formule avec dessert.  ».\n\nA-t-il raison ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Le comité  d'entreprise d'une société française souhaite organiser un week-end à Rome. Une enquête est faite auprès des 1200~employés de cette société afin de connaître leur choix en matière de moyen de transport.\n\nLes moyens de transport proposés sont le train, l'avion ou l'autocar.\n\nLes résultats de l'enquête sont répertoriés dans le tableau ci-dessous : .\n\nX|}}\\cline{2-5}\n\\multicolumn{1}{c|}{~}\t&Train\t&Avion\t&Autocar&Total\n \nFemmes\t\t\t\t\t&468\t&196\t&56\t\t&720\n \nHommes\t\t\t\t\t&150\t&266\t&64\t\t&480\n \nTotal\t\t\t\t\t&618\t&462\t&120\t&1200\n \n\nOn note :\n$F$ l'évènement : « l'employé interrogé est une femme  »{}; \n\n$T$ l'évènement : « l'employé interrogé choisit le train  ».\n\nDam tout l'exercice, on donnera les résultats sous forme décimale. \n\n• Calculer les probabilités $p(F)$ et $p(T)$.\n\n• Déterminer la probabilité que l'employé interrogé ne choisisse pas le train. \n\n• Expliquer ce que représente l'évènement $F \\cap T$ puis calculer sa\nprobabilité.\n\n• L'employé interrogé a choisi le train. Calculer la probabilité que cet employé soit une femme. \n\nOn arrondira le résultat au millième. \n\n• Calculer $p_F(T)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un agriculteur vend des cartons de pots de miel.\n\n Le coût, en euro, de production de $n$ cartons, $n \\leqslant 120$, est modélisé par le nombre $C(n)$, où $C$ est la fonction définie sur [0~;~120] par \n \n \\[C(x) = 0,25x^2 +500.\\]\n\n• Calculer le coût de fabrication de 40 cartons.\n\n• On considère le bénéfice, en euro. réalisé après la production et la vente de $n$\ncartons. On admet qu'il est modélisé par le nombre $B(n)$, où $B$ est la fonction définie sur [0~;~120] par : \n\n\\[B(x) = - 0,25x^2 + 30x - 500.\\]\n\nMontrer que pour tout $x$ appartenant à [0~;~120], $B(x) = -0.2 5(x - 20) (x - 100)$. \n\n• Déterminer le tableau de signes de $B(x)$ sur [0~;~120].\n\n• Combien de cartons doit produire et vendre l'apiculteur pour réaliser un bénéfice ?\n\n• Déterminer le nombre de cartons à produire et à vendre pour que le bénéfice soit\nmaximal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-170-janvier-2020-2-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Deux amis A et B débutent dans deux entreprises différentes. Au 1\\up{er} janvier de l'année 2019, A et B  ont tous les deux un salaire mensuel de 1500~€.\n\nLe montant du salaire mensuel de A augmente chaque année au 1\\up{er} janvier de 2,5\\,\\%.\n\nSon montant en euro, l'année $2019 + n$ est modélisé par le terme de rang $n$ d'une suite \n$\\left(a_n\\right)$ de premier terme $a_0 = 1500$.\n\nLe montant du salaire mensuel de B augmente chaque année au 1\\up{er} janvier de 35~€.\n\nSon montant en euro, l'année $2019 + n$, est modélisé par le terme de rang $n$ de la suite arithmétique $\\left(b_n\\right)$ de raison 35 et de premier terme $b_0 = 1500$.\n\n• Calculer le salaire mensuel de A en 2020 puis en 2021.\n\n• Justifier que pour tout $n$,\\: $a_{n+1} =  1,025a_n$, et en déduire la nature de la suite $\\left(a_n\\right)$.\n\n\\parbox{0.65\\linewidth}{\n\n• On considère l'algorithme, écrit en Python, ci-contre. Donner le contenu de la variable $n$ après exécution de l'algorithme et interpréter le résultat dans le contexte de l'exercice.} \n\\parbox{0.3\\linewidth}{\n\n$n = 0$\n\n$a = 1500$\n\nwhile $a < 1650$\n\n$n = n +1$\n\n$a = 1,025*a$\n \n\n}",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-170-janvier-2020-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-170-janvier-2020-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-170-janvier-2020-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Le comité  d'entreprise d'une société française souhaite organiser un week-end à Rome. Une enquête est faite auprès des 1200~employés de cette société afin de connaître leur choix en matière de moyen de transport.\n\nLes moyens de transport proposés sont le train, l'avion ou l'autocar.\n\nLes résultats de l'enquête sont répertoriés dans le tableau ci-dessous : .\n\nX|}}\\cline{2-5}\n\\multicolumn{1}{c|}{~}\t&Train\t&Avion\t&Autocar&Total\n \nFemmes\t\t\t\t\t&468\t&196\t&56\t\t&720\n \nHommes\t\t\t\t\t&150\t&266\t&64\t\t&480\n \nTotal\t\t\t\t\t&618\t&462\t&120\t&1200\n \n\nOn note :\n$F$ l'évènement : « l'employé interrogé est une femme  »{}; \n\n$T$ l'évènement : « l'employé interrogé choisit le train  ».\n\nDam tout l'exercice, on donnera les résultats sous forme décimale. \n\n• Calculer les probabilités $p(F)$ et $p(T)$.\n\n• Déterminer la probabilité que l'employé interrogé ne choisisse pas le train. \n\n• Expliquer ce que représente l'évènement $F \\cap T$ puis calculer sa\nprobabilité.\n\n• L'employé interrogé a choisi le train. Calculer la probabilité que cet employé soit une femme. \n\nOn arrondira le résultat au millième. \n\n• Calculer $p_F(T)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-170-janvier-2020-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-170-janvier-2020-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-170-janvier-2020-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un agriculteur vend des cartons de pots de miel.\n\n Le coût, en euro, de production de $n$ cartons, $n \\leqslant 120$, est modélisé par le nombre $C(n)$, où $C$ est la fonction définie sur [0~;~120] par \n \n \\[C(x) = 0,25x^2 +500.\\]\n\n• Calculer le coût de fabrication de 40 cartons.\n\n• On considère le bénéfice, en euro. réalisé après la production et la vente de $n$\ncartons. On admet qu'il est modélisé par le nombre $B(n)$, où $B$ est la fonction définie sur [0~;~120] par : \n\n\\[B(x) = - 0,25x^2 + 30x - 500.\\]\n\nMontrer que pour tout $x$ appartenant à [0~;~120], $B(x) = -0.2 5(x - 20) (x - 100)$. \n\n• Déterminer le tableau de signes de $B(x)$ sur [0~;~120].\n\n• Combien de cartons doit produire et vendre l'apiculteur pour réaliser un bénéfice ?\n\n• Déterminer le nombre de cartons à produire et à vendre pour que le bénéfice soit\nmaximal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-170-janvier-2020-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-170-janvier-2020-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-170-janvier-2020-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Deux amis A et B débutent dans deux entreprises différentes. Au 1\\up{er} janvier de l'année 2019, A et B  ont tous les deux un salaire mensuel de 1500~€.\n\nLe montant du salaire mensuel de A augmente chaque année au 1\\up{er} janvier de 2,5\\,\\%.\n\nSon montant en euro, l'année $2019 + n$ est modélisé par le terme de rang $n$ d'une suite \n$\\left(a_n\\right)$ de premier terme $a_0 = 1500$.\n\nLe montant du salaire mensuel de B augmente chaque année au 1\\up{er} janvier de 35~€.\n\nSon montant en euro, l'année $2019 + n$, est modélisé par le terme de rang $n$ de la suite arithmétique $\\left(b_n\\right)$ de raison 35 et de premier terme $b_0 = 1500$.\n\n• Calculer le salaire mensuel de A en 2020 puis en 2021.\n\n• Justifier que pour tout $n$,\\: $a_{n+1} =  1,025a_n$, et en déduire la nature de la suite $\\left(a_n\\right)$.\n\n\\parbox{0.65\\linewidth}{\n\n• On considère l'algorithme, écrit en Python, ci-contre. Donner le contenu de la variable $n$ après exécution de l'algorithme et interpréter le résultat dans le contexte de l'exercice.} \n\\parbox{0.3\\linewidth}{\n\n$n = 0$\n\n$a = 1500$\n\nwhile $a < 1650$\n\n$n = n +1$\n\n$a = 1,025*a$\n \n\n}",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-217-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-217-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-217-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "**PARTIE 1** \n\n**AUTOMATISMES (5 points)\\quad  Sans calculatrice\\quad  Durée: 20 minutes **\n\nDans cet exercice, il n'est pas demandé de justification. Répondre à chaque énoncé dans la colonne de droite du tableau.\n\n\\renewcommand{\\arraystretch}{1.5}\n|p{0.8cm}|p{2cm}|m{2.75cm}|}\n\\shortstack{\\footnotesize Question\\rule{0pt}{10pt}\n \\no}&\\multicolumn{3}{c|}{Énoncé}&  Réponse\\,\n \n\n1& \\multicolumn{3}{l|}{\\parbox[t]{10cm}{Un sac contient 11 jetons rouges, 3 jetons bleus et 6 jetons verts.\\newline\nDéterminer, en pourcentage, la proportion de jetons verts dans le sac.\\rule[-5pt]{0pt}{0pt}}}&\n \n  \n2&\\multicolumn{3}{l|}{Donner le résultat sous forme simplifiée de $\\dfrac{3\\rule{0pt}{10pt}}{2\\rule[-5pt]{0pt}{0pt}} - 2 \\times \\dfrac{1}{3}$.} &\n \n\n3& \\multicolumn{3}{l|}{Développer et réduire $3x(x - 1) + (x + 2)^2$.\\rule[-10pt]{0pt}{30pt}}&\n \n\n4&\\multicolumn{3}{l|}{\\parbox[t]{10cm}{$f$ est la fonction définie par $f(x) = 2 x^2 + 3x - 5$.\\newline\nCalculer l'image de $-1$ par $f$.\\rule[-5pt]{0pt}{0pt}}}&\n \n\n5&\\multicolumn{3}{l|}{Donner la forme factorisée de $(2x - 3)(x + 2) - 5(x + 2)$.\\rule[-10pt]{0pt}{30pt}} &\n \n\n6&\\multicolumn{3}{l|}{\\parbox[t]{10cm}{La surface $S$ d'une sphère de rayon $R$ est donnée par la formule\\newline $S = 4\\pi \\times R^2$.  Exprimer $R$ en fonction de $S$.\\rule[-5pt]{0pt}{0pt}}}&\n \n7&\\multicolumn{3}{l|}{\\parbox[t]{10cm}{Calculer, en cm$^3$, le volume $V$ d'un cylindre de rayon \\newline $R = 0,4 $cm et de hauteur $h = 5$ cm en prenant pour $\\pi$ la valeur 3. \n\\newline On rappelle que $V = \\pi \\times R^2\\times h$.\\rule[-5pt]{0pt}{0pt}}}&\n \n\n8&\\multicolumn{3}{l|}{\\parbox[t]{10cm}{Déterminer l'équation réduite de la droite $(D)$ passant par\\newline  les points A(2~;~4) et B(6~;~6).\\rule[-5pt]{0pt}{0pt}}}&\n \n \n& \\multirow{3}{5.6cm}{\n\n[Figure]\n} & \\multicolumn{3}{c|}{\\parbox[t]{6.5cm}{ Résoudre graphiquement avec la précision \\strut \\newline permise par le graphique: \\newline ~}} \n \n\\cline{3-5}\n& &    9 &  $f(x)=0$ \\rule[-30pt]{0pt}{60pt} & \n\n\\cline{3-5}\n& &    10 &    $f(x)=g(x)$ \\rule[-30pt]{0pt}{60pt} & \n\n**Épreuve de MATHÉMATIQUES - Séries technologiques - Classe de première**\n\n \n\nPARTIE II \n\n**Calculatrice autorisée selon la réglementation en vigueur** \n\n**Cette partie est composée de trois exercices indépendants**",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_auto_proportions_evolutions",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-217-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-217-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-217-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "En 2016, la production de voitures électriques d'un grand groupe a été de 53000 véhicules sur un de ses sites. Par rapport à 2016, le nombre de véhicules électriques produits sur le site en 2017 a augmenté de 5\\,\\%. La direction décide de maintenir chaque année cette progression de 5\\,\\% par rapport à la production de l'année précédente. \n\n• Déterminer le nombre de véhicules produits au cours de l'année 2017. \n\nOn modélise le nombre de véhicules électriques produits sur le site, au cours de l'année $2016 + n$, par une suite $\\left(v_n\\right)$. \n\n• Exprimer $v_{n+1}$ en fonction de $v_n$ . Quelle est la nature de la suite $\\left(v_n\\right)$ ? \n\n• On souhaite déterminer l'année au cours de laquelle la production de véhicules électriques aura doublé par rapport à la production de 2016. \n\nOn considère le programme ci-dessous écrit en langage Python: \n\n1 &$v = 53000$\n\n2& $a = 2016$ \n\n3& while $v < \\ldots$\n\n4& $v = \\ldots$\n\n5& $a = a+1$\n \n6& print(\\ldots \\ldots)\n \n\n\t\n\t\t\n• Recopier et compléter les lignes 3, 4 et 6 de ce programme afin qu'il réponde au problème. \n\t\t\n• Apporter une réponse au problème posé à l'aide de votre calculatrice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-217-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-217-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-217-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans le cadre d'un projet expérimental, des lycéens ont fabriqué une fusée de feu d'artifice qui est lancée à partir d'une plateforme située à $8$~m de hauteur. \n\nLa hauteur de la fusée (en mètre) atteinte en fonction du temps $t$ (en dixième de seconde) est modélisée par la fonction $f$ définie par: \n\n\\[f(t) = - 0,5 t^2 + 10t + 8 \\quad \\text{pour}\\: t \\in [0~;~20]. \\]\n\n• Calculer $f(10)$. Interpréter le résultat dans le contexte de l'exercice. \n\n• L'explosion de la fusée ne peut être déclenchée qu'à une hauteur minimum de $40$ mètres. Les lycéens cherchent le temps de vol à programmer avant l'explosion. \n\nOn note $g$ la fonction définie sur [0~;~20] par \n\n\\[g(t) = -0,5 t^2 + 10t - 32.\\]\n\n\t\n\t\t\n• Vérifier que $g(t) = - 0,5(t - 4)(t - 16)$. \n\t\t\n• Montrer que le problème revient à résoudre l'inéquation $g(t) \\geqslant 0$. \n\t\t\n• Résoudre l'inéquation et répondre au problème.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-217-janvier-2020-ex4",
    "title": "Banque E3C 2020 (Janvier) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 4,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-217-janvier-2020-ex4-u1",
        "exerciseId": "premiere_techno-2020-e3c-217-janvier-2020-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Un fabricant d'ampoules possède deux machines notées A et B. La machine A fournit 65\\,\\% de la production et la machine B fournit le reste. Certaines ampoules présentent un défaut de fabrication: \n\n• À la sortie de la machine A, 8\\,\\% des ampoules présentent un défaut ; \n\n• À la sortie de la machine B, 4\\,\\% des ampoules présentent un défaut. \n\nLa production quotidienne du fabricant est de 15000~ampoules par jour. \n\n• Combien d'ampoules proviennent de chacune des machines ? \n\n• Recopier puis compléter le tableau croisé des effectifs: \n\nX|}}\n\\diagbox{Machine}{Défaut}&  A   &B &Total\n \nAvec défaut& 780&&\n \nSans défaut&&&\n \nTotal&&& 15000\n \n\n \n\n• Calculer la fréquence en pourcentage des ampoules ayant un défaut. \n\n• On définit les évènements suivants : \n\n\\begin{description}\n\n• $A$ : « l'ampoule provient de la machine A  » ;\n\n• $D$ : « l'ampoule présente un défaut  ».\n\\end{description}\n\nDéterminer $P(A \\cap D)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-218-janvier-2020-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-218-janvier-2020-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-218-janvier-2020-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On s'intéresse à la population d'une ville et on étudie plusieurs modèles d'évolution de cette population. En 2018, la population de la ville était de 15000 habitants. \n\n• **Modèle 1**\n\nOn fait l'hypothèse que le nombre d'habitants augmente de 1000 habitants par an. Pour tout entier naturel $n$, on note $u_n$ le nombre d'habitants pour l'année $(2018 + n)$. On a ainsi $u_0 = 15000$.\n\t\n\t\t\n• Calculer $u_1$ et indiquer ce que représente $u_1$. \n\t\t\n• Donner la nature de la suite $\\left(u_n\\right)$ sans justifier la réponse. \n\t\t\n• On considère l'algorithme ci-dessous : \n\n \n$N = 0$\n\n$U = 15000$\n \nwhile $U < 30000$\n\n$U = U + 1000$\n\n$N = N +1$\n \n\nÀ la fin de l'exécution de cet algorithme, la variable $N$ est égale à 15.\n\n Interpréter cette valeur dans le contexte de l'exercice.\n\t\n\n• **Modèle 2**\n\nOn fait l'hypothèse que le nombre d'habitants augmente de $4,7\\,\\%$ par an. On note $v_n$ le nombre d'habitants pour l'année $(2018 + n)$. \n\nAinsi on a $v_0 = 15000$. \n\t\n\t\t\n• On admet que la suite $\\left(v_n\\right)$ est géométrique. Déterminer sa raison. \n\t\t\n• Calculer, selon ce modèle, le nombre d'habitants de la ville en 2023, arrondi à l'unité.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-218-janvier-2020-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-218-janvier-2020-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-218-janvier-2020-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On considère la fonction $f$ définie sur l'intervalle $[-4~;~4]$ par \n\\[f(x) = x^2 - 2x - 3.\\]\n\n• Calculer l'image de $- 1$ par $f$.\n\n• Montrer que $3$ est solution de l'équation $f(x) = 0$.\n\n• En utilisant les questions 1 et 2, donner une forme factorisée de $f(x)$.\n\n• Dresser le tableau de signes de $f$ sur l'intervalle $[-4~;~4]$.\n\n• Parmi les trois courbes suivantes, déterminer, en justifiant, celle qui représente graphiquement la fonction $f$.\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-218-janvier-2020-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-218-janvier-2020-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-218-janvier-2020-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans un club multisport de 400 adhérents, le tennis, le squash et le badminton sont pratiqués. Les adhérents sont classés suivant leurs catégories : enfant, senior, vétéran.\n\nOn sait que :\n\n\\setlength\\parindent{0.8cm}\n\n• 15\\,\\% pratiquent le badmington et parmi ceux-là, le tiers sont des enfants.\n\n• 75\\,\\% pratiquent le tennis et parmi eux, 32\\,\\% sont des seniors.\n\n• Parmi les adhérents pratiquant le squash, aucun n'est enfant et 20 sont des vétérans.\n\n\\setlength\\parindent{0cm}\n\n• Compléter le tableau suivant :\n\nX|}}\n\t&Badminton&Tennis&Squash&Total\n \nEnfant&&130&&\n \nSenior&30&&&\n \nVétéran&&&&\n \nTotal&&&&400\n \n\n*Dans les questions suivantes, les résultats seront donnés sous forme de fractions irréductibles.*\n\n• On choisit au hasard un adhérent parmi les $400$ adhérents du club.\n\nOn considère les évènements suivants :\n\n\\setlength\\parindent{0.8cm}\n\\begin{description}\n\n• $E$ : « l'adhérent est un enfant ».\n\n• $S$ : « l'adhérent est un senior ».\n\n• $V$ : « l'adhérent est un vétéran ».\n\n• $T$ : « l'adhérent joue au tennis ».\n\n• $D$ : « l'adhérent joue au squash ».\n\n• $B$ : « l'adhérent joue au badminton ».\n\\end{description}\n\\setlength\\parindent{0cm}\n\t\n\t\t\n• Déterminer la probabilité des évènements $S$ et $T$.\n\t\t\n• Décrire à l'aide d'une phrase l'évènement $S \\cap T$ puis calculer sa probabilité.\n\t\n\n• On choisit au hasard un adhérent parmi les joueurs de badminton.\n\nCalculer la probabilité que ce soit un vétéran.\n\n• Calculer la probabilité conditionnelle de $E$ sachant $T$, notée $P_T(E)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On lance une balle du haut d'un mur. Soit $(x~;~y)$ les coordonnées du point représentant cette balle dans un repère orthonormé du plan placé comme sur la figure ci-dessous ($x$ et $y$ sont des longueurs en mètres).\n\nOn modélise la trajectoire de la balle jusqu'à ce qu'elle touche le sol par une portion de courbe $\\mathcal{C}$ d'équation $y = f(x)$ avec $f$ fonction définie sur $\\R$ par $f(x) = - 0,25x^2 + 2,4x + 4$.\n\n[Figure]\n\n• \n• Lire graphiquement la hauteur maximale atteinte par la balle avec la précision permise par le graphique.\n\t\t\n• Le script ci-dessous doit permettre d'estimer le maximum de f.\n\t\t\nRecopier et compléter les lignes 7 et 11 du script, sachant qu'en l'exécutant on a obtenu comme sortie: 9.76 atteint en 4.7999999999999983.\n\n1 &def $f(x)$:\n\n2 &return$(-0,25*x*x+2.4* x+4)$\n \n3 &\n\n4 &$x=4$\n\n5 &max $=f(4)$\n\n6 &while $x < 6 :$\n\n7&if $f(x) ...$\n\n8& max $= f(x)$\n \n9&$x$ atteint $= x$\n\n10 &$x=x+0.01$\n\n11 &print(...« atteint en  », ...)\n\n\t\t\n• Expliquer les choix des valeurs 4 et 6 en ligne 4 et 6 du script.\n\t\n\n• \n• Montrer que pour tout réel $x$,\\: $f(x) = -0,25(x - 4,8)^2 + 9,76$.\n\t\t\n• En déduire la hauteur maximale atteinte par la balle.\n\t\n\n : \n\n• Déterminer à quelle distance du mur, la balle retombe au sol. Expliquer votre démarche.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On s'intéresse à un levier mécanique utilisé dans une usine. Celui-ci parcourt une distance de 10 mètres en 10 secondes mais pas à vitesse constante. On note $d(t)$ la distance en mètre parcourue par le levier, en fonction du temps $t$ exprimé en seconde avec $t$ appartenant à l'intervalle [0~;~10]. \n\nOn suppose que la fonction $d$ est dérivable sur l'intervalle [0~;~10], on notera $d'$ sa fonction dérivée. \n\nOn donne ci-dessous la courbe représentative de $d$ dans un repère orthonormé qui passe par les points A(5~;~5), E(8~;~9,2), et G(10~;~10).\n\n[Figure]\n\nOn a également placé sur le graphique les points B(7~;~9), C(9~;~10), D$(-1~;~2)$, et F(0~;~10).\n\nLa droite (AB) est la tangente à la courbe au point A ; la droite (CD) est la tangente à la courbe au point E et la droite (FG) est la tangente à la courbe au point G.\n\n• \n• Déterminer graphiquement les nombres dérivés $d'(5)$, $d'(8)$ et $d'(10)$.\n\t\t\n• Quelle est la vitesse instantanée du levier à l'instant 5~s ?\n\t\n\n• \n• Calculer le taux de variation de la distance en mètre parcourue par le levier entre lesinstants 5~s et 10~s.\n\t\t\n• Que représente concrètement le résultat obtenu dans la question **2. a.** par rapport au levier automatique ? Expliquer la réponse.\n\t\n\n• Pour tout $t \\in  [0~;~5]$, la fonction $d$ est définie par: $d(t) = 0,2t^2$.\n\t\n\t\t\n• Exprimer pour tout $t \\in  [0~;~5]$,\\: $d'(t)$ en fonction de $t$.\n\t\t\n• Calculer $d'(2)$. Que représente concrètement le nombre dérivé d' (2) par rapport au levier automatique ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_tangente_cout_marginal",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-322-stmg-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Au centre d'aide au sevrage tabagique, $200$ fumeurs ont suivi un traitement $T_1$ ou un traitement $Tz_2$. Au bout de quelques mois ces $200$ personnes subissent un test permettant d'évaluer leur nouvelle dépendance tabagique. Les résultats sont les suivants :\n\n\\setlength\\parindent{9mm}\n\n• 28\\,\\% des personnes sont fortement dépendantes.\n\n• Parmi les 80 personnes ayant suivi le traitement $T_1$ , $27$ sont non dépendantes.\n\n• Parmi les personnes ayant suivi le traitement $T_2$ , $33$ sont non dépendantes et $47$ sont faiblement dépendantes.\n\n\\setlength\\parindent{0mm}\n\n• Compléter le tableau croisé d'effectifs fourni **en annexe à remettre avec la copie**. \n• \n• Quelle est la fréquence $f_1$ des personnes ayant suivi le traitement $T_1$ ?\n\t\t\n• Quelle est la fréquence $f_2$ des personnes faiblement dépendantes ?\n\t\n\n• On choisit au hasard une personne.\n\nQuelle est la probabilité que cette personne ait suivi le traitement $T_1$ ou soit faiblement dépendante?\n\n• On considère que le traitement le plus efficace est celui pour lequel le pourcentage de personnes non dépendantes, parmi les personnes ayant suivi le traitement, est le plus élevé.\n\nQuel est le traitement le plus efficace?\n\n**\\large Annexe à remettre avec la copie**\n\n**\\large EXERCICE 4 question 1**\n\n\\renewcommand\\arraystretch{3}\nX|}}\nNombre de personnes\t\t\t\t&Non dépendantes&Faiblement dépendantes &Fortement dépendantes\t&Total\n \nAyant suivi le traitement $T_1$\t&\t\t\t\t&\t\t\t\t\t\t&\t\t\t\t\t\t&\n \nAyant suivi le traitement $T_2$\t&\t\t\t\t&\t\t\t\t\t\t&\t\t\t\t\t\t&\n \nTotal\t\t\t\t\t\t\t&\t\t\t\t&\t\t\t\t\t\t&\t\t\t\t\t\t&200",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-726-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-726-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-726-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un responsable commercial du service de Vélos à Assistance électrique (VAE) dans une entreprise de fabrication de deux roues, doit proposer une estimation du nombre de vélos à produire pour les années à venir. En 2018 l'entreprise a réalisé 4500~ventes de VAE. Le marché étant porteur et dynamique, ce responsable estime que le nombre de ventes progressera \nchaque année de $22\\,\\%$.\n\nOn note $v_n$ le nombre de VAE vendus par l'entreprise en  $2018 + n$.  On .a donc $v_0 = 500$.\n\n• Recopier le tableau ci-dessous **sur votre copie** en complétant les valeur manquantes.\n\nX|}}\n\t&A\t\t\t\t\t\t&B\t&C\t&D\t&E\n \n1\t&Rang de l'année $n$\t&0\t&1\t&2\t&3\n \n2\t&Nombre de ventes $v_n$\t&\t&\t&\t&\n \n\n• Exprimer $v_{n+1}$ en  fonction de $v_n$ pour tout entier naturel $n$.\n\n• Quelle est la nature de la suite $\\left(v_n\\right)$ ? Préciser sa raison.\n\n• Le responsable souhaite connaître le nombre d'années nécessaire pour que les ventes de VAE dépassent 20000~unités. \n\nPour cela il a préparé un script, en langage Python. Recopier sur votre copie et compléter ce script afin qu'il permette d'obtenir la réponse au problème.\n\ndef temps\\_attente()\n\n$v=4500$\n\n$n=0$\n\nwhile \\ldots\\ldots\n\n$v = v*1,22$\n\nreturn \\ldots\n\n• Déterminer la valeur renvoyée par ce programme par la méthode de votre choix.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-726-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-726-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-726-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une entreprise commercialise des chocolats. La production hebdomadaire maximale est de 30000 chocolats. On suppose que la totalité de la production hebdomadaire est vendue chaque semaine. \n\nLes charges de production, en euro, pour $x$ milliers de chocolats vendus\nsont modélisées par la fonction $C$ définie sur l'intervalle [0~;~30] par \n\n\\[C ex) = 4x^2 + 4x + 520.\\]\n\nL'entreprise fixe le prix de vente d'un chocolat à $0,128$ euros. \n\nPour la vente de $x$ milliers de chocolats le chiffre d'affaires, en euro, est donné par la fonction $R$ définie sur l'intervalle [0~;~30] par $R(x) = 128x$.\n\n$\\mathcal{C}_R$ et $\\mathcal{C}_C$ d\"signent les courbes représentatives de $R$ et $C$ dansle repère ci-dessous :\n\n[Figure]\n\nLe résultat réalisé pour $x$ milliers de chocolats vendus est donné par la fonction $B$, définie pour tout nombre $x$ appartenant à l'intervalle [0~;~30] par  : $B(x) = R(x) - CCx)$.\nla réponse au problème.\n\n• Montrer que $B(x) = -4x^2 +124x - 520$.\n\n• Montrer que $B(x) = -4(x - 5)(x - 26)$.\n\n• En déduire le tableau de signesde $B(x)$ sur [0~;~30].\n\n• À l'aide des questions précédentes déterminer les quantités de chocolats à produire permettant d'obtenir un résultat positif.\n\n• Quelle est la quantité de chocolats à produire pour maximiser le résultat hebdomadaire ? \n\nOn précisera la valeur de ce résultat maximal en euro.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-726-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-726-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-726-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un sac contient trois boules rouges et deux boules jaunes. \n\nUne partie consiste à prélever deux boules successivement en replaçant la première boule tirée dans l'urne avant le deuxième tirage.\n\nOn définit les évènements suivants:\n\n\\begin{description}\n\n• $R$ : « la boule tirée est rouge  » ;\n\n• $J$ : « la boule tirée est jaune  ».\n\\end{description}\n\n• Recopier sur votre copie et compléter l'arbre des probabilités suivant :\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=3pt]{\\TR{}}\n{\n\\pstree{\\TR{$R$~~}\\taput{0,6}}\n\t{\n\t\\TR{$R$}\n\t\\TR{$J$}\n\t}\n\\pstree{\\TR{$J$~~}}\n\t{\\TR{$R$}\n\t\\TR{$J$}\n\t}\n}\n\nChaque boule rouge tirée rapporte 2 €. Chaque boule jaune fait perdre 1 €.\n\nSoit $X$ la variable aléatoire égale au gain algébrique du joueur à l'issue d'une partie.\n\n• Compléter le tableau suivant donnant la loi de probabilité de la variable aléatoire $X$.\n\nX|}}\n$k$\t\t\t&$- 2$\t&1\t\t&\\ldots\n \n$P(X = k)$\t&0,16\t&\\ldots\t&0,36\n \n\n• Déterminer $P(X > 0)$. Interpréter le résultat précédent. \n\n• Calculer l'espérance $E(X)$ et interpréter le résultat.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_arbre_pondere",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-741-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-741-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-741-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Soit $f$ la fonction définie sur $\\R$ par :\n\n\\[f(x) = - 2x^2 + 6x + 8.\\]\n\n• Montrer que : $f(x) = - 2(x + 1)(x - 4)$.\n\n• Résoudre l'équation $f(x) = 0$.\n\n• Faire un schéma à main levée de l'allure de la courbe représentative de $f$dans un repère orthonormé.\n\n• Expliquer pourquoi le maximum de la fonction $f$ est atteint pour $x = 1,5$.\n\n• Dresser le tableau de variations de la fonction $f$ sur l'intervalle $[- 1~;~4]$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-741-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-741-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-741-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un hôtel propose trois formules d'hébergement:\n\n• nuit avec petit-déjeuner\n\n• demi-pension\n\n• pension complète\n\nLa directrice de l'hôtel s'intéresse aux durées des séjours de ses clients pendant l'année 2019 et les classe en deux catégories:\n\n• séjour d'une semaine ou moins\n\n• séjour de plus d'une semaine\n\nVoici quelques-unes des informations dont elle dispose:\n\n• 5000 clients ont fréquenté l'hôtel en 2019.\n\n• 3100 clients ont séjourné une semaine ou moins.\n\n• 750 clients ont séjourné en pension complète.\n\n• 3500 clients ont choisi la demi-pension et, parmi ceux-ci, 1050 sont restés plus d'une semaine\n\n• 420 clients ont.séjourné en pension complète pendant plus d'une\nsemaine.\n\n• Combien de clients ont séjourné plus d'une semaine à l'hôtel?\n\n• Recopier sur la copie et compléter le tableau ci-dessous.\n\nOn ne demande pas le détail des calculs.\n\nX|}} \nSéjours&Nuit avec petit- déjeuner&Demi-pension&Pension  complète&Total\n \nUne semaine ou moins&&&&\n \nPlus d'une semaine&&&&\n  \nTotal&&&&5000\n \n\n• Quel pourcentage de clients a séjourné plus d'une semaine?\n\n• Parmi les clients qui ont séjourné une semaine ou moins, quelle est la proportion\nde ceux qui ont choisi la demi-pension? Arrondir à l'unité de pourcentage.\n\n• On interroge au hasard un des clients de l'hôtel en 2019. . \n\nQuelle est la probabilité qu'il ait séjourné à l'hôtel en pension complète sachant qu'il est resté plus d'une semaine ? Arrondir au centième.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-741-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-741-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-741-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un apiculteur vend des cartons de pots de miel.\n\nLe coût, en euro, de production de $n$ cartons, $n \\leqslant 120$, est modélisé par le nombre $C(n)$, où $C$ est la fonction définie sur [0~;~120] par $C(x) = 0,25 x^ 2+ 500$.\n\n• Calculer le coût de fabrication de $40$ cartons.\n\n• On considère le bénéfice, en euro, réalisé après la production et la vente de $n$ cartons. On admet qu'il est modélisé par le nombre $B(n)$, où $B$ est la fonction définie sur [0~;~120] par :\n\n\\[B(x) = - 0,25x^2 + 30x - 500.\\]\n\nMontrer que pour tout $x$ appartenant à [0~;~120], $B(x) = -0,25(x - 20)(x -100)$.\n\n• Déterminer le tableau de signes de B(x) sur [0 ;120].\n\n• Combien de cartons doit produire et vendre l'apiculteur pour réaliser un bénéfice ?\n\n• Déterminer le nombre de cartons à produire et à vendre pour que le bénéfice soit maximal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-99-janvier-2020-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-99-janvier-2020-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-99-janvier-2020-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une entreprise fabrique des lampes solaires. Elle ne peut pas produire plus de 5000 lampes par mois.\n\nLe résultat qu'elle peut réaliser en un mois, exprimé en centaines d'euros, est modélisé par une fonction $b$ dont la représentation graphique est donnée ci-dessous. On rappelle que lorsque le résultat est positif, on l'appelle bénéfice. L'axe des abscisses indique le nombre de lampes produites et vendues exprimé en centaines.\n\n\\parbox{0.5\\linewidth}{\nEn utilisant le graphique : \n\n• Lire $b(10)$ et interpréter ce résultat dans le contexte de l'exercice.\n\n• Déterminer avec la précision que la lecture graphique permet, le bénéfice maximal que peut réaliser l'entreprise et les quantités de lampes à fabriquer correspondantes.\n}\n\\parbox{0.45\\linewidth}{\n\n[Figure]\n\n} \n\n• La fonction $b$ définie sur l'intervalle est définie par l'expression suivante :\n\\[b(x) = - 3x^2 + 160x - 1600.\\]\n\n\t\n\t\t\n• Montrer que $b(x) = (x - 40)(- 3x + 40)$.\n\t\t\n• Résoudre $b(x) = 0$.\n\t\t\n• Donner la valeur exacte du maximum de la fonction $b$ et en quel nombre il est atteint.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-99-janvier-2020-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-99-janvier-2020-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-99-janvier-2020-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "L'objectif de l'exercice et de trouver le maximum de la fonction $r$ définie sur l'intervalle [200~;~ 400] par\n\n\\[r(x) = - 0,01x^3 + 4x^2.\\]\n\n• On admet que la fonction $r$ est dérivable sur [200~;~400] et on note $r'$ sa dérivée. \n\nCalculer $r'(x)$ et montrer que $r'(x) = x(- 0,03x  + 8)$.\n\n• Donner le tableau de signes de la fonction dérivée $r'$ sur l'intervalle [200~;~400]. \n\n• En déduire le tableau de variations de la fonction $r$ sur l'intervalle [200~;~400].\n\n• Quel est le maximum de cette fonction sur l'intervalle [200~;~400] ? En quelle valeur est-il atteint ?\n\n• Pour vérifier la solution de l'équation sur l'intervalle, on utilise l'algorithme de balayage ci-dessous, écrit en langage Python :\n\ndef balayage(pas) :\n\n$x = 200$\n\nwhile $x*(-0,03*x+8) > 0$ :\n\n$x = x + $pas\n\nreturn ($x-$pas, $x$)\n \n\nQue renvoie l'instruction balayage(1) ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-99-janvier-2020-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-99-janvier-2020-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-99-janvier-2020-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un restaurant propose dans son menu trois formules :\n\n• Formule A : entrée plus plat\n\n• Formule B : plat plus dessert \n\n• formule C : entrée plus plat plus dessert\n\nOn note le choix des clients venus pour déjeuner à midi (ensemble noté $M$) ou pour dîner le soir (ensemble noté $S$).\n\n Les effectifs sont répertoriés dans le tableau ci-dessous.\n\nX|}}\\cline{2-5}\n\\multicolumn{1}{c|}{~}&Formule A&Formule B &Formule C&Total\n \nDéjeuner $M$ &27 &31&&75\n \nDîner $S$& 12 &20 &53 &85\n \nTotal &39 &51 &70 &160\n \n\n• Quel effectif doit-on écrire dans la case vide du tableau ?\n\n• \n• Calculer la fréquence en pourcentage des clients ayant choisi la formule A parmi ceux qui sont venus déjeuner à midi.\n\t\t\n• Montrer que la fréquence en pourcentage de clients venus dîner le soir parmi\n ceux qui ont choisi la formule B est au dixième prêt égal à 39,2\\,\\%.\n \t\n\n• Calculer la fréquence en pourcentage de clients ayant déjeuné le midi dans ce restaurant.\n\n• Le patron du restaurant déclare : « J'ai une carte des desserts très attractive car plus des trois quarts des clients choisissent une formule avec dessert.  »\n\nA-t-il raison ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Le comité  d'entreprise d'une société française souhaite organiser un week-end à Rome. Une enquête est faite auprès des 1200~employés de cette société afin de connaître leur choix en matière de moyen de transport.\n\nLes moyens de transport proposés sont le train, l'avion ou l'autocar.\n\nLes résultats de l'enquête sont répertoriés dans le tableau ci-dessous : \n\nX|}}\\cline{2-5}\n\\multicolumn{1}{c|}{~}\t&Tran\t&Avion\t&Autocar\t&Total\n \nFemmes\t\t\t\t\t&468\t&196\t&56\t\t\t&720\n \nHommes\t\t\t\t\t&150\t&266\t&64\t\t\t&480\n \nTotal\t\t\t\t\t&618\t&462\t&120\t\t&1200\n \n\nOn note :\n\n$F$ l'évènement : « l'employé interrogé est une femme  »{}; \n\n$T$ l'évènement : « l'employé interrogé choisit le train  ».\n\nDam tout l'exercice, on donnera les résultats sous forme décimale. \n\n• Calculer les probabilités $p(F)$ et $p(T)$.\n\n• Déterminer la probabilité que l'employé interrogé ne choisisse pas le train. \n\n• Expliquer ce que représente l'évènement $F \\cap T$ puis calculer sa\nprobabilité.\n\n• L'employé interrogé a choisi le train. Calculer la probabilité que cet employé soit une femme. \n\nOn arrondira le résultat au millième. \n\n• Calculer $p_F(T)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un apiculteur vend des cartons de pots de miel.\n\nLe coût, en euro, de production de $n$ cartons, $n \\leqslant 120$, est modélisé par le nombre $C(n)$, où $C$ est la fonction définie sur [0~;~120] par \n\n\\[C(x) = 0,25 x^ 2+ 500.\\]\n\n• Calculer le coût de fabrication de $40$ cartons.\n\n• On considère le bénéfice, en euro, réalisé après la production et la vente de $n$ cartons. On admet qu'il est modélisé par le nombre $B(n)$, où $B$ est la fonction définie sur [0~;~120] par :\n\n\\[B(x) = - 0,25x^2 + 30x - 500.\\]\n\nMontrer que pour tout $x$ appartenant à [0~;~120], $B(x) = -0,25(x - 20)(x -100)$.\n\n• Déterminer le tableau de signes de $B(x)$ sur $[0~;~120]$.\n\n• Combien de cartons doit produire et vendre l'apiculteur pour réaliser un bénéfice ?\n\n• Déterminer le nombre de cartons à produire et à vendre pour que le bénéfice soit maximal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-b-janvier-2020-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Deux amis A et B débutent dans deux entreprises différentes. Au 1\\up{er} janvier de l'année 2019 A et B  ont tous les deux un salaire mensuel de 1500~€.\n\nLe montant du salaire mensuel de A augmente chaque année au 1\\up{er} janvier de 2,5\\,\\%.\n\nSon montant en euro, l'année $2019 + n$ est modélisé par le terme de rang $n$ d'une suite \n$\\left(a_n\\right)$ de premier terme $a_0 = 1500$.\n\nLe montant du salaire mensuel de B augmente chaque année au 1\\up{er} janvier de 35~€.\n\nSon montant en euro, l'année $2019 + n$, est modélisé par le terme de rang $n$ de la suite arithmétique $\\left(b_n\\right)$ de raison 35 et de premier terme $b_0 = 1500$.\n\n• Calculer le salaire mensuel de A en 2020 puis en 2021.\n\n• Justifier que pour tout $n$,\\: $a_{n+1} =  1,025a_n$, et en déduire la nature de la suite $\\left(a_n\\right)$.\n\n• ~\n\n\\parbox{0.65\\linewidth}{On considère l'algorithme, écrit en Python, ci-contre. Donner le contenu de la variable $n$ après exécution de l'algorithme et interpréter le résultat dans le contexte de l'exercice.} \n\\parbox{0.3\\linewidth}{\n\n$n = 0$\n\n$a = 1500$\n\nwhile $a < 1650$\n\n$n = n +1$\n\n$a = 1,025*a$\n \n\n}",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Au cours de l'année 2019, Adam est embauché par une entreprise qui lui propose un salaire\nmensuel net de 1500~€.\n\nSon employeur lui annonce que son salaire mensuel net augmentera de $50$~€{} au 1\\up{er} janvier de\nchaque année suivante.\n\nOn note $u$ la suite qui modélise le salaire mensuel net d'Adam au cours de l'année $2019 + n$. Ainsi, $u(0) = 1500$  et $u(1) = 1550$.\n\n• Calculer le salaire mensuel net d'Adam en 2021.\n\n• Établir une relation entre $u(n + 1)$ et $u(n)$ et préciser la nature de la suite $u$. \n\n• Quel est le sens de variation de la suite $u$ ? Justifier la réponse.\n\nAu cours de l'année 2019, Alice est embauchée par une entreprise qui lui propose un salaire mensuel net de 1400~€.\n\nSon employeur lui annonce que son salaire mensuel net augmentera de 4\\,\\% au 1\\up{er} janvier de chaque année suivante.\n\nOn note $v$ la suite qui modélise le salaire mensuel net d'Alice au cours de l'année $2019 +n$.\n\n• Quelle est la nature de la suite $v$ ?\n\n• A partir de quelle année le salaire mensuel net d'Alice dépassera-t-il pour la première\nfois le salaire mensuel net d'Adam ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On considère la fonction $f$ définie sur l'intervalle $[-2~;~4]$. \n\nSa courbe représentative est une parabole que l'on note $\\mathcal{C}$.\n\n[Figure]\n\nUne tâche d'encre masque une partie de la courbe $\\mathcal{C}$.\n\n• Lire sur le graphique l'image de $-1$ et celle de 3 par $f$.\n\n• Résoudre par lecture graphique sur l'intervalle $[-2~;~4]$, l'inéquation $f(x) \\leqslant 0$. \n\n• On admet que l'expression de la fonction $f$ est de la forme \n\n\\[f(x) = \\left(x - x_1\\right)\\left(x - x_2\\right)\\: \\text{avec }\\: x_1< x_2.\\]\n\n Préciser les valeurs respectives de $x_1$ et de $x_2$.\n\n• Le sommet de la parabole n'apparait pas sur le dessin. Retrouver ses coordonnées en détaillant le raisonnement.\n\n• Dresser le tableau des variations de la fonction $f$ sur l'intervalle $[-2~;~4]$. On admettra que $f(-2) = f(4)= 5$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-a-janvier-2020-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un match de rugby entre deux équipes A et 8 se déroule dans un stade accueillant 75000 spectateurs.\n\nParmi les spectateurs:\n\n\\setlength\\parindent{1cm}\n\n• 52500 sont des supporters de l'équipe A ;\n\n• 32250 sont licenciés à la Fédération française de rugby (FFR) ;\n\n• 13125 supporters de l'équipe A sont licenciés à la FFR.\n\n\\setlength\\parindent{0cm}\n\n• Recopier et compléter le tableau croisé d'effectifs avec les données fournies dans l'énoncé.\n\nX|}}\\cline{2-4}\n\\multicolumn{1}{c|}{~}&Licenciés à la FFR&Non licenciés à la FFR&Total\n \nSupporters de l'équipe A&&&\n \nSupporters de l'équipe 8&&&\n \nTotal&&&75000\\rule[-12pt]{0pt}{30pt}\n \n\n• On interroge au hasard un spectateur du match. On considère les évènements suivants:\n\n$A$ : « le spectateur est un supporter de l'équipe A » \n\n$B$ : « le spectateur est un supporter de l'équipe B  » \n\n$L$ : « le spectateur est licencié à la FFR  ».\n\nPour tout évènement $E$, on note $P(E)$ sa probabilité. Les probabilités seront données sous forme décimale.\n\t\n\t\t\n• Calculer $P(B)$.\n\t\t\n• Décrire l'évènement $ A \\cap L$.\n\t\t\n• Calculer $P(A \\cap L)$.\n\t\n\n• On interroge au hasard un spectateur du match. C'est un supporter de l'équipe B. Calculer la probabilité qu'il soit licencié à la FFR.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Pour se nourrir, un oiseau plonge dans la mer depuis le haut d'une falaise d'une hauteur de $5$ mètres. La trajectoire de l'oiseau est modélisée par la courbe représentative d'une fonction $h$ tracée sur l'intervalle [0~;~6]  dans le repère orthonormé ci-dessous.\n\nDans ce repère, l'axe des abscisses représente le niveau de la mer et l'axe des ordonnées représente la falaise.\n\n$h(x)$ désigne alors l'altitude en mètres de l'oiseau par rapport au niveau de la mer et $x$ désigne la distance en mètres qui le sépare de la falaise.\n\n[Figure]\n\n Avec la précision permise par le graphique. répondre aux deux questions suivantes.\n \n\n \n \n\n• Quelle est l'image de $0$ par la fonction $h$ ? \n\nInterpréter dans le contexte de l'exercice.\n\n• À quelles distances de la falaise se trouve l'oiseau lorsqu'il est à une profondeur de 3 mètres sous la mer ?\n\n**Séries technologiques**",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_fonctions_second_troisieme_degre",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une entreprise artisanale de fabrication de biscuits possède trois ateliers nommés A, B et C qui produisent des biscuits selon deux recettes : la recette standard et la recette traditionnelle.\n\n• L’entreprise produit 2400 biscuits en une journée.\n\n• L’atelier A produit 60\\,\\% des biscuits de l’entreprise.\n\n• L’atelier B produit 15\\,\\% des biscuits de l’entreprise.\n\nLe tableau ci-dessous présente le nombre de biscuits produits par atelier et par recette durant cette journée.\n\nX|}}\n\t\t\t\t\t\t&Atelier A\t&Atelier B\t&Atelier C\t&Total\n \nRzcette traditionnelle\t&576\t\t&60\t\t\t&150\t\t&\n \nRecette standard\t\t&\t\t\t&\t\t\t&450\t\t&\n \nTotal&&&600&2400\n \n\n \n\n• Recopier le tableau et le compléter par les données manquantes en utilisant les informations données dans l’énoncé.\n\n• Calculer le pourcentage de la production de l’entreprise correspondant aux biscuits de recette traditionnelle.\n\nOn prélève au hasard un biscuit dans l’ensemble de la production journalière, on admet que les tirages des biscuits sont équiprobables.\n\nOn note les évènements suivants :\n\n• $C$ « le biscuit est produit dans l’atelier C  »{} ;\n\n• $T$ « le biscuit est de recette traditionnelle  ».\n\n• Calculer la probabilité de l’évènement $C$, que l’on note $P(C)$.\n\n• Calculer la probabilité $P(C \\cap T)$.\n\n• Quelle est la probabilité qu’un biscuit de recette traditionnelle provienne de l’atelier C ?\n\nEn donner la valeur arrondie au millième.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-c-janvier-2020-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une entreprise fabrique des lampes solaires. Elle ne peut pas produire plus de 5000 lampes par mois.\n\nLe résultat qu'elle peut réaliser en un mois, exprimé en centaines d'euros, et modélisé par une fonction $b$ dont la représentation graphique est donnée ci-dessous. On rappelle que lorsque le résultat est positif, on l'appelle bénéfice. L'axe des abscisses indique le nombre de lampes produites et vendues exprimé en centaines.\n\n\\parbox{0.5\\linewidth}{\nEn utilisant le graphique : \n\n• Lire $b(10)$ et interpréter ce résultat dans le contexte de l'exercice.\n\n• Déterminer avec la précision que la lecture graphique permet, le bénéfice maximal que peut réaliser l'entreprise et les quantités de lampes à fabriquer correspondantes.\n}\n\\parbox{0.45\\linewidth}{\n\n[Figure]\n\n} \n\n• la fonction $b$ définie sur l'intervalle est définie par l'expression suivante :\n\n\\[b(x) = - 3x^2 + 160x - 1600.\\]\n\n\t\n\t\t\n• Montrer que $b(x) = (x - 40)(- 3x + 40)$.\n\t\t\n• Résoudre $b(x) = 0$.\n\t\t\n• Donner la valeur exacte du maximum de la fonction $b$ et en quel nombre il est atteint. Finale",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex1",
    "title": "Banque E3C 2020 (Janvier) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex1-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On considère la fonction du second degré $f$ définie sur $\\R$ dont la représentation graphique est donnée ci-dessous dans un repère.\n\n[Figure]\n\nPar lecture graphique, répondre aux questions suivantes :\n\n• Résoudre dans $\\R$ l'équation $f(x) = 0$.\n\n• Dresser le tableau de signes de $f(x)$ sur $\\R$.\n\n• Donner une équation de l'axe de symétrie de la courbe représentative de la fonction $f$.\n\n• Dresser le tableau de variations de la fonction $f$.\n\n• Résoudre dans $\\R$ l'inéquation $f(x) \\geqslant 28$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex2",
    "title": "Banque E3C 2020 (Janvier) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 2,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex2-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Soit la fonction $g$ définie sur $\\R$ par \n\n\\[g(x) = x^3 - 6x^2 + 5.\\]\n\nOn a tracé ci-dessous une partie de la représentation graphique de la fonction $g$ ainsi que la tangente à la courbe au point d'abscisse $0$.\n\n[Figure]\n\n• Déterminer graphiquement le nombre dérivé de la fonction $g$ en $0$.\n\n• Déterminer, pour tout réel $x$, $g'(x)$ où $g'$    désigne la fonction dérivée de la fonction $g$. \n\n• On admet que pour tout réel $x$, on a  $g'(x) = 3x(x - 4)$.\n\nDresser le tableau de signes sur $\\R$ de la fonction $g'$.\n\n• En déduire le tableau de variations de la fonction $g$.\n\n• On considère l'algorithme suivant :  \n\n$x = - 1$\n\nwhile  $x^3 - 6x^2 + 5 > - 10$ :\n \n $x = x + 0,01$\n \n\n \n\nAprès exécution de cet algorithme, $x$ vaut $1,92$.\n\nInterpréter ce résultat dans le contexte de l'exercice",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex3",
    "title": "Banque E3C 2020 (Janvier) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Janvier",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Janvier).",
    "units": [
      {
        "id": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex3-u1",
        "exerciseId": "premiere_techno-2020-e3c-auto-e-janvier-2020-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans une maternité, on estime qu'à la naissance, la probabilité qu'un enfant soit une fille est égale à $0,51$.\n\nOn choisit de manière indépendante trois enfants nés dans cette maternité.\n\nOn note $X$la variable aléatoire qui prend pour valeur le nombre de filles parmi ces trois enfants.\n\n• Représenter l'expérience aléatoire à  l'aide d'un arbre de probabilité. \n\n• Calculer la probabilité qu'exactement deux enfants soient des filles.\n\n• Décrire l'évènement $(X = 0)$ puis calculer sa probabilité. \n\n• Recopier sur la copie et compléter le tableau suivant donnant la loi de probabilité de $X$. \n\nX|}}\n$x$\t\t\t\t&0\t&1\t&2\t&3\n \n$P(\\{X = x\\})$ \t&\t&\t&\t&\n \n\n• Calculer l'espérance de cette variable aléatoire. \n\nInterpréter ce résultat dans le contexte de l'exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_arbre_pondere",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Rédige chaque étape clairement en justifiant les calculs, théorèmes et formules utilisés."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-eam-po3-fb-2-ex1",
    "title": "Polynésie 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-eam-po3-fb-2-ex1-u1",
        "exerciseId": "premiere_techno-2026-techno-eam-po3-fb-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Dans une station balnéaire on a interrogé 600 touristes, français ou étrangers, sur leur séjour.\n\nTous ont répondu. Les effectifs sont reportés dans le tableau suivant :\n\n\\begin{tblr}{\n\tcolspec = {l|c|c|c|c},\n\thlines, vlines,\n\trow{1} = {font=\\bfseries, bg=gray!15},\n\tcolumn{1} = {font=\\bfseries, bg=gray!15}\n}\n & Camping & Location & Hôtel & Total \n\nFrançais & 232 & 116 & 12 & 360 \n\nÉtrangers & 96 & 96 & 48 & 240 \n\nTotal & 328 & 212 & 60 & 600 \n\n\\end{tblr}\n\nLes réponses des questions suivantes seront données sous forme de fractions non nécessairement simplifiées.\n\nOn choisit une personne au hasard. On suppose que toutes les personnes ont la même probabilité d'être choisies.\n\nOn considère les événements :\n\n\t\n• $E$ : « La personne choisie est un touriste étranger » ;\n\t\n• $C$ : « La personne choisie séjourne dans un camping ».\n\n\t\n• Donner la probabilité $P(C)$ de l'événement $C$.\n\t\n• Donner la probabilité $P(\\overline{C})$ où $\\overline{C}$ désigne l'événement contraire de $C$.\n\t\n• Donner la probabilité de l'événement : « La personne interrogée est un touriste étranger et séjourne dans un camping ».\n\t\n• Sachant que la personne choisie est en location, donner la probabilité qu'elle soit un touriste français.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Puisque la personne est choisie au hasard, on est dans une situation d'équiprobabilité.\n\n  \n• Il y a 600 touristes, dont 328 séjournent dans un camping, donc \\mbox{$P(C)=\\dfrac{328}{600}=\\dfrac{41}{75}$}\n  \n• $\\overbar{C}$ est l’événement contraire de $C$, donc \\mbox{$P(\\overbar{C})=1-P(C)=\\dfrac{600}{600}-\\dfrac{328}{600}=\\dfrac{272}{600}=\\dfrac{34}{75}$}.\n  \n• On cherche \\mbox{$P(E\\cap C)$}. Il y a 600 personnes, dont 96 sont à la fois des touristes étrangers et séjournent dans un camping.\n  \n  Donc \\mbox{$P(E\\cap C)=\\dfrac{96}{600}=\\dfrac{4}{25}$}.\n  \n• Il y a 212 personnes qui sont en location, dont 116 français. Donc la probabilité que la personne choisie, sachant qu'elle est en location, soit française, est \\mbox{$\\dfrac{116}{212}=\\dfrac{29}{53}$}.\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-eam-po3-fb-2-ex2",
    "title": "Polynésie 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "ptech_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-eam-po3-fb-2-ex2-u1",
        "exerciseId": "premiere_techno-2026-techno-eam-po3-fb-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Au 1\\up{er} janvier 2025, une réserve d'eau naturelle contient $3000\\text{ m}^{3}$ d'eau.\n\nUne étude indique que la réserve perd chaque année 10\\,\\% du volume d'eau qu'elle avait en début d'année.\n\nOn modélise l'évolution du volume d'eau de cette réserve par une suite $(u_{n})$, où $u_{n}$ désigne la quantité d'eau, exprimée en mètres cubes, contenue dans la réserve au 1\\up{er} janvier de l'année $2025+n$.\n\nOn a donc $u_{0}=3000$.\n\n\t\n• Montrer que $u_{1}=2700$.\n\t\n• Pour tout entier naturel $n$, exprimer $u_{n+1}$ en fonction de $u_{n}$.\n\t\n• Quelle est la nature de la suite $(u_{n})$ ? Préciser sa raison.\n\t\n• Dans la feuille de calcul suivante on a calculé les premiers termes de la suite $(u_{n})$. Le format des cellules de la ligne 2 permet d'afficher les nombres arrondis à l'unité.\n\n\t\n\t\\begin{tblr}[T]\n\t\t{hlines, vlines, columns={c},\n\t\tcells={font=\\sffamily},\n\t\trow{1}={bg=gray9},\n\t\tcolumn{1}={bg=gray9},\n\t\tcell{1}{1}={gray9,cmd={\\tikz[baseline={(0,0.05)}]{\\clip(0,0) rectangle (0.6,0.5) ;\\fill[gray!50] (0,0)--(0.5,0.5)--(0.5,0);}}} }\n\t\t   & A & B & C & D & E & F & G & H & I \n\n\t\t1  & $n$ & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 \n\n\t\t2  & $u_n$ & 3000 & 2700 & 2430 & 2187 & 1968 & 1771 & 1594 & 1435 \n\n\t\\end{tblr}\n\t\n\n\tQuelle formule a été saisie en cellule C2 afin d'obtenir, par glisser-coller vers la droite, les premiers termes de la suite $(u_{n})$ ?\n\n\t\n• Pour assurer la sécurité de la lutte contre les incendies on estime que la réserve doit contenir au moins $2000\\text{ m}^{3}$.\n\n\tD'après le tableau précédent, à partir de quelle année la quantité d'eau dans la réserve deviendra insuffisante ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Chaque année, le volume diminue de 10\\%. Comme 10\\% de 3000 c'est 300 (le dixième), le volume de la réserve sera égal à \\mbox{$3000-300=2700$} au 1\\up{er} janvier 2026, et donc \\mbox{$u_1=2700$}.\n  \n• Enlever 10\\% d'une quantité revient à multiplier celle-ci par \\mbox{$1-\\dfrac{10}{100}=0.9$}.\n\nDonc, pour tout \\mbox{$n \\in \\N, u_{n+1}=0.9u_n$}.\n  \n• \\mbox{$(u_n)$} est donc une suite géométrique (relation de récurrence multiplicative), et sa raison est 0.9.\n  \n• On a utilisé dans la cellule **C2** la relation de récurrence, pour écrire \\texttt{=0,9*B2}.\n  \n• D'après le tableau, la quantité d'eau devient inférieure à \\np[~m^3]{2000} pour \\mbox{$n=4$} : c'est donc à partir du 1\\up{er} janvier 2029 que la quantité d’eau dans la réserve deviendra insuffisante.\n  \n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_techno-2026-techno-eam-po3-fb-2-ex3",
    "title": "Polynésie 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_techno-2026-techno-eam-po3-fb-2-ex3-u1",
        "exerciseId": "premiere_techno-2026-techno-eam-po3-fb-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Soit la fonction $f$ définie pour tout $x$ appartenant à l'intervalle $[0~;~200]$ par :\n\\[ f(x)=-0{,}25x^{2}+30x-500 \\]\n\n\t\n• Calculer l'image de 10 par la fonction $f$.\n\t\n• Montrer que pour tout $x$ appartenant à l'intervalle $[0~;~200]$,\n\t\\[ f(x)=(-0{,}25x+5)(x-100) \\]\n\t\n• Résoudre dans l'intervalle $[0~;~200]$ l'équation $f(x)=0$.\n\t\n• Pour $x$ dans l'intervalle $[0~;~200]$, déterminer $f'(x)$, où $f'$ désigne la fonction dérivée de la fonction $f$.\n\t\n• Dans l'intervalle $[0~;~200]$, étudier le signe de $f'$ et déterminer le tableau de variations de la fonction $f$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "ptech_probas_tableau_croise",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• \\mbox{$f(10)=-0.25\\times10^2+30\\times10-500=-0.25\\times100+300-500=-225$} : l'image de $10$ par $f$ est $-225$.\n\n• On développe \\mbox{$(-0.25x+5)(x-100)=-0.25x\\times x-0.25x\\times(-100)+5\\times x+5\\times(-100)$}.\n\nDonc  \\mbox{$(-0.25x+5)(x-100)=-0.25x^2+25x+5 x-500=f(x)$}.\n\n\\mbox{$(-0.25x+5)(x-100)$} est la forme factorisée de $f(x)$.\n\n• \\mbox{$f(x)=0\\iff -0.25x+5=0\\text{ ou }x-100=0$} (équation « {}produit nul »{}).\nIl y a deux solutions qui sont 20 et 100.\n\n• On a \\mbox{$f'(x)=-0.25\\times2x+30=-0.5x+30$}.\n\n• $f'$ est positive puis négative, et change de signe pour \\mbox{$x=60$}.\n$f$ est donc croissante puis décroissante, et on peut construire son tableau de variations :\n\n\t\\begin{adjustbox}{max width=1\\linewidth,max totalheight=255mm}\n\t\n[Figure]\n\n\\end{adjustbox} \n\n*NB*: vraisemblablement, les valeurs prises par $f$ ne sont pas exigibles dans le tableau de variations.\n\nPour $f(0)$, c'est quand même simple \\dots\n\nPour $f(60)$, \\mbox{$6\\times6=36$}, donc \\mbox{$60^2=3600$}, et \\mbox{$-0.25\\times3600=-900$} (le quart\\dots)  \\mbox{$3\\times6=18$}, donc \\mbox{$30\\times60=1800$}, on a donc « {}au final »{} \\mbox{$f(60)=-900+1800-500=400$}.\n\nEnfin pour \\mbox{$f(200)$}, \\mbox{$2^2=4$}, donc \\mbox{$200^2=40000$}.\n\n\\mbox{$-0.25\\times200^2=-10000$}. \\mbox{$30\\times200=6000$}, donc \\mbox{$f(200)=-10000+6000-500=-4500$}."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "ptech-2026-sujet0-auto-prop",
    "title": "Sujet Zéro 2026 (1ère Techno) — Automatismes : Proportions & Évolutions",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_automatismes",
    "totalPoints": 6,
    "recommendedMinutes": 20,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Partie 1 sans calculatrice — Automatismes (proportions, pourcentages et évolutions).",
    "units": [
      {
        "id": "ptech-2026-sujet0-auto-prop-u1",
        "exerciseId": "ptech-2026-sujet0-auto-prop",
        "orderIndex": 0,
        "label": "Questions d’automatismes (évolutions)",
        "prompt": "1. Un article coûte 80 € et subit une baisse de 15 %. Quel est son nouveau prix ?\n2. Un prix augmente de 20 % puis diminue de 20 %. Quelle est l’évolution globale en pourcentage ?\n3. Quel est le taux d’évolution réciproque d’une hausse de 25 % ?",
        "admittedPrerequisites": "Sans calculatrice.",
        "primaryArchetypeId": "ptech_auto_proportions_evolutions",
        "maxPoints": 6,
        "hints": [
          "Utilise les coefficients multiplicateurs CM = 1 ± t/100."
        ],
        "officialSolution": "1) 80 × 0,85 = 68 €.\n2) CM_global = 1,20 × 0,80 = 0,96 soit une baisse de 4 %.\n3) CM_rec = 1 / 1,25 = 0,80 soit une baisse de 20 %."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "ptech-2026-metropole-auto-calc-1",
    "title": "Métropole 2026 (1ère Techno) — Automatismes : Calculs & Lectures graphiques",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_automatismes",
    "totalPoints": 6,
    "recommendedMinutes": 20,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Partie 1 sans calculatrice — Automatismes de calcul algébrique et lecture graphique.",
    "units": [
      {
        "id": "ptech-2026-metropole-auto-calc-1-u1",
        "exerciseId": "ptech-2026-metropole-auto-calc-1",
        "orderIndex": 0,
        "label": "Questions d’automatismes (calculs & droite)",
        "prompt": "1. Calculer sous forme de fraction irréductible : $\\frac{3}{4} - \\frac{5}{6}$.\n2. Résoudre l’équation x - 7 = 5x + 1$.\n3. Déterminer le coefficient directeur de la droite passant par (1 ; 2)$ et (4 ; 11)$.",
        "admittedPrerequisites": "Sans calculatrice.",
        "primaryArchetypeId": "ptech_auto_calcul_algebrique",
        "maxPoints": 6,
        "hints": [
          "Mets les fractions au même dénominateur 12 ; m = (y_B - y_A)/(x_B - x_A)."
        ],
        "officialSolution": "1) 9/12 - 10/12 = -1/12.\n2) -2x = 8 donc x = -4.\n3) m = (11 - 2)/(4 - 1) = 9/3 = 3."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "ptech-2026-sujet0-auto-calc-2",
    "title": "Sujet Zéro 2026 (1ère Techno) — Automatismes : Puissances, formules & inéquations",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "ptech_automatismes",
    "totalPoints": 6,
    "recommendedMinutes": 20,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Partie 1 sans calculatrice — Automatismes.",
    "units": [
      {
        "id": "ptech-2026-sujet0-auto-calc-2-u1",
        "exerciseId": "ptech-2026-sujet0-auto-calc-2",
        "orderIndex": 0,
        "label": "Questions d’automatismes (formules & puissances)",
        "prompt": "1. Simplifier $\\frac{10^5 \\times 10^{-2}}{10^4}$.\n2. Isoler $ dans la formule  = R \\cdot I$.\n3. Résoudre l’inéquation 569X2x + 6 > 0$.",
        "admittedPrerequisites": "Sans calculatrice.",
        "primaryArchetypeId": "ptech_auto_calcul_algebrique",
        "maxPoints": 6,
        "hints": [
          "Attention au changement de sens lorsqu’on divise par un nombre négatif."
        ],
        "officialSolution": "1) 10^{5-2-4} = 10^{-1} = 0,1.\n2) R = U / I.\n3) -2x > -6 donc x < 3."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "ptech-2021-e3c-stats-1",
    "title": "Banque E3C 2021 (1ère Techno) — Statistiques à deux variables & ajustement",
    "year": 2021,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Banque E3C 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Évolution du chiffre d’affaires (en k€) d’une entreprise selon le rang de l’année x_i : (1;12), (2;15), (3;19), (4;22).",
    "units": [
      {
        "id": "ptech-2021-e3c-stats-1-u1",
        "exerciseId": "ptech-2021-e3c-stats-1",
        "orderIndex": 0,
        "label": "Point moyen & prévision par droite d’ajustement",
        "prompt": "1. Calculer les coordonnées du point moyen (\\bar{x} ; \\bar{y})$.\n2. On admet que la droite d’ajustement affine a pour équation  = 3,4x + 8,5$. Vérifier qu’elle passe par $.\n3. Estimer le chiffre d’affaires pour l’année de rang  = 6$.",
        "admittedPrerequisites": "Calculatrice autorisée.",
        "primaryArchetypeId": "ptech_stats_ajustement",
        "maxPoints": 5,
        "hints": [
          "Calcule la moyenne des x_i puis la moyenne des y_i."
        ],
        "officialSolution": "1) x̄ = 2,5 et ȳ = 17, donc G(2,5 ; 17).\n2) 3,4 × 2,5 + 8,5 = 8,5 + 8,5 = 17 = ȳ, donc G appartient à la droite.\n3) Pour x = 6 : y = 3,4 × 6 + 8,5 = 28,9 k€."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "ptech-2026-sujet0-stats-2",
    "title": "Sujet Zéro 2026 (1ère Techno) — Nuage de points & ajustement affine",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "ptech_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Technologique (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Relevé des ventes mensuelles d’un produit (en centaines d’unités) pour x ∈ {1, 2, 3, 4, 5} : y = (20, 23, 27, 30, 35).",
    "units": [
      {
        "id": "ptech-2026-sujet0-stats-2-u1",
        "exerciseId": "ptech-2026-sujet0-stats-2",
        "orderIndex": 0,
        "label": "Point moyen & prévision",
        "prompt": "1. Déterminer les coordonnées du point moyen (\\bar{x} ; \\bar{y})$.\n2. On donne la droite d’ajustement  = 3,7x + 15,9$. Estimer les ventes pour  = 8$.",
        "admittedPrerequisites": "Calculatrice autorisée.",
        "primaryArchetypeId": "ptech_stats_ajustement",
        "maxPoints": 5,
        "hints": [
          "Remplace x par 8 dans l’équation de la droite d’ajustement."
        ],
        "officialSolution": "1) x̄ = 3 et ȳ = 27, donc G(3 ; 27).\n2) Pour x = 8 : y = 3,7 × 8 + 15,9 = 45,5 centaines d’unités (4 550 unités)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  }
];

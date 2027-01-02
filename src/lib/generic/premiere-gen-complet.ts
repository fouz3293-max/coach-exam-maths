import type { Exercise } from '@/domain/types';

export const PREMIERE_GEN_COMPLET: readonly Exercise[] = [
  {
    "id": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex1",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un maire souhaite végétaliser sa ville.\n\n\tPour cela, il décide de planter des mûriers platanes dans les différents parcs.\n\n\tCes arbres sont réputés pour leurs qualités d'ombrage et de résistance à la sécheresse.\n\n**Partie A**\n\n\tAu moment de la plantation, un mûrier platane mesure 1 mètre.\n\n\tOn suppose que, chaque année, la hauteur de l'arbre augmente de 40 cm.\n\n\tPour tout entier naturel $n$, on note $u_{n}$ la hauteur de l'arbre, en mètres, $n$ années après sa plantation. Ainsi $u_{0}=1$.\n\n• Calculer $u_{1}$\\,.\n\n• Quelle sera la hauteur de l'arbre deux années après sa plantation ?\n\n• Quelle est la nature de la suite $\\left(u_{n}\\right)$ ? Justifier.\n\n• Pour tout entier naturel $n$, exprimer $u_{n}$ en fonction de $n$.\n\n• Au bout de combien d'années le mûrier atteindra-t-il 9 mètres de haut ?\n\n**Partie B**\n\n\tAu moment de la plantation, l'arbre possède un tronc et deux branches.\n\n\tUn an après la plantation, on observe 4 nouvelles branches.\n\n\tDeux ans après la plantation, on observe 8 nouvelles branches.\n\n\tChaque année, le nombre de nouvelles branches double comme représenté sur le schéma ci-dessous :\n\n[Figure]\n\n\tPour tout entier naturel $n$, on note $v_{n}$ le nombre de nouvelles branches $n$ années après la plantation.\n\n\tÀ la plantation, l'arbre possède 2 branches, ainsi on pose $v_{0}=2$.\n\n• Quelle est la nature de la suite $\\left(v_{n}\\right)$ ? Justifier.\n\n• Un an après la plantation, l'arbre a produit 4 nouvelles branches.\n\n\t\t\tIl possède alors un nombre total de branches égal à 6.\n\n\t\t\tMontrer que, trois ans après sa plantation, l'arbre possède un nombre total de branches égal à 30.\n\n• On donne le programme ci-contre écrit en langage Python :\n\n\t\t\t\t*Rappel :* `for i in range(n)` *permet de répéter* `n` *fois un ensemble d'instructions.*\n\n\t\t\t\tLa valeur affichée par ce programme est 4094.\n\n\t\t\t\tDans le contexte de l'exercice, que représente la valeur 4094 affichée par ce programme ?\n\n```python\nv = 2\ntotal = 2\nfor i in range(10):\n      v = 2 * v\n      total = total + v\n    print(total)\n    \n```",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Une compagnie aérienne mène une enquête de satisfaction auprès de ses clients. Les deux questions posées lors de cette enquête sont les suivantes :\n\n « Avez-vous acheté votre billet d'avion en agence de voyage ou par internet ?  »{}\n\n\t« Êtes-vous satisfait des services proposés par notre compagnie ?  »{}.\n\n\tLes résultats sont donnés dans le tableau suivant :\n\n\t\t,cells={m},row{1}={font=\\bfseries},column{1}={font=\\bfseries}}\nBillet acheté par internet | Billet acheté en agence | Total\n\n\t\t\tSatisfait | 720 | 180 | 900\n\n\t\t\tPas satisfait | 80 | 20 | 100\n\n\t\t\tTotal | 800 | 200 | 1\\,000\n\n\t\t\n\n\tOn choisit au hasard un client ayant répondu aux deux questions.\n\n\tOn considère les deux événements suivants :\n\n• $S$ : « Le client est satisfait  »{} ;\n\n• $I$ : « Le client a acheté son billet par internet  »{}.\n\n\t\n\tOn utilise l'hypothèse d'équiprobabilité : « chacun des clients à la même chance d'être choisi ».\n\n\tOn note $\\Omega$ l'univers (les 1000 clients). $\\text{Card}(\\Omega)$ désigne le nombre d'éléments de $\\Omega$.\n\t\n\n• Calculer la probabilité qu'un client soit satisfait.\n\n\t\t\n\t$\\text{P}(S) = \\dfrac{\\text{Card}(S)}{\\text{Card}(\\Omega)} = \\dfrac{900}{1000} = \\dfrac{9}{10} =0.9$.\n\t\n\n• Calculer la probabilité de l'événement $S\\cap I$.\n\n\t\tInterpréter le résultat à l'aide d'une phrase.\n\n\t\t\n\t$\\text{P}(S\\cap I) = \\dfrac{\\text{Card}(S\\cap I)}{\\text{Card}(\\Omega)} = \\dfrac{720}{1000} = \\dfrac{72}{100} = \\dfrac{18}{25}=0.72$.\n\n\tIl y a 72 \\% de chance de choisir un client satisfait **et** ayant acheté son billet sur Internet.\n\t\n\n• Calculer $\\text{P}_{S}(I)$.\n\n\t\t\nOn calcule la probabilité qu'on choisisse un client ayant acheté son billet  sur Internet **sachant**\t qu'il était satisfait.\n\n\t\t$\\text{P}_{S}(I)= \\dfrac{\\text{Card}(S\\cap I)}{\\text{Card}(S)} = \\dfrac{720}{900} = \\dfrac{80}{100} = \\dfrac{4}{5}$\n\n\t\t\n\n• Les deux événements $I$ et $S$ sont-ils indépendants ? Justifier la réponse.\n\n\t\t\n\t\tOn calcule $\\text{P}(I) = \\dfrac{\\text{Card}(I)}{\\text{Card}(\\Omega)} = \\dfrac{800}{1000} = \\dfrac{4}{5}$\n\n\t\tComme $\\text{P}_{S}(I)=\\text{P}(I)$, on peut dire que les évènenents sont indépendants. On a bien dans ce cas $\\text{P}(S\\cap I) = \\text{P}(S) \\times \\text{P}(I)$.\n\t\t\n\n• Le service marketing de la compagnie aérienne affirme que $90 \\%$ des clients qui ont acheté leur billet en agence sont satisfaits. Est-ce le cas ? Justifier la réponse.\n\n\t\t\n\t\tOn calcule la probabilité qu'un client soit satisfait sachant qu'il a acheté son billet en agence.\n\n\t\t$\\text{P}_{\\overline{I}}(S) = \\dfrac{\\text{Card}(S\\cap \\overline{I})}{\\text{Card}(\\overline{I})} = \\dfrac{180}{200} = \\dfrac{90}{100} = 90 \\%$\n\n\t\tC'est bien le cas."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex2",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On se place dans le plan muni d'un repère orthonormé.\n\n\tOn considère les points  A$(-1 ; 5)$,  B$(3 ; 5)$  et  C$(4 ; 0)$.\n\n• Calculer les coordonnées des vecteurs $\\vectt{AB}$ et $\\vectt{AC}$.\n\n• En déduire la valeur du produit scalaire $\\vectt{AB}\\cdot\\vectt{AC}$.\n\n• Montrer que $\\mathrm{AC}=5\\sqrt{2}$.\n\n\t On admet que $\\mathrm{AB}=4$.\n\n• Écrire l'expression permettant de calculer le produit scalaire $\\vectt{AB}\\cdot\\vectt{AC}$ en fonction de l'angle $\\widehat{\\mathrm{BAC}}$.\n\n• En déduire une mesure, en radian, de l'angle $\\widehat{\\mathrm{BAC}}$.\n\n\t\t \t\t\t**Aide aux calculs :**\n\n\t\t\t$\\dfrac{1}{\\sqrt{2}}=\\dfrac{\\sqrt{2}}{2}\\dfrac{5}{\\sqrt{50}}=\\dfrac{\\sqrt{2}}{2}$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Soit la fonction $f$ définie et dérivable sur $[0\\,;\\,10]$ par : $f(x)=-x^{3}+4{,}5\\,x^{2}-6x+2$.\n\n• Calculer l'expression de la dérivée $f'$ en fonction de $x$.\n\n\t\t\n\t\tOn utilise la dérivation d'une somme de fonctions dérivables.\n\n\t\t$f'(x)=(-1)\\times 3x^{2} + 4{,}5\\times 2x - 6  = -3x^2 + 9x - 6$\n\n\t\t\n\n• Vérifier que, pour $x$ appartenant à $[0\\,;\\,10]$, $f'(x)=(3x-6)(1-x)$.\n\n\t\t\n\t\tOn développe l'expression :\n\n\t\t\\(\n\t\t(3x-6)(1-x) = 3x\\times 1 +3x\\times (-x) + (-6)\\times 1 (-6)\\times (-x)\n\t\t\\)\n\n\t\tOn réduit les produits :\n\n\t\t\\(\n\t\t(3x-6)(1-x) = 3x -3x^2 - 6 + 6x\n\t\t\\)\n\n\t\tOn réduit les sommes :\n\n\t\t\\(\n\t\t(3x-6)(1-x) = -3x^2 + 9x - 6\n\t\t\\)\n\n\t\tDonc $f'(x)=(3x-6)(1-x)$.\n\n\t\t\n\n• Étudier le signe de $f'(x)$ pour $x$ appartenant à $[0\\,;\\,10]$.\n\n\t\t\n\t\tPour étudier le signe de $f'(x)$, on étudie le signe de chacun des facteurs de l'expression factorisée de $f'(x)=(3x-6)(1-x)$.\n\n\t\t,cells={m},row{1}={font=\\bfseries}}\n\t\tSigne de $3x - 6$Signe de $1 - x3x - 6 = 0 \\iff 3x = 6 \\iff x = 2$ $1 - x = 0 \\iff 1 = x \\iff x = 13x - 6 > 0 \\iff 3x > 6 \\iff x > 2$ $1 - x > 0 \\iff 1 > x \\iff x < 1$\n\t\t\n\n\t**Alternative :**\n\n\tLa fonction qui à $x$ associe $3x - 6$ est une fonction affine croissante (car $3>0$), donc $3x - 6$ est négatif pour $x$ inférieur à la racine (déterminée précédemment).\n\n\tLa fonction qui à $x$ associe $1-x$ est une fonction affine décroissante (car $-1<0$), donc $1-x$ est positif pour $x$ inférieur à la racine (déterminée précédemment).\n\n\t\tOn forme le tableau de signes :\n\n[Figure]\n\n\t\t\n\n• En déduire les variations de $f$ sur $[0\\,;\\,10]$.\n\n\t\tLes valeurs des éventuels maximums et minimums ne sont pas demandées.\n\n\t\t\n\t\tSur l'intervalle $[0 ; 1]$, $f'(x)\\leqslant 0$ et donc $f$ est décroissante.\n\n\t\tSur l'intervalle $[1 ; 2]$, $f'(x)\\geqslant 0$ et donc $f$ est croissante. (minimum local en 1)\n\n\t\tSur l'intervalle $[2 ; 10]$, $f'(x)\\leqslant 0$ et donc $f$ est décroissante. (maximum local en 2)\n\n[Figure]"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex3",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-specialite-sujet-2026-centres-etrangers-vt-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Soit $f$ une fonction définie sur $]0 ; +\\infty[$.\n\n\tOn a tracé dans le repère ci-dessous la courbe $\\mathcal{C}_{f}$ représentative de la fonction $f$ et la droite $T_{\\mathrm{A}}$ tangente à la courbe $\\mathcal{C}_{f}$ au point A de coordonnées $(1 ; 20)$.\n\n\tLa droite $T_{\\mathrm{A}}$ passe par le point B de coordonnées $(3 ; 10)$.\n\n[Figure]\n\n• Donner $f(1)$.\n\n• Déterminer la valeur de $f'(1)$.\n\n• Justifier que l'équation réduite de la tangente $T_{A}$ à $\\mathcal{C}_{f}$ au point $A$ est : $y=-5x+25$.\n\n\tPour la suite de l'exercice, la fonction $f$ est définie sur $]0 ; +\\infty[$ par\n\n\t\\[f(x)=\\dfrac{4x^{2}+7x+9}{x}.\\]\n\n\tOn admet que $f$ est dérivable sur cet intervalle.\n\n• Démontrer que pour tout $x\\in\\,]0 ; +\\infty[$, on a\n\n\t\t\t\\[f'(x)=\\dfrac{(2x-3)(2x+3)}{x^{2}}.\\]\n\n• Étudier le signe de $f'(x)$ sur $]0 ; +\\infty[$.\n\n• En déduire les variations de la fonction $f$ sur $]0 ; +\\infty[$.\n\n• Existe-t-il une tangente à $\\mathcal{C}_{f}$ parallèle à la droite d'équation  $y=3x+5$ ?  Justifier votre réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "En 2025, dans une ville, le club de basketball comptait 900 adhérents. On estime que chaque année, le club perd 10 adhérents.\n\n\tOn note $B_{n}$ le nombre d'adhérents au club de basket l'année $2025+n$.\n\n• Calculer $B_{1}$ et interpréter le résultat.\n\n\t\t\n\t\t$B_{1} = 900 - 10 = 890$. En 2026 le nombre estimé d'adhérents au club serait de 890.\n\t\t\n\n• Exprimer $B_{n}$ en fonction de $n$.\n\n\t\t\n\t\t$B_{n} = 900 - 10\\times n $\n\t\t\n\n• Justifier que le club aura perdu plus de $10 \\%$ de ses adhérents entre 2025 et 2035.\n\n\t\t\n\t\tEn 2035 le nombre estimé d'adhérents au club serait égal à $B_{10} = 900 - 10\\times 10 = 800$.\n\n\t\tUne baisse de 10 \\% par rapport à 900, correspond à un résultat de $900\\times 0.9 = 810$. $800 < 810$\n\n\t\tD'après le modèle, le club aura perdu plus de 10 \\% de ses adhérents entre 2025 et 2035.\n\t\t\n\n\tDans cette même ville en 2025, le club de handball comptait 200 adhérents.\n\n\tPour les années suivantes, on estime que le nombre d'adhérents au club de handball peut être représenté par le graphique suivant :\n\n[Figure]\n\n• Par lecture graphique, estimer, avec la précision permise par le graphique, le nombre d'adhérents au club de handball en 2028.\n\n\t\t\n\t\tPar lecture graphique, on estime à environ 350 le nombre d'adhérents au club de handball en 2028.\n\n\t\t$2025+\\mathbf{3} = 2028$\n\t\t\n\n• On modélise le nombre d'adhérents au club de handball l'année $2025+n$ par $H_{n}$ et on admet que, pour tout entier naturel $n$, $H_{n+1}=1{,}2\\times H_{n}$. Quelle est la nature de la suite $\\left(H_{n}\\right)$ ? Préciser son premier terme et sa raison.\n\n\t\t\n\t\tPour passer d'un terme au suivant on multiplie toujours par le même nombre $1.2$.\n\n\t\tLa suite est géométrique de raison $1.2$ et de premier terme $H_{0} = 200$.\n\t\t\n\n• À partir de quelle année le nombre d'adhérents au club de handball sera supérieur au nombre d'adhérents au club de basketball ? Justifier la réponse.\n\n\t\t\n\t\t$B_{8} = 900 - 8 \\times 10 = 820 $ et on lit $H_{8} > 850$ donc $H_{8} > B_{8}$.\n\t\t$B_{7} = 900 - 7 \\times 10 = 830 $ et on lit $H_{7} < 750$ donc $H_{7} < B_{7}$.\n\n\t\tAinsi l'année à partir de laquelle le nombre d'adhérents au club de handball sera supérieur au nombre d'adhérents au club de basketball est $2025+8 = 2033$.\n\t\t"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex1",
    "title": "Métropole 2026 (Secours) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 1,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Secours).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "**Partie A : Étude graphique**\n\nOn précise également que :\n\n• $\\mathcal{C}$ coupe l’axe des ordonnées au point de coordonnées (0 ; 9) et tangente l’axe\ndes abscisses au point de coordonnées (3 ; 0),\n\n• $\\mathcal{C}'$ coupe l’axe des ordonnées au point de coordonnées (0 ; 3) et l’axe des\nabscisses aux points de coordonnées (1 ; 0) et (3 ; 0).\n\n[Figure]\n\n• Donner un argument graphique qui montre que c’est bien la courbe $\\mathcal{C}'$ qui représente la dérivée de la fonction représentée par la courbe $\\mathcal{C}$, et non l’inverse.\n\n• On note $f$ la fonction représentée par la courbe $\\mathcal{C}$. Montrer qu’une équation de la tangente à la courbe $\\mathcal{C}$ au point d’abscisse 0 est $y = 3x + 9$.\n\n**Partie B**\n\nAfin d’établir l’efficacité d’un antibiotique, un biologiste étudie l'évolution d'une population de bactéries dans un milieu de culture.\n\nÀ l’instant $t = 0$, le milieu contient une population initiale de bactéries et l’antibiotique est introduit dans le milieu.\n\nLa densité de population bactérienne (en milliers de bactéries par millilitre) peut être modélisée par la fonction $f$ représentée par $\\mathcal{C}$ dans la **partie A** et définie pour tout réel $t$ par :\n\n\\[f(t) = \\e^t\\left(t^2 - 6t + 9\\right)\\]\n\noù $t$ représente le temps écoulé depuis le début de l'observation, exprimé en heure.\n\n**Données :** $\\e^1 \\approx 2,7 ; \\e^3 \\approx 20,1$.\n\n• Montrer que pour tout réel $t$, on a : $f(t) = \\e^t(t - 3)^2$.\n\nEn déduire le signe de la fonction $f$ sur $\\mathbb{R}$.\n\n• Calculer $f(0)$ et interpréter cette valeur dans le contexte de l’exercice.\n\n• Montrer que la fonction dérivée de la fonction $f$ est définie, pour tout réel $t$, par :\n\n\\[f'(t) = \\e^t\\left(t^2 - 4t + 3\\right)\\]\n\n• Étudier le signe de $f'$ sur $\\mathbb{R}$.\n\n• Dresser le tableau des variations complet de la fonction $f$ sur $[0 ; +\\infty[$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_exponentielle_1g",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A : Étude graphique**\n\n• Si $\\mathcal{C}$ était la représentation graphique de la fonction $f'$ la positivité de celle-ci sur l'intervalle $[-2 ; 3]$ entraînerait la croissance de $f$ sur cet intervalle : ce qui est faux.\n\nLa fonction $f$ est donc représentée par $\\mathcal{C}$ et sa dérivée par la courbe $\\mathcal{C}'$.\n\n• Une équation de cette tangente est $y - f(0) = f'(0)(x - 0)$.\n\nOr on lit $f(0) = 9$ et $f'(0) = 3$.\n\nUne équation de la tangente à la courbe $\\mathcal{C}$ au point d’abscisse 0 est donc $y = 3x + 9$.\n\n\\[f(t) = \\e^t\\left(t^2 - 6t + 9\\right)\\]\n\noù $t$ représente le temps écoulé depuis le début de l'observation, exprimé en heure.\n\n• On a pour tout réel $t$, $(t - 3)^2 = t^2 - 2 \\times 3 \\times t + (-3)^2 = t^2 - 6t + 9$, donc $f(t) = \\e^t(t - 3)^2$.\n\nOn sait que pour tout réel $t$, $\\e^t > 0$ et que $(t - 3)^2 \\geqslant 0$ donc le produit $\\e^t(t - 3)^2 \\geqslant 0$.\n\n• $f(0) = \\e^0(0 - 3)^2 = 1 \\times (- 3)^2 = 9$.\n\n• La fonction $f$ est dérivable comme produit de fonctions dérivables sur $\\mathbb{R}$ et sur cet intervalle en dérivant  comme un produit :\n\n$f'(t) = \\e^t\\left(t^2 - 6t + 9\\right) + \\e^t(2t - 6) = \\e^t(t^2 - 6t + 9 + 2t - 6) = \\e^t\\left(t^2 - 4t + 3\\right)$.\n\n• On sait que pour tout réel $t$, $\\e^t > 0$, le signe de $f'(t)$ est donc celui du trinôme $t^2 - 4t + 3$. Or sur le graphique de l'énoncé on voit que $f'(t)$ s'annule pour $t = 1$ et $t = 3$ effectivement $(t - 1)(t - 3) = t^2 - 4t + 3$.\n\nSur le graphique on voit aussi que $f'(t) \\geqslant 0$ sauf sur l'intervalle ]1 ; 3[.\n\nOn en déduit que la fonction $f$ est croissante sauf sur l'intervalle ]1 ; 3[.\n\n• On a $f(0) = 9,  f(1) = \\e(1 - 6 + 9) = 4\\e \\approx 10,8,  f(3) = 0$. D'où le tableau de variations de $f$ :\n\n[Figure]"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex2",
    "title": "Métropole 2026 (Secours) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Secours).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On considère un château de cartes à $N$ étages, représenté ci-contre dans le cas $N = 3$.\n\nOn souhaite déterminer combien de cartes sont nécessaires pour construire un tel château.\n\n[Figure]\n\n• Combien de triangles « pointe en haut  »{} peut-on dénombrer à l’étage 1 dans un château à $N$ étages ?\n\n• Combien de triangles « pointe en haut  »{} sont nécessaires pour construire tout le château à $N$ étages ?\n\n• Justifier que le nombre de cartes nécessaires pour construire ce château à $N$ étages est égal à :\n\n\\[\\dfrac{3N^2 + N}{2}\\]\n\n• On dispose d’un paquet de 54 cartes ; combien d’étages peut comporter au maximum un château construit avec ces cartes ? Justifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "On considère un château de cartes à $N$ étages, représenté ci-contre dans le cas $N = 3$.\n\nOn souhaite déterminer combien de cartes sont nécessaires pour construire un tel château.\n\n[Figure]\n\n• Il y a $N$ triangles « pointe en haut  »{} à l’étage 1 dans un château à $N$ étages.\n\n• Il y a en tout $S = 1 + 2 + \\ldots + N$ triangles « pointe en haut  »{} dans tout le château à $N$ étages. Or\n\n$S = 1 + 2 + \\ldots + N$ ou\n\n$S = N + N-1 + + \\ldots +1$ et en faisant la somme membres à membres des deux lignes :\n\n$2S = (N + 1) + (N + 1) + \\ldots + (N + 1) = N(N+1)$. Finalement il y a $\\dfrac{N(N+1)}{2}$\ntriangles « pointe en haut  »{} dans tout le château à $N$ étages\n\n• $\\bullet $ Les triangles « pointe en haut  »{} dans tout le château à $N$ étages contiennent $2 \\times \\dfrac{N(N+1)}{2} = N(N+1)$ cartes ;\n\n$\\bullet $ Les cartes horizontales nécessaires sont en nombre égal à :\n\n$1 + 2 + \\ldots N - 1 = \\dfrac{N(N - 1}{2}$.\n\nIl faut donc pour un château à $N$ étages :\n\n$N(N+1) + \\dfrac{N(N - 1)}{2} = + \\dfrac{2N(N + 1}{2} + \\dfrac{N(N - 1)}{2} = \\dfrac{N}{2}(2(N + 1) + (N - 1) = \\dfrac{N}{2}(2N + 2 + N - 1) = $\n\n$\\dfrac{N}{2}(3N + 1) = \\dfrac{3N^2 + N}{2}$.\n\n• Avec 54 cartes on peut construire $N$ étages, $N$ vérifiant l'inéquation :\n\n$\\dfrac{3N^2 + N}{2} \\leqslant 54 \\iff 3N^2 + N \\leqslant 108 \\iff 3N^2 + N -108 \\leqslant 0$.\n\nOr le trinôme $3N^2 + N -108$ a deux racines ($\\Delta = 1 + 4 \\times 3 \\times 108 = 1297 > 0$) :\n\n$N_1 = \\dfrac{-1 +\\sqrt{1297}}{6} \\approx 5,8$ et $N_2 = \\dfrac{-1 -\\sqrt{1297}}{6} \\approx -6,2$.\n\nLe trinôme est négatif sur l'intervalle $[-6,2 ; 5,8]$ : le plus grand naturel appartenant à cet intervalle0 est 5 : on peut donc faire avec 54 cartes au maximum 5 étages.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex3",
    "title": "Métropole 2026 (Secours) — Exercice 3",
    "year": 2026,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 3,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Métropole 2026 (Secours).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-general-sujet-12-06-2026-secours-metropole-d-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Le plan est muni d’un repère orthonormé $(O ; \\vec{i}, \\vec{j})$. Le rectangle OABC représenté ci-contre modélise une scène de spectacle vue de dessus.\n\nOn place un projecteur au point F qui permet d’éclairer la partie du plan délimitée par le polygone ABEFD.\n\n• Donner sans justification les coordonnées des points A, B, C, D, E, F dans le repère $(O ; \\vec{i}, \\vec{j})$.\n\n• Un visiteur affirme que la partie du plan éclairée par ce projecteur représente plus de 80\\,\\% de l’aire totale de la scène.\n\nCette affirmation est-elle exacte ?\n\n• Déterminer les coordonnées des vecteurs $\\overrightarrow{\\text{FD}}$ et $\\overrightarrow{\\text{FE}}$ et calculer le produit scalaire\n\n$\\overrightarrow{\\text{FD}} \\cdot 1$.\n\n• En déduire une valeur exacte du cosinus de\nl’angle $\\widehat{\\text{DFE}}$.\n\n[Figure]\n\n• Expliquer comment construire à l’aide d’une équerre le point M appartenant au segment [DF] tel que $\\overrightarrow{\\text{FD}} \\cdot \\overrightarrow{\\text{FM}} = 14$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• A(0 ; 10),  B(5 ; 10),  C(5 ; 0),  D(0 ; 3),  E(5 ; 6),  F(4 ; 0).\n\n• On calcule l'aire du pentagone ABEFD :\n\n$\\bullet \\mathcal{A}(\\text{ABCO}) = 5 \\times 10 = 50$ ;\n\n$\\bullet \\mathcal{A}(\\text{ODF}) = \\dfrac{3 \\times 4}{2} = 6$ ;\n\n$\\bullet \\mathcal{A}(\\text{CEF}) = \\dfrac{1 \\times 6}{2} = 3$ ;\n\nDonc $\\mathcal{A}(\\text{ODF}) + \\mathcal{A}(\\text{CEF}) = 6 + 3 = 9$.\n\nDonc $\\mathcal{A}(\\text{ABEFD}) = 50 - 9 = 41$.\n\nFinalement le pourcentage de scène éclairée est $\\dfrac{\\mathcal{A}(\\text{ABEFD})}{\\mathcal{A}(\\text{ABCO})} \\times 100  = \\dfrac{41}{50} \\times 100 = 82$ (\\%) : le visiteur a raison.\n\n• On a $\\overrightarrow{\\text{FD}}$ $$\\begin{pmatrix}-4 \\\\ 3\\end{pmatrix}$$,   $\\overrightarrow{FE}$ $$\\begin{pmatrix}1 \\\\ 6\\end{pmatrix}$$, puis\n\n$\\overrightarrow{\\text{FD}} \\cdot \\overrightarrow{\\text{FE}} = -4\\times 1 + 3 \\times 6 = -4 + 18 = 14$.\n\n• Par définition du produit scalaire :\n\n$\\overrightarrow{\\text{FD}} \\cdot \\overrightarrow{\\text{FE}} = \\text{FD} \\times \\text{FE} \\times \\cos \\widehat{\\text{DFE}}$  (1). On a :\n\n$\\bullet\\overrightarrow{\\text{FD}} \\cdot \\overrightarrow{\\text{FE}} = 14$ ;\n\n$\\bullet\\text{FD}^2 = (-4)^2 + 3^2 = 16 + 9 = 25$, donc FD $= 5$ ;\n\n$\\bullet\\text{FE}^2 = 1^2 + 6^2 = 1 36 = 37$, donc DE $= \\sqrt{37}$ ;\n\nL'égalité (1) s'écrit donc :\n\n$14 = 5 \\times \\sqrt{37} \\times \\cos \\widehat{\\text{DFE}}$, d'où $\\cos \\widehat{\\text{DFE}} = \\dfrac{14}{5\\sqrt{37}}$.\n\n[Figure]\n\n• On sait que le produit scalaire ne change pas si l'on remplace l'un des vecteurs par son projeté orthogonal sur l'autre vecteur, donc\n\n$\\overrightarrow{\\text{FD}} \\cdot \\overrightarrow{\\text{FE}} = \\overrightarrow{\\text{FD}} \\cdot 1$ avec M projeté orthogonal de E sur la droite (FD).\n\nIl suffit donc de faire passer l'un des côtés perpendiculaires de l'équerre par le point E, l'autre côté perpendiculaire coïncidant avec la droite (DF) (voir la figure)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex1",
    "title": "Métropole 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un loueur de bicyclettes propose deux types de bicyclettes : des bicyclettes traditionnelles et des bicyclettes électriques.\n\nIl incite ses clients à prendre une assurance.\n\nOn dispose des informations suivantes.\n\n• 60\\,\\% des clients ont loué une bicyclette traditionnelle, les autres ont loué une bicyclette électrique.\n\n• Parmi ceux qui ont loué une bicyclette traditionnelle, 25\\,\\% ont pris une assurance.\n\n• 20\\,\\% de l'ensemble des clients ont pris une assurance.\n\nOn choisit un client au hasard et on note les événements :\n\n$T$ : « le client a loué une bicyclette traditionnelle »{}.\n\n$A$ : « le client a pris une assurance »{}.\n\n• Recopier l'arbre pondéré ci-dessous et compléter les pointillés.\n\n[Figure]\n\n• Donner, par simple lecture de l'énoncé, la probabilité de l'événement $A$.\n\n• Montrer que la probabilité que le client ait loué une bicyclette traditionnelle et qu'il ait pris une assurance est égale à 0.15.\n\n• En déduire que la probabilité P\\big(\\,\\$\\overline{T}\\cap A$,\\big) est égale à 0.05.\n\n• Déterminer la probabilité que le client ait pris une assurance sachant qu'il a loué une bicyclette électrique.\n\n\tOn donnera le résultat sous la forme d'une fraction irréductible.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Puisqu'on choisit un élève au hasard parmi les sportifs de haut niveau, on est en situation d'équiprobabilité, et donc les proportions sont assimilables à des probabilités.\n\n• Voici le tableau complété :\n\n\t\t{colspec={l X[c,3cm] X[c,3.3cm] X[c,3cm] X[c,2.5cm]},\n\t\t\thline{1}={2-Z}{solid},hline{2-Z}\t\t\tvline{1}={2-Z}{solid},vline{2-Z} | Seconde | Première | Terminale | Total\n\n\t\t\tSection judo | \\textcolor{teal}{$50-40=10$} | \\textcolor{teal}{$24-(10+8)=6$} | 8 | 24\n\n\t\t\tSection aquatique | 40 | \\textcolor{teal}{$56-6=50$} | \\textcolor{teal}{$14-8=6$} | \\textcolor{teal}{$40+50+6=96$}\n\n\t\t\tTotal | 50 | \\textcolor{teal}{$120-(50+14)=56$} | 14 | 120\n\t\t\n\n• $A \\cap S$ : \"L'élève est en seconde ET en section aquatique\";\n\n\t\t$P \\big( A \\cap S \\big) = \\dfrac{40}{120}=\\dfrac{1}{3}$.\n\n• On veut calculer la probabilité $P_S(A)$. Il y a 50 élèves en seconde, donc 40 sont en section aquatique.\n\n\t\tOn a donc :  $ P_S(A) = \\dfrac{40}{50} = \\dfrac{4}{5}$.\n\n• Il y a 24 élèves en section Judo :  $P \\big( J \\big)=\\dfrac{24}{120}=\\dfrac{1}{5}$.\n\n• Parmi les 14 élèves de terminale, 8 sont en section judo.  $P_T \\big( J \\big) = \\dfrac{8}{14} = \\dfrac{4}{7}$.\n\n• On remarque que :  $P \\big( J \\big) \\neq P_T \\big( J \\big)$,   donc les évènements $J$ et $T$ ne sont pas indépendants."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex2",
    "title": "Métropole 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "*Pour chacune des affirmations suivantes, indiquer si elle est **vraie** ou **fausse**, en **justifiant** la réponse. Un réponse non justifiée n'est pas prise en compte.*\n\n\t*Les trois questions sont indépendantes.*\n\n• On considère un réel $u$.\n\n\tOn considère sur $\\mathbb{R}${} l'équation\n\t\\[(E) x^2+x-u^2=0\\]\n\n\t**Affirmation** : Quelle que soit la valeur du réel $u$, l'équation (*E*) possède deux solutions réelles distinctes.\n\n• On considère la suite (u_n) définie pour tout entier naturel $n$ par\n\t\\[u_n=2^{-n}\\]\n\n\t**Affirmation** : La suite $(u_n) est une suite géométrique de raison \\dfrac12$.\n\n• On considère la fonction $f$ définie sur $\\mathbb{R}${} par\n\t\\[f(x)=\\e^x-1\\]\n\n\tOn note $\\mathcal{C}$ la courbe représentative de la fonction $f$ dans un repère.\n\n\tOn note $\\mathcal{T}$ la tangente à la courbe $\\mathcal{C}$ au point d'abscisse $0$.\n\n\tOn note A le point de coordonnées (3;3).\n\n\t**Affirmation** : Le point A appartient à la tangente $\\mathcal{T}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**A -- Premier placement.**\n\n• $a_{1} = a_0+200 = 20200$   et   $a_{2} = a_1 +200 = 20400$.\n\n• Chaque année, le capital augmente de 200€, on a donc pour tout entier naturel $n$ :\n\n\t\t\t$a_{n+1}=a_n+200$.\n\n• On reconnaît la relation de récurrence d'une suite arithmétique. La suite $(a_n)$ est arithmétique de raison $r=200$.\n\n• La suite $(a_n)$ est arithmétique donc on a pour tout $n$ entier naturel :  $a_n=a_0+200n$.\n\n\t\tSoit ici,  $a_n=20000 +200n$.\n\n• On cherche $n$ tel que $a_n \\geqslant  22000$.\n\t\t$$\\begin{aligned}a_n \\geqslant  22000 & \\iff 20000 +200n \\geqslant  22000 \\\\ \\iff 200n \\geqslant  2000 \\\\ \\iff n \\geqslant \\dfrac{2000}{200} \\\\ \\iff n \\geqslant  10 \\\\ \t\t\\end{aligned}$$\n\n\t\tIls devront attendre 10 ans soit à partir de 2035.\n\n**B -- Second placement.**\n\n• Le capital augmente de $2\\%$, il est donc multiplié par 1,02.\n\n\t\t\t$b_1=b_0 \\times 1,02 = 20000 \\times 1,02=20400$.\n\n• En généralisant l'opération, chaque année, le capital est obtenu en multipliant le capital de l'année précédente par 1,02 :\n\n\t\t\tPour tout $n$ entier naturel :  $b_{n+1}=1,02 b_n$.\n\n• On reconnaît la relation de récurrence d'une suite géométrique.\n\n\t\t\tLa suite $(b_n)$ est géométrique de raison $q=1,02$.\n\n• La suite $(b_n)$ est géométrique donc on a, pour tout entier naturel $n$:  \n\t\t$b_n=b_0 \\times q^n$\n\n\t\tsoit $b_n= 20000 \\times 1,02^n$\n\n• Le tableau permet de dire que dès la 5ème année, ils auront le capital nécessaire à leur projet, soit en 2030.\n\n**C -- Bilan**\n\tLe deuxième placement est plus intéressant pour eux."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex3",
    "title": "Métropole 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specialite-sujet-2026-06-12-metropol-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans le plan muni d'un repère orthonormal, on considère les points P $(4;0) et K (1;0)$.\n\nOn considère le réel $x$ et on note M le point de coordonnées (x;3).\n\n[Figure]\n\n• Donner les coordonnées du vecteur $\\vectt{KP}$ ainsi que sa norme.\n\n• Exprimer en fonction de $x$ les coordonnées du vecteur $\\vectt{KM}$ ainsi que sa norme.\n\n• Montrer que le produit scalaire $\\vectt{KP}$\\cdot$\\vectt{KM}$ est égal à  3x-3.\n\n• Montrer que si l'angle $\\widehat{\\text{PKM}}$ est égal à $\\dfrac{\\pi}{3}$, alors le réel $x$ est solution de l'équation\n\t\\[(E) \\sqrt{(x-1)^2+9}=2x-2\\]\n\n• Vérifier que le réel 1+\\sqrt3 est solution de l'équation (*E*).",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_trigonometrie",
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
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-06-12-metropol-ex1",
    "title": "Métropole 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-06-12-metropol-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-06-12-metropol-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Dans un lycée, 120 élèves sont sportifs de haut niveau et sont séparés en deux sections : la section aquatique et la section judo.\n\n\tPour chaque section, les élèves peuvent être en seconde, en première ou en terminale.\n\n\tLa répartition de ces 120 élèves est donnée dans le tableau ci-dessous.\n\n\t\t{X[c,2cm]}X[c,1cm]},\n\t\t\t\thline{1}={2-Z}{solid},hline{2-Z}\t\t\t\tvline{1}={2-Z}{solid},vline{2-Z}Seconde | Première | Terminale | Total\n\n\t\t\tSection judo | | | 8 | 24\n\n\t\t\tSection aquatique | 40 | |  | \n\n\t\t\tTotal | 50 | | 14 | 120\n\t\t\n\nOn choisit au hasard un élève parmi les sportifs de haut niveau.\n\nOn considère les évènements suivants :\n\n• $S$ : «\\,l'élève est en seconde\\,»\n\n• $P$ : «\\,l'élève est en première\\,»\n\n• $T$ : «\\,l'élève est en terminale\\,»\n\n• $A$ : «\\,l'élève est en section aquatique\\,»\n\n• $J$ : «\\,l'élève est en section judo\\,»\n\n\tPour un évènement quelconque $E$ : on note $P(E)$ la probabilité de $E$ et $P_{F}(E)$ la probabilité de $E$ sachant l'évènement $F$.\n\n• Reproduire le tableau ci-dessus en complétant les données manquantes.\n\n\t*Dans les questions qui suivent, les résultats seront donnés sous forme de fraction.*\n\n• Décrire l'évènement $A \\cap S$ à l'aide d'une phrase puis calculer sa probabilité.\n\n• On choisit au hasard un élève sportif en seconde, calculer la probabilité qu'il soit en section aquatique.\n\n• Calculer la probabilité de l'évènement $J$.\n\n• Calculer $\\mathrm{P}_{T}(J)$.\n\n• Les évènements\\, $J$ et $T$ sont-ils indépendants ?\n\n\t\t\tJustifier votre réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Puisqu'on choisit un élève au hasard parmi les sportifs de haut niveau, on est en situation d'équiprobabilité, et donc les proportions sont assimilables à des probabilités.\n\n• Voici le tableau complété :\n\n\t\t{colspec={l X[c,3cm] X[c,3.3cm] X[c,3cm] X[c,2.5cm]},\n\t\t\thline{1}={2-Z}{solid},hline{2-Z}\t\t\tvline{1}={2-Z}{solid},vline{2-Z} | Seconde | Première | Terminale | Total\n\n\t\t\tSection judo | \\textcolor{teal}{$50-40=10$} | \\textcolor{teal}{$24-(10+8)=6$} | 8 | 24\n\n\t\t\tSection aquatique | 40 | \\textcolor{teal}{$56-6=50$} | \\textcolor{teal}{$14-8=6$} | \\textcolor{teal}{$40+50+6=96$}\n\n\t\t\tTotal | 50 | \\textcolor{teal}{$120-(50+14)=56$} | 14 | 120\n\t\t\n\n• $A \\cap S$ : \"L'élève est en seconde ET en section aquatique\";\n\n\t\t$P \\big( A \\cap S \\big) = \\dfrac{40}{120}=\\dfrac{1}{3}$.\n\n• On veut calculer la probabilité $P_S(A)$. Il y a 50 élèves en seconde, donc 40 sont en section aquatique.\n\n\t\tOn a donc :  $ P_S(A) = \\dfrac{40}{50} = \\dfrac{4}{5}$.\n\n• Il y a 24 élèves en section Judo :  $P \\big( J \\big)=\\dfrac{24}{120}=\\dfrac{1}{5}$.\n\n• Parmi les 14 élèves de terminale, 8 sont en section judo.  $P_T \\big( J \\big) = \\dfrac{8}{14} = \\dfrac{4}{7}$.\n\n• On remarque que :  $P \\big( J \\big) \\neq P_T \\big( J \\big)$,   donc les évènements $J$ et $T$ ne sont pas indépendants."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-06-12-metropol-ex2",
    "title": "Métropole 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-06-12-metropol-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-06-12-metropol-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "En 2025, Emma et Pierre disposent d'un capital initial de $20000 $\\,€.\n\n\tPour réaliser un projet, ils ont besoin que le capital s'élève à $22000 $\\,€.\n\n\tIls souhaitent donc placer leur capital durant plusieurs années.\n\n\tIls ont le choix entre deux placements :\n\n\t**A -- Premier placement.**\n\tAvec ce placement A, le capital augmente chaque année de $200 $\\,€ par rapport au capital de l'année précédente.\n\n\tOn note $a_{n}$ la somme disponible en $2025+n$.\n\n\tOn a donc $a_{0}=20000$.\n\n• Calculer $a_{1}$ et $a_{2}$\\,.\n\n• Exprimer $a_{n+1}$ en fonction de $a_{n}$ pour tout entier naturel $n$.\n\n• En déduire la nature de la suite $\\left(a_{n}\\right)$.\n\n\t\t\tPréciser sa raison.\n\n• Exprimer $a_{n}$ en fonction de $n$ pour tout entier naturel $n$.\n\n• À partir de quelle année auront-ils la somme nécessaire pour leur projet ?\n\n\t**B -- Second placement.**\n\n\tAvec le placement B, le capital augmente chaque année de $2\\,\\%$ par rapport au capital de l'année précédente.\n\n\tOn note $b_{n}$ la somme disponible en $2025+n$.\n\n\tOn a donc $b_{0}=20000$.\n\n• Détailler le calcul qui permet d'obtenir $b_{1}=20400$.\n\n• Exprimer $b_{n+1}$ en fonction de $b_{n}$ pour tout entier naturel $n$.\n\n• En déduire la nature de la suite $\\left(b_{n}\\right)$.\n\n\t\t\tPréciser sa raison.\n\n• Exprimer $b_{n}$ en fonction de $n$ pour tout entier naturel $n$.\n\n• Grâce à l'extrait de tableur ci-contre, on visualise le capital arrondi à l'euro près.\n\n\t\tDéterminer à partir de quelle année ils auront la somme nécessaire pour leur projet.\n\t\t.\n\n\t\t\n\t\t\t$n$ | $b_{n}$\n\n\t\t\t0 | 20000\n\n\t\t\t1 | 20400\n\n\t\t\t2 | 20808\n\n\t\t\t3 | 21224\n\n\t\t\t4 | 21649\n\n\t\t\t5 | 22082\n\n\t\t\t6 | 22523\n\n\t\t\t7 | 22974\n\n\t\t\t8 | 23433\n\n\t\t\t9 | 23902\n\n\t\t\t10 | 24380\n\t\t\n\n**C -- Bilan**\n\tQuel placement conseiller à Emma et Pierre afin qu'ils puissent réaliser leur projet le plus tôt possible ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**A -- Premier placement.**\n\n• $a_{1} = a_0+200 = 20200$   et   $a_{2} = a_1 +200 = 20400$.\n\n• Chaque année, le capital augmente de 200€, on a donc pour tout entier naturel $n$ :\n\n\t\t\t$a_{n+1}=a_n+200$.\n\n• On reconnaît la relation de récurrence d'une suite arithmétique. La suite $(a_n)$ est arithmétique de raison $r=200$.\n\n• La suite $(a_n)$ est arithmétique donc on a pour tout $n$ entier naturel :  $a_n=a_0+200n$.\n\n\t\tSoit ici,  $a_n=20000 +200n$.\n\n• On cherche $n$ tel que $a_n \\geqslant  22000$.\n\t\t$$\\begin{aligned}a_n \\geqslant  22000 & \\iff 20000 +200n \\geqslant  22000 \\\\ \\iff 200n \\geqslant  2000 \\\\ \\iff n \\geqslant \\dfrac{2000}{200} \\\\ \\iff n \\geqslant  10 \\\\ \t\t\\end{aligned}$$\n\n\t\tIls devront attendre 10 ans soit à partir de 2035.\n\n**B -- Second placement.**\n\n• Le capital augmente de $2\\%$, il est donc multiplié par 1,02.\n\n\t\t\t$b_1=b_0 \\times 1,02 = 20000 \\times 1,02=20400$.\n\n• En généralisant l'opération, chaque année, le capital est obtenu en multipliant le capital de l'année précédente par 1,02 :\n\n\t\t\tPour tout $n$ entier naturel :  $b_{n+1}=1,02 b_n$.\n\n• On reconnaît la relation de récurrence d'une suite géométrique.\n\n\t\t\tLa suite $(b_n)$ est géométrique de raison $q=1,02$.\n\n• La suite $(b_n)$ est géométrique donc on a, pour tout entier naturel $n$:  \n\t\t$b_n=b_0 \\times q^n$\n\n\t\tsoit $b_n= 20000 \\times 1,02^n$\n\n• Le tableau permet de dire que dès la 5ème année, ils auront le capital nécessaire à leur projet, soit en 2030.\n\n**C -- Bilan**\n\tLe deuxième placement est plus intéressant pour eux."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex1",
    "title": "Amérique du Nord 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Amérique du Nord 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "En juin 2019, une population de 200 marmottes a été introduite dans un massif montagneux où cette espèce était absente. Un zoologue en charge de ce projet souhaite modéliser l'évolution de cette population en fonction du temps.\n\n\tIl constate qu'entre juin 2019 et juin 2020, la population a augmenté de 20 individus.\n\n\t**Partie A : Premier modèle**\n\n\tLe zoologue propose un premier modèle où la population augmente de 20 individus tous les ans.\n\n\tOn note alors $u_{n}$ la population de marmottes que l'on peut estimer à l'aide de ce modèle en juin $2019+n$. On a donc $u_{0}=200$.\n\n• Quelle est la nature de la suite $\\left(u_{n}\\right)$ ? Préciser sa raison.\n\n• À combien peut-on estimer le nombre de marmottes en juin 2025 ?\n\n• En juin 2025, un nouveau décompte a permis de savoir que la population était de 355 individus. Ce premier modèle semble-t-il être adapté à la situation ?\n\n\t**Partie B : Second modèle**\n\n• On rappelle que la population de marmottes était de 200 individus en juin 2019 et de 220 individus en juin 2020.\n\n\t\tDe quel pourcentage la population a-t-elle augmenté entre ces deux dates ?\n\n\t\tLe zoologue propose un second modèle où la population augmente de ce même pourcentage tous les ans. Dans ce modèle, on représente la population de marmottes en juin $2019+n$ par $v_{n}$ tel que, pour tout entier naturel $n$,  $v_{n+1}=1,1\\times v_{n}$.\n\n• Quelle est la nature de la suite $\\left(v_{n}\\right)$ ? Préciser sa raison et son premier terme.\n\n• Exprimer $v_{n}$ en fonction de $n$.\n\n• On utilise un tableur pour calculer les termes de la suite $\\left(v_{n}\\right)$.\n\n\\tabcolwidth{1cm}\n\n[Figure]\n\n• Selon ce nouveau modèle, à combien peut-on estimer le nombre de marmottes en juin 2025 ?\n\n• En utilisant la donnée fournie dans la question **3** de la partie **A**, ce nouveau modèle semble-t-il pertinent ?\n\n• Au mois de juin de quelle année la population de marmottes de ce massif montagneux aura-t-elle dépassé 400 individus, selon ce modèle ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\nLes boules sont indiscernables au toucher, donc on est en situation d'équiprobabilité. Les tirages se font avec remise, donc les probabilités d'obtenir une boule verte ou une boule rouge sont indépendants de l'ordre du tirage.\n\n• Arbre pondéré complété :\n\n[Figure]\n\n• Le joueur paie $1$ €, qui contribue donc négativement au gain algébrique de la partie.\n\n\t\tIl peut recevoir $3$ € (deux rouges), 1 € (deux vertes) ou $0$ € (sinon).\n\n\t\tLe gain algébrique $X$ prend donc les valeurs :\n\t\t\\[X=3-1=2,\\qquad X=1-1=0,\\qquad X=0-1=-1.\\]\n\n• $X=-1$ correspond à « une rouge et une verte  »{} (dans un ordre ou dans l'autre).\n\n\t\tOn a donc :   $\\left\\{X = -1\\right\\} = \\left(R_1 \\cap \\overline{R_2}\\right) \\cup \\left(\\overline{R_1} \\cap R_2\\right)$.\n\n\t\tLes événements que l'on réunit sont disjoints, donc :\n\n\t\t$P(X=-1)=P\\left(R_1 \\cap \\overline{R_2}\\right) + P\\left(\\overline{R_1} \\cap R_2\\right) = \\dfrac{1}{10}\\times\\dfrac{9}{10}+\\dfrac{9}{10}\\times\\dfrac{1}{10} =\\dfrac{9}{100}+\\dfrac{9}{100}=\\dfrac{18}{100}$.\n\n\t\tOn arrive bien à :  $P(X=-1)=\\dfrac{18}{100}$.\n\n• $P(X=2)=P(R_1\\cap R_2)=\\dfrac{1}{10}\\times\\dfrac{1}{10}=\\dfrac{1}{100}$   et  \n\t\t$P(X=0)=P\\left(\\overline{R_1} \\cap \\overline{R_2}\\right) =  \\dfrac{9}{10}\\times\\dfrac{9}{10}=\\dfrac{81}{100}$.\n\n\t\t\t\n\t\t\t\t$x_k$ | $-1$ | $0$ | $2$\n\n\t\t\t\t$P(X=x_k)$ | $\\dfrac{18}{100}$ | $\\dfrac{81}{100}$ | $\\dfrac{1}{100}$\n\n\t\t\t\n\n\t\tOn peut se rassurer, en vérifiant :   $\\dfrac{18}{100}+\\dfrac{81}{100}+\\dfrac{1}{100}=1$.\n\n• On a:   $$\\begin{aligned}E(X)&=x_1\\times P(X = x_1) + x_2\\times P(X = x_2) + x_3\\times P(X = x_3) \\\\ \t\t\t&=(-1)\\times\\dfrac{18}{100}+0\\times\\dfrac{81}{100}+2\\times\\dfrac{1}{100} \\\\ \t\t\t&=\\dfrac{-18 + 0 +2}{100} \\\\ \t\t\t&=\\dfrac{-16}{100}=-0,16\\end{aligned}$$.\n\n\t\t*Interprétation *: sur un grand nombre de parties, le joueur perd en moyenne $0,16$ € (soit $16$ centimes) par partie. Le jeu est défavorable au joueur (et donc favorable au forain).\n\n**Partie B**\n\nOn va reproduire le même raisonnement qu'à la partie A, avec un changement dans les probabilités, pour refléter la nouvelle répartition entre les boules vertes et les boucles rouges. L'arbre adapté est donc :\n\n[Figure]\n\n• Comme en partie A, $Y$ prend les valeurs $-1$, $0$ et $2$ avec :\n\n\t$P(Y=2)=P(R_1\\cap R_2)=\\left(\\dfrac{n}{10}\\right)^{2}=\\dfrac{n^{2}}{100}$\n\n\tPuis,  $$\\begin{aligned}P(Y=-1)&=P\\left(\\overline{R_1} \\cap R_2\\right) + P\\left(R_1 \\cap \\overline{R_2}\\right) =\\dfrac{n}{10}\\times\\dfrac{10-n}{10} + \\dfrac{10-n}{10}\\times\\dfrac{n}{10} \\\\ \t\t&=2\\times\\dfrac{n}{10}\\times\\dfrac{10-n}{10}=\\dfrac{2n(10-n)}{100}.\\end{aligned}$$\n\n\tOn ne calcule pas $P(Y = 0)$, car dans le calcul de l'espérance, cette probabilité sera multipliée par la valeur 0, donc sans effet sur l'espérance.\n\n\tD'où :  $$\\begin{aligned}E(Y)&=2\\times P(Y=2)+0\\times P(Y=0)+(-1)\\times P(Y=-1) \\\\ \t\t&=\\dfrac{2n^{2}}{100}-\\dfrac{2n(10-n)}{100}\n\t\t=\\dfrac{2n^{2}-20n+2n^{2}}{100}\n\t\t=\\dfrac{4n^{2}-20n}{100}.\\end{aligned}$$\n\n\tOn arrive bien à l'expression donnée dans le sujet.\n\n• Le jeu est équitable lorsque $E(Y)=0$.\n\n\tOn résout :  $$\\begin{aligned}\\dfrac{4n^{2}-20n}{100}=0\n\t\t&\\iff 4n(n-5)=0\n\t\t&\\iff n=0 \\text{ ou } n=5.\\end{aligned}$$\n\n\tIl y a donc deux situations où le jeu est équitable :\n\n• La valeur $n=0$ correspond à une urne sans boule rouge. Ce n'est pas très intéressant : on tire toujours deux vertes, ce n'est plus vraiment un jeu de hasard.\n\n• Le cas pertinent est donc pour $n=5$ boules rouges : avec $5$ boules rouges (et $5$ vertes), le jeu est équitable entre le joueur et le forain.\n\n\t*Remarque *: La question n'était pas posée, mais dans le calcul de l'espérance de $Y$, on voit que le numérateur est un polynome de degré 2, dont le coefficient dominant est 4 donc positif et les racines sont 0 et 5, donc on peut dire que pour $n$ compris strictement entre 0 et 4 (c'est à dire avec un nombre de boules rouges compris entre 1 et 4, puisque ce nombre doit être entier), alors le jeu a une espérance négative, et est favorable au forain, pour un nombre de boules rouges compris entre 6 et 10, il est favorable au joueur."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex2",
    "title": "Amérique du Nord 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Amérique du Nord 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Les 200 adhérents d'une salle de sport ne pratiquent qu'une seule activité parmi les deux activités suivantes : le step et le crossfit. La répartition des adhérents est donnée dans le tableau suivant.\n\n\t\t}\\arraybackslash}X|}}\n\t\t\t\n | Step | Crossfit | Total\n[0.5cm]\n\n\t\t\tHomme | 20 | 80 | 100\n[0.5cm]\n\n\t\t\tFemme | 60 | 40 | 100\n[0.5cm]\n\n\t\t\tTotal | 80 | 120 | 200\n[0.5cm]\n\n\tOn choisit un adhérent au hasard parmi les 200 adhérents.\n\n\tOn considère les évènements suivants :\n\n• $F$ : « l'adhérent est une femme  »{} ;\n\n• $H$ : « l'adhérent est un homme  »{} ;\n\n• $S$ : « l'adhérent pratique le step  »{} ;\n\n• $C$ : « l'adhérent pratique le crossfit  »{}.\n\n• Déterminer la probabilité $\\text{P}(F)$ de l'évènement $F$.\n\n• Déterminer la probabilité que l'adhérent soit un homme qui pratique le step.\n\n• Déterminer la probabilité de l'évènement $F\\cap S$.\n\n• Les évènements $F$ et $S$ sont-ils indépendants ? Justifier la réponse.\n\n• On choisit au hasard une femme parmi les adhérents.\n\n\t\tQuelle est la probabilité qu'elle pratique le crossfit ?\n\n• Déterminer la probabilité $\\text{P}_{C}(F)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\n[Figure]\n\n• À $11$ h, la lecture graphique donne une puissance d'environ $5,75$ kW (à la précision permise par le graphique, voir le tracé en ligne tiretée).\n\n• On lit les abscisses des points de la courbe situés de la droite d'équation $y=5$. (voir le tracé en ligne pointillée).\n\tOn obtient approximativement :\t  $f(x)\\geqslant 5$   pour $x\\in[10,5 ; 15,5]$.\n\n\t*Interprétation *: la puissance des panneaux solaires est supérieure ou égale à $5$ kW entre environ 10 h 30 et 15 h 30, soit pendant environ 5 heures dans la journée.\n\n**Partie B**\n\n• Chaque année, le tarif augmente de $6 \\%$ : on obtient le tarif d'une année en prenant le tarif de l'année précédente, multiplié par $1,06$.\n\n\tLa suite $\\left(c_{n}\\right)$ est donc géométrique, de raison $q=1,06$ (et de premier terme $c_{0}=0,15$).\n\n• Comme la suite est géométrique, pour tout entier naturel $n$ :   $c_{n}=c_{0}\\times q^{\\,n}=0,15\\times 1,06^{\\,n}$.\n\n• L'année 2030 correspond à $2020 + 10$, donc $n=10$.\n\n\tLe coût pour $1$ kWh en 2030 est donc :  $c_{10}=0,15\\times 1,06^{10}$.\n\n• `c` représente le coût (en euros) de $1$ kWh pour l'année considérée ($2020+n$) ;\n\n\t\t`S` représente l'économie totale cumulée (en euros) réalisée grâce aux panneaux solaires depuis 2020. Pour chaque exécution de la boucle `while`, on ajoute à la somme économisée précédemment la somme économisée cette année là, en multipliant la quantité d'énergie non achetée (2000 kWh), par le prix d'achat. Puis, aux deux lignes suivantes, on met à jour l'indice de l'année, et le prix de l'énergie l'année suivante.\n\n• Le programme affiche $16$ : il faut $16$ années pour que l'économie cumulée `S` dépasse 7000 €, c'est-à-dire le coût d'installation.\n\n\t\tSelon cette modélisation, l'investissement de Camille sera rentabilisé au bout de $16$ ans, en 2020 + 16 = 2036."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex3",
    "title": "Amérique du Nord 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Amérique du Nord 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-amerique-du-no-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On considère ci-dessous la représentation graphique d'une fonction $f$ définie sur $[-2 ; 4]$. On a également tracé sa tangente au point $A$ d'abscisse $-1$.\n\n• Par lecture graphique, donner la valeur de :\n\n• $f(3)$\n\n• $f'(-1)$\n\n• On admet que la fonction $f$ est définie sur $[-2 ; 4]$ par  $f(x)=-x^{2}+2x+8$.\n\n• Calculer $f'(x)$ pour $x$ appartenant à $[-2 ; 4]$.\n\n• Étudier le signe de $f'(x)$ sur $[-2 ; 4]$.\n\n• Donner les variations de $f$ sur $[-2 ; 4]$.\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Pour tout $x\\in\\mathbb{R}$, $f(x)=(4x-4)\\e^{-0,5x}+5$.\n\n\tOn a $f$ de la forme :  $f = u \\times v + 5$,  et donc : $f'=u'v + uv' + 0$.\n\n\tOn dérive le produit $u\\times v$ avec : $u : x\\longmapsto 4x-4$,  donc  $u': x \\longmapsto 4$,\n\n\tet  $v : x\\longmapsto \\e^{-0,5x}$, donc  $v':x\\longmapsto -0,5\\,\\e^{-0,5x}$.\n\n\t$\\forall x \\in$$\\mathbb{R}$,\n$$\\begin{aligned}\\\\ f'(x)&=u'(x)v(x)+u(x)v'(x) + 0 \\\\ &=4\\e^{-0,5x}+(4x-4)\\times(-0,5)\\e^{-0,5x} \\\\ &=\\big[4-0,5\\times(4x-4)\\big]\\e^{-0,5x} \\\\ &=\\big[4-2x+2\\big]\\e^{-0,5x} \\\\ &=(-2x+6)\\e^{-0,5x}.\\end{aligned}$$\n\n\tOn arrive bien à l'expression donnée pour la fonction $f'$.\n\n• La fonction exponentielle est à valeurs strictement positives, donc pour tout $x\\in\\mathbb{R}$, $\\e^{-0,5x}>0$.\n\n\tLe signe de $f'(x)$ est celui de $-2x+6$.\n\t$-2x+6=0\\Longleftrightarrow x=3$, et  $-2x+6>0\\Longleftrightarrow x<3$.\n\n\tOn en déduit donc :\n\n• sur $]-\\infty ; 3]$, $f'$ est à valeurs positives, et donc $f$ est croissante;\n\n• sur $[3\\,;\\,+\\infty[$, $f'$ est à valeurs négatives et donc $f$ est décroissante.\n\n\tOn peut donc donner le tableau de variations :\n\n[Figure]\n\n• La tangente à $\\mathcal{C}_{f}$ est horizontale quand $f'(x)=0$, c'est-à-dire en $x=3$ uniquement.\n\n\t$f(3)=(4\\times 3-4)\\e^{-0,5\\times 3}+5=8\\e^{-1,5}+5$.\n\n\t$\\mathcal{C}_{f}$ admet donc un seul point à tangente horizontale.\n\n\tLes coordonnées exactes de ce point sont : $\\left(3\\,;\\,8\\e^{-1,5}+5\\right)$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-antilles-hp-v2-ex1",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-antilles-hp-v2-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-antilles-hp-v2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Dans un lycée, on peut s'inscrire à deux clubs qui proposent des activités artistiques ou sportives.\n\nOn constate que :\n\n• 40\\,\\% des élèves inscrits aux clubs ont choisi des activités artistiques;\n\n• parmi les élèves ayant choisi des activités artistiques, 20\\,\\% ont aussi choisi des activités sportives;\n\n• parmi les élèves n'ayant pas choisi des activités artistiques, 40\\,\\% ont choisi de faire des activités sportives.\n\nParmi l'ensemble des élèves inscrits à ces clubs, on choisit un élève au hasard.\n\nOn note les événements suivants :\n\n• $A$ : « l'élève choisi est inscrit à une activité artistique »{};\n\n• $S$ :  « l'élève choisi est inscrit à une activité sportive »{};\n\n*Pour un événement quelconque  $E$,  on note  $\\overline{E}$  l'événement contraire de  $E$,  $P(E)$  la probabilité de  $E$  et  $P_F (E)$  la probabilité de  $E$  sachant l'événement  $F$.*\n\n• Déterminer P_A(S) et P_{\\overline{A}} (S).\n\n• Recopier et compléter sur votre copie l'arbre de probabilité suivant :\n\n[Figure]\n\n• Calculer $P(A\\cap S)$ et P(\\$overline{A}\\cap S)$.\n\n\tOn admet que $P(S)=0.32$.\n• Calculer P_S(A).\n\n\tInterpréter la réponse.\n\n• Les événements $A$ et $S$ sont-ils indépendants ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• En janvier 2026, il s'est passé un an, donc la valeur de la voiture a perdu 10\\,\\% de sa valeur initiale.\n\n\t\tAppliquer une baisse de 10\\,\\%, c'est multiplier par :  $q = 1 - \\dfrac{10}{100} = 1 - 0,1 = 0,9$.\n\n\t\t$10000 \\times 0,9 = 9000.$ \tLa valeur de la voiture en janvier 2026 est de 9000 €.\n\n• Pour l'année $n+1$, la valeur de la voiture ($u_{n+1}$) est égale à la valeur de l'année précédente ($u_n$), diminuée de 10\\,\\% (donc multipliée par $q = 0,9$),\n\n\t\tdonc on a bien :  $u_{n+1} = 0,9u_n$.\n\n• La relation de récurrence ainsi établie est caractéristique d'une suite géométrique.\n\n\tAinsi, $(u_n)$ est une suite géométrique, de premier terme $u_0 = 10000$ et de raison $q = 0,9$.\n\n• On applique la formule qui donne le terme général d'une suite géométrique.\n\n\tPour tout $n$ entier naturel, on a donc :  $u_n = u_0\\times q^n$\n\n\tSoit, ici:  $u_n = 10000\\times 0,9^n$.\n\n• On a :  $2030 = 2025 + 5$.\n\n\tOn cherche donc à calculer $u_5$.\n\n\tOn a donc :  $u_5 = 10000\\times 0,9^5 = 10000 \\times 0,59049 = 5904,9$.\n\n\tEn janvier 2030, la valeur de la voiture est de 5904,9 €.\n\n• Ici, la variable `U` contient la valeur 10000, c'est-à-dire la valeur du terme d'indice 0 de la suite $(u_n), la variable `N` contient l'indice correspondant$.\n\n\tTant que la valeur contenue dans `U` n'est pas strictement inférieure à `A`, c'est-à-dire tant que cette valeur est supérieure ou égale à `A`, alors on va remplacer dans `U` la valeur par la valeur du terme suivant dans la suite $(u_n), en appliquant la relation de récurrence, et on va mettre à jour l'indice correspondant$.\n\n\tOn obtient ainsi le programme :\n\n```python\n\ndef seuil(A) :\n\tN = 0\n\tU = 10000\n\twhile U >= A :\n\t\tU = 0.9*U\n\t\tN = N+1\n\treturn N\n\n```\n\n• l'appel `seuil(5000)` renvoie 7. Cela signifie que la valeur de la voiture est strictement inférieure à 5000 € pour la première fois après 7 ans, c'est-à-dire en 2032.\n\n• Si la voiture perd plus des trois quarts de sa valeur, cela signifie qu'elle vaut désormais strictement moins d'un quart de sa valeur initiale de 10000 €, soit strictement moins de 2500 €.\n\n\tD'après l'appel `seuil(2500)`, ceci arrivera 14 ans après 2025, c'est-à-dire en 2039.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-antilles-hp-v2-ex2",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-general-specifique-sujet-2026-antilles-hp-v2-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-general-specifique-sujet-2026-antilles-hp-v2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On compte le nombre d'arbres de deux forêts où de nouveaux arbres sont plantés chaque année.\n\n**Partie A : Première forêt**\n\nDans cette forêt, au 1er janvier 2010, on dénombrait 1200 arbres.\n\nOn suppose que le nombre d'arbres augmente de 100 par an.\n\nOn modélise cette évolution par une suite (u_n), où $u_n$ représente le nombre d'arbres dans cette forêt au 1er janvier de l'année 2010+n pour tout entier naturel $n$.\n\nAinsi, on a $u_0=1200$\n\n• Calculer $u_1$ et $u_2$.\n\n\tInterpréter $u_2$ dans le contexte de l'exercice.\n\n• Exprimer u_{n+1} en fonction de $u_n$ pour tout entier naturel $n$.\n\n\tEn déduire la nature de la suite $(u_n)$ et préciser sa raison $r$.\n\n• Exprimer $u_n$ en fonction de $n$.\n\n• D'après ce modèle, à partir de quelle année la forêt comptera-t-elle plus de 2950 arbres ?\n\n**Partie B :  Seconde forêt**\n\nDans cette forêt, au 1er janvier 2010, on dénombrait 1000 arbres.\n\nOn suppose que le nombre d'arbres augmente de 5\\,\\% par an.\n\nOn modélise cette évolution par une suite (v_n), où $v_n$ représente le nombre d'arbres dans cette forêt au 1er janvier de l'année 2010+n pour tout entier naturel $n$.\n\nAinsi, on a $v_0=1000$\n\n• Calculer le nombre d'arbres au 1er janvier 2011.\n\n• Déterminer la nature de la suite (v_n)$ et préciser sa raison $r.\n\n• D'après ce modèle, on estime qu'au 1er janvier 2030, il y aura environ 2653 arbres sur la parcelle.\n\n\tQuel terme de la suite a-t-on calculé?\n\n\tQuel a été le calcul effectué ?\n\n**Partie C :  Comparaison des évolutions**\nGrâce à l'extrait de tableur ci-dessous, on visualise le nombre d'arbres arrondi à l'unité dans les deux forêts.\n\n\t{X[c]|}\n$n$0 | 1 | 2 | 3 | \\dots | 26 | 27 | 28 | **29**\n\n$u_n$1200 | 1300 | 1400 | 1500 | \\dots | 3800 | 3900 | 4000 | **4100**\n\n$v_n$1000 | 1050 | 1103 | 1158 | \\dots | 3556 | 3733 | 3920 | **\t4116**\n\nInterpréter dans le contexte de l'exercice les résultats de la dernière colonne.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Comme on interroge un spectateur au hasard, on est en situation d'équiprobabilité, et les proportions données dans l'énoncé sont assimilables à des probabilités.\n\n\tOn peut donc compléter l'arbre ci-dessous :\n\n[Figure]\n\n• On a, d'après la propriété des probabilités conditionnelles :\n\n\t$P(A \\cap J) = P(A) \\times P_{A}(J) = 0,6 \\times 0,4 = 0,24$.\n\n\tDans le contexte de l'exercice, cela signifie que 24\\,\\% des spectateurs sont des personnes à la fois jeunes et abonnées.\n\n• Les évènements $A$ et $\\overline{A}$ forment une partition de l'univers, donc, d'après la loi des probabilités totales, on a :\n\n\t$P\\big(J\\big) = P\\big(A \\cap J\\big) + P\\big(\\overline{A} \\cap J \\big) = 0,24 + 0,4 \\times 0,2 = 0,24 + 0,08 = 0,32$.\n\n\tOn a bien trouvé $P(J) = 0,32$. Cela signifie que 32\\,\\% des spectateurs sont jeunes.\n\n• L'affirmation peut être traduite sous forme d'inégalité mathématique : $P_J(A) > \\dfrac{1}{2}$.\n\n\tOr, d'après la définition des probabilités conditionnelles : $P_{J}(A) = \\dfrac{P(A \\cap J)}{P(J)} = \\dfrac{0,24}{0,32} = \\dfrac{24}{32} = \\dfrac{3}{4} > \\dfrac{1}{2}$.\n\n\tL'affirmation est donc correcte, quand on interroge un spectateur jeune au hasard, il y a trois chances sur quatre, donc plus d'une sur deux, qu'il soit abonné.\n\n• La variable aléatoire $X$ prend trois valeurs : 5, 2 et 0.\n\n\t\tOn a dès lors la loi de probabilité pour $X$ :\n\n\t\t\t$k$ | 0 | 2 | 5\n\n\t\t\tévènement $\\big\\{X = k\\big\\}$ | $A \\cap J$ | $A \\cap \\overline{J}$ | $\\overline{A}P(X = k)$ | 0,24 | $0,6 \\times 0,6 = 0,36$ | 0,4\n\t\t\n\n• On applique la formule qui définit l'espérance :\n\n\t\t$\\mathrm{E}(X) = 0 \\times P(X = 0) + 2 \\times P(X = 2) + 5 \\times P(X = 5) = 0 + 2 \\times 0,36 + 5 \\times 0,4 = 0 + 0,72 + 2 = 2,72$.\n\n\t\tDans le contexte de l'exercice, cela signifie que le prix moyen payé par les spectateurs de ce cinéma est de 2,72\\,€.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-sujet-spe-2026-11-17-amerique-du-su-ex1",
    "title": "Amérique du Sud 2026 (Novembre) — Exercice 1",
    "year": 2026,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Sud 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Amérique du Sud 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-sujet-spe-2026-11-17-amerique-du-su-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-sujet-spe-2026-11-17-amerique-du-su-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On s'intéresse dans cet exercice à l'évolution de la population du grand hamster d'Alsace dans son milieu naturel.\n\nSi rien n'est fait, une étude a démontré que le nombre de hamsters dans ce milieu devrait baisse de 5\\% chaque année.\n\nEn 2025, on avait recensé 3200 individus.\n\n\t\t\t**Partie A**\n\n• D'après l'étude, combien y aurait-il de hamsters dans ce milieu en 2026 ?\n\n• On définit $(u_n) la suite qui représente le nombre de hamsters qu'il y aurait en 2025+n$ d'après l'étude.\n\n• Quelle est la nature de cette suite ?\n\n• Donner l'expression de $u_n$ en fonction de $n$, pour tout $n$ entier naturel.\n\n• Donner le calcul permettant selon ce modèle de prévoir le nombre de hamsters dans ce milieu en 2040.\n\n\t\t\t\t*On ne demande pas d'effectuer ce calcul.*\n\n\\fcolorbox{black{white}{\n\n\t\t\tAide aux calculs\n\n\t\t\t$0.05\\times3200=160$\n\n\t\t\t\t\t\t0.5\\times3200=1600$1.05\\times3200=3360$\n\n\t\t\t\t\t\t\t\t\t\t\t\t0.95\\times3200=3040\\par\n\n\t\t**Partie B**\n\n\tUne association, qui cherche à préserver la biodiversité de ce milieu, décide de réintroduire chaque année 300 hamsters adultes.\n\n\tOn admet que, pour tout n entier naturel, le nombre de hamsters de 2025+n dans ce milieu est modélisé par la suite (v_n) définie par :\n\n\t\tv_0=3200 et v_{n+1=0.95\\times v_n+300\n\n• Calculer v_1.\n\n• On admet que v_2=3473.\n\nQuel calcul permet d'obtenir ce résultat ?\n\n• La suite (v_n) est-elle géométrique ?\n\nJustifier votre réponse.\n\n\\fcolorbox{black}{white}{\n\n\t\t\t{Aide aux calculs (arrondis au millième)}\n\n$\\dfrac{3200}{3473} \\approx0.921$\n$\\dfrac{3340}{3200} \\approx1.044$\n$\\dfrac{3473}{3340} \\approx1.040$\n$\\dfrac{3473}{3200} \\approx1.085$\n• À l'aide du tableau ci-contre, conjecturer la limite de la suite (v_n) et interpréter cette conjecture dans le contexte de l'exercice.\n\n,cells={m},hlines,vlines}\n\t$n$Valeur de $v_n$ arrondie à l'unité\n\n\t0 | 3200\n\n\t\t1 | 3340\n\n\t\t2 | 3473\n\n\t\t3 | 3599\n\n\t\t4 | 3719\n\n\t\t5 | 3833\n\n\t\t10 | 4324\n\n\t\t50 | 5785\n\n\t\t100 | 5983\n\n\t\t140 | 5998\n\n\t\t150 | 5999\n\n• Une personne de l'association utilise la fonction ci-dessous écrite en langage Python.\n\n\tLa commande `stop(5000)` renvoie la valeur 21.\n\n\tInterpréter ce résultat dans le contexte de l'exercice.\n\n\\fcolorbox{black}{white}{\n\n\\ttfamily\\ifdefined\\ind\n  \t\\pgfmathsetmacro{\\indent}{int(#1*4)}\n\t\\par\n\n\\else\n \\newcommand{\\ind}[1]{\n\t\\pgfmathsetmacro{\\indent}{int(#1*4)}\n\t\\par\n\n\\fi\n\\ind{0}def stop(S) :\n\\ind{1}n = 0\n\\ind{1}v=3200\n\\ind{1}while v<S:\n\\ind{2}v=0.95*v+300\n\\ind{2}n=n+1\n\\ind{1}return n\n\n}\\par\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A : Etude des alvéoles de la ruche**\n\n• 1 jour après l'installation, il y a 180 alvéoles\n\n2 jours après l'installation, il y en a 280.\n\n• Après trois semaines, cela fait après 21 jours.\nLes abeilles auront donc construit $100 \\times 21= 2100$ alvéoles.\n\nAu total, il y en aura 2180.\n\n• La ruche ne peut pas contenir plus de 7 000 alvéoles, cela signifie que les abeilles ne peuvent pas construire plus de 6920 alvéoles.\n\nOr $\\dfrac{6920}{100}=69,20$, donc après 69 jours, il ne restera la place que pour 20 alvéoles.\n\n**Partie B : Etude du nombre d'abeilles de la colonie**\n\n• Après une semaine, il y a deux fois plus d'abeilles, soit 400.\n\n• On a $v_0=200$ et $v_1=400$\n\n• Le nombre d'abeilles double en 1 semaine donc on a $v_{n+1}=2 v_n$.\n\nC'est l'expression C.\n\n• La suite $(v_n)$ est géométrique de raison $q=2$ et de premier terme $v_0=200$\n\n• D'après le cours, on a $v_n=200 \\times 2^n$\n\n• $v_{13}=200 \\times 2^{13} = 200 \\times 8192 = 1638400$\n\n• Le nombre d'abeilles dépasse 50000 à partir de la 8e semaine.\n\n• L'instruction mystere(3) renvoie $v_3=1600$.\n\n• Cela signifie qu'après 3 semaines, il y aura 1600 abeilles.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-sujet-spe-2026-11-17-amerique-du-su-ex2",
    "title": "Amérique du Sud 2026 (Novembre) — Exercice 2",
    "year": 2026,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Sud 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Amérique du Sud 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-sujet-spe-2026-11-17-amerique-du-su-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-sujet-spe-2026-11-17-amerique-du-su-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**L'exercice est constitué de deux parties indépendantes.**\n\nUn créateur souhaite façonner un pendentif en or dont le croquis est représenté ci-contre. Il est composé de deux parties :\n\n• un rectangle en or en partie haute;\n\n• un demi-disque en partie basse dont seul le secteur angulaire central sera constitué d'or.\n\n[Figure]\n\n\t**Partie A**\n\nIl a tracé dans le repère orthonormé ci-contre, le schéma de son bijou en respectant les proportions voulues (une unité de longueur ne correspond pas à 1 cm).\n\n\tOn admet que les points A, B, C et D ont pour coordonnées respectives A $(-3;-4), B (3;-4)$, C $(5;0) et D (5;6)$. Le quadrilatère CDEF est un rectangle.\n\n[Figure]\n\n• Justifier que le point A appartient bien au cercle de centre O et de rayon 5.\n\n• On admet que la droite (AD) a pour équation 5x-4y-1=0.\n\nDonner, sans justification, les coordonnées d'un vecteur directeur et d'un vecteur normal de cette droite.\n\n• Pour l'aider à construire son bijou, l'artisan s'interroge sur la position des points A, O, B et D.\n\n• Les points A, O et D sont-ils alignés ? Justifier.\n\n• Les droites (AD) et (OB) sont-elles perpendiculaires ? Justifier.\n\n• Afin de pouvoir calculer la surface d'or à façonner, le bijoutier a besoin de connaître la mesure du secteur angulaire central, c'est à dire de \\widehat{AOB.\n\n• Calculer le produit scalaire $\\overrightarrow{OA}$\\cdot$\\overrightarrow{OB}$.\n\n• Déterminer une valeur approchée arrondie au degré près de l'angle \\widehat{AOB}.\n\nOn s'aidera du tableau de valeurs ci-dessous :\n\n},cells={m},hlines,vlines\nValeur du cosinus | -$\\dfrac{19}{25}$ $\\dfrac{7}{25}$ $\\dfrac{13}{25}$\\dfrac35$\\dfrac{24}{25}$\n\nAngle géométrique correspondant arrondi au degré près | $139\\degres$ $74\\degres$ $59\\degres$ $53\\degres$ $16\\degres$\n\n\t**Partie B - \\'{E}tude du coût de production minimal**\n\nLe bijoutier peut produire entre 0 et 60 pendentifs par mois.\n\nOn admet que l'on peut modéliser le **coût unitaire** de production d'un pendentif par la fonction $f$ définie sur \\bigl]0;6\\bigr] par :\n\n\tf(x)=(x-6)$\\e^{0.2x}$+8\n\noù $x$ est exprimé en dizaine de pendentifs et $f(x)$ en milliers d'euros.\n\nPar exemple : $f(3)\\approx 2.534$ signifie que pour une production de 30 pendentifs, chacun des pendentifs a coûté 2534 euros pour sa production.\n\nQuel que soit le nombre d'unités produites, chaque pendentif sera mis en vente au prix unitaire de 8500 €.\n\n• Dans cette question, on admet que le bijoutier produit 60 pendentifs.\n\n• Quel sera alors le coût unitaire d'un pendentif ?\n\n• Si le bijoutier vend l'ensemble de sa production, combien gagnerait-il une fois les coûts de production déduits ?\n\n• On admet que $f$ est dérivable sur \\bigl]0 ; 6\\bigr] et on appelle $f'$ la dérivée de $f$.\n\n\tMontrer que, pour tout réel $x$ appartenant à \\bigl]0 ; 6\\bigr], on a:\n\n\t\tf'(x)=0.2(x-1)$\\e^{0.2x}$\n\n• \\'{E}tudier le signe de $f'(x)$ pour tout $x$ dans l'intervalle \\bigl]0 ; 6\\bigr] et en déduire les variations de $f$ sur \\bigl]0;6\\bigr].\n\n• Quel nombre de pendentifs doit fabriquer le bijoutier pour que le coût unitaire soit le plus faible possible ?\n\n• Préciser alors la valeur exacte de ce coût unitaire minimal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "La fonction définie sur $\\mathbb{R}$ par $f(x)=(2x+2)(x-3)$\n}{}\n\n• est une fonction du second degré avec $a=2>0$ donc elle est représentée par une parabole, et les branches de la parabole sont tournées vers le haut.\n\n• a pour racines $-1$ et 3.\n\nEn effet, \n$$\\begin{aligned}f(x)=0 &\\iff (2x+2)(x-3)=0 &\\iff x=-1  ou  x=3\\end{aligned}$$\n\nOn en déduit que les points d'intersection de la parabole et de l'axe des abscisses ont pour abscisses $-1$ et 3.\n\\\nLa courbe correspondante est la courbe A\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex1",
    "title": "Amérique du Nord 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Amérique du Nord 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Durant une fête foraine, une urne contient dix boules. Chaque boule est soit verte, soit rouge, indiscernable au toucher.\n\n\tUn jeu est proposé aux personnes présentes à la fête foraine. Pour y participer le joueur doit d'abord payer 1 euro.\n\n\tEnsuite,\n\n• le joueur tire une première boule qu'il donne au forain, celui-ci note sa couleur puis remet la boule dans l'urne;\n\n• le joueur tire une deuxième boule, le forain note la couleur de ce deuxième tirage et remet à nouveau la boule dans l'urne.\n\n\tVoici les récompenses qu'il obtient :\n\n• si le joueur a tiré deux boules rouges, il reçoit 3 euros ;\n\n• si le joueur a tiré deux boules vertes, il reçoit 1 euro ;\n\n• sinon il ne reçoit pas d'argent.\n\n\t**Partie A**\n\tDans cette partie, on considère que cette urne contient 1 boule rouge et 9 boules vertes.\n\n\tOn note :\n\n• $R_{1}$ l'événement : « La première boule tirée est rouge.  »{}\n\n• $R_{2}$ l'événement : « La deuxième boule tirée est rouge.  »{}\n\n• Recopier et compléter l'arbre pondéré ci-dessous représentant la situation.\n\n[Figure]\n\n• On note $X$ la variable aléatoire donnant le gain algébrique du joueur, c'est-à-dire la différence entre la somme reçue après les deux tirages et les frais de participation au jeu de 1 euro.\n\n• Donner les valeurs prises par la variable aléatoire $X$.\n\n• Montrer que $P(X=-1)=\\dfrac{18}{100}$.\n\n• Recopier sur votre feuille et compléter le tableau suivant donnant la loi de probabilité de $X$ :\n\n\t\t\t\t,hlines,vlines,width=0.7\\linewidth}\n\t\t\t\t\t$k$ | |  | \n\n\t\t\t\t\t$P(X=k)$ | |  | \n\n\t\t\t\t\n\n• Calculer l'espérance de $X$. Interpréter le résultat.\n\n\t**Partie B**\n\n\tDans cette partie, on considère que cette urne contient maintenant $n$ boules rouges et $10-n$ boules vertes où $n$ est un nombre entier naturel avec $0 \\leq n \\leq 10$.\n\n\tOn note $Y$ la variable aléatoire donnant le gain algébrique après les deux tirages.\n\n• Démontrer que  $E(Y)=\\dfrac{4 n^{2}-20 n}{100}$.\n\n\t\tOn expliquera la démarche mise en œuvre. Toute démarche, même incomplète, sera prise en compte dans la notation.\n\n• Pour combien de boules rouges dans l'urne le jeu est-il équitable entre le joueur et le forain?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\nLes boules sont indiscernables au toucher, donc on est en situation d'équiprobabilité. Les tirages se font avec remise, donc les probabilités d'obtenir une boule verte ou une boule rouge sont indépendants de l'ordre du tirage.\n\n• Arbre pondéré complété :\n\n[Figure]\n\n• Le joueur paie $1$ €, qui contribue donc négativement au gain algébrique de la partie.\n\n\t\tIl peut recevoir $3$ € (deux rouges), 1 € (deux vertes) ou $0$ € (sinon).\n\n\t\tLe gain algébrique $X$ prend donc les valeurs :\n\t\t\\[X=3-1=2,\\qquad X=1-1=0,\\qquad X=0-1=-1.\\]\n\n• $X=-1$ correspond à « une rouge et une verte  »{} (dans un ordre ou dans l'autre).\n\n\t\tOn a donc :   $\\left\\{X = -1\\right\\} = \\left(R_1 \\cap \\overline{R_2}\\right) \\cup \\left(\\overline{R_1} \\cap R_2\\right)$.\n\n\t\tLes événements que l'on réunit sont disjoints, donc :\n\n\t\t$P(X=-1)=P\\left(R_1 \\cap \\overline{R_2}\\right) + P\\left(\\overline{R_1} \\cap R_2\\right) = \\dfrac{1}{10}\\times\\dfrac{9}{10}+\\dfrac{9}{10}\\times\\dfrac{1}{10} =\\dfrac{9}{100}+\\dfrac{9}{100}=\\dfrac{18}{100}$.\n\n\t\tOn arrive bien à :  $P(X=-1)=\\dfrac{18}{100}$.\n\n• $P(X=2)=P(R_1\\cap R_2)=\\dfrac{1}{10}\\times\\dfrac{1}{10}=\\dfrac{1}{100}$   et  \n\t\t$P(X=0)=P\\left(\\overline{R_1} \\cap \\overline{R_2}\\right) =  \\dfrac{9}{10}\\times\\dfrac{9}{10}=\\dfrac{81}{100}$.\n\n\t\t\t\n\t\t\t\t$x_k$ | $-1$ | $0$ | $2$\n\n\t\t\t\t$P(X=x_k)$ | $\\dfrac{18}{100}$ | $\\dfrac{81}{100}$ | $\\dfrac{1}{100}$\n\n\t\t\t\n\n\t\tOn peut se rassurer, en vérifiant :   $\\dfrac{18}{100}+\\dfrac{81}{100}+\\dfrac{1}{100}=1$.\n\n• On a:   $$\\begin{aligned}E(X)&=x_1\\times P(X = x_1) + x_2\\times P(X = x_2) + x_3\\times P(X = x_3) \\\\ \t\t\t&=(-1)\\times\\dfrac{18}{100}+0\\times\\dfrac{81}{100}+2\\times\\dfrac{1}{100} \\\\ \t\t\t&=\\dfrac{-18 + 0 +2}{100} \\\\ \t\t\t&=\\dfrac{-16}{100}=-0,16\\end{aligned}$$.\n\n\t\t*Interprétation *: sur un grand nombre de parties, le joueur perd en moyenne $0,16$ € (soit $16$ centimes) par partie. Le jeu est défavorable au joueur (et donc favorable au forain).\n\n**Partie B**\n\nOn va reproduire le même raisonnement qu'à la partie A, avec un changement dans les probabilités, pour refléter la nouvelle répartition entre les boules vertes et les boucles rouges. L'arbre adapté est donc :\n\n[Figure]\n\n• Comme en partie A, $Y$ prend les valeurs $-1$, $0$ et $2$ avec :\n\n\t$P(Y=2)=P(R_1\\cap R_2)=\\left(\\dfrac{n}{10}\\right)^{2}=\\dfrac{n^{2}}{100}$\n\n\tPuis,  $$\\begin{aligned}P(Y=-1)&=P\\left(\\overline{R_1} \\cap R_2\\right) + P\\left(R_1 \\cap \\overline{R_2}\\right) =\\dfrac{n}{10}\\times\\dfrac{10-n}{10} + \\dfrac{10-n}{10}\\times\\dfrac{n}{10} \\\\ \t\t&=2\\times\\dfrac{n}{10}\\times\\dfrac{10-n}{10}=\\dfrac{2n(10-n)}{100}.\\end{aligned}$$\n\n\tOn ne calcule pas $P(Y = 0)$, car dans le calcul de l'espérance, cette probabilité sera multipliée par la valeur 0, donc sans effet sur l'espérance.\n\n\tD'où :  $$\\begin{aligned}E(Y)&=2\\times P(Y=2)+0\\times P(Y=0)+(-1)\\times P(Y=-1) \\\\ \t\t&=\\dfrac{2n^{2}}{100}-\\dfrac{2n(10-n)}{100}\n\t\t=\\dfrac{2n^{2}-20n+2n^{2}}{100}\n\t\t=\\dfrac{4n^{2}-20n}{100}.\\end{aligned}$$\n\n\tOn arrive bien à l'expression donnée dans le sujet.\n\n• Le jeu est équitable lorsque $E(Y)=0$.\n\n\tOn résout :  $$\\begin{aligned}\\dfrac{4n^{2}-20n}{100}=0\n\t\t&\\iff 4n(n-5)=0\n\t\t&\\iff n=0 \\text{ ou } n=5.\\end{aligned}$$\n\n\tIl y a donc deux situations où le jeu est équitable :\n\n• La valeur $n=0$ correspond à une urne sans boule rouge. Ce n'est pas très intéressant : on tire toujours deux vertes, ce n'est plus vraiment un jeu de hasard.\n\n• Le cas pertinent est donc pour $n=5$ boules rouges : avec $5$ boules rouges (et $5$ vertes), le jeu est équitable entre le joueur et le forain.\n\n\t*Remarque *: La question n'était pas posée, mais dans le calcul de l'espérance de $Y$, on voit que le numérateur est un polynome de degré 2, dont le coefficient dominant est 4 donc positif et les racines sont 0 et 5, donc on peut dire que pour $n$ compris strictement entre 0 et 4 (c'est à dire avec un nombre de boules rouges compris entre 1 et 4, puisque ce nombre doit être entier), alors le jeu a une espérance négative, et est favorable au forain, pour un nombre de boules rouges compris entre 6 et 10, il est favorable au joueur."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex2",
    "title": "Amérique du Nord 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Amérique du Nord 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Pour réduire sa facture d'électricité, Camille a décidé de faire poser des panneaux solaires sur le toit de sa maison.\n\n\tElle souhaite analyser sa production et estimer le temps nécessaire pour rentabiliser cet investissement.\n\n\t**Les deux parties suivantes sont indépendantes.**\n\n\t**Partie A**\n\n\tLors d'une belle journée ensoleillée, la puissance électrique en kilowatt (kW) des panneaux solaires de Camille peut être modélisée en fonction de l'heure par une fonction $f$. On admet que $f$ est définie sur $[0 ; 24]$ et on donne sa courbe représentative $\\mathcal{C}_{f}$ ci-dessous.\n\n\tAvec la précision permise par le graphique :\n\n[Figure]\n\n• Donner la puissance électrique des panneaux solaires à 11 h 00.\n\n• Résoudre graphiquement l'inéquation   $f(x) \\geqslant 5$   et interpréter ce résultat dans le contexte de l'énoncé.\n\n\t**Partie B**\n\tLe coût pour 1 kilowattheure (kWh) consommé au tarif réglementé était de 0,15 € en 2020. On admet que ce tarif réglementé augmente de 6 \\% chaque année.\n\n\tOn note $c_{n}$ le coût en euros (€) pour 1 kWh consommé durant l'année $2020+n$, avec $n$ un entier naturel. On a alors $c_{0}=0,15$.\n\n• Déterminer la nature de la suite $\\left(c_{n}\\right)$. On précisera sa raison.\n\n• Pour tout entier naturel $n$, exprimer $c_{n}$ en fonction de $n$.\n\n• Donner le calcul permettant d'obtenir le coût pour 1 kWh consommé en 2030. II n'est pas demandé d'effectuer ce calcul.\n\n• On admet que, chaque année depuis 2020, l'utilisation des panneaux solaires de Camille lui a permis d'éviter l'achat de 2000 kWh par an.\n\t\tL'installation des panneaux solaires en janvier 2020 a coûté à Camille 7000 €.\n\t\tOn considère le programme Python ci-contre.\n\n• Dans le contexte de l'énoncé, que représentent les variables `c` et `S` du programme ?\n\n• On exécute le programme ci-contre.\n\n\t\t\t\tII affiche 16.\n\n\t\t\t\tInterpréter ce résultat dans le contexte de l'énoncé.\n\n```python\n{hline{1,Z}n = 0\nc = 0.15\nS = 0\nwhile S < 7000 :\n      S = S + c*2000\n      n = n+1\n      c = 1.06* c\n    print(n)\n    \n```",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\n[Figure]\n\n• À $11$ h, la lecture graphique donne une puissance d'environ $5,75$ kW (à la précision permise par le graphique, voir le tracé en ligne tiretée).\n\n• On lit les abscisses des points de la courbe situés de la droite d'équation $y=5$. (voir le tracé en ligne pointillée).\n\tOn obtient approximativement :\t  $f(x)\\geqslant 5$   pour $x\\in[10,5 ; 15,5]$.\n\n\t*Interprétation *: la puissance des panneaux solaires est supérieure ou égale à $5$ kW entre environ 10 h 30 et 15 h 30, soit pendant environ 5 heures dans la journée.\n\n**Partie B**\n\n• Chaque année, le tarif augmente de $6 \\%$ : on obtient le tarif d'une année en prenant le tarif de l'année précédente, multiplié par $1,06$.\n\n\tLa suite $\\left(c_{n}\\right)$ est donc géométrique, de raison $q=1,06$ (et de premier terme $c_{0}=0,15$).\n\n• Comme la suite est géométrique, pour tout entier naturel $n$ :   $c_{n}=c_{0}\\times q^{\\,n}=0,15\\times 1,06^{\\,n}$.\n\n• L'année 2030 correspond à $2020 + 10$, donc $n=10$.\n\n\tLe coût pour $1$ kWh en 2030 est donc :  $c_{10}=0,15\\times 1,06^{10}$.\n\n• `c` représente le coût (en euros) de $1$ kWh pour l'année considérée ($2020+n$) ;\n\n\t\t`S` représente l'économie totale cumulée (en euros) réalisée grâce aux panneaux solaires depuis 2020. Pour chaque exécution de la boucle `while`, on ajoute à la somme économisée précédemment la somme économisée cette année là, en multipliant la quantité d'énergie non achetée (2000 kWh), par le prix d'achat. Puis, aux deux lignes suivantes, on met à jour l'indice de l'année, et le prix de l'énergie l'année suivante.\n\n• Le programme affiche $16$ : il faut $16$ années pour que l'économie cumulée `S` dépasse 7000 €, c'est-à-dire le coût d'installation.\n\n\t\tSelon cette modélisation, l'investissement de Camille sera rentabilisé au bout de $16$ ans, en 2020 + 16 = 2036."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex3",
    "title": "Amérique du Nord 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Amérique du Nord 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-01-ameriqu-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n\t\\[f(x)=(4 x-4) \\e^{-0,5 x}+5\\]\n\tOn note $\\mathcal{C}_{f}$ sa courbe représentative dans un repère orthonormé.\n\n\tOn admet que $f$ est dérivable sur $\\mathbb{R}$ et on note $f'$ sa fonction dérivée.\n\n• Montrer que, pour tout $x \\in \\mathbb{R}$, $f'(x)=(-2 x+6) \\e^{-0,5 x}$.\n\n• Étudier le signe de $f'(x)$ sur $\\mathbb{R}$ puis en déduire les variations de la fonction $f$ sur $\\mathbb{R}$.\n\n• La courbe $\\mathcal{C}_{f}$ admet-elle des points pour lesquels la tangente est horizontale ? Si oui, on précisera les coordonnées exactes de ces éventuels points.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_exponentielle_1g",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Pour tout $x\\in\\mathbb{R}$, $f(x)=(4x-4)\\e^{-0,5x}+5$.\n\n\tOn a $f$ de la forme :  $f = u \\times v + 5$,  et donc : $f'=u'v + uv' + 0$.\n\n\tOn dérive le produit $u\\times v$ avec : $u : x\\longmapsto 4x-4$,  donc  $u': x \\longmapsto 4$,\n\n\tet  $v : x\\longmapsto \\e^{-0,5x}$, donc  $v':x\\longmapsto -0,5\\,\\e^{-0,5x}$.\n\n\t$\\forall x \\in$$\\mathbb{R}$,\n$$\\begin{aligned}\\\\ f'(x)&=u'(x)v(x)+u(x)v'(x) + 0 \\\\ &=4\\e^{-0,5x}+(4x-4)\\times(-0,5)\\e^{-0,5x} \\\\ &=\\big[4-0,5\\times(4x-4)\\big]\\e^{-0,5x} \\\\ &=\\big[4-2x+2\\big]\\e^{-0,5x} \\\\ &=(-2x+6)\\e^{-0,5x}.\\end{aligned}$$\n\n\tOn arrive bien à l'expression donnée pour la fonction $f'$.\n\n• La fonction exponentielle est à valeurs strictement positives, donc pour tout $x\\in\\mathbb{R}$, $\\e^{-0,5x}>0$.\n\n\tLe signe de $f'(x)$ est celui de $-2x+6$.\n\t$-2x+6=0\\Longleftrightarrow x=3$, et  $-2x+6>0\\Longleftrightarrow x<3$.\n\n\tOn en déduit donc :\n\n• sur $]-\\infty ; 3]$, $f'$ est à valeurs positives, et donc $f$ est croissante;\n\n• sur $[3\\,;\\,+\\infty[$, $f'$ est à valeurs négatives et donc $f$ est décroissante.\n\n\tOn peut donc donner le tableau de variations :\n\n[Figure]\n\n• La tangente à $\\mathcal{C}_{f}$ est horizontale quand $f'(x)=0$, c'est-à-dire en $x=3$ uniquement.\n\n\t$f(3)=(4\\times 3-4)\\e^{-0,5\\times 3}+5=8\\e^{-1,5}+5$.\n\n\t$\\mathcal{C}_{f}$ admet donc un seul point à tangente horizontale.\n\n\tLes coordonnées exactes de ce point sont : $\\left(3\\,;\\,8\\e^{-1,5}+5\\right)$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex1",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On s'intéresse à l'évolution de la valeur d'une voiture.\n\nEn janvier 2025, la valeur de la voiture est égale à 10\\,000 euros.\n\nOn suppose qu'ensuite, chaque année, la valeur diminue de 10\\,\\%.\n\nPour tout entier naturel $n$, on note $u_n$ la valeur de la voiture, en euros, au mois de janvier de l'année $2025 + n$.\n\nOn a donc $u_0 = 10000$.\n\n• Calculer la valeur de la voiture en janvier 2026.\n\n• Justifier que pour tout entier naturel $n$, on a\n\t\t\\[u_{n+1} = 0,9\\, u_n.\\]\n\n• En déduire la nature de la suite $(u_n)$ et préciser sa raison.\n\n• Pour tout entier naturel $n$, exprimer le terme $u_n$ en fonction de $n$.\n\n• En déduire la valeur de la voiture en janvier 2030.\n\n\t\t\t*On pourra s'aider de l'aide au calcul ci-contre.*\n\n\t\n\t\tAide au calcul\n\n\t\t$0,9^4 = 0,6561$\n\n\t\t$0,9^5 = 0,59049$\n\n\t\t$0,9^6 = 0,531441$\n\n\t\n\n• On considère le programme Python ci-contre.\n\n\t\tRecopier et compléter ce programme afin qu'il renvoie, après exécution, la plus petite valeur de $n$ telle que  $u_n < A$,  où $A$ est un nombre réel strictement positif.\n\n\t\t\n```python\n\ndef seuil(A) :\n\tN = 0\n\tU = 10000\n\twhile ......... :\n\t\tU = .......\n\t\tN = N+1\n\treturn N\n\n```\n\n• L'exécution de ce programme, pour plusieurs valeurs de $A$, donne les résultats suivants :\n\n```python\n\n>>> seuil(7500)\n  3\n>>> seuil(5000)\n  7\n>>> seuil(2500)\n  14\n>>> seuil(2000)\n  16\n\n```\n\n• Interpréter, dans le contexte de l'exercice, le résultat obtenu lors de l'appel `seuil(5000)`.\n\n• Déterminer, en expliquant la démarche, l'année à partir de laquelle la voiture aura perdu plus des trois quarts de sa valeur initiale.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• En janvier 2026, il s'est passé un an, donc la valeur de la voiture a perdu 10\\,\\% de sa valeur initiale.\n\n\t\tAppliquer une baisse de 10\\,\\%, c'est multiplier par :  $q = 1 - \\dfrac{10}{100} = 1 - 0,1 = 0,9$.\n\n\t\t$10000 \\times 0,9 = 9000.$ \tLa valeur de la voiture en janvier 2026 est de 9000 €.\n\n• Pour l'année $n+1$, la valeur de la voiture ($u_{n+1}$) est égale à la valeur de l'année précédente ($u_n$), diminuée de 10\\,\\% (donc multipliée par $q = 0,9$),\n\n\t\tdonc on a bien :  $u_{n+1} = 0,9u_n$.\n\n• La relation de récurrence ainsi établie est caractéristique d'une suite géométrique.\n\n\tAinsi, $(u_n)$ est une suite géométrique, de premier terme $u_0 = 10000$ et de raison $q = 0,9$.\n\n• On applique la formule qui donne le terme général d'une suite géométrique.\n\n\tPour tout $n$ entier naturel, on a donc :  $u_n = u_0\\times q^n$\n\n\tSoit, ici:  $u_n = 10000\\times 0,9^n$.\n\n• On a :  $2030 = 2025 + 5$.\n\n\tOn cherche donc à calculer $u_5$.\n\n\tOn a donc :  $u_5 = 10000\\times 0,9^5 = 10000 \\times 0,59049 = 5904,9$.\n\n\tEn janvier 2030, la valeur de la voiture est de 5904,9 €.\n\n• Ici, la variable `U` contient la valeur 10000, c'est-à-dire la valeur du terme d'indice 0 de la suite $(u_n), la variable `N` contient l'indice correspondant$.\n\n\tTant que la valeur contenue dans `U` n'est pas strictement inférieure à `A`, c'est-à-dire tant que cette valeur est supérieure ou égale à `A`, alors on va remplacer dans `U` la valeur par la valeur du terme suivant dans la suite $(u_n), en appliquant la relation de récurrence, et on va mettre à jour l'indice correspondant$.\n\n\tOn obtient ainsi le programme :\n\n```python\n\ndef seuil(A) :\n\tN = 0\n\tU = 10000\n\twhile U >= A :\n\t\tU = 0.9*U\n\t\tN = N+1\n\treturn N\n\n```\n\n• l'appel `seuil(5000)` renvoie 7. Cela signifie que la valeur de la voiture est strictement inférieure à 5000 € pour la première fois après 7 ans, c'est-à-dire en 2032.\n\n• Si la voiture perd plus des trois quarts de sa valeur, cela signifie qu'elle vaut désormais strictement moins d'un quart de sa valeur initiale de 10000 €, soit strictement moins de 2500 €.\n\n\tD'après l'appel `seuil(2500)`, ceci arrivera 14 ans après 2025, c'est-à-dire en 2039.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex2",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On s'intéresse à l'ensemble des spectateurs d'un cinéma.\n\nOn désigne par le terme *JEUNE* un spectateur âgé de 18 ans ou moins.\n\nOn désigne par le terme *ABONNÉ* un spectateur ayant souscrit un abonnement à ce cinéma.\n\nUne étude a permis d'établir les résultats suivants :\n\n• 60\\,\\% des spectateurs sont abonnés ;\n\n• parmi les spectateurs abonnés, 40\\,\\% sont jeunes ;\n\n• parmi les spectateurs n'étant pas abonnés, 20\\,\\% sont jeunes.\n\nOn interroge au hasard un spectateur et on considère les événements suivants :\n\n• $A$ : « *le spectateur est abonné*  »{} ;\n\n• $J$ : « *le spectateur est jeune*  ».\n\n• Reproduire et compléter l'arbre pondéré ci-dessous décrivant la situation.\n\n[Figure]\n\n• Calculer la probabilité $P(A \\cap J)$ et interpréter le résultat dans le contexte de l'exercice.\n\n• Démontrer que $P(J) = 0,32$.\n\n• On considère l'affirmation suivante :\n\n\t\n\t\t« *Si on interroge un spectateur jeune au hasard, il y a plus d'une chance sur deux qu'il soit abonné.* »\n\t\n\n\tCette affirmation est-elle exacte ? Justifier.\n\n• Le prix d'une place de cinéma est fixé selon les règles suivantes :\n\n• un spectateur non abonné paie sa place 5 euros, quel que soit son âge ;\n\n• un spectateur abonné et n'étant pas jeune paie sa place 2 euros ;\n\n• un spectateur abonné et jeune ne paie pas sa place : c'est gratuit.\n\n\tOn note $X$ la variable aléatoire qui, à un spectateur choisi au hasard, donne le prix qu'il doit payer pour sa place de cinéma.\n\n• Déterminer la loi de probabilité de la variable aléatoire $X$.\n\n• Calculer l'espérance de la variable aléatoire $X$ et interpréter le résultat dans le contexte de l'exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Comme on interroge un spectateur au hasard, on est en situation d'équiprobabilité, et les proportions données dans l'énoncé sont assimilables à des probabilités.\n\n\tOn peut donc compléter l'arbre ci-dessous :\n\n[Figure]\n\n• On a, d'après la propriété des probabilités conditionnelles :\n\n\t$P(A \\cap J) = P(A) \\times P_{A}(J) = 0,6 \\times 0,4 = 0,24$.\n\n\tDans le contexte de l'exercice, cela signifie que 24\\,\\% des spectateurs sont des personnes à la fois jeunes et abonnées.\n\n• Les évènements $A$ et $\\overline{A}$ forment une partition de l'univers, donc, d'après la loi des probabilités totales, on a :\n\n\t$P\\big(J\\big) = P\\big(A \\cap J\\big) + P\\big(\\overline{A} \\cap J \\big) = 0,24 + 0,4 \\times 0,2 = 0,24 + 0,08 = 0,32$.\n\n\tOn a bien trouvé $P(J) = 0,32$. Cela signifie que 32\\,\\% des spectateurs sont jeunes.\n\n• L'affirmation peut être traduite sous forme d'inégalité mathématique : $P_J(A) > \\dfrac{1}{2}$.\n\n\tOr, d'après la définition des probabilités conditionnelles : $P_{J}(A) = \\dfrac{P(A \\cap J)}{P(J)} = \\dfrac{0,24}{0,32} = \\dfrac{24}{32} = \\dfrac{3}{4} > \\dfrac{1}{2}$.\n\n\tL'affirmation est donc correcte, quand on interroge un spectateur jeune au hasard, il y a trois chances sur quatre, donc plus d'une sur deux, qu'il soit abonné.\n\n• La variable aléatoire $X$ prend trois valeurs : 5, 2 et 0.\n\n\t\tOn a dès lors la loi de probabilité pour $X$ :\n\n\t\t\t$k$ | 0 | 2 | 5\n\n\t\t\tévènement $\\big\\{X = k\\big\\}$ | $A \\cap J$ | $A \\cap \\overline{J}$ | $\\overline{A}P(X = k)$ | 0,24 | $0,6 \\times 0,6 = 0,36$ | 0,4\n\t\t\n\n• On applique la formule qui définit l'espérance :\n\n\t\t$\\mathrm{E}(X) = 0 \\times P(X = 0) + 2 \\times P(X = 2) + 5 \\times P(X = 5) = 0 + 2 \\times 0,36 + 5 \\times 0,4 = 0 + 0,72 + 2 = 2,72$.\n\n\t\tDans le contexte de l'exercice, cela signifie que le prix moyen payé par les spectateurs de ce cinéma est de 2,72\\,€.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex3",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Antilles-Guyane 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-antille-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée n'est pas prise en compte.\n\nLes deux questions sont indépendantes.\n\n• Dans le plan rapporté à un repère orthonormé, on considère les points\n\t\\[\\mathrm{A}(2 ; 0),  \\mathrm{B}(3 ; 2)  \\text{et}  \\mathrm{C}(0 ; 4).\\]\n\n\t**Affirmation :** Les droites (AB) et (AC) sont perpendiculaires.\n\n• On considère la fonction $f$ définie sur $\\mathbb{R}$ par\n\t\\[f(x) = (3x - 1)\\e^x.\\]\n\n\tOn note $\\mathcal{C}$ sa courbe représentative dans un repère orthogonal du plan.\n\n\tOn admet que la fonction $f$ est dérivable sur $\\mathbb{R}$.\n\n• **Affirmation :** la fonction $f$ est croissante sur $\\mathbb{R}$.\n\n• **Affirmation :** La tangente à la courbe $\\mathcal{C}$ au point d'abscisse $0$ a pour équation\n\t\t\\[y = 2x - 1.\\]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• **Affirmation 1 : Fausse.**\n\n\tCalculons les coordonnées des vecteurs $\\vectt{AB}$ et $\\vectt{AC}$.\n\n\tLes coordonnées de $\\vectt{AB}$ sont  \n$$\\begin{pmatrix}x_{\\mathrm{B}} - x_{\\mathrm{A}} \\\\ y_{\\mathrm{B}} - y_{\\mathrm{A}}\\end{pmatrix}$$\n\n\t soit, avec les valeurs données :  \n$$\\begin{pmatrix}3 - 2 \\\\ 2-0\\end{pmatrix}$$\n.\n\n\tFinalement : $\\vectt{AB}$ $$\\begin{pmatrix}1 \\\\ 2\\end{pmatrix}$$.\n\n\tDe même, on a : $\\vectt{AC}$ $$\\begin{pmatrix}0 - 2 \\\\ 4 - 0\\end{pmatrix}$$,$ soit  $\\vectt{AC}$ $$\\begin{pmatrix}-2 \\\\ 4\\end{pmatrix}$$.$\n\n\tComme le repère est orthonormé, on peut utiliser la formule analytique du produit scalaire :\n\n\t$\\vectt{AB}\\cdot\\vectt{AC}$ = x_{\\vectt{AB}}x_{\\vectt{AC}} + y_{\\vectt{AB}}y_{\\vectt{AC}} = 1 \\times (-2) + 2 \\times 4 = -2 + 8 = 6.\n\tLe produit scalaire n'est pas nul, donc les vecteurs $\\vectt{AB}$ et $\\vectt{AC}$ ne sont pas orthogonaux, et donc les droites (AB) et (AC), que ces vecteurs dirigent, ne sont pas perpendiculaires.\n\n• Déterminons l'expression de la fonction dérivée f'. f est un produit, et donc on applique la formule pour dériver un produit.\n\nOn peut poser : u : x \\longmapsto 3x - 1  et v la fonction exponentielle.\n\nOn a alors : u': x \\longmapsto 3 et v' également la fonction exponentielle (celle-ci étant, par définition, égale à sa dérivée).\n\nOn a alors : f = uv et donc  f' = u'v + uv'.\n\nOn en déduit, pour tout x réel : f'(x) = 3$\\e^{x}$ + (3x - 1)$\\e^{x}$ = (3 + 3x - 1)$\\e^{x}$ = (3x + 2)$\\e^{x}$.\n\n• **Affirmation 2. a. : Fausse.**\n\nEn effet, la fonction exponentielle est à valeurs strictement positives, donc f'(x) est du signe de (3x + 2), mais cette expression change de signe.\n\n$$\\begin{aligned}3x + 2 > 0 &\\iff 3x > -2 \\\\ &\\iff x > -\\dfrac{2}{3}   car on divise par 3>0\\end{aligned}$$\n\nOn a donc le tableau de signes pour f':\n\n[Figure]\n\nOn peut en déduire que la fonction f est strictement décroissante sur l'intervalle $\\left]-\\infty ; -\\dfrac{2}{3}\\right]$, ce qui contredit que la fonction serait croissante sur cet intervalle. Ainsi la fonction n'est pas croissante sur $$\\mathbb{R}$$ tout entier.\n\n• **Affirmation 2. b. : Vraie.**\n\nOn applique la formule pour obtenir une équation de la tangente : $y = f'(a) (x - a) + f(a)$.\n\nIci, la fonction $f$ est celle de l'énoncé, et l'abscisse $a$ est égale à 0.\n\nOn va donc calculer : $f(0) = (3\\times 0 - 1)\\e^{0} = -1 \\times 1 = -1$ et  $f'(0) = (3\\times 0 + 2)\\e^{0} = 2\\times 1 = 2$.\n\nAinsi, une équation de la tangente cherchée est : $y = 2 \\times (x - 0) + (-1)$.\n\nUne fois simplifiée, cette équation réduite est bien : $y = 2x - 1$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-15-asie-dv-ex1",
    "title": "Asie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Asie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Asie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Asie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-15-asie-dv-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-15-asie-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un lac qui alimente une région en électricité voit son niveau d'eau baisser depuis le début des années 2000.\n\nEn 2020, le niveau du lac était d'environ 1100 mètres au-dessus du niveau de la mer.\n\nEn dessous de 1020 mètres, le niveau du lac est insuffisant pour permettre la production d'énergie hydroélectrique.\n\n**Partie A -- Étude d'un modèle discret**\n\nDans cette partie, on estime que le niveau du lac, mesuré au-dessus du niveau de la mer, baisse de 1\\,\\% tous les ans.\n\nOn définit la suite $(u_n)$ telle que $u_n$ représente le niveau du lac en mètres $n$ années après 2020, c'est-à-dire en $2020+n$.\n\n\tOn a alors $u_0 = 1100$.\n\n• Calculer $u_1$ et interpréter ce résultat.\n\n**Aide aux calculs :**\n\n\t\t$1100 \\times 0{,}99 = 1089$\n\n\t\t$1100 \\times 0{,}01 = 11$\n\n\t\t$1100 \\times 0{,}9 = 990$\n\n• Pour tout entier naturel $n$, exprimer $u_{n+1}$ en fonction de $u_n$.\n\n• En déduire la nature de la suite $(u_n)$.\n\n\t\tOn précisera sa raison.\n\n• Pour tout entier naturel $n$, en déduire une expression de $u_n$ en fonction de $n$.\n\n• Écrire le calcul qui permet d'estimer le niveau du lac en 2028.\n\n\tOn ne demande pas d'effectuer ce calcul.\n\n• Recopier et compléter le programme écrit en langage Python ci-dessous afin qu'il affiche le nombre d'années après 2020 à partir duquel le niveau du lac sera insuffisant pour produire de l'énergie hydroélectrique.\n\n\t\n```python\n\nu = 1100\nn = 0\nwhile ........................ :\n\tn = n + 1\n\tu = ........................\nprint(n)\n\t\t\n```\n\n**Partie B -- Étude d'un modèle continu**\n\nDans cette partie, l'évolution du niveau du lac est modélisée par une fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par :\n\\[ f(t) = 1050\\,\\mathrm{e}^{-0,01t} + 50 \\]\n\noù $f(t)$ est le niveau du lac en mètres et $t$ le temps écoulé en années, depuis 2020.\n\n• Le modèle proposé est-il cohérent avec le niveau du lac en 2020 ?\n\n\tJustifier votre réponse.\n\n• Montrer que, pour tout réel $t$ de l'intervalle $[0 ; +\\infty[$, $f'(t) = -10,5\\,\\mathrm{e}^{-0,01t}$.\n\n• En déduire le sens de variation de la fonction $f$ sur l'intervalle $[0 ; +\\infty[$.\n\n\tJustifier.\n\n• On donne ci-dessous $\\mathcal{C}_f$ la courbe représentative de la fonction $f$ dans un repère orthogonal.\n\n[Figure]\n\n\tLire, avec la précision permise par le graphique, l'année à partir de laquelle le niveau du lac sera insuffisant pour produire de l'énergie hydroélectrique.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Affirmation 1 : Fausse.**\n\n\tLe budget total pour un vélo est égal à $300+45+60 = 405$ € (document n°1), soit plus de 400 €.\n\n\tDonc, pour cinq vélos, le montant serait 2025 €, supérieur à 2000 €, qui est le montant maximum prévu par la proviseure (document n°4).\n\n\tOn ne pourra pas installer cinq vélos avec ce budget, l'affirmation est fausse.\n\n**Affirmation 2 : Vraie.**\n\n\tEn pédalant pendant une heure (60 minutes), on récupère 100  kJ (document n°1).\n\n\tIl y a une relation de proportionnalité entre la durée du pédalage et l'énergie récupérée.\n\n\tPour charger un téléphone portable, il faut 40  kJ (document n°2):\n\n\t\tdurée | 60 | $x$\n\n\t\ténergie | 100 | 40\n\n\t Il faut $\\dfrac{40\\times60}{100} = \\dfrac{2400}{100} = 24$ minutes de pédalage pour récupérer 40  kJ, et ainsi pouvoir charger un téléphone portable, donc l'affirmation est vraie.\n\n**Affirmation 3 : Vraie.**\n\n\tComme on choisit un élève au hasard, on est en situation d'équiprobabilité, donc les proportions sont assimilables à des probabilités.\n\n\tParmi les 560 élèves favorables au projet, 180 sont des élèves de première (document n°3), donc la probabilité recherchée est $\\dfrac{180}{560} = \\dfrac{18}{56} = \\dfrac{9}{28}$.\n\n\tOn se souvient que $7\\times4 = 28$ : le quart de 28 est donc 7, et donc $\\dfrac{9}{28}$ est plus grand qu'un quart, l'affirmation est vraie.\n\n**Affirmation 4 :**\n\n\tDeux conditions doivent être remplies pour que le projet soit lancé (document n°4):\n\n• plus de la moitié des élèves du lycée doivent se déclarer favorables à cette initiative : c'est le cas, car le nombre d'élèves favorables est 560, ce qui est plus de la moitié des 1000 élèves du lycée (document n°3);\n\n• au moins 60 \\% des élèves de première doivent également y être favorables : c'est aussi le cas puisqu'il y a 300 élèves de première, dont 180 soit exactement 60 \\% sont favorables au projet (document n°3), en effet, 60\\,\\% de 100 élèves, c'est 60 élèves, donc 60\\,\\% de 300 élèves, c'est le triple, soit $60 \\times 3 = 180$.\n\n\tLes deux conditions sont remplies, le projet pourra être lancé et l'affirmation est vraie.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-15-asie-dv-ex2",
    "title": "Asie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Asie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Asie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Asie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-15-asie-dv-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-15-asie-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On se place dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$ pour l'ensemble de l'exercice.\n\n**Partie A -- Étude d'un cercle**\n*Cette partie est indépendante des parties B et C qui suivent.*\n\nOn considère le cercle $\\mathcal{C}$ de centre A$(3 ; 1)$ et de rayon $r = \\dfrac{\\sqrt{37}}{2}$.\n\n[Figure]\n\n• Justifier que le cercle $\\mathcal{C}$ admet pour équation :\n\t\t\\[(x-3)^2 + (y-1)^2 = \\frac{37}{4}.\\]\n\n• Démontrer que le point B$(6 ; 0,5)$ appartient au cercle $\\mathcal{C}$.\n\n**Aide aux calculs :**\n\n\t\t$9{,}25 = \\dfrac{37}{4}$\n\n\t\t$8{,}75 = \\dfrac{35}{4}$\n\n\t\t$0{,}5^2 = 0{,}25$\n\n\t**TOURNER LA PAGE**\n\nPour la suite de l'exercice, on considère la figure ci-dessous et les données suivantes\n\n[Figure]\n\n• l'équation de la courbe $\\mathcal{H}$ est :  $y = \\dfrac{3}{x}$  pour $x$ strictement positif ;\n\n• les coordonnées des points sont : A$(3 ; 1)$, B$(6 ; 0,5)$ et D$(4 ; 2)$.\n\nOn considère un point M mobile sur la courbe $\\mathcal{H}$, d'abscisse $x>0$.\n\nL'objectif des deux parties suivantes est de démontrer qu'il n'existe qu'un seul point $M$ tel que l'angle $\\widehat{\\mathrm{DAM}}$ soit droit.\n\n**Partie B -- Étude d'un cas particulier**\n\n• Justifier que le point B appartient à la courbe $\\mathcal{H}$.\n\n• Déterminer les coordonnées des vecteurs $\\vectt{AD}$ et $\\vectt{AB}$.\n\n• En déduire le produit scalaire $\\vectt{AD}\\cdot\\vectt{AB}$.\n\n• L'angle $\\widehat{\\mathrm{DAB}}$ est-il droit ?\n\n\t\tJustifier.\n\n**Partie C -- Étude du cas général**\n\n• Résoudre dans $\\mathbb{R}$ l'équation  $x^2 - 4x + 3 = 0$.\n\n• On rappelle que M est un point sur la courbe $\\mathcal{H}$ d'abscisse $x>0$.\n\n\tDémontrer qu'il n'existe qu'un seul point M tel que l'angle $\\widehat{\\mathrm{DAM}}$ est droit.\n\n*Toute trace de recherche pourra être valorisée.*",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A -- Gain d'expérience**\n\n• Au niveau 0, le personnage a 20 points, il en gagne 80 lorsqu'il change de niveau, donc au niveau 1, le personnage a $20+80 = 100$ points d'expérience.\n\n• Lorsque le personnage est au niveau 10, il a changé 10 fois de niveau, donc acquis $10\\times80 = 800$ points d'expérience, qui s'ajoutent aux 20 du début de la partie.\n\n\tArrivé au niveau 10, le personnage a donc plus de 800 points d'expérience, 820 pour être précis.\n\n• Si le personnage a 2020 points d'expérience, cela signifie qu'il a 2000 points de plus qu'au début de la partie.\n\n\tSi on appelle $n$ le niveau atteint, il a changé $n$ fois de niveau, et on sait que   $n\\times 80 = 2000$,   donc $n = \\dfrac{2000}{80} = \\dfrac{200}{8} = \\dfrac{100}{4} = 25$.\n\n\tSi le personnage a 2020 points d'expérience, il est donc au niveau 25.\n\n**Partie B -- Gain d'énergie magique**\n\n• Au niveau 0, le monstre neutralisé permet de récupérer 10 centilitres (cl) de potion magique, donc $v_0 = 10$.\n\n• À chaque niveau, cette quantité augmente de 20 \\% par rapport au niveau précédent.\n\n\tAugmenter une quantité de 20 \\% revient à la multiplier par $\\dfrac{100+20}{100} = 1.2$.\n\n\tDonc, si $v_n$ est la quantité de potion magique récupérée au niveau $n$,   $v_{n+1} = 1.2 v_n$,  pour tout entier naturel $n$.\n\n• $(v_n)$ est donc une suite géométrique de raison 1.2 et de premier terme $v_0 = 10$.\n\n• L'expression explicite d'une suite géométrique $(v_n)$ de premier terme $v_0$ et de raison $q$ est :\n\n\t$\\forall n \\in \\mathbb{N}$,  $v_n = v_0 q^n$,\n\n\tdonc l'expression de $(v_n)$ en fonction de $n$ est $ v_n = 10 \\times 1.2^n$, pour tout entier naturel $n$.\n\n• On sait que   $v_5 = 10\\times 1.2^5 = 24,8832$,\n\n\t\tdonc $v_5\\approx25$, arrondi à l'unité.\n\n• Cela signifie que le monstre neutralisé à la fin du niveau 5 permettra au personnage de récupérer environ 25 cl de potion magique.\n\n• $\\np[ litre]{0.6} = \\np[ cl]{60}$, donc on cherche pour quelle valeur de $n$ $v_n$ dépassera 60.\n\n\tPuisque $ v_n = 10 \\times 1.2^n$,  $v_n$ dépasse 60 si $1.2^n$ est plus grand que 6 : il faut donc attendre le niveau 10 pour que la quantité de potion magique dépasse 0.6 litre.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex1",
    "title": "Polynésie 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un joueur participe à un jeu. Il dispose d'une pièce de monnaie équilibrée et de deux urnes A et B qui contiennent chacune des jetons dorés et des jetons argentés.\n\nIl doit commencer par lancer la pièce de monnaie.\n\n• S'il obtient le côté pile, il pioche un jeton dans l'urne A. Il a alors 60\\,\\% de chances de tirer un jeton doré.\n\n• S'il obtient le côté face, il pioche un jeton dans l'urne B. Il a alors 80\\,\\% de chances de tirer un jeton argenté.\n\nOn considère l'expérience aléatoire qui consiste à lancer la pièce de monnaie puis à tirer un jeton dans une des deux urnes.\n\nOn considère les évènements suivants :\n\n• A : le joueur pioche dans l'urne A;\n\n• B : le joueur pioche dans l'urne B;\n\n• D : le jeton obtenu est doré;\n\n• $\\overline{\\mathrm{D}}$ : le jeton obtenu est argenté.\n\n• Construire un arbre pondéré traduisant la situation.\n\n• Calculer $P\\big(A \\cap D\\big)$, puis interpréter le résultat obtenu.\n\n• Montrer que $P(D)=0,4$.\n\n• Le joueur a obtenu un jeton doré.\n\n\tQuelle est la probabilité qu'il l'ait pioché dans l'urne B ?\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Diminuer de 2\\,\\% revient à multiplier par $1 - \\dfrac{2}{100} = 0,98$.\n\n\t\t$u_1 = 0,98 \\times 60000 = 58800$.\n\n\t\tOn prévoit 58800 naissances en 2026.\n\n• $v_1 = 40000 + 900 = 40900$.\n\n\t\tOn prévoit 40900 décès en 2026.\n\n• D'une année à la suivante, le nombre de naissances diminue de 2\\,\\% donc, pour tout entier naturel $n$ :\n\t\t\\[u_{n+1} = u_n - \\dfrac{2}{100}u_n = u_n(1 - 0,02) = 0,98u_n.\\]\n\n• On passe d'un terme au suivant en multipliant toujours par le même nombre $0,98$ : la suite\n\t\t$(u_n)$ est **géométrique** de raison $q = 0,98$ et de premier terme $u_0 = 60000$.\n\n• Pour tout entier naturel $n$, $u_n = u_0 \\times q^n$.\n\n\t\t Pour tout entier naturel $n$, $u_n = 60000 \\times 0,98^n$.\n\n• Pour tout entier naturel $n$, $v_{n+1} = v_n + 900$. La suite $(v_n)$\n\t\test **arithmétique** de raison $r = 900$ et de premier terme $v_0 = 40000$.\n\n• Pour tout entier naturel $n$,  $v_n = v_0 + nr$\n\n\t\tPour tout entier naturel $n$, $v_n = 40000 + 900n$.\n\n• On saisit en C3 la formule `=C2+900`.\n\n• La ligne 12 correspond à $n = 10$ :\n\t\t$v_{10} = 40000 + 900 \\times 10 = 49000$.\n\n\t\tLa cellule C12 affiche 49000.\n\n• Le solde naturel de l'année $2025+n$ est $u_n - v_n$ ; il est négatif lorsque $u_n < v_n$.\n\n\t\tDans la tableau donné, on remarque que pour $n = 10$, $u_{10} > v_{10}$ et pour $n=11$, $u_{11} < v_{11}$.\n\n\tComme $(u_n)$ est décroissante et $(v_n)$ croissante, le\n\tsolde reste ensuite négatif.\n\n\tLe solde naturel devient négatif à partir de l'année\n\t$2025 + 11 = 2036$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex2",
    "title": "Polynésie 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On injecte à un patient un médicament. Après l'injection, on mesure la concentration de ce médicament dans le sang, en grammes par litre (g/L), pendant 13 heures.\n\nCette concentration est modélisée par la fonction $f$ définie sur l'intervalle $[0 ; 13]$ par :\n\n$f(t)=\\left(t^{2}+t+1\\right) \\e^{-t}$  où $t$ représente le nombre d'heures écoulées depuis l'injection.\n\n• Déterminer $f(0)$ et interpréter ce résultat dans le contexte de l'exercice.\n\n• Justifier que pour tout réel $t$ dans $[0 ; 13]$, on a :  $f'(t)=t(-\\mathrm{t}+1) \\e^{-t}$.\n\n• Étudier le signe de $t(-\\mathrm{t}+1)$ sur $[0 ; 13]$.\n\n• En déduire le tableau de variations de $f$ sur $[0 ; 13]$.\n\n\t\t*Il n'est pas demandé de calculer les images.*\n\n• On estime que le médicament n'est plus actif lorsque sa concentration est strictement inférieure à 0,1 g/L. Il convient alors de faire une nouvelle injection du médicament. En utilisant le tableau de valeurs approchées ci-dessous, déterminer le nombre d'heures maximal $t_{0}$ ($t_{0}$ est un entier naturel) pendant lequel le médicament reste actif.\n\n{X[c]}},hlines, vlines, column{1}={gray8}}\n\t$t$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13\n\n\t$f(t)$ | 0,647 | 0,385 | 0,209 | 0,107 | 0,052 | 0,025 | 0,011 | 0,005 | 0,002 | 0,001 | 0\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_exponentielle_1g",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*On note $I$ l'évènement « le client a acheté sur internet  »{} et $S$ l'évènement « le client est satisfait  ».*\n\n• Acheteurs en magasin : $1000 - 400 = 600$.\n\n\tInternet et satisfaits : $0,9 \\times 400 = 360$, donc internet et non satisfaits : $400 - 360 = 40$.\n\n\tMagasin et non satisfaits : $0,2 \\times 600 = 120$, donc magasin et satisfaits : $600 - 120 = 480$.\nAchat sur internet ($I$) | Achat en magasin ($\\overline{I}$) | Total\n\n\t\t\tSatisfait ($S$) | 360 | 480 | 840\n\n\t\t\tNon satisfait ($\\overline{S}$) | 40 | 120 | 160\n\n\t\t\tTotal | 400 | 600 | 1000\n\n\t\t\n\n• Le client étant choisi au hasard, on est en situation d'équiprobabilité. La probabilité que le client ait acheté en magasin et soit satisfait est $P\\left(\\overline{I} \\cap S\\right)$.\n\n\t\\[P\\left(\\overline{I} \\cap S\\right) = \\dfrac{480}{1000} = 0,48.\\]\n\nLa probabilité que le client ait acheté en magasin et soit satisfait est égale à $0,48$.\n\n• Parmi les 160 clients non satisfaits, 40 ont acheté sur internet :\n\t\\[P_{\\overline{S}}(I) = \\dfrac{40}{160} = 0,25.\\]\n\tSachant que le client n'est pas satisfait, la probabilité qu'il ait acheté sur internet est égale à\n\t$0,25$.\n\n• La proportion de clients non satisfaits est\n\t$\\dfrac{160}{1000} = 0,16 = 16\\,\\%$.\n\n\tOr $16\\,\\% > 10\\,\\%$ : la stratégie d'amélioration sera mise en place."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex3",
    "title": "Polynésie 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-09-04-polynes-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Les activités d'une association sont financées grâce à des donateurs.\n\nOn réalise une estimation du nombre de donateurs de la manière suivante.\n\nChaque année,\n\n• 80\\,\\% des donateurs de l'année précédente renouvellent leur don;\n\n• 300 nouveaux donateurs effectuent un don.\n\nEn 2025, l'association comptait 1000 donateurs.\n\nPour tout entier naturel $n$, on modélise par $u_{n}$ le nombre de donateurs pour l'année $2025+n$.\n\nAinsi, on a $u_{0}=1000$.\n\n**Partie A**\n\n• Déterminer le nombre de donateurs prévu en 2026.\n\n• Justifier que pour tout entier naturel $n$, on a :  $u_{n+1}=0,8 u_{n}+300$.\n\n• On donne $u_{5} \\approx 1336$. Que représente cette valeur dans le contexte de l'exercice ?\n\n• On considère la suite d'instructions Python ci-dessous :\n\n```python\n\nu=1000\ni=0\nwhile u<=1400:\n\tu=0.8*u + 300\n\ti=i+1\n\n```\n\n\tÀ la fin de l'exécution de ce script, la variable i contient la valeur 8.\n\n\tComment peut-on l'interpréter dans le cadre de l'exercice?\n\n**Partie B**\n\n\tOn considère la suite $\\left(v_{n}\\right)$ définie sur $\\mathbb{N}$ par   $v_{n}=u_{n}-1500$.\n\n• Démontrer que $\\left(v_{n}\\right)$ est une suite géométrique.\n\n\tPréciser sa raison et son premier terme.\n\n\tAide au calcul :\n\t\\[\\dfrac{1200}{0,8}=1500\\]\n\t\\[0,8 \\times 1500=1200\\]\n\n• Exprimer $v_{n}$ en fonction de $n$.\n\n• En déduire, pour tout entier naturel $n$, que :   $u_{n}=1500-500 \\times 0,8^{n}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*Pour $t \\in [0 ; 10]$, $f(t) = -25t^2 + 300t + 400$ où $t$ est le nombre de semaines écoulées\ndepuis le début de l'épidémie et $f(t)$ le nombre hebdomadaire de consultations.*\n\n**Partie A**\n\n[Figure]\n\n• Par lecture graphique, $f(2) \\approx 900$.\n\n\tDeux semaines après le début de l'épidémie, il y a environ 900 consultations dans la\n\tsemaine.\n\n• La courbe coupe la droite d'équation $y = 1200$ aux points d'abscisses 4 et 8, et se situe\n\tau-dessus entre ces deux valeurs.\n\n\tLe nombre de consultations dépasse 1200 pour $t \\in \\left]4 ; 8\\right[$, c'est-à-dire\n\tentre la 4e et la 8e semaine après le début de\n\tl'épidémie.\n\n• Le sommet de la parabole a pour coordonnées $(6 ; 1300)$.\n\n\tLe nombre de consultations est maximal au bout de 6 semaines ; il atteint alors\n\t1300 consultations dans la semaine.\n\n**Partie B**\n\n• $f(0) = -25\\times 0^2 + 300\\times 0 + 400 = 400$.\n\n\tAu début de l'épidémie, on compte 400 consultations dans la semaine.\n\n• Pour tout réel $t$ de $[0 ; 10]$,\n$f'(t) = -25\\times 2t + 300\\times 1 + 0 = -50t + 300$.\n\n• $f'(t) = 0 \\iff -50t + 300 = 0 \\iff -50t = -300 \\iff t = \\dfrac{-300}{-50} = 6$.\n\n$S = \\{6\\}$.\n\n• $f'(t) = -50t + 300$ est une expression affine de coefficient directeur $-50 < 0$ : elle est\n\tpositive avant 6 et négative après.\n\n\t$f(0) = 400$, $f(6) = 1300$ et\n\t$f(10) = -2500 + 3000 + 400 = 900$.\n\n[Figure]\n\n\tLa fonction $f$ est croissante sur $[0 ; 6]$ et décroissante sur $[6 ; 10]$. Elle admet un\n\tmaximum égal à 1300 en $t = 6$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-polynes-ex1",
    "title": "Polynésie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-polynes-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-polynes-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "**Partie A**\nUn club de vacances propose deux types d'activités à ses clients : des randonnées le matin et des activités nautiques l'après-midi.\n\nOn sait que\n\n• un quart des clients participent aux randonnées;\n\n• parmi les clients ayant choisi de faire une randonnée le matin, la moitié s'inscrit aussi aux activités nautiques de l'après-midi;\n\n• parmi les clients n'ayant pas choisi de faire une randonnée le matin, un tiers s'inscrit aux activités nautiques de l'après-midi.\n\nOn choisit un client du club de vacances au hasard et on note :\n\n• $R$ l'évènement: « le client participe à la randonnée »{};\n\n• $N$ l'évènement : « le client participe aux activités nautiques »{}.\n\n• Recopier et compléter l'arbre de probabilité représentant la situation.\n\n[Figure]\n\n• Montrer que la probabilité que le client participe aux activités nautiques est de {$\\dfrac38$}.\n\n• Sachant que le client a participé aux activités nautiques de l'après-midi, quelle est la probabilité qu'il ait fait la randonnée du matin ?\n\n• Les évènements $R$ et $N$ sont-ils indépendants ?\n\t\tJustifier.\n\n**Partie B**\n\tEn 2025, le club a accueilli 400 clients.\n\n\tSon directeur projette la fréquentation du club dans les années à venir en modélisant le nombre de clients du club les années suivantes par la suite {$(u_n)$} définie par :\n\n\t\t{$u_0=400$}   et, pour tout entier naturel $n$,   {$u_{n+1}=1.025u_n$}\n\n\toù $u_n$ représente le nombre de clients du club pour l'année {$2025+n$}.\n\n• Donner la nature de la suite $(u_n)$ en précisant sa raison.\n\n• Selon ce modèle, quel est le taux d'évolution annuel de la fréquentation de ce club de vacances ?\n\n• Recopier et compléter la fonction `seuil`, codée en python, afin qu'elle renvoie la plus petite valeur de $n$ telle que $u_n$ soit supérieure ou égale à $k$, où $k$ est un entier naturel non nul.\n\n\t\t\t\n```python\n\ndef seuil (k) :\n\tu = 400\n\tn = 0\n\twhile ...... :\n\t\tn = ...\n\t\tu = ...\n\treturn ...\n\t\t\t\n```\n\n• Le tableau ci-contre a été extrait d'une feuille automatisée de calcul donnant les valeurs arrondies au centième de {$1.025^n$} pour certaines valeurs de $n$.\n\n\t\t\tDéterminer la valeur renvoyée par `seuil(600)`, où `seuil` est la fonction codée en python donnée en **3.a.**.\n\n\t\t\tInterpréter ce résultat dans le contexte de l'exercice.\n\n\t\t\t \\fcolorbox{black}{white}{\n\n\t\t\t**Aide aux calculs :**\n\n\t\t\t{$400\\times1.5=600$}\n\n\t\t\t\t{hlines, vlines, columns={c},column{2}={wd=1cm},\n\t\t\t\tcells={font=\\sffamily},\n\t\t\t\trow{1}={rowsep=0pt,ht=7mm, bg=gray9},row{2-Z}={m},\n\t\t\t\tcolumn{1}={colsep=0pt,7mm,bg=gray9},\n\t\t\t\tcell{1}{1}={gray9,cmd={\\tikz[baseline={(0,0.05)}]{\\clip(0,0) rectangle (0.6,0.5) ;\\fill[gray!50] (0,0)--(0.5,0.5)--(0.5,0);}}}\t\t\t\t}\n | A | B\n\n\t\t\t\t1 | n | 1,025\\^{}n\n\n\t\t\t\t2 | 0 | 1,00\n\n\t\t\t\t3 | 1 | 1,03\n\n\t\t\t\t4 | 2 | 1,05\n\n\t\t\t\t5 | 3 | 1,08\n\n\t\t\t\t6 | 4 | 1,10\n\n\t\t\t\t7 | 5 | 1,13\n\n\t\t\t\t8 | 6 | 1,16\n\n\t\t\t\t9 | 7 | 1,19\n\n\t\t\t\t10 | 8 | 1,22\n\n\t\t\t\t11 | 9 | 1,25\n\n\t\t\t\t12 | 10 | 1,28\n\n\t\t\t\t13 | 11 | 1,31\n\n\t\t\t\t14 | 12 | 1,34\n\n\t\t\t\t15 | 13 | 1,38\n\n\t\t\t\t16 | 14 | 1,41\n\n\t\t\t\t17 | 15 | 1,45\n\n\t\t\t\t18 | 16 | 1,48\n\n\t\t\t\t19 | 17 | 1,52\n\n\t\t\t\t20 | 18 | 1,56\n\n\t\t\t\t21 | 19 | 1,60\n\n\t\t\t\t22 | 20 | 1,64\n\n\t\t\t\t23 | 21 | 1,68\n\n\t\t\t",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\n• Les points représentés par des croix sont alignés, ce qui caractérise une progression arithmétique. C'est-à-dire l'ajout d'une même quantité ($-15$) pour obtenir un terme à partir du précédent.\n\n• Au rang 4, la croix est au-dessus du point. Donc à partir de 2024 ($2020+4$), l'entreprise B produit moins de déchets plastiques que l'entreprise A.\n\n• L'année 2030 correspond au rang 10. On lit pour le rang $10$, l'ordonnée du point (croix) environ 350, en tout cas supérieure à 250, la moitié de 500. L'objectif de l'entreprise A n'est pas atteint.\n\n**Partie B**\n\n• $u_{1} = u_{0} - 15 = 500 - 15 = 485 $\n\n\t\tSelon le modèle, en 2021, l'entreprise A produit 485 tonnes de déchets.\n\n• $u_{n+1}$ est la quantité en tonnes de déchets produits par l'entreprise A une année après qu'elle en a produit  $u_{n}$, soit suivant le modèle : $u_{n+1} = u_{n} - 15$. Cette relation de récurrence caractérise une suite arithmétique de raison $-15$.\n\n• On doit saisir «\\textsf{=C3\\,-\\,15}».\n\n• En 2037, la quantité de déchets devient inférieure à 250 tonnes (la moitié de 500), soit au bout de 17 ans.\n\n• $v_{n+1}$ est obtenu en réduisant $v_{n}$ de 8 \\%. Réduire de 8 \\%, c'est multiplier par 0.92. Soit $v_{n+1}=0,92 v_{n}$.\n\n• La relation de récurrence $v_{n+1}=0,92 v_{n}$ caractérise une suite géométrique de raison $0,92$.\n\n• $v_{n} = v_{0}\\times 0,92^{n}$\n\n• Il faut déterminer $n$ tel que $0,92^{n} < 0.5$. On lit dans le tableau que cela correspond à $n=9$.\n\n\t\t\tL'entreprise B aura atteint son objectif de réduire au moins de moitié ses déchets plastiques en 2029 ($2020+9$)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-polynes-ex2",
    "title": "Polynésie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-polynes-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-2026-06-12-polynes-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**Partie A**\n\n\tOn considère la fonction $f$ définie sur $\\mathbb{R}${} par : $f(x)=\\left(\\dfrac12 x + 1\\right) \\e^{-x}$.\n\n\tOn note {$(\\mathcal{C}_f)$} sa courbe représentative dans un repère orthonormé.\n\n\tOn admet que la fonction $f$ est dérivable sur $\\mathbb{R}$ et on désigne par $f'$ sa fonction dérivée.\n\n• Démontrer que, pour tout réel $x$, $f'(x)=\\left(-\\dfrac12 x -\\dfrac12\\right) \\e^{-x}$.\n\n• Étudier les variations de la fonction $f$ sur $\\mathbb{R}$.\n\n• L'affirmation « Pour tout réel $x$, {$f(x)\\leqslant 2$} »{} est-elle vraie ou fausse ? Justifier.\n\n• Déterminer l'équation réduite de la tangente à {$(\\mathcal{C}_f)$} au point d'abscisse 0.\n\n\t\t\\fcolorbox{black}{white}{\n\n\t\tAide aux calculs\n\n\t\t\n\t\t{$\\e^{1}\\approx2.7$} | \n\t\t{$\\e^{-1}\\approx0.4$} | \n\t\t{$\\e^{2}\\approx7.4$}\n\n\t**Partie B**\n\n\tSoit $g$ la fonction polynôme du second degré définie par  $g(x)=0,5x^2+bx+c$\n\n\toù $b$ et $c$ sont deux réels.\n\n\tOn crée la courbe représentée ci-dessous, constituée des deux éléments suivants :\n\n• Une partie de la courbe {$(\\mathcal{C}_f)$} représentative de la fonction $f$ définie dans la **partie A** sur l'intervalle {$[-2;0]$}.\n\n• Une partie de la courbe {$(\\mathcal{C}_g)$} représentative de la fonction $g$  sur l'intervalle {$[0;3]$}.\n\n[Figure]\n\n\tLe but de cette partie est de déterminer les valeurs des réels $b$ et $c$.\n\n• Le point {M $(0;1)$} appartient aux deux courbes  {$(\\mathcal{C}_f)$} et  {$(\\mathcal{C}_g)$}.\n\n\t\tDémontrer que {$c=1$}.\n\n• Au point  {M $(0;1)$} les courbes  {$(\\mathcal{C}_f)$} et  {$(\\mathcal{C}_g)$} admettent la même tangente.\n\n\t\tDéterminer la valeur de $b$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_exponentielle_1g",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• $x = 600 - 450 = 150y = 750 - 450 = 300$\n\nDans le contexte de l'exercice :\n\n• $x$ : il y a 150 graines de basilic qui germent.\n\n• $y$ : il y a 300 graines d'estragon qui ne germent pas.\n\n• On considère que chaque graine a la même probabilité d'être semée.\n\n**Hypothèse d'équiprobabilité** : les proportions sont assimilables à des probabilités.\n\n• Il y a 1000 graines, dont 600 de basilic, donc : $P(B) = \\dfrac{600}{1000} = 0.6$.\n\n\tEt il y a 400 graines d'estragon, donc : $P(E) = \\dfrac{400}{1000} = 0.4$.\n\n• $E \\cap G$ est l'évènement « La graine semée est une graine d'estragon et elle germe. »\n\n\t100 graines sont des graines d'estragon qui germent, donc : $P(E \\cap G) = \\dfrac{100}{1000} = 0.1$.\n\n• Parmi les 250 graines qui germent, 100 sont des graines d'estragon, donc :\n\n\t$P_{G}(E) = \\dfrac{100}{250} = \\dfrac{400}{1000} = 0.4$.\n\n• Parmi les 400 graines d'estragon, 100 germent, donc :  $P_{E}(G) = \\dfrac{100}{400} = \\dfrac{1}{4}$.\n\n• L'affirmation du jardinier revient à dire que les évènements $G$ et $E$ sont indépendants.\n\n\tOr $P_{G}(E) = P(E)$, ce qui prouve que les évènements $G$ et $E$ **sont** indépendants (ou, de façon équivalente que $G$ et $B$ sont indépendants, car $B$ est l'évènement contraire de $E$)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex1",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On considère la fonction $f$ définie sur $\\mathbb{R}$ par\n\\[ f(x) = x^2+2x-3. \\]\n\nLa courbe représentative de la fonction $f$ dans un repère orthogonal se note $\\mathcal{P}$.\n\n• La courbe $\\mathcal{P}$ est une parabole. Déterminer les coordonnées de son sommet.\n\n• On considère la fonction $g$ définie sur $\\mathbb{R}$ par\n\t\\[ g(x) = x^2+x-6. \\]\n\n• Justifier que $-3$ et $2$ sont racines de la fonction $g$.\n\n• Déterminer le tableau de signes de la fonction $g$ sur $\\mathbb{R}$.\n\n• On considère la fonction $h$ définie sur $\\mathbb{R}$ par\n\t\\[ h(x) = x+3. \\]\n\tLa courbe représentative de la fonction $h$ se note $\\mathcal{D}$.\n\n\tVérifier que pour tout réel $x$, on a $f(x) - h(x) = g(x)$.\n\n• En déduire la position relative des courbes $\\mathcal{P}$ et $\\mathcal{D}$.\n\n\tOn déterminera les coordonnées des éventuels points d'intersection.\n\n• Réaliser un schéma donnant l'allure des courbes $\\mathcal{P}$ et $\\mathcal{D}$ sur lequel figureront les résultats établis à la question **1.** et à la question **4.**",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*On note $A$ l'évènement « Pierre joue la manche en premier  »{} et $G$ l'évènement « Pierre gagne la manche  ». On a\n$P(A) = P\\left(\\overline{A}\\right) = \\dfrac{1}{2}$, $P_A(G) = \\dfrac{2}{3}$ et $P_{\\overline{A}}(G) = \\dfrac{2}{5}$.*\n\n• La somme des probabilités issues d'un même n{\\oe}ud vaut 1 :\n\t$P_A\\left(\\overline{G}\\right) = 1 - \\dfrac{2}{3} = \\dfrac{1}{3}$ et\n\t$P_{\\overline{A}}\\left(\\overline{G}\\right) = 1 - \\dfrac{2}{5} = \\dfrac{3}{5}$.\n\n[Figure]\n\n• D'après l'énoncé : $P_A(G) = \\dfrac{2}{3}$ et $P_{\\overline{A}}(G) = \\dfrac{2}{5}$.\n\n• $P(A \\cap G) = P(A) \\times P_A(G) = \\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{2}{6} = \\dfrac{1}{3}$.\n\n\tLa probabilité que Pierre joue la manche en premier et qu'il la gagne est égale à $\\dfrac{1}{3}$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex2",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une société de transport possède deux types de véhicules : des fourgons et des camions. Certains véhicules sont en bon état, les autres sont en mauvais état.\n\nOn sait que :\n\n• 60\\,\\% des véhicules sont des fourgons, et parmi eux, 50\\,\\% sont en bon état ;\n\n• 40\\,\\% des véhicules sont des camions.\n\nOn sait par ailleurs que 66\\,\\% de l'ensemble des véhicules sont en bon état.\n\nUn véhicule est choisi au hasard. On considère les évènements :\n\n• $F$ : « le véhicule est un fourgon  »{} ;\n\n• $B$ : « le véhicule est en bon état  ».\n\nLa probabilité de l'évènement $B$ sachant que l'évènement $\\overline{F}$ est réalisé est notée $x$, où $x$ est un réel.\n\n• Recopier et compléter l'arbre pondéré ci-dessous.\n\n[Figure]\n\n• Montrer que la probabilité que le véhicule choisi soit un fourgon en bon état est égale à $0,3$.\n\n• On sait que le véhicule choisi est en bon état. Déterminer la probabilité que ce soit un fourgon. On donnera le résultat sous la forme d'une fraction irréductible.\n\n• Montrer que le réel $x$ est solution de l'équation $0,4x+0,3=0,66$.\n\n• Résoudre l'équation et interpréter ce résultat dans le contexte de l'énoncé.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*$u_n$ désigne le nombre d'individus au 1er mars $2025+n$. La population diminue\nchaque année de $100$ individus ; au 1er mars $2025$, elle compte $2500$ individus.*\n\n• L'année 2025 correspond à $n = 0$ : $u_0 = 2500$.\n\n• L'année 2026 correspond à $n = 1$ :\n\t\t$u_1 = u_0 - 100 = 2500 - 100 = 2400$.\n\n\t\tSelon ce modèle, au 1er mars 2026, la population comptera 2400 individus.\n\n• Chaque année, la population diminue de 100 individus donc, pour tout entier naturel $n$ :\n\n\t\t$u_{n+1} = u_n - 100$.\n\n• Pour tout entier naturel $n$, $u_{n+1} = u_n + (-100)$ : la suite $(u_n)$ est\n\t\t**arithmétique** de raison $r = -100$ et de premier terme $u_0 = 2500$.\n\n• Pour une suite arithmétique de premier terme $u_0$ et de raison $r$ :\n\t\t$u_n = u_0 + nr$.\n\n\t\tPour tout entier naturel $n$, $u_n = 2500 - 100n$.\n\n• La raison de la suite est $r = -100 < 0$. La suite $(u_n)$ est donc **décroissante**.\n\n• \\[u_n < 1250 \\iff 2500 - 100n < 1250 \\iff -100n < -1250 \\iff n > 12,5.\\]\n\tLe plus petit entier $n$ qui convient, immédiatement supérieur à $12,5$,  est $n = 13$.\n\n\tC'est à partir du 1er mars $2025 + 13 = 2038$ que le nombre d'individus\n\tsera, selon ce modèle, inférieur à 1250."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex3",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-antilles-guyane-11-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée n'est pas prise en compte.*\n\n*Les deux questions sont indépendantes.*\n\n• On considère la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par $f(x) = x\\,\\mathrm{e}^x$.\n\n\tOn admet que la fonction $f$ est dérivable sur l'intervalle $[0 ; +\\infty[$.\n\n\t**Affirmation :** la fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\n• On considère la suite arithmétique $\\left(u_n\\right)$ telle que $u_2=50$ et $u_6=51$.\n\n\t**Affirmation :** on a $u_{26}=56$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*Pour $t \\in [0 ; +\\infty[$, $f(t) = (2 - 0,5t)(7t+1)$ où $t$ est le temps en secondes et\n$f(t)$ la hauteur du projectile en mètres.*\n\n• Pour tout réel $t$ de $[0 ; +\\infty[$ :\n\t\t\\[f(t) = (2 - 0,5t)(7t+1) = 2 \\times 7t + 2 \\times 1 - 0,5t \\times 7t - 0,5t \\times 1\n\t\t= 14t + 2 - 3,5t^2 - 0,5t\\]\n\t\tdonc $f(t) = -3,5t^2 + 13,5t + 2$.\n\n• $f(0) = -3,5 \\times 0^2 + 13,5 \\times 0 + 2 = 2$.\n\nAu moment de son lancement, le projectile se trouve à une hauteur de 2 mètres.\n\n• On résout graphiquement l'équation $f(t) = 12$ :\n\n[Figure]\n\nLes solutions sont\n\t\t\\[t_1 = 1 \\qquad\\text{et}\\qquad t_2  \\approx 2,85.\\]\n\nLa hauteur du projectile est supérieure ou égale à 12 m sur l'intervalle de temps $[1 ; 2,85]$ (en secondes).\n\n• Le projectile touche le sol lorsque sa hauteur s'annule :\n\t\t\\[f(t) = 0 \\iff (2-0,5t)(7t+1) = 0 \\iff 2-0,5t = 0 \\text{ ou }7t+1=0.\\]\n\t\t\\[\\iff -0.5t = -2 \\text{ ou } 7t = -1\\]\n\t\t\\[\\iff t = 4 \\text{ ou } t = -\\frac{1}{7}\\]\n\n\t\tSeule la solution $t = 4$ appartient à l'intervalle $[0 ; +\\infty[$.\n\n\t\tLe projectile touche le sol 4 secondes après son lancement."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex1",
    "title": "Métropole 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un médecin reçoit de nombreux patients. On dispose des informations suivantes :\n\n• 70\\,\\% des patients sont des enfants, les autres sont des adultes ;\n\n• lorsque le patient est un enfant, le médecin prescrit des médicaments dans 20\\,\\% des cas ;\n\n• lorsque le patient est un adulte, le médecin prescrit des médicaments dans 40\\,\\% des cas.\n\nOn choisit au hasard un patient reçu par ce médecin.\n\nOn considère les évènements suivants :\n\n• $E$ : « le patient est un enfant  »{} ;\n\n• $M$ : « le médecin prescrit des médicaments  ».\n\n• Reproduire et compléter l'arbre pondéré ci-dessous.\n\n[Figure]\n\n• Calculer la probabilité $P\\left(\\overline{E} \\cap M\\right)$ et interpréter le résultat dans le contexte de l'exercice.\n\n• Montrer que la probabilité que le médecin prescrive des médicaments au patient est égale à $0,26$.\n\n• Les évènements $E$ et $M$ sont-ils indépendants ? Justifier.\n\n• On sait que le médecin a prescrit des médicaments au patient.\n\n\tQuelle est la probabilité que le patient soit un enfant ? On donnera le résultat sous la forme d'une fraction irréductible.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*Pour $t \\in [0 ; +\\infty[$, $f(t) = 10 \\times 1,15^{t}$ où $t$ est exprimé en heures et\n$f(t)$ en milliers de bactéries.*\n\n• Au début de l'expérience, $t=0$.\n\t\t$f(0) = 10 \\times 1,15^{0} = 10 \\times 1 = 10$.\n\n\t\tAu début de l'expérience, la population compte 10 milliers de bactéries, soit\n\t\t10000 bactéries.\n\n• $f(1) = 10 \\times 1,15 = 11,5$.\n\n\t\tAu bout d'une heure, la population compte 11,5 milliers de bactéries, soit\n\t\t11500 bactéries.\n\n• Une fonction de la forme $t \\longmapsto k \\times a^t$ avec $k > 0$ et $a > 0$ est croissante\n\tsi $a > 1$ et décroissante si $0 < a < 1$.\n\n\tIci $k = 10 > 0$ et $a = 1,15 > 1$ : la fonction $f$ est **croissante** sur $[0 ; +\\infty[$.\n\n• $t = 1,5$ h correspond à 1 h 30 min et $f(t)$ s'exprime en milliers de bactéries.\n\n\tAu bout d'une heure et demie, la population compte environ 12332 bactéries."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex2",
    "title": "Métropole 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée n'est pas prise en compte.*\n\n\t*Les trois questions sont indépendantes.*\n\n• On considère la suite $\\left(v_n\\right)$ définie pour tout entier naturel $n$ par\n\t\\[v_n = 3 \\times \\left(\\dfrac{1}{4}\\right)^n.\\]\n\n\t**Affirmation :** la suite $\\left(v_n\\right)$ est croissante.\n\n• **Affirmation :** il n'existe pas de réel $x$ vérifiant $x(1-x) = 4$.\n\n• On considère un rectangle ABCD tel que AB $= 4$ et AD $= 3$.\n\n\tLes points K et L sont tels que :\n\t\\[\\vectt{AK} = \\dfrac{3}{4}\\vectt{AB}  \\text{et}  \\vectt{CL} = \\dfrac{1}{3}\\vectt{CB}.\\]\n\n[Figure]\n\n\t**Affirmation :** le produit scalaire $\\vectt{KD} \\cdot \\vectt{KL}$ est égal à $3$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*$u_n$ désigne la valeur du téléphone, en euros, l'année $2025 + n$ ; $u_0 = 1060$ et la\nvaleur diminue de 100 € chaque année.*\n\n• $u_1 = 1060 - 100 = 960$   et   $u_2 = 960 - 100 = 860$.\n\n\tPour $n = 2$,  $2025 + 2 = 2027$.\n\tEn 2027, le téléphone vaudra 860 €.\n\n• Chaque année, la valeur diminue de 100 € donc, pour tout entier naturel $n$ :\n\t$u_{n+1} = u_n - 100$.\n\n• Pour tout entier naturel $n$, $u_{n+1} = u_n + (-100)$ : la suite $(u_n)$ est\n\t**arithmétique** de raison $r = -100$ et de premier terme $u_0 = 1060$.\n\n• Pour une suite arithmétique de premier terme $u_0$ et de raison $r$ :\n\t$u_n = u_0 + nr$.\n\n\tPour tout entier naturel $n$, $u_n = 1060 - 100n$.\n\n• La moitié de la valeur initiale est $\\dfrac{1060}{2} = 530$ €. Le téléphone a perdu plus\n\tde la moitié de sa valeur lorsque $u_n < 530$.\n\t\\[u_n < 530 \\iff 1060 - 100n < 530 \\iff -100n < -530 \\iff n > 5,3.\\]\n\tLe plus petit entier $n$ qui convient est $n = 6$.\n\n\tC'est à partir de l'année $2025 + 6 = 2031$ que le téléphone aura perdu plus de\n\tla moitié de sa valeur initiale."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex3",
    "title": "Métropole 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-metropole-11-09-20-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une montgolfière décolle d'un village de montagne.\n\n\tL'évolution de l'altitude de cette montgolfière en fonction du temps peut être modélisée par la fonction $f$ définie sur l'intervalle $[0 ; 5]$ par\n\t\\[f(t) = \\dfrac{4t+1}{\\mathrm{e}^t},\\]\n\toù $f(t)$ désigne l'altitude, en kilomètres, par rapport au niveau de la mer, et $t$ désigne le temps, en heures, écoulé depuis le décollage.\n\n[Figure]\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialite_sujet_metropole_11-09-2026_FB.aux\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialité_sujet_metropole_11-09-2026_FB.aux\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialite_sujet_metropole_11-09-2026_FB.dvi\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialité_sujet_metropole_11-09-2026_FB.dvi\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialite_sujet_metropole_11-09-2026_FB.idx\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialité_sujet_metropole_11-09-2026_FB.idx\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialite_sujet_metropole_11-09-2026_FB.log\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialité_sujet_metropole_11-09-2026_FB.log\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialite_sujet_metropole_11-09-2026_FB.out\n/Users/denis/dossier LATEX/dossier PREMIÈRE_anticipé/dossier septembre 2026/dossier Métropole/dossier Spécialité/EAM_generale_specialité_sujet_metropole_11-09-2026_FB.out\n\n• Déterminer l'altitude de la montgolfière au moment du décollage.\n\n• On admet que la fonction $f$ est dérivable sur l'intervalle $[0 ; 5]$ et on note $f'$ sa fonction dérivée. Montrer que, pour tout réel $t$ de l'intervalle $[0 ; 5]$, on a\n\t\\[f'(t) = \\dfrac{3-4t}{\\mathrm{e}^t}.\\]\n\n• Étudier le signe de $f'(t)$ sur l'intervalle $[0 ; 5]$.\n\n\tEn déduire que la fonction $f$ admet un maximum pour $t = \\dfrac{3}{4}$.\n\n• On sait que la montgolfière a décollé à 10\\,h\\,50.\n\n\tÀ quelle heure commence-t-elle à perdre de l'altitude ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• On complète le tableau par différences : lacs $= 500 - 300 = 200$ ;\n\tlacs satisfaisants $= 200 - 80 = 120$ ; rivières satisfaisantes $= 280 - 120 = 160$ ;\n\trivières insatisfaisantes $= 300 - 160 = 140$ ; insatisfaisants $= 500 - 280 = 220$.\nRivière | Lac | Total\n\n\t\t\tQualité satisfaisante | **160** | **120** | 280\n\n\t\t\tQualité insatisfaisante | **140** | 80 | **220**\n\n\t\t\tTotal | 300 | **200** | 500\n\n\t\t\n\n• Le choix se fait au hasard : on est en situation d'équiprobabilité.\n\n• $P(R) = \\dfrac{300}{500} = \\dfrac{3}{5}$.\n\n\t\tLa probabilité que l'échantillon provienne d'une rivière est de $\\frac{3}{5}$.\n\n• $\\overline{S}$ : « l'échantillon choisi est classé de qualité insatisfaisante  ».\n\t\t\\[P\\left(\\overline{S}\\right) = \\dfrac{220}{500} = \\dfrac{10 \\times 2 \\times 11}{10 \\times 2 \\times 25} = \\dfrac{11}{25}.\\]\n\n• $S \\cap \\overline{R}$ est l'évènement « l'échantillon est de qualité satisfaisante\n\t\tet provient d'un lac  ».\n\t\t\\[P\\left(S \\cap \\overline{R}\\right) = \\dfrac{120}{500} = \\dfrac{10 \\times 2 \\times 6}{10 \\times 2 \\times 25} = \\dfrac{6}{25}.\\]\n\t\tLa probabilité que l'échantillon choisi provienne d'un lac et soit de qualité\n\t\tsatisfaisante est égale à $\\dfrac{6}{25}$.\n\n• $x = P_R\\left(\\overline{S}\\right)$ est la probabilité que l'échantillon soit de qualité insatisfaisante\n\t\tsachant qu'il provient d'une rivière.\n\n• Parmi les 300 échantillons provenant d'une rivière, 140 sont de qualité insatisfaisante :\n\t\t\\[x = P_R\\left(\\overline{S}\\right) = \\dfrac{140}{300} = \\dfrac{10 \\times 2 \\times 7}{10 \\times 2 \\times 15} = \\dfrac{7}{15}.\\]\n\n• $P\\left(\\overline{R}\\right) = 1 - \\dfrac{3}{5} = \\dfrac{2}{5}$ ; $P_R(S) = 1 - \\dfrac{7}{15} = \\dfrac{8}{15}$ ;\n\t\t$P_{\\overline{R}}(S) = \\dfrac{120}{200} = \\dfrac{3}{5}$ et\n\t\t$P_{\\overline{R}}\\left(\\overline{S}\\right) = \\dfrac{80}{200} = \\dfrac{2}{5}$.\n\n[Figure]\n\n• Les évènements $R$ et $\\overline{S}$ sont indépendants si et seulement si\n\t$P\\left(R \\cap \\overline{S}\\right) = P(R) \\times P\\left(\\overline{S}\\right)$.\n\n\tD'une part $P\\left(R \\cap \\overline{S}\\right) = \\dfrac{140}{500} = \\dfrac{7}{25} = \\dfrac{35}{125}$ ;\n\td'autre part $P(R) \\times P\\left(\\overline{S}\\right) = \\dfrac{3}{5} \\times \\dfrac{11}{25} = \\dfrac{33}{125}$.\n\n\tComme $\\dfrac{35}{125} \\neq \\dfrac{33}{125}$, l'égalité n'est pas vérifiée.\n\n\tLes évènements « l'échantillon provient d'une rivière  »{} et « l'échantillon est de qualité\n\tinsatisfaisante  »{} ne sont **pas indépendants**."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex1",
    "title": "Nlle-Calédonie 2026 (Novembre) — Exercice 1",
    "year": 2026,
    "center": "Nlle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Nlle-Calédonie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Nlle-Calédonie 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "En 2022, en Afrique du Sud le nombre de rhinocéros blancs était estimé à 10500 individus.\n\nDu fait du braconnage, on estime que 4\\,\\% des rhinocéros blancs sont tués tous les ans en Afrique du Sud.\n\nUn vaste plan de réintroduction de l'espèce est mené depuis 2022 : on réintroduit 200 rhinocéros par an (*d'après la Fondation 30 Millions d'Amis*).\n\nOn estime que ce plan est efficace et permet de protéger l'espèce si le nombre d'individus ne descend pas en dessous de 9000.\n\n• En utilisant ces informations, calculer le nombre de rhinocéros blancs en 2023.\n\n**Aide au calcul**\n\n$0,04 \\times 10500 = 420$\n\n$0,96 \\times 10500 = 10080$\n\n$1,04 \\times 10500 = 10920$\n\nOn modélise l'évolution du nombre de rhinocéros par la suite $\\left(u_n\\right)$, définie pour tout entier $n \\geqslant 0$ par :\n$$\\begin{cases}u_0 &=& 10500 \\\\ u_{n+1} &=& 0,96u_n + 200\\end{cases}$$\noù $u_n$ représente le nombre de rhinocéros pour l'année $2022 + n$.\n\n• On définit, pour tout entier $n \\geqslant 0$, la suite $\\left(v_n\\right)$ par $v_n = u_n - 5000$\n\n• Calculer $v_0$.\n\n• Démontrer que pour tout entier $n \\geqslant 0$, $v_{n+1} = 0,96v_n$.\n\n• Exprimer alors $v_n$ en fonction de $n$.\n\n• En déduire que, pour tout entier $n \\geqslant 0$,\n\n**Aide au calcul**\n\n$0,96 \\times 5000 = 4800$\n[2pt]\n$\\dfrac{4800}{0,96} = 5000$\n[6pt]\n\n\\[u_n = 5500 \\times 0,96^n + 5000\\]\n\n• Certains scientifiques indiquent que ce plan ne sera pas efficace et ne permettra pas de protéger l'espèce.\n\nÀ l'aide du modèle précédent, que peut-on penser de cette affirmation ? Justifier.\n\n**Aide au calcul**\n\n$5500 \\times 0,96^3 \\approx 4866$\n\n$5500 \\times 0,96^8 \\approx 3968$\n\n$5500 \\times 0,96^{15} \\approx 2981$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "En 2022, en Afrique du Sud le nombre de rhinocéros blancs était estimé à 10500 individus.\n\nDu fait du braconnage, on estime que 4\\,\\% des rhinocéros blancs sont tués tous les ans en Afrique du Sud.\n\nUn vaste plan de réintroduction de l’espèce est mené depuis 2022 : on réintroduit $200$ rhinocéros par an (d’après la Fondation 30 Millions d’Amis).\n\nOn estime que ce plan est efficace et permet de protéger l’espèce si le nombre d’individus ne descend pas en dessous de 9000.\n\n• $10500\\times 0.96 + 200 = 10080 + 200 = 10280$. En 2023 d'après ce modéle, le nombre de rhinocéros blancs serait de 10280.\n\nOn modélise l’évolution du nombre de rhinocéros par la suite $(u_n),$ définie pour tout entier $n \\geqslant 0$ par :\n$$\\begin{cases}u_0 &= &10500 \\\\ u_{n+1} &=& 0,96u_n + 200\\end{cases}$$\n\noù $u_n$ représente le nombre de rhinocéros pour l’année $2022 + n$.\n\n• On définit, pour tout entier $n \\geqslant 0$, la suite $(v_n)$ par $v_n = u_n - 5000$.\n\n• $v_0 = u_0 - 5000 = 10500 - 5000 = 5500 $\n\n• Pour tout entier $n \\geqslant 0$, $v_{n+1} = u_{n+1} - 5000 = 0,96u_n + 200 - 5000 = 0,96u_n - 4800 =  0,96u_n - 0,96\\times5000 = 0,96\\times\\left(u_n - 5000\\right) = 0,96v_n$\n\n• $(v_n)$ est une suite géométrique de raison $q = 0.96$ et de premier terme $v_0 = 5500$.\n\n\t\tDonc pour tout entier $n\\geqslant 0$, $v_0 = v_0\\times q^n = 5500\\times 0,96^n$.\n\n• Comme, pour tout entier $n \\geqslant 0$, $v_n = u_n - 5000$ et donc $u_n = v_n + 5000$, on en déduit :\n\n\\[u_n = 5500 \\times 0,96^n + 5000.\\]\n\n• Les aides aux calculs permettent d'avancer la conjecture que la suite $\\left(u_n\\right)$ est décroissante.\n\n$u_3 = 5500 \\times 0,96^3 +  5000 \\approx 9866$\n\n$u_8 = 5500 \\times 0,96^8 +  5000 \\approx 8968$\n\n$u_{15} = 5500 \\times 0,96^{15} +  5000 \\approx 7981$\n\n$u_8 <9000$ et $u_{15} <9000$ donc le nombre d'individus descend en dessous de  9000. Ce plan n'est pas efficace.\n\n*Preuve de la conjecture :*\n\nOn calcule pour tout entier $n \\geqslant 0$, la différence $u_{n+1} - u_{n}$ :\n\n$u_{n+1} - u_{n} = \\left(5500 \\times 0,96^{n+1} + 5000\\right) -\\left(5500 \\times 0,96^n + 5000\\right) = 5500 \\times 0,96^{n} \\times \\left(0,96-1\\right)$. Cette différence est du signe de $\\left(0,96-1\\right)=-0.04$ car pour tout entier $n \\geqslant 0$, $5500 \\times 0,96^{n} > 0$ comme produit de nombres strictement positifs.\n\nPour tout entier $n \\geqslant 0$, $u_{n+1} - u_{n} < 0$. La suite $\\left(u_n\\right)$ est donc strictement décroissante."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex2",
    "title": "Nlle-Calédonie 2026 (Novembre) — Exercice 2",
    "year": 2026,
    "center": "Nlle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Nlle-Calédonie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Nlle-Calédonie 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**Partie A**\n\nSoit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = 2x^2 + 4x - 6$.\n\n• Dresser, en justifiant, le tableau de variations de $g$ sur $\\mathbb{R}$.\n\n• Résoudre dans $\\mathbb{R}$ l'équation $g(x) = 0$.\n\n• En déduire le tableau de signes de la fonction $g$ sur $\\mathbb{R}$.\n\n**Partie B**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\left(2x^2 - 6\\right)\\text{e}^x$.\n\n• On admet que $f$ est dérivable sur $\\mathbb{R}$. Démontrer que $f'(x) = \\left(2x^2 + 4x - 6\\right)\\text{e}^x$.\n\n• À l'aide de la **Partie A**, dresser le tableau de variations de $f$.\n\n*Il n'est pas demandé de calculer les images.*\n\n• Déterminer une équation de la tangente à la courbe représentative de $f$ au point d'abscisse 0.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\nSoit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x)= 2x^2 + 4x - 6$.\n\n• Dresser, en justifiant, le tableau de variations de $g$ sur $\\mathbb{R}$.\n\n*Première méthode utilisant la connaissance des fonctions polynômes du second degré.*\n\nLe coefficient du terme dominant est 2 qui est positif. La fonction polynôme du second degré est décroissante puis croissante. On peut déterminer le minimum et la valeur en laquelle il est atteint :\n\n$\\alpha = -\\dfrac{4}{2\\times 2} = -1$. Ensuite $g(\\alpha) = g(-1) = 2\\times(-1)^2 + 4 \\times (-1) -  6 = -8$. $-8$ est le minimum de $g$ atteint en $-1$.\n\nOn calcule l'expression de la dérivée de la fonction $g$ :\n\n$g'(x)= 2\\times 2x + 4 = 4x + 4$\n\nOn étudie le signe de la fonction dérivée :\n\n$g'(x) \\geqslant 0 \\iff 4x + 4 \\geqslant 0\\iff 2x + 2 \\geqslant 0 \\iff 2x  \\geqslant -2 \\iff x  \\geqslant -1$\n\nOn résume dans le tableau de variation :\n\n[Figure]\n\n• On remarque que 1 est racine évidente. $g(1) = 2\\times 1^2 + 4 \\times 1 - 6 = 2+4-6 = 0$.\n\nL'autre racine est obtenue avec la relation : $1\\times x_2 = \\dfrac{-6}{2}$ et donc $x_2 = -3$ est la deuxième racine.\n\nLa forme factorisée est donc $g(x) = 2(x-1)(x+3)$\t, et l'ensemble des solutions de $g(x) = 0$ est $\\left\\lbrace -3 ; 1 \\right\\rbrace$.\n\n*On peut également utiliser le discriminant.* $\\Delta = 4^2 - 4\\times 2\\times(-6) = 64$.\n\n$x_1 = \\dfrac{-4 - \\sqrt{64}}{2\\times 2} = \\dfrac{-4-8}{4} = -3$, $x_2 = \\dfrac{-4 + \\sqrt{64}}{2\\times 2} = \\dfrac{-4+8}{4} = 1$\n\n• Comme $g$ admet deux racines réelles, $g(x)$ est du signe opposé à 2 (le coefficient du terme dominant) dans l'intervalle délimité par les racines.\n\n[Figure]\n\n**Partie B**\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x)= \\left(2x^2 - 6\\right) \\e^x$.\n\n• On admet que $f$ est dérivable sur $\\mathbb{R}$.\n\nOn utilise la dérivation d'un produit de fonction dérivable car pour tout $x\\in \\mathbb{R}$, $f(x)=u(x)\\exp(x)$. Avec $u(x)=2x^2 - 6$.\n\nOn a pour tout $x\\in \\mathbb{R}$, $u'(x)=4x$.\n\nOn rappelle que la dérivée de la fonction exponentielle est elle même.\n\nPour tout $x\\in \\mathbb{R}$, $\\exp'(x)=\\exp(x)=\\e^x$.\n\nPour tout $x\\in \\mathbb{R}$, $f'(x)= u'(x)\\e^x + u(x)\\e^x = 4x\\e^x + \\left(2x^2 - 6\\right) \\e^x = \\left(2x^2 + 4x - 6\\right) \\e^x$.\n\n• On remarque que pour tout $x\\in \\mathbb{R}$, $f'(x)= g(x)\\e^x$.\n\nPour tout $x\\in \\mathbb{R}$, $\\e^x > 0$. Donc pour tout $x\\in \\mathbb{R}$,  $f'(x)$ est du signe de $g(x)$.\n\nOn obtient donc le tableau de variations :\n\n[Figure]\n\n• Déterminer une équation de la tangente à la courbe représentative de $f$ au point d’abscisse 0.\n\n$f(0) = \\left(2\\times 0^2 - 6\\right) \\e^0 = -6 \\times 1 = -6$ et $f'(0) = \\left(2\\times 0^2 +4\\times 0 - 6\\right) \\e^0 = -6 \\times 1 = -6$\n\nL'équation de la tangente au point d'abscisse 0 est donnée par :\n\n$y = f'(0)(x-0) + f(0) = -6x - 6$.\n\nL'équation de la tangente à la courbe représentant $f$ au point d'abscisse 0 est $y = -6x -6$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex3",
    "title": "Nlle-Calédonie 2026 (Novembre) — Exercice 3",
    "year": 2026,
    "center": "Nlle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Nlle-Calédonie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Nlle-Calédonie 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specialite-sujet-nouvelle-caledonie-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on donne les points :\n\\[A(3 ; 5),  B(-3 ; 7),  C(-5 ; 2) \\text{ et } D(1 ; 0).\\]\n\n• Placer les points $A$, $B$, $C$ et $D$ dans le repère **sur l'annexe fournie avec le sujet qui sera à rendre avec la copie.**\n\n• Que peut-on conjecturer sur la nature du quadrilatère $ABCD$ ?\n\n• Démontrer que $\\overrightarrow{AD} = 1$.\n\n• Calculer $\\overrightarrow{AD}\\cdot1$.\n\n• Calculer les distances $AD$ et $DC$.\n\n• À l'aide des résultats obtenus à la question **2.**, conclure sur la nature du quadrilatère $ABCD$.\n\n**Annexe à compléter et à rendre avec la copie**",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on donne les points :\n\nA(3 ; 5), B$(-3 ; 7)$, C$(-5 ; 2)$ et D(1 ; 0).\n\n• \\ {}\n\n[Figure]\n\n• Le quadrilatère ABCD semble être un parallélogramme.\n\n\t\t*On va vérifier que ce n'est pas un rectangle et pas un losange.*\n\n• On calcule les coordonnées des vecteurs $\\overrightarrow{\\text{AD}}$, $\\overrightarrow{\\text{BC}}$ et $\\overrightarrow{\\text{DC}}$ :\n\nPour $\\overrightarrow{\\text{AD}}$ :\n\n• Abscisse : $x_D -  x_A = 1 - 3 = -2$\n\n• Ordonnée : $y_D -  y_A = 0 - 5 = -5$\n\nPour $\\overrightarrow{\\text{BC}}$ :\n\n• Abscisse : $x_C -  x_B = -5 - (-3) = -5 + 3 = -2$\n\n• Ordonnée : $y_C -  y_B = 2 - 7 = -5$\n\nPour $\\overrightarrow{\\text{DC}}$ :\n\n• Abscisse : $x_C -  x_D = -5 - 1 = -6$\n\n• Ordonnée : $y_C -  y_D = 2 - 0 = 2$\n\n• Les coordonnées des vecteurs $\\overrightarrow{\\text{AD}}$ et $\\overrightarrow{\\text{BC}}$ étant identiques, ces deux vecteurs sont égaux : ${\\overrightarrow{\\text{AD}} = \\overrightarrow{\\text{BC}}}$.\n\n• On utilise les coordonnées du vecteur  $\\overrightarrow{\\text{DC}}$ et du vecteur $\\overrightarrow{\\text{AD}}$ dans la base du repère orthonormé $(O ; \\vec{i}, \\vec{j})$ pour calculer le produit scalaire  $\\overrightarrow{\\text{AD}} \\cdot 1$ :\n\n$\\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{DC}} = (-2)\\times (-6) + (-5)\\times (2) = 12 - 10 = 2$.\n\n• $\\left\\|\\overrightarrow{\\text{AD}}\\right\\|^2=\\left(\\overrightarrow{\\text{AD}}\\right)^2 = \\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{AD}}=  \\left(-2\\right)^2 + \\left(-5\\right)^2 = 29$ ; donc $\\text{AD} = \\left\\|\\overrightarrow{\\text{AD}}\\right\\| = \\sqrt{29}$.\n\n\t\t$\\left\\|\\overrightarrow{\\text{DC}}\\right\\|^2=\\left(\\overrightarrow{\\text{DC}}\\right)^2 = \\overrightarrow{\\text{DC}} \\cdot \\overrightarrow{\\text{DC}}=\\left(-6\\right)^2 + (2)^2 = 40$ ; donc $\\text{DC} = \\left\\|\\overrightarrow{\\text{DC}}\\right\\|=\\sqrt{40}$.\n\n• $\\overrightarrow{\\text{AD}} = 1$ (**2. a.**) donc ADCB est un parallélogramme.\n\n$\\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{DC}} \\neq 0$ (**2. b.**) donc les vecteurs $\\overrightarrow{\\text{AD}}$ et $\\overrightarrow{\\text{DC}}$ ne sont pas orthogonaux, les droites (AD) et (DC) ne sont pas perpendiculaires, et donc ABCD n'est pas un rectangle.\n\n$\\text{DC}\\neq \\text{AD}$ (**2. c.**) : deux côtés consécutifs n'ont pas la même longueur,  ABCD n'est pas un losange.\n\n*Remarque * : pour la démonstration du **2. a.**, on peut aussi montrer que les diagonales ont le même milieu de coordonnées $\\left(-1 ; \\dfrac72\\right)$ ce qui entraîne $\\overrightarrow{\\text{AD}} = 1$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex1",
    "title": "Polynésie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Deux entreprises A et B souhaitent réduire leurs déchets plastiques.\n\n• L'entreprise A réduit ses déchets de 15 tonnes chaque année.\n\nElle produit 500 tonnes de déchets en 2020.\n\n• L'entreprise B réduit ses déchets de $8\\,\\%$ chaque année.\n\nElle produit 600 tonnes de déchets en 2020.\n\n**Partie A**\nOn a représenté ci-dessous les quantités annuelles estimées de déchets plastiques des entreprises A et B entre 2020 et 2030, en prenant l'année 2020 comme année de rang 0 .\n\n[Figure]\n\n• Justifier que la quantité de déchets produits par l'entreprise A est représentée par les points marqués d'une croix.\n\n• Déterminer graphiquement à partir de quelle année l'entreprise $B$ produit moins de déchets que l'entreprise A.\n\n• L'entreprise A atteindra-t-elle son objectif de réduire au moins de moitié ses déchets plastiques en 2030 ?\n\n**Partie B**\n\n• On note $u_{n}$ la quantité de déchets plastiques, en tonnes, produits par l'entreprise A lors de l'année $2020+n$, où $n$ est un entier naturel.\n\nAinsi,  $u_{0}=500$.\n\n• Calculer $u_{1}$.\n\n\t\tInterpréter ce résultat dans le contexte de l'exercice.\n\n• Justifier que la suite $(u_{n})$ est arithmétique.\n\n\t\tPréciser sa raison.\n\n\t\tOn a utilisé un tableur pour calculer les termes de la suite $(u_{n})$.\n\n\t\tUn extrait de la feuille de calcul est donné ci-dessous.\n\n\\sffamily\n{colspec={*4{c}},rowsep=1pt,\n\t\tcolumn{1} = {gray9, c}, cell{5}{1}={gray7},\n\t\trow{1} = {gray9 ,c,0.4cm}, cell{1}{4}={gray7}, cell{1}{1}={cmd={\\tikz[baseline={(0,0.15)}]{\\clip(0,0) rectangle (0.6,0.5) ;\\fill[gray7] (0,0)--(0.5,0.5)--(0.5,0);}}},\n\t\thlines,\n\t\tvlines,\n\n | A | B | C\n\n1 | \\SetCell[c=3]{c}{Déchets produits par l'entreprise A} |  | \n\n2 | Année | Rang $n$ | Quantité de déchets $u_{n}$ (en tonnes)\n\n3 | 2020 | 0 | 500\n\n4 | 2021 | 1 | 485\n\n5 | 2022 | 2 | 470\n\n6 | 2023 | 3 | 455\n\n7 | 2024 | 4 | 440\n\n8 | 2025 | 5 | 425\n\n9 | 2026 | 6 | 410\n\n10 | 2027 | 7 | 395\n\n11 | 2028 | 8 | 380\n\n12 | 2029 | 9 | 365\n\n13 | 2030 | 10 | 350\n\n14 | 2031 | 11 | 335\n\n15 | 2032 | 12 | 320\n\n16 | 2033 | 13 | 305\n\n17 | 2034 | 14 | 290\n\n18 | 2035 | 15 | 275\n\n19 | 2036 | 16 | 260\n\n20 | 2037 | 17 | 245\n\n21 | 2038 | 18 | 230\n\n22 | 2039 | 19 | 215\n\n23 | 2040 | 20 | 200\n\n• Dans la cellule \\textsf{C4}, quelle formule doit-on saisir puis recopier vers le bas, afin d'obtenir les termes de la suite $\\left(u_{n}\\right)$ ?\n\n• Déterminer au bout de combien d'années l'entreprise A atteindra son objectif de réduire au moins de moitié ses déchets plastiques.\n\n• On note $v_{n}$ la quantité de déchets plastiques, en tonnes, produits par l'entreprise B lors de l'année $2020+n$, où $n$ est un entier naturel.\n\nAinsi,   $v_{0}=600$.\n\n• Justifier que pour tout entier naturel $n$,\n\t\t\\[v_{n+1}=0,92 v_{n}.\\]\n\n• La suite $\\left(v_{n}\\right)$ est-elle arithmétique ou géométrique?\n\n\t\tPréciser sa raison.\n\n• Exprimer $v_{n}$ en fonction de $n$.\n\n• Au bout de combien d'années l'entreprise B aura-t-elle atteint son objectif de réduire au moins de moitié ses déchets plastiques ?\n\n\t\tJustifier votre réponse à l'aide du tableau ci-dessous.\n\n\t\t\t{|X[l,2.5cm,m]\n\n\t\t\t\t$n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10\n\n\t\t\t\t$0,92^{n}$ (arrondi au\n\t\t\t\tcentième) | 0,92 | 0,85 | 0,78 | 0,72 | 0,66 | 0,61 | 0,56 | 0,51 | 0,47 | 0,43\n\n\t\t\t\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\n• Les points représentés par des croix sont alignés, ce qui caractérise une progression arithmétique. C'est-à-dire l'ajout d'une même quantité ($-15$) pour obtenir un terme à partir du précédent.\n\n• Au rang 4, la croix est au-dessus du point. Donc à partir de 2024 ($2020+4$), l'entreprise B produit moins de déchets plastiques que l'entreprise A.\n\n• L'année 2030 correspond au rang 10. On lit pour le rang $10$, l'ordonnée du point (croix) environ 350, en tout cas supérieure à 250, la moitié de 500. L'objectif de l'entreprise A n'est pas atteint.\n\n**Partie B**\n\n• $u_{1} = u_{0} - 15 = 500 - 15 = 485 $\n\n\t\tSelon le modèle, en 2021, l'entreprise A produit 485 tonnes de déchets.\n\n• $u_{n+1}$ est la quantité en tonnes de déchets produits par l'entreprise A une année après qu'elle en a produit  $u_{n}$, soit suivant le modèle : $u_{n+1} = u_{n} - 15$. Cette relation de récurrence caractérise une suite arithmétique de raison $-15$.\n\n• On doit saisir «\\textsf{=C3\\,-\\,15}».\n\n• En 2037, la quantité de déchets devient inférieure à 250 tonnes (la moitié de 500), soit au bout de 17 ans.\n\n• $v_{n+1}$ est obtenu en réduisant $v_{n}$ de 8 \\%. Réduire de 8 \\%, c'est multiplier par 0.92. Soit $v_{n+1}=0,92 v_{n}$.\n\n• La relation de récurrence $v_{n+1}=0,92 v_{n}$ caractérise une suite géométrique de raison $0,92$.\n\n• $v_{n} = v_{0}\\times 0,92^{n}$\n\n• Il faut déterminer $n$ tel que $0,92^{n} < 0.5$. On lit dans le tableau que cela correspond à $n=9$.\n\n\t\t\tL'entreprise B aura atteint son objectif de réduire au moins de moitié ses déchets plastiques en 2029 ($2020+9$)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex2",
    "title": "Polynésie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un stock de 1000 graines comporte des graines de basilic et des graines d'estragon. Une fois semées, certaines graines germent, d'autres ne germent pas.\n\nOn donne ci-dessous la répartition des 1000 graines.\n\n\t\\cline\n\t{ 2 - 4 }\n | Graines de basilic | Graines d'estragon | Total\n\n\tGraines qui germent | $x$ | 100 | 250\n\n\tGraines qui ne germent pas | 450 | $y$ | 750\n\n\tTotal | 600 | 400 | 1000\n\n• Déterminer les valeurs de $x$ et $y$.\n\nInterpréter ces résultats dans le contexte de l'exercice.\n\n• On sème au hasard une graine de ce stock.\n\nOn note les évènements :\n\n• $B$\t: « la graine est une graine de basilic  »{};\n\n• $E$ : « la graine est une graine d'estragon  »{};\n\n• $G$ : « la graine germe  »{};\n\n• $\\overline{G}$ : l'évènement contraire de $G$.\n\n• Déterminer les probabilités $P(B)$ et $P(E)$.\n\n• Définir à l'aide d'une phrase l'évènement $E \\cap G$, puis calculer sa probabilité.\n\n• Sachant que la graine semée a germé, quelle est la probabilité que ce soit une graine d'estragon?\n\n• Sachant que la graine semée est une graine d'estragon, quelle est la probabilité qu'elle germe ?\n\n• Un jardinier affirme : « Le fait qu'une graine germe ne dépend pas du type de graine semée (basilic ou estragon).  »\n\n\tCette affirmation est-elle vraie?\n\n\tJustifier la réponse.\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• $x = 600 - 450 = 150y = 750 - 450 = 300$\n\nDans le contexte de l'exercice :\n\n• $x$ : il y a 150 graines de basilic qui germent.\n\n• $y$ : il y a 300 graines d'estragon qui ne germent pas.\n\n• On considère que chaque graine a la même probabilité d'être semée.\n\n**Hypothèse d'équiprobabilité** : les proportions sont assimilables à des probabilités.\n\n• Il y a 1000 graines, dont 600 de basilic, donc : $P(B) = \\dfrac{600}{1000} = 0.6$.\n\n\tEt il y a 400 graines d'estragon, donc : $P(E) = \\dfrac{400}{1000} = 0.4$.\n\n• $E \\cap G$ est l'évènement « La graine semée est une graine d'estragon et elle germe. »\n\n\t100 graines sont des graines d'estragon qui germent, donc : $P(E \\cap G) = \\dfrac{100}{1000} = 0.1$.\n\n• Parmi les 250 graines qui germent, 100 sont des graines d'estragon, donc :\n\n\t$P_{G}(E) = \\dfrac{100}{250} = \\dfrac{400}{1000} = 0.4$.\n\n• Parmi les 400 graines d'estragon, 100 germent, donc :  $P_{E}(G) = \\dfrac{100}{400} = \\dfrac{1}{4}$.\n\n• L'affirmation du jardinier revient à dire que les évènements $G$ et $E$ sont indépendants.\n\n\tOr $P_{G}(E) = P(E)$, ce qui prouve que les évènements $G$ et $E$ **sont** indépendants (ou, de façon équivalente que $G$ et $B$ sont indépendants, car $B$ est l'évènement contraire de $E$)."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex3",
    "title": "Polynésie 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Polynésie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-polynesie-sujet-2026-06--ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "**Aide au calcul pour cet exercice :** $8^{3}= 512  ;  12 \\times 8^{2}= 768$\n\nDans une ville, l'évolution d'une épidémie en fonction du temps écoulé $x$, exprimé en semaines depuis le début de l'épidémie, est modélisée par une fonction $f$ définie sur l'intervalle $[0 ; 12]$.\n\nPour tout nombre réel $x$ compris entre 0 et $12,  f(x)$ désigne le nombre de malades observés à l'instant $x$.\n\nLa courbe représentative de $f$, notée $\\mathcal{C}_f$, est donnée dans le repère du plan ci-dessous.\n\n[Figure]\n\n• Lecture graphique\n\n• Avec la précision permise par le graphique, lire $f(5)$.\n\n\t\tInterpréter ce résultat dans le contexte de l'exercice.\n\n• Déterminer graphiquement la semaine où a eu lieu le pic de l'épidémie.\n\n\t\tAvec la précision permise par le graphique, déterminer le nombre de malades cette semaine-là.\n\n• On admet que la fonction $f$ représentée ci-dessus est définie par :\n\\[f(x)=-x^3+12 x^{2}+4\\]\n\n• Calculer $f(1)$.\n\n\t\tInterpréter ce résultat dans le contexte de l'exercice.\n\n• Vérifier que pour tout réel $x$ de l'intervalle $[0 ; 12]$,\n\t\t\\[f'(x)= 3 x(- x + 8).\\]\n\n• Compléter et rendre avec la copie le tableau donné en annexe.\n\n• Déterminer la valeur exacte du nombre de malades la semaine où a eu lieu le pic de l'épidémie.\n\n**Annexe à rendre avec la copie**\n\n**Annexe de l'exercice 3**\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Par lecture graphique :\n\n• $f(5)\\approx 180$.  La cinquième semaine le nombre de malades est proche de 180.\n\n• Le pic est atteint pour $x=8$, donc lors de la huitième semaine de l'épidémie.\n\n\t\tLe nombre maximum de malades est entre 240 et 280, environ 260.\n\n• $f(1) = - 1^{3} + 12\\times 1^{2} + 4 = -1 + 12 + 4 = 15$.\n\n\t\t Selon ce modèle, 15 personnes sont malades à la fin de la première semaine.\n\n• Pour tout réel $x$ de l'intervalle $[0 ; 12]$,\n\t\t $f'(x)= (-1) \\times 3x^2 + 12\\times 2x = -3x^2+24x$.\n\n\t\tet  $3x (-x+8) = -3 x^2 + 24x$.\n\n\t\tAinsi $f'(x) = 3x (-x+8)$.\n\n• $f(0) =-0^3 + 12\\times 0^{2} + 4 = 4f(12) =-12^3 + 12\\times 12^{2} + 4 = -12^3 + 12^3 + 4 = 4$\n\n\t\tPour tout $x\\in ]0 ; 12]$, $3x > 0$\n\n$$\\begin{aligned}\\\\ -x+8 = 0 &\\iff 8 = x \\\\ &\\iff x = 8\\end{aligned}$$\n\t\t et  $$\\begin{aligned}\\\\ -x+8 > 0 &\\iff 8 > x \\\\ &\\iff x < 8\\end{aligned}$$\n\n[Figure]\n\n• Déterminer la valeur exacte du nombre de malades la semaine où a eu lieu le pic de l'épidémie.\n\n\t\tLe maximum est atteint pour $x=8$.\n\n\t\t$f(8) = -8^3 + 12 \\times 8^2 + 4 = -512 + 768 + 4 = 256 + 4 = 260$\n\n\t\tLe maximum du nombre de malades est $f(8) = 260$"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex1",
    "title": "Asie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Asie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Asie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Asie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Dans un lycée, des élèves de première souhaitent installer des vélos générateurs d'électricité dans la cafétéria pour recharger des téléphones portables.\n\n\tÀ l'aide des quatre documents ci-dessous, indiquer si chacune des affirmations suivantes est vraie ou fausse. **Chaque réponse devra être justifiée**.\n\n\t**Affirmation 1 :** Le budget du lycée permet de financer cinq vélos générateurs d'électricité (vélo, chargeur et livraison).\n\n\t**Affirmation 2 :** Il faut pédaler pendant 24 minutes à intensité modérée pour recharger un téléphone portable à l'aide d'un vélo générateur d'électricité.\n\n\t**Affirmation 3 :** On choisit au hasard un élève du lycée.\n\n\tLa probabilité que l'élève choisi soit un élève de première en sachant qu'il est favorable au projet est supérieure à un quart.\n\n\t**Affirmation 4 :** Le projet des élèves de première va pouvoir être lancé.\n\n\t**Documents**\n\t**Document 1 : Fiche d'un vélo générateur d'électricité**\n\n\t**Tarifs pour l'installation de vélos générateurs d'électricité**\n\n• Coût d'un vélo sans chargeur : 300 €\n\n• Coût du chargeur, pour chaque vélo : 45 €\n\n• Coût de livraison par vélo : 60 €\n\n\t\t**Énergie produite par un vélo générateur d'électricité**\n\n\t\tLorsqu'une personne pédale à intensité modérée pendant une heure, le dispositif permet de récupérer 100 kJ (kilojoules).\n\n\t**Document 2 : Énergie nécessaire pour charger quelques appareils**\n\n\t\t},hlines, vlines, column{1} = {bg=gray!30},rows={m}}\n\t\t\tAppareils électroniques | Ordinateur portable | Casque audio | Téléphone portable | Montre connectée\n\n\t\t\tÉnergie moyenne nécessaire pour une charge complète\n200 kJ | 18 kJ | 40 kJ | 5 kJ\n\n\t\t\n\n\t\n\t**Document 3 : Résultats du sondage réalisé auprès des élèves du lycée sur les vélos générateurs d'électricité**\n\n\t\t},column{1}={bg=gray!30},row{1}={bg=gray!30},cell{1}{1}={bg=white},hline{1}={2-Z}{solid},hline{2-Z}Favorable | Défavorable | Total\n\n\t\t\tSeconde | 260 | 170 | 430\n\n\t\t\tPremière | 180 | 120 | 300\n\n\t\t\tTerminale | 120 | 150 | 270\n\n\t\t\tTotal | 560 | 440 | 1000\n\t\t\n\n\t**Document 4 : Message de la proviseure du lycée aux élèves porteurs du projet**\n\n\t**Objet : Lancement du projet \"vélos générateurs d'électricité\" -- conditions à\n\tremplir**\n\n\tChers élèves de première,\n\n\tCe projet ne pourra être lancé que si les **deux critères suivants sont remplis** :\n\n• **plus de la moitié des élèves du lycée** doivent se déclarer favorables à cette initiative ;\n\n• **au moins $60\\,\\%$ des élèves de première** doivent également y être **favorables**.\n\n\t\tDans le cas où le projet serait validé, **le budget du lycée sera fixé à 2000 €** pour financer l'achat des vélos et des chargeurs ainsi que la livraison des vélos.\n\n\tBien cordialement,\n\n\tLa Proviseure",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Affirmation 1 : Fausse.**\n\n\tLe budget total pour un vélo est égal à $300+45+60 = 405$ € (document n°1), soit plus de 400 €.\n\n\tDonc, pour cinq vélos, le montant serait 2025 €, supérieur à 2000 €, qui est le montant maximum prévu par la proviseure (document n°4).\n\n\tOn ne pourra pas installer cinq vélos avec ce budget, l'affirmation est fausse.\n\n**Affirmation 2 : Vraie.**\n\n\tEn pédalant pendant une heure (60 minutes), on récupère 100  kJ (document n°1).\n\n\tIl y a une relation de proportionnalité entre la durée du pédalage et l'énergie récupérée.\n\n\tPour charger un téléphone portable, il faut 40  kJ (document n°2):\n\n\t\tdurée | 60 | $x$\n\n\t\ténergie | 100 | 40\n\n\t Il faut $\\dfrac{40\\times60}{100} = \\dfrac{2400}{100} = 24$ minutes de pédalage pour récupérer 40  kJ, et ainsi pouvoir charger un téléphone portable, donc l'affirmation est vraie.\n\n**Affirmation 3 : Vraie.**\n\n\tComme on choisit un élève au hasard, on est en situation d'équiprobabilité, donc les proportions sont assimilables à des probabilités.\n\n\tParmi les 560 élèves favorables au projet, 180 sont des élèves de première (document n°3), donc la probabilité recherchée est $\\dfrac{180}{560} = \\dfrac{18}{56} = \\dfrac{9}{28}$.\n\n\tOn se souvient que $7\\times4 = 28$ : le quart de 28 est donc 7, et donc $\\dfrac{9}{28}$ est plus grand qu'un quart, l'affirmation est vraie.\n\n**Affirmation 4 :**\n\n\tDeux conditions doivent être remplies pour que le projet soit lancé (document n°4):\n\n• plus de la moitié des élèves du lycée doivent se déclarer favorables à cette initiative : c'est le cas, car le nombre d'élèves favorables est 560, ce qui est plus de la moitié des 1000 élèves du lycée (document n°3);\n\n• au moins 60 \\% des élèves de première doivent également y être favorables : c'est aussi le cas puisqu'il y a 300 élèves de première, dont 180 soit exactement 60 \\% sont favorables au projet (document n°3), en effet, 60\\,\\% de 100 élèves, c'est 60 élèves, donc 60\\,\\% de 300 élèves, c'est le triple, soit $60 \\times 3 = 180$.\n\n\tLes deux conditions sont remplies, le projet pourra être lancé et l'affirmation est vraie.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex2",
    "title": "Asie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Asie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Asie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Asie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Vous venez de commencer une nouvelle partie d'un jeu vidéo au cours de laquelle votre personnage gagne de l'expérience et obtient de la potion magique.\n\n**Partie A -- Gain d'expérience**\n\tQuand votre personnage passe d'un niveau au niveau supérieur, il gagne 80 points d'expérience.\n\n\tQuand vous commencez, votre personnage est au niveau 0 et a 20 points d'expérience.\n\n• Combien votre personnage a-t-il de points d'expérience quand il est au niveau 1 ?\n\n• Montrer que, quand votre personnage est au niveau 10, il a plus de 800 points d'expérience.\n\n• À quel niveau votre personnage est-il s'il a 2020 points d'expérience?\n\n\t\t*Justifier par un calcul.*\n\n**Partie B -- Gain d'énergie magique**\n\tÀ la fin de chaque niveau, votre personnage doit neutraliser un monstre. Cela lui rapporte de l'énergie sous forme de potion magique. Au niveau 0, le monstre neutralisé permet de récupérer 10 centilitres $(\\mathrm{cl})$ de potion magique.\n\n\tÀ chaque niveau, cette quantité augmente de $20\\,\\%$ par rapport au niveau précédent.\n\n\t*Arrondir les résultats, si nécessaire, au centilitre près.*\n\n\tSoit $n$ un entier naturel.\n\n\tOn note $v_{n}$ la quantité de potion magique (en cl ) récupérée pour le monstre neutralisé au niveau $n$.\n\n• Expliquer pourquoi $v_{0}=10$.\n\n• Justifier que $v_{n+1}=1,2 v_{n}$ pour tout entier naturel $n$.\n\n• En déduire la nature de la suite $\\left(v_{n}\\right)$ et préciser sa raison.\n\n• Exprimer $v_{n}$ en fonction de $n$, pour tout entier naturel $n$.\n\n• Montrer que $v_{5} \\approx 25$.\n\n• Interpréter ce résultat dans le contexte de l'exercice.\n\n• À partir de quel niveau la quantité de potion magique récupérée par monstre neutralisé dépasse-t-elle 0,6 litre?\n\n\t{width=0.3\\linewidth,colspec={X[c,1]X[c,2.5,cmd={\\np}]},hlines, vlines}\n\t\t\t\\SetCell[c=2]{c} **Aide aux calculs** | \n\n\t\t\t$1,2^{2}$ | 1,44\n\n\t\t\t$1,2^{3}$ | 1,728\n\n\t\t\t$1,2^{4}$ | 2,0736\n\n\t\t\t$1,2^{5}$ | 2,48832\n\n\t\t\t$1,2^{6}$ | 2,985984\n\n\t\t\t$1,2^{7}$ | 3,5831808\n\n\t\t\t$1,2^{8}$ | 4,29981696\n\n\t\t\t$1,2^{9}$ | 5,15978035\n\n\t\t\t$1,2^{10}$ | 6,19173642\n\n\t\t\t$1,2^{11}$ | 7,43008371\n\n\t\t\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A -- Gain d'expérience**\n\n• Au niveau 0, le personnage a 20 points, il en gagne 80 lorsqu'il change de niveau, donc au niveau 1, le personnage a $20+80 = 100$ points d'expérience.\n\n• Lorsque le personnage est au niveau 10, il a changé 10 fois de niveau, donc acquis $10\\times80 = 800$ points d'expérience, qui s'ajoutent aux 20 du début de la partie.\n\n\tArrivé au niveau 10, le personnage a donc plus de 800 points d'expérience, 820 pour être précis.\n\n• Si le personnage a 2020 points d'expérience, cela signifie qu'il a 2000 points de plus qu'au début de la partie.\n\n\tSi on appelle $n$ le niveau atteint, il a changé $n$ fois de niveau, et on sait que   $n\\times 80 = 2000$,   donc $n = \\dfrac{2000}{80} = \\dfrac{200}{8} = \\dfrac{100}{4} = 25$.\n\n\tSi le personnage a 2020 points d'expérience, il est donc au niveau 25.\n\n**Partie B -- Gain d'énergie magique**\n\n• Au niveau 0, le monstre neutralisé permet de récupérer 10 centilitres (cl) de potion magique, donc $v_0 = 10$.\n\n• À chaque niveau, cette quantité augmente de 20 \\% par rapport au niveau précédent.\n\n\tAugmenter une quantité de 20 \\% revient à la multiplier par $\\dfrac{100+20}{100} = 1.2$.\n\n\tDonc, si $v_n$ est la quantité de potion magique récupérée au niveau $n$,   $v_{n+1} = 1.2 v_n$,  pour tout entier naturel $n$.\n\n• $(v_n)$ est donc une suite géométrique de raison 1.2 et de premier terme $v_0 = 10$.\n\n• L'expression explicite d'une suite géométrique $(v_n)$ de premier terme $v_0$ et de raison $q$ est :\n\n\t$\\forall n \\in \\mathbb{N}$,  $v_n = v_0 q^n$,\n\n\tdonc l'expression de $(v_n)$ en fonction de $n$ est $ v_n = 10 \\times 1.2^n$, pour tout entier naturel $n$.\n\n• On sait que   $v_5 = 10\\times 1.2^5 = 24,8832$,\n\n\t\tdonc $v_5\\approx25$, arrondi à l'unité.\n\n• Cela signifie que le monstre neutralisé à la fin du niveau 5 permettra au personnage de récupérer environ 25 cl de potion magique.\n\n• $\\np[ litre]{0.6} = \\np[ cl]{60}$, donc on cherche pour quelle valeur de $n$ $v_n$ dépassera 60.\n\n\tPuisque $ v_n = 10 \\times 1.2^n$,  $v_n$ dépasse 60 si $1.2^n$ est plus grand que 6 : il faut donc attendre le niveau 10 pour que la quantité de potion magique dépasse 0.6 litre.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex3",
    "title": "Asie 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Asie",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Asie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Asie 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-06-15-asie-fk-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Cet exercice s'intéresse à la croissance d'une personne appelée Juliette. Sa croissance est modélisée par la fonction $f$, représentée ci-dessous.\n\nLa **vitesse de croissance** de Juliette (en cm par an) à une date donnée $t$ est égale au **nombre dérivé** $\\boldsymbol{f'(t)}$.\n\nOn a également représenté trois tangentes à la courbe représentative de $f$ : celles aux points A, B et C.\n\n[Figure]\n\nOn répondra aux questions suivantes avec la précision permise par le graphique :\n\n• Estimer la taille de Juliette le jour de ses 14 ans.\n\n• À quel âge Juliette grandissait-elle le plus vite, à 12 ans ou à 14 ans ? *Justifier.*\n\n• Pourquoi peut-on considérer que Juliette a terminé sa croissance à 17 ans ?\n\n• Estimer la taille adulte de Juliette.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• le jour de ses quatorze ans, Juliette mesure environ 160  cm (c'est le point B du graphique).\n\n• L'âge de 12 ans correspond au point A. On constate que la pente de la tangente en ce point est plus forte que celle de la tangente en B : donc Juliette grandissait plus vite à 12 ans qu'à 14 ans.\n\n• Le point C correspond à l'âge de 17 ans, et en ce point la tangente est manifestement horizontale : cela signifie que Juliette ne grandit plus et que sa croissance est terminée.\n\n• Puisque la croissance de Juliette est terminée à 17 ans, elle gardera comme taille adulte la taille de ses 17 ans : environ 163  cm."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex1",
    "title": "Polynésie 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "En 2025, une étude démographique indique qu'il y a eu 60000 naissances et 40000 décès dans une population donnée. Les spécialistes modélisent que le nombre de naissances diminuera de 2\\,\\% chaque année, tandis que le nombre de décès augmentera de 900 par an.\n\nSoit $n$ un entier naturel. On note :\n\n• $u_{n}$ le nombre de naissances prévues l'année $2025+n$ ;\n\n• $v_{n}$ le nombre de décès prévus l'année $2025+n$.\n\nOn a donc $u_{0}=60000$ et $v_{0}=40000$.\n\n• Déterminer le nombre de naissances prévues l'année 2026.\n\n• Déterminer le nombre de décès prévus l'année 2026.\n\n• Justifier que pour tout entier naturel $n$, $u_{n+1}=0{,}98\\,u_{n}$.\n\n• La suite $(u_{n})$ est-elle arithmétique ou géométrique ? Préciser sa raison.\n\n• Pour tout entier naturel $n$, exprimer $u_{n}$ en fonction de $n$.\n\n• Justifier que la suite $(v_{n})$ est arithmétique. Préciser sa raison.\n\n• Pour tout entier naturel $n$, exprimer $v_{n}$ en fonction de $n$.\n\n• La feuille de calcul ci-dessous donne les valeurs successives de $u_{n}$ et de $v_{n}$ (les valeurs sont évidemment arrondies à l'unité).\n\n\t\t\n\t\t\t{hlines, vlines, columns={c}, column{1-2}={wd=1.5cm}, column{3-4}={wd=2.5cm},\n\t\t\t\tcells={font=\\sffamily},\n\t\t\t\trow{1}={rowsep=0pt,ht=7mm, bg=gray9},row{2-Z}={m},\n\t\t\t\tcolumn{1}={colsep=0pt,7mm,bg=gray9},\n\t\t\t\tcell{1}{1}={gray9,cmd={\\tikz[baseline={(0,0.05)}]{\\clip(0,0) rectangle (0.6,0.5) ;\\fill[gray!50] (0,0)--(0.5,0.5)--(0.5,0);}}} }\n | A | B | C\n\n\t\t\t1 | n | $u_n$ | $v_n$\n\n\t\t\t2 | 0 | 60000 | 40000\n\n\t\t\t3 | 1 | 58800 | 40900\n\n\t\t\t\\vdots | \\vdots | \\vdots | \\vdots\n\n\t\t\t11 | 9 | 50025 | 48100\n\n\t\t\t12 | 10 | 49024 | 49000\n\n\t\t\t13 | 11 | 48044 | 49900\n\n\t\t\t14 | 12 | 47083 | 50800\n\n\t\t\t15 | 13 | 46141 | 51700\n\n\t\t\n\n• Quelle formule doit-on saisir dans la cellule \\textsf{C3} de sorte que, recopiée vers le bas, elle permette d'afficher les valeurs de la suite $(v_{n})$ ?\n\n• Justifier, par un calcul, pourquoi 49000 est affiché dans la cellule \\textsf{C12}.\n\n• On appelle solde naturel annuel la différence entre le nombre de naissances et le nombre de décès de l'année. Ainsi le solde naturel en 2025 est 20000.\n\n\tÀ l'aide de la feuille de calcul ci-dessus, déterminer à partir de quelle année le solde naturel de cette population devient négatif.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Diminuer de 2\\,\\% revient à multiplier par $1 - \\dfrac{2}{100} = 0,98$.\n\n\t\t$u_1 = 0,98 \\times 60000 = 58800$.\n\n\t\tOn prévoit 58800 naissances en 2026.\n\n• $v_1 = 40000 + 900 = 40900$.\n\n\t\tOn prévoit 40900 décès en 2026.\n\n• D'une année à la suivante, le nombre de naissances diminue de 2\\,\\% donc, pour tout entier naturel $n$ :\n\t\t\\[u_{n+1} = u_n - \\dfrac{2}{100}u_n = u_n(1 - 0,02) = 0,98u_n.\\]\n\n• On passe d'un terme au suivant en multipliant toujours par le même nombre $0,98$ : la suite\n\t\t$(u_n)$ est **géométrique** de raison $q = 0,98$ et de premier terme $u_0 = 60000$.\n\n• Pour tout entier naturel $n$, $u_n = u_0 \\times q^n$.\n\n\t\t Pour tout entier naturel $n$, $u_n = 60000 \\times 0,98^n$.\n\n• Pour tout entier naturel $n$, $v_{n+1} = v_n + 900$. La suite $(v_n)$\n\t\test **arithmétique** de raison $r = 900$ et de premier terme $v_0 = 40000$.\n\n• Pour tout entier naturel $n$,  $v_n = v_0 + nr$\n\n\t\tPour tout entier naturel $n$, $v_n = 40000 + 900n$.\n\n• On saisit en C3 la formule `=C2+900`.\n\n• La ligne 12 correspond à $n = 10$ :\n\t\t$v_{10} = 40000 + 900 \\times 10 = 49000$.\n\n\t\tLa cellule C12 affiche 49000.\n\n• Le solde naturel de l'année $2025+n$ est $u_n - v_n$ ; il est négatif lorsque $u_n < v_n$.\n\n\t\tDans la tableau donné, on remarque que pour $n = 10$, $u_{10} > v_{10}$ et pour $n=11$, $u_{11} < v_{11}$.\n\n\tComme $(u_n)$ est décroissante et $(v_n)$ croissante, le\n\tsolde reste ensuite négatif.\n\n\tLe solde naturel devient négatif à partir de l'année\n\t$2025 + 11 = 2036$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex2",
    "title": "Polynésie 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un magasin d'ameublement interroge 1000 clients ayant réalisé un achat au cours des 12 derniers mois, soit en magasin, soit sur internet (un seul mode d'achat par client).\n\nParmi les 1000 clients, 400 ont acheté sur internet.\n\n90\\,\\% des acheteurs sur internet sont satisfaits et 20\\,\\% des acheteurs en magasin ne sont pas satisfaits.\n\nOn choisit au hasard un client et on considère les évènements :\n\n• $I$ : « le client a acheté sur internet  » ;\n\n• $S$ : « le client est satisfait  » ;\n\n$\\overline{I}$ et $\\overline{S}$ sont les évènements contraires respectifs de $I$ et de $S$.\n\n• Compléter et rendre avec la copie le tableau représentant la situation, donné en annexe.\n\n• Calculer la probabilité que le client ait acheté en magasin et soit satisfait.\n\n• Sachant que le client n'est pas satisfait, calculer la probabilité qu'il ait fait son achat sur internet.\n\n• Une stratégie d'amélioration sera mise en place si plus de 10\\,\\% des clients ne sont pas satisfaits de leur achat.\n\n\tCette stratégie sera-t-elle mise en place ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*On note $I$ l'évènement « le client a acheté sur internet  »{} et $S$ l'évènement « le client est satisfait  ».*\n\n• Acheteurs en magasin : $1000 - 400 = 600$.\n\n\tInternet et satisfaits : $0,9 \\times 400 = 360$, donc internet et non satisfaits : $400 - 360 = 40$.\n\n\tMagasin et non satisfaits : $0,2 \\times 600 = 120$, donc magasin et satisfaits : $600 - 120 = 480$.\nAchat sur internet ($I$) | Achat en magasin ($\\overline{I}$) | Total\n\n\t\t\tSatisfait ($S$) | 360 | 480 | 840\n\n\t\t\tNon satisfait ($\\overline{S}$) | 40 | 120 | 160\n\n\t\t\tTotal | 400 | 600 | 1000\n\n\t\t\n\n• Le client étant choisi au hasard, on est en situation d'équiprobabilité. La probabilité que le client ait acheté en magasin et soit satisfait est $P\\left(\\overline{I} \\cap S\\right)$.\n\n\t\\[P\\left(\\overline{I} \\cap S\\right) = \\dfrac{480}{1000} = 0,48.\\]\n\nLa probabilité que le client ait acheté en magasin et soit satisfait est égale à $0,48$.\n\n• Parmi les 160 clients non satisfaits, 40 ont acheté sur internet :\n\t\\[P_{\\overline{S}}(I) = \\dfrac{40}{160} = 0,25.\\]\n\tSachant que le client n'est pas satisfait, la probabilité qu'il ait acheté sur internet est égale à\n\t$0,25$.\n\n• La proportion de clients non satisfaits est\n\t$\\dfrac{160}{1000} = 0,16 = 16\\,\\%$.\n\n\tOr $16\\,\\% > 10\\,\\%$ : la stratégie d'amélioration sera mise en place."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex3",
    "title": "Polynésie 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Polynésie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Polynésie 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-09-04-polynes-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Le nombre hebdomadaire de consultations lors d'une épidémie de grippe saisonnière, pendant 10 semaines consécutives, est modélisé par la fonction $f$, définie sur l'intervalle $[0 ; 10]$ par :\n\n$f(t)=-25t^{2}+300t+400$ où $t$ représente le nombre de semaines écoulées depuis le début de l'épidémie.\n\nLa courbe représentative $\\mathcal{C}_{f}$ de la fonction $f$ est donnée ci-dessous dans un repère du plan.\n\n[Figure]\n\n**Partie A : lecture graphique**\n\nEn utilisant le graphique ci-dessus :\n\n• Déterminer le nombre de consultations 2 semaines après le début de l'épidémie.\n\n• Déterminer l'intervalle de temps pour lequel le nombre de consultations dépasse 1200.\n\n• Au bout de combien de semaines après le début de l'épidémie le nombre de consultations est-il maximal ? Quelle est cette valeur maximale ?\n\n**Partie B : Étude de la fonction $f$**\n\n• Calculer $f(0)$. Interpréter le résultat dans le contexte de l'exercice.\n\n• Justifier que, pour tout réel $t$ de l'intervalle $[0 ; 10]$, $f'(t) = -50t + 300$.\n\n• Résoudre dans l'intervalle $[0 ; 10]$ l'équation $f'(t)=0$.\n\n• Étudier le signe de $f'(t)$, puis dresser le tableau de variation de la fonction $f$ sur l'intervalle $[0 ; 10]$. On donne $f(6)=1300$.\n\n** ANNEXE À COMPLÉTER ET À RENDRE AVEC LA COPIE**\n\n**Annexe de l'exercice 2**\n\n\t,\n\t\t\thlines, vlines,\n\t\t\trow{1} = {font=\\bfseries, bg=gray!15},\n\t\t\tcolumn{1} = {font=\\bfseries, bg=gray!15}\nAchat sur internet $\\big(I\\big)$ | Achat en magasin $\\big(\\overline{I}\\big)$ | Total\n\n\t\tSatisfait $\\big(S\\big)$ | |  | \n\n\t\tNon satisfait $\\big(\\overline{S}\\big)$ | |  | \n\n\t\tTotal | 400 | | 1000",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*Pour $t \\in [0 ; 10]$, $f(t) = -25t^2 + 300t + 400$ où $t$ est le nombre de semaines écoulées\ndepuis le début de l'épidémie et $f(t)$ le nombre hebdomadaire de consultations.*\n\n**Partie A**\n\n[Figure]\n\n• Par lecture graphique, $f(2) \\approx 900$.\n\n\tDeux semaines après le début de l'épidémie, il y a environ 900 consultations dans la\n\tsemaine.\n\n• La courbe coupe la droite d'équation $y = 1200$ aux points d'abscisses 4 et 8, et se situe\n\tau-dessus entre ces deux valeurs.\n\n\tLe nombre de consultations dépasse 1200 pour $t \\in \\left]4 ; 8\\right[$, c'est-à-dire\n\tentre la 4e et la 8e semaine après le début de\n\tl'épidémie.\n\n• Le sommet de la parabole a pour coordonnées $(6 ; 1300)$.\n\n\tLe nombre de consultations est maximal au bout de 6 semaines ; il atteint alors\n\t1300 consultations dans la semaine.\n\n**Partie B**\n\n• $f(0) = -25\\times 0^2 + 300\\times 0 + 400 = 400$.\n\n\tAu début de l'épidémie, on compte 400 consultations dans la semaine.\n\n• Pour tout réel $t$ de $[0 ; 10]$,\n$f'(t) = -25\\times 2t + 300\\times 1 + 0 = -50t + 300$.\n\n• $f'(t) = 0 \\iff -50t + 300 = 0 \\iff -50t = -300 \\iff t = \\dfrac{-300}{-50} = 6$.\n\n$S = \\{6\\}$.\n\n• $f'(t) = -50t + 300$ est une expression affine de coefficient directeur $-50 < 0$ : elle est\n\tpositive avant 6 et négative après.\n\n\t$f(0) = 400$, $f(6) = 1300$ et\n\t$f(10) = -2500 + 3000 + 400 = 900$.\n\n[Figure]\n\n\tLa fonction $f$ est croissante sur $[0 ; 6]$ et décroissante sur $[6 ; 10]$. Elle admet un\n\tmaximum égal à 1300 en $t = 6$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex1",
    "title": "Amérique du Sud 2026 (Novembre) — Exercice 1",
    "year": 2026,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Sud 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Amérique du Sud 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une ruche d'abeilles est observée par un apiculteur passionné de mathématiques.\n\n\t**Partie A : Étude des alvéoles de la ruche**\n\n\tA l'installation, la ruche contient 80 alvéoles (voir dessin ci-contre).\n\n\tL'apiculteur remarque que les abeilles construisent 100 alvéoles par jour.\n\n\t\t\\newcommand{\\hexagone}[1]{\n\t\t\t\\draw[#1,line width=1pt,fill=orange!10] (1,0) --(60:1)--(120:1)--(180:1)--(240:1)--(300:1)--cycle;\n\n[Figure]\n\n• Déterminer le nombre d'alvéoles présentes dans la ruche deux jours après l'installation.\n\n• Calculer le nombre d'alvéoles présentes dans la ruche trois semaines après l'installation.\n\n• La ruche ne peut pas contenir plus de 7 000 alvéoles.\n\n\tÀ partir de combien de temps ce nombre maximal d'alvéoles sera-t-il dépassé ?\n\n\t*Toute trace de recherche cohérente, même infructueuse, sera prise en compte.*\n\n**Partie B : Étude du nombre d'abeilles de la colonie**\n\nÀ l'installation, la ruche contient 200 abeilles.\n\nL'apiculteur remarque que, chaque semaine, le nombre d'abeilles, dans la ruche, double.\n\n• Combien d'abeilles y aura-t-il dans la ruche une semaine après l'installation ?\n\n• On note $v_n$ le nombre d'abeilles au bout de $n$ semaines ($n \\geqslant 0$). Donner les valeurs de $v_0$ et de $v_1$.\n\n• Parmi les quatre expressions suivantes, laquelle est correcte pour tout $n\\geqslant 0$ ? On justifiera la réponse.\n\n\t\t\n\n\t• Quelle est la nature de la suite $(v_n)$ ?\n\n• Exprimer $v_n$ en fonction de $n$, pour tout entier naturel $n$.\n\n• Calculer $v_{13}$.\n\n\t\n\n• On estime qu'une ruche est capable d'héberger en moyenne 50 000 abeilles. Avec ce modèle, et avec la précision du graphique, combien de semaines faudrait-il pour dépasser cette population ?\n\n\t\tNombre d'abeilles dans la ruche en fonction\n\n\t\tdu nombre de semaines\n\n\t\t\\def \\xmin{-.1} \\def \\xmax{10.3} \\def \\ymin{-.1} \\def \\ymax{120000}\n\n[Figure]\n\n\t\t• Ci-contre, est donné un extrait d'un programme en langage Python :\n\n• Quelle valeur renvoie l'instruction `mystere(3)` ?\n\n• Que signifie ce résultat dans le contexte de l'exercice ?\n\n```python\n\ndef mystere(n):\n\ta = 200\n\tfor i in range(n):\n\t\ta=a*2\n\treturn a\n\n```\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A : Etude des alvéoles de la ruche**\n\n• 1 jour après l'installation, il y a 180 alvéoles\n\n2 jours après l'installation, il y en a 280.\n\n• Après trois semaines, cela fait après 21 jours.\nLes abeilles auront donc construit $100 \\times 21= 2100$ alvéoles.\n\nAu total, il y en aura 2180.\n\n• La ruche ne peut pas contenir plus de 7 000 alvéoles, cela signifie que les abeilles ne peuvent pas construire plus de 6920 alvéoles.\n\nOr $\\dfrac{6920}{100}=69,20$, donc après 69 jours, il ne restera la place que pour 20 alvéoles.\n\n**Partie B : Etude du nombre d'abeilles de la colonie**\n\n• Après une semaine, il y a deux fois plus d'abeilles, soit 400.\n\n• On a $v_0=200$ et $v_1=400$\n\n• Le nombre d'abeilles double en 1 semaine donc on a $v_{n+1}=2 v_n$.\n\nC'est l'expression C.\n\n• La suite $(v_n)$ est géométrique de raison $q=2$ et de premier terme $v_0=200$\n\n• D'après le cours, on a $v_n=200 \\times 2^n$\n\n• $v_{13}=200 \\times 2^{13} = 200 \\times 8192 = 1638400$\n\n• Le nombre d'abeilles dépasse 50000 à partir de la 8e semaine.\n\n• L'instruction mystere(3) renvoie $v_3=1600$.\n\n• Cela signifie qu'après 3 semaines, il y aura 1600 abeilles.\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex2",
    "title": "Amérique du Sud 2026 (Novembre) — Exercice 2",
    "year": 2026,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Sud 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Amérique du Sud 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On note $f$ la fonction qui, à tout réel $x$, associe $f (x) = (2x +2) (x -3)$.\n\nLes courbes ci-dessous sont tracées dans un repère orthogonal.\n\nUne seule de ces courbes représente la fonction $f$. Déterminer laquelle.\n\nVous justifierez soigneusement votre choix.\n\n*Toute trace de recherche cohérente, même infructueuse, sera prise en compte.*\n\n{X[c]}}\n\n\t\t\\def \\xmin{-2.8} \\def \\xmax{4.6} \\def \\ymin{-8.4} \\def \\ymax{6.9}\n\n[Figure]\n\\def \\xmin{-2.8} \\def \\xmax{4.6} \\def \\ymin{-4.4} \\def \\ymax{8.9}\n\n[Figure]\n\n\t\tCourbe A | Courbe B\n\n\t\t\\def \\xmin{-3.8} \\def \\xmax{2.6} \\def \\ymin{-8.4} \\def \\ymax{4.9}\n\n[Figure]\n\\def \\xmin{-1.8} \\def \\xmax{3.6} \\def \\ymin{-8.4} \\def \\ymax{2.9}\n\n[Figure]\n\n\t\tCourbe C | Courbe D\n\n\t\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "La fonction définie sur $\\mathbb{R}$ par $f(x)=(2x+2)(x-3)$\n}{}\n\n• est une fonction du second degré avec $a=2>0$ donc elle est représentée par une parabole, et les branches de la parabole sont tournées vers le haut.\n\n• a pour racines $-1$ et 3.\n\nEn effet, \n$$\\begin{aligned}f(x)=0 &\\iff (2x+2)(x-3)=0 &\\iff x=-1  ou  x=3\\end{aligned}$$\n\nOn en déduit que les points d'intersection de la parabole et de l'axe des abscisses ont pour abscisses $-1$ et 3.\n\\\nLa courbe correspondante est la courbe A\n\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex3",
    "title": "Amérique du Sud 2026 (Novembre) — Exercice 3",
    "year": 2026,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Sud 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Amérique du Sud 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-2026-11-17-ameriqu-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Rappels de notation : pour deux évènements $A$ et $B$ d'une même expérience aléatoire, avec $P(B) \\neq 0$ (probabilité de $B$ non nulle), on note $P_B(A)$ la probabilité que $A$ se réalise sachant que $B$ est réalisé, et $P(\\overline{A})$ la probabilité de l'évènement $\\overline{A}$ qui est l'évènement contraire de $A$.\n\nUne entreprise utilise un système de reconnaissance des visages. La mission de ce système est de permettre aux employés de l'entreprise d'entrer dans les locaux et d'empêcher les personnes « extérieures  »{} (c'est-à-dire non-employées) d'y entrer.\n\nLe système a été testé, et les résultats sont les suivants :\n\n• 95\\,\\% des personnes qui se présentent sont des employés de l'entreprise.\n\n• Lorsqu'un employé se présente, le système le reconnaît correctement dans 98\\,\\% des cas.\n\n• Lorsqu'une personne « extérieure  »{} se présente, le système l'identifie à tort comme un employé dans 5\\,\\% des cas.\n\nL'objectif de cet exercice est de savoir si le système de reconnaissance remplit sa mission de façon satisfaisante.\n\nOn choisit au hasard une personne parmi celles qui se présentent aux locaux de l'entreprise.\n\nOn note les évènements :\n\n• $E$ : « La personne est un employé de l'entreprise  »{};\n\n• $R$ : « La personne est reconnue par le système comme étant un employé de l'entreprise  »{}.\n\n• Par lecture du texte, donner $P_E(R)$.\n\n• **Recopier** et compléter l'arbre de probabilités ci-dessous représentant cette situation.\n\n[Figure]\n\n\t\t• Calculer la probabilité $P(E \\cap R)$.\n\n• Que représente ce résultat dans le contexte de l'exercice ?\n\n\t\tPour la suite, on admet que la probabilité que la personne choisie au hasard soit reconnue comme un employé par le système est $P(R) = 0,9335$.\n\n• Si la personne a été reconnue, par le système, comme un employé, calculer la probabilité qu'elle soit réellement un employé.\n\n  Aide aux calculs\n\n\t\t$0,95 \\times 0,98 = 0,9310,05 \\times 0,95 = 0,0475\\dfrac{0,931}{0,9335} \\approx 0,9973\\dfrac{0,931}{0,95}=0,98$\n\n\t• Le système est considéré comme fiable si la probabilité qu'il remplisse correctement sa mission est supérieure à 99\\,\\%.\n\n\tCe système de reconnaissance des visages est-il fiable ?\n\n\t*Dans cette question, toute trace de recherche cohérente, même infructueuse, sera prise en compte.*",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Lorsqu'un employé se présente, le système le reconnaît correctement dans 98\\% des cas,\n\ndonc$P_E(R)=0,98$.\n\n• On complète l'arbre:\n\n[Figure]\n\n• $P(E \\cap R) = P(E) \\times P_E(R) = 0,95 \\times 0,98 =0,931$\n\n• La probabilité qu'un employé se présente et soit reconnu est de 0,931.\n\n• On demande de calculer $P_R(E)=\\dfrac{P(E \\cap R)}{P(R)}= \\dfrac{0,931}{0,9335} \\approx 0,9973$\n\n• Le système remplit sa mission quand un employé est reconnu (évènement $E\\cap R$), et quand une personne extérieure n'est pas reconnue (évènement $\\overline{E} \\cap \\overline{R}$).\n\nLa probabilité que la personne qui se présente soit un employé et soit reconnue est $P(E \\cap R)=0,931$\n\nLa probabilité que la personne qui se présente ne soit pas un employé et ne soit pas reconnue est $P(\\overline{E} \\cap \\overline{R})=  0,05 \\times 0,95 = 0,0475$\n\nAinsi la probabilité que le système remplisse sa mission est de\n\n$P(E \\cap R)+P(\\overline{E} \\cap \\overline{R})=0,931+ 0,0475 = 0,9785$.\n\nC'est inférieur à 0,99 donc le système n'est pas fiable."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex1",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Le jeu de fléchettes oppose deux joueurs et une partie se déroule en plusieurs manches. Les joueurs débutent les manches à tour de rôle. On désigne à pile ou face, avec une pièce équilibrée, la personne qui débute la première manche.\n\nOn a étudié les parties entre Pierre et Vanessa et on a constaté que lorsque Pierre joue en premier, il gagne la manche 2 fois sur 3 et lorsqu'il joue en second, il gagne la manche 2 fois sur 5.\n\nOn note les évènements :\n\n• $A$ : « Pierre joue la manche en premier  »{} ;\n\n• $\\overline{A}$ : « Pierre joue la manche en second  »{} ;\n\n• $G$ : « Pierre gagne la manche  »{} ;\n\n• $\\overline{G}$ : « Pierre perd la manche  ».\n\n*Pour un évènement quelconque $E$, on note $P(E)$ la probabilité de $E$ et $P_F(E)$ la probabilité de $E$ sachant l'évènement $F$.*\n\nDans toute la suite, on s'intéresse à la première manche de la partie.\n\n• Recopier et compléter l'arbre de probabilités correspondant :\n\n[Figure]\n\n• Donner $P_A(G)$ et $P_{\\overline{A}}(G)$.\n\n• Calculer $P(A \\cap G)$. Interpréter cette probabilité dans le contexte de l'exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*On note $A$ l'évènement « Pierre joue la manche en premier  »{} et $G$ l'évènement « Pierre gagne la manche  ». On a\n$P(A) = P\\left(\\overline{A}\\right) = \\dfrac{1}{2}$, $P_A(G) = \\dfrac{2}{3}$ et $P_{\\overline{A}}(G) = \\dfrac{2}{5}$.*\n\n• La somme des probabilités issues d'un même n{\\oe}ud vaut 1 :\n\t$P_A\\left(\\overline{G}\\right) = 1 - \\dfrac{2}{3} = \\dfrac{1}{3}$ et\n\t$P_{\\overline{A}}\\left(\\overline{G}\\right) = 1 - \\dfrac{2}{5} = \\dfrac{3}{5}$.\n\n[Figure]\n\n• D'après l'énoncé : $P_A(G) = \\dfrac{2}{3}$ et $P_{\\overline{A}}(G) = \\dfrac{2}{5}$.\n\n• $P(A \\cap G) = P(A) \\times P_A(G) = \\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{2}{6} = \\dfrac{1}{3}$.\n\n\tLa probabilité que Pierre joue la manche en premier et qu'il la gagne est égale à $\\dfrac{1}{3}$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex2",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une zoologiste étudie l'évolution de la population d'une espèce animale dans un secteur géographique délimité. Elle a estimé que cette population diminue chaque année de 100 individus. Elle modélise la situation par la suite $\\left(u_n\\right)$ telle que $u_n$ représente le nombre d'individus au 1er mars $2025+n$.\n\nAu 1er mars 2025, la population compte 2500 individus.\n\n• Donner $u_0$ à partir des données de l'exercice.\n\n• Selon ce modèle, calculer le nombre d'individus au 1er mars 2026.\n\n• Exprimer $u_{n+1}$ en fonction de $u_n$ pour tout entier naturel $n$.\n\n• Quelle est la nature de cette suite ? On précisera sa raison.\n\n• Donner l'expression du terme général de la suite $\\left(u_n\\right)$ en fonction de $n$.\n\n• Justifier le sens de variation de la suite $\\left(u_n\\right)$.\n\n• Selon ce modèle, à partir du 1er mars de quelle année le nombre d'individus sera-t-il inférieur à 1250 ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*$u_n$ désigne le nombre d'individus au 1er mars $2025+n$. La population diminue\nchaque année de $100$ individus ; au 1er mars $2025$, elle compte $2500$ individus.*\n\n• L'année 2025 correspond à $n = 0$ : $u_0 = 2500$.\n\n• L'année 2026 correspond à $n = 1$ :\n\t\t$u_1 = u_0 - 100 = 2500 - 100 = 2400$.\n\n\t\tSelon ce modèle, au 1er mars 2026, la population comptera 2400 individus.\n\n• Chaque année, la population diminue de 100 individus donc, pour tout entier naturel $n$ :\n\n\t\t$u_{n+1} = u_n - 100$.\n\n• Pour tout entier naturel $n$, $u_{n+1} = u_n + (-100)$ : la suite $(u_n)$ est\n\t\t**arithmétique** de raison $r = -100$ et de premier terme $u_0 = 2500$.\n\n• Pour une suite arithmétique de premier terme $u_0$ et de raison $r$ :\n\t\t$u_n = u_0 + nr$.\n\n\t\tPour tout entier naturel $n$, $u_n = 2500 - 100n$.\n\n• La raison de la suite est $r = -100 < 0$. La suite $(u_n)$ est donc **décroissante**.\n\n• \\[u_n < 1250 \\iff 2500 - 100n < 1250 \\iff -100n < -1250 \\iff n > 12,5.\\]\n\tLe plus petit entier $n$ qui convient, immédiatement supérieur à $12,5$,  est $n = 13$.\n\n\tC'est à partir du 1er mars $2025 + 13 = 2038$ que le nombre d'individus\n\tsera, selon ce modèle, inférieur à 1250."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex3",
    "title": "Antilles-Guyane 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Antilles-Guyane 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Antilles-Guyane 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-antilles-guyane-11-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On modélise l'altitude d'un projectile en fonction du temps $t$ exprimé en secondes par la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par :\n\\[f(t) = (2-0,5t)(7t+1)\\]\noù $f(t)$ est la hauteur, exprimée en mètres.\n\n• Vérifier que $f(t) = -3,5t^2 + 13,5t + 2$, pour tout $t$ appartenant à l'intervalle $[0 ; +\\infty[$.\n\n• Calculer $f(0)$ et interpréter $f(0)$ dans le contexte de l'énoncé.\n\n• Ci-dessous, on donne une représentation graphique partielle de la fonction $f$ et son tableau de variation.\n\n[Figure]\n\n[Figure]\n\n• Avec la précision permise par le graphique, déterminer l'intervalle de temps sur lequel la hauteur du projectile est supérieure ou égale à 12 m.\n\n• À quel instant $t$ le projectile touchera-t-il le sol ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*Pour $t \\in [0 ; +\\infty[$, $f(t) = (2 - 0,5t)(7t+1)$ où $t$ est le temps en secondes et\n$f(t)$ la hauteur du projectile en mètres.*\n\n• Pour tout réel $t$ de $[0 ; +\\infty[$ :\n\t\t\\[f(t) = (2 - 0,5t)(7t+1) = 2 \\times 7t + 2 \\times 1 - 0,5t \\times 7t - 0,5t \\times 1\n\t\t= 14t + 2 - 3,5t^2 - 0,5t\\]\n\t\tdonc $f(t) = -3,5t^2 + 13,5t + 2$.\n\n• $f(0) = -3,5 \\times 0^2 + 13,5 \\times 0 + 2 = 2$.\n\nAu moment de son lancement, le projectile se trouve à une hauteur de 2 mètres.\n\n• On résout graphiquement l'équation $f(t) = 12$ :\n\n[Figure]\n\nLes solutions sont\n\t\t\\[t_1 = 1 \\qquad\\text{et}\\qquad t_2  \\approx 2,85.\\]\n\nLa hauteur du projectile est supérieure ou égale à 12 m sur l'intervalle de temps $[1 ; 2,85]$ (en secondes).\n\n• Le projectile touche le sol lorsque sa hauteur s'annule :\n\t\t\\[f(t) = 0 \\iff (2-0,5t)(7t+1) = 0 \\iff 2-0,5t = 0 \\text{ ou }7t+1=0.\\]\n\t\t\\[\\iff -0.5t = -2 \\text{ ou } 7t = -1\\]\n\t\t\\[\\iff t = 4 \\text{ ou } t = -\\frac{1}{7}\\]\n\n\t\tSeule la solution $t = 4$ appartient à l'intervalle $[0 ; +\\infty[$.\n\n\t\tLe projectile touche le sol 4 secondes après son lancement."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex1",
    "title": "Métropole 2026 (Septembre) — Exercice 1",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Des biologistes étudient une population de bactéries. On modélise l'évolution de cette population par la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par $f(t) = 10 \\times 1,15^t$ où $t$ est exprimé en heure et $f(t)$ en **milliers** de bactéries.\n\nL'expérience débute quand $t=0$.\n\n• Calculer le nombre de bactéries, exprimé en milliers, au début de l'expérience.\n\n• Calculer le nombre de bactéries, exprimé en milliers, au bout d'une heure.\n\n• Déterminer le sens de variation de la fonction $f$ sur $[0 ; +\\infty[$ en justifiant.\n\n• On a $f(1,5) \\approx 12,332$. Interpréter ce résultat dans le contexte de l'expérience.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*Pour $t \\in [0 ; +\\infty[$, $f(t) = 10 \\times 1,15^{t}$ où $t$ est exprimé en heures et\n$f(t)$ en milliers de bactéries.*\n\n• Au début de l'expérience, $t=0$.\n\t\t$f(0) = 10 \\times 1,15^{0} = 10 \\times 1 = 10$.\n\n\t\tAu début de l'expérience, la population compte 10 milliers de bactéries, soit\n\t\t10000 bactéries.\n\n• $f(1) = 10 \\times 1,15 = 11,5$.\n\n\t\tAu bout d'une heure, la population compte 11,5 milliers de bactéries, soit\n\t\t11500 bactéries.\n\n• Une fonction de la forme $t \\longmapsto k \\times a^t$ avec $k > 0$ et $a > 0$ est croissante\n\tsi $a > 1$ et décroissante si $0 < a < 1$.\n\n\tIci $k = 10 > 0$ et $a = 1,15 > 1$ : la fonction $f$ est **croissante** sur $[0 ; +\\infty[$.\n\n• $t = 1,5$ h correspond à 1 h 30 min et $f(t)$ s'exprime en milliers de bactéries.\n\n\tAu bout d'une heure et demie, la population compte environ 12332 bactéries."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex2",
    "title": "Métropole 2026 (Septembre) — Exercice 2",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "En 2025, Jean a acheté un téléphone portable d'une valeur de 1060 €.\n\nOn suppose que la valeur du téléphone diminue de 100 € chaque année.\n\nSoit $\\left(u_n\\right)$ la suite modélisant la valeur du téléphone, en euros, l'année $2025+n$ pour tout entier naturel $n$.\n\nAinsi $u_0 = 1060$.\n\n• Calculer $u_1$ et $u_2$. Interpréter la valeur de $u_2$ dans le contexte de l'exercice.\n\n• Exprimer $u_{n+1}$ en fonction de $u_n$ pour tout entier naturel $n$.\n\n• En déduire la nature de la suite $\\left(u_n\\right)$ et préciser la raison de la suite.\n\n• Exprimer $u_n$ en fonction de $n$.\n\n• À partir de quelle année la valeur du téléphone aura-t-elle perdu plus de la moitié de sa valeur initiale ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "*$u_n$ désigne la valeur du téléphone, en euros, l'année $2025 + n$ ; $u_0 = 1060$ et la\nvaleur diminue de 100 € chaque année.*\n\n• $u_1 = 1060 - 100 = 960$   et   $u_2 = 960 - 100 = 860$.\n\n\tPour $n = 2$,  $2025 + 2 = 2027$.\n\tEn 2027, le téléphone vaudra 860 €.\n\n• Chaque année, la valeur diminue de 100 € donc, pour tout entier naturel $n$ :\n\t$u_{n+1} = u_n - 100$.\n\n• Pour tout entier naturel $n$, $u_{n+1} = u_n + (-100)$ : la suite $(u_n)$ est\n\t**arithmétique** de raison $r = -100$ et de premier terme $u_0 = 1060$.\n\n• Pour une suite arithmétique de premier terme $u_0$ et de raison $r$ :\n\t$u_n = u_0 + nr$.\n\n\tPour tout entier naturel $n$, $u_n = 1060 - 100n$.\n\n• La moitié de la valeur initiale est $\\dfrac{1060}{2} = 530$ €. Le téléphone a perdu plus\n\tde la moitié de sa valeur lorsque $u_n < 530$.\n\t\\[u_n < 530 \\iff 1060 - 100n < 530 \\iff -100n < -530 \\iff n > 5,3.\\]\n\tLe plus petit entier $n$ qui convient est $n = 6$.\n\n\tC'est à partir de l'année $2025 + 6 = 2031$ que le téléphone aura perdu plus de\n\tla moitié de sa valeur initiale."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex3",
    "title": "Métropole 2026 (Septembre) — Exercice 3",
    "year": 2026,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Métropole 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Métropole 2026 (Septembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-metropole-11-09-20-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une étude a été réalisée sur la qualité de l'eau dans une région, en prélevant des échantillons dans deux types de milieux : des rivières et des lacs. Chaque échantillon a ensuite été analysé et classé comme de qualité « satisfaisante  »{} ou « insatisfaisante  »{} selon les normes en vigueur.\n\nVoici les données recueillies à partir d'un total de 500 échantillons analysés :\n\n• 300 échantillons provenaient de rivières ;\n\n• parmi les échantillons prélevés dans les lacs, 80 étaient classés de qualité « insatisfaisante  »{} ;\n\n• au total, 280 échantillons étaient classés de qualité « satisfaisante  ».\n\n• Recopier et compléter le tableau suivant :\n\n\t\t{X[c,25mm]}}}\nRivière | Lac | Total\n\n\t\t\tQualité satisfaisante | |  | \n\n\t\t\tQualité insatisfaisante | |  | \n\n\t\t\tTotal | | | 500\n\n\t\t\n\n• On choisit un échantillon d'eau au hasard parmi les 500 échantillons analysés.\n\n\tOn note les évènements suivants :\n\n• $S$ : « l'échantillon choisi est classé de qualité satisfaisante  »{} ;\n\n• $R$ : « l'échantillon choisi provient d'une rivière  ».\n\n\t*Pour un évènement quelconque $E$ : on note $\\overline{E}$ l'évènement contraire de $E$ et $P(E)$ la probabilité de $E$.*\n\n\tOn donnera les résultats sous forme de fraction.\n\n• Quelle est la probabilité que l'échantillon provienne d'une rivière ?\n\n• Décrire l'évènement $\\overline{S}$ par une phrase puis justifier que $P\\left(\\overline{S}\\right) = \\dfrac{11}{25}$.\n\n• Calculer $P\\left(S \\cap \\overline{R}\\right), puis interpréter ce résultat dans le contexte de l'énoncé$.\n\n• La situation est représentée par l'arbre pondéré ci-dessous :\n\n[Figure]\n\n• Traduire la probabilité $x$ en utilisant les évènements $\\overline{S}$ et $R$.\n\n• Vérifier que $x = \\dfrac{7}{15}$.\n\n• Recopier et compléter entièrement l'arbre.\n\n• Les évènements « l'échantillon provient d'une rivière  »{} et « l'échantillon est de qualité insatisfaisante  »{} sont-ils indépendants ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• On complète le tableau par différences : lacs $= 500 - 300 = 200$ ;\n\tlacs satisfaisants $= 200 - 80 = 120$ ; rivières satisfaisantes $= 280 - 120 = 160$ ;\n\trivières insatisfaisantes $= 300 - 160 = 140$ ; insatisfaisants $= 500 - 280 = 220$.\nRivière | Lac | Total\n\n\t\t\tQualité satisfaisante | **160** | **120** | 280\n\n\t\t\tQualité insatisfaisante | **140** | 80 | **220**\n\n\t\t\tTotal | 300 | **200** | 500\n\n\t\t\n\n• Le choix se fait au hasard : on est en situation d'équiprobabilité.\n\n• $P(R) = \\dfrac{300}{500} = \\dfrac{3}{5}$.\n\n\t\tLa probabilité que l'échantillon provienne d'une rivière est de $\\frac{3}{5}$.\n\n• $\\overline{S}$ : « l'échantillon choisi est classé de qualité insatisfaisante  ».\n\t\t\\[P\\left(\\overline{S}\\right) = \\dfrac{220}{500} = \\dfrac{10 \\times 2 \\times 11}{10 \\times 2 \\times 25} = \\dfrac{11}{25}.\\]\n\n• $S \\cap \\overline{R}$ est l'évènement « l'échantillon est de qualité satisfaisante\n\t\tet provient d'un lac  ».\n\t\t\\[P\\left(S \\cap \\overline{R}\\right) = \\dfrac{120}{500} = \\dfrac{10 \\times 2 \\times 6}{10 \\times 2 \\times 25} = \\dfrac{6}{25}.\\]\n\t\tLa probabilité que l'échantillon choisi provienne d'un lac et soit de qualité\n\t\tsatisfaisante est égale à $\\dfrac{6}{25}$.\n\n• $x = P_R\\left(\\overline{S}\\right)$ est la probabilité que l'échantillon soit de qualité insatisfaisante\n\t\tsachant qu'il provient d'une rivière.\n\n• Parmi les 300 échantillons provenant d'une rivière, 140 sont de qualité insatisfaisante :\n\t\t\\[x = P_R\\left(\\overline{S}\\right) = \\dfrac{140}{300} = \\dfrac{10 \\times 2 \\times 7}{10 \\times 2 \\times 15} = \\dfrac{7}{15}.\\]\n\n• $P\\left(\\overline{R}\\right) = 1 - \\dfrac{3}{5} = \\dfrac{2}{5}$ ; $P_R(S) = 1 - \\dfrac{7}{15} = \\dfrac{8}{15}$ ;\n\t\t$P_{\\overline{R}}(S) = \\dfrac{120}{200} = \\dfrac{3}{5}$ et\n\t\t$P_{\\overline{R}}\\left(\\overline{S}\\right) = \\dfrac{80}{200} = \\dfrac{2}{5}$.\n\n[Figure]\n\n• Les évènements $R$ et $\\overline{S}$ sont indépendants si et seulement si\n\t$P\\left(R \\cap \\overline{S}\\right) = P(R) \\times P\\left(\\overline{S}\\right)$.\n\n\tD'une part $P\\left(R \\cap \\overline{S}\\right) = \\dfrac{140}{500} = \\dfrac{7}{25} = \\dfrac{35}{125}$ ;\n\td'autre part $P(R) \\times P\\left(\\overline{S}\\right) = \\dfrac{3}{5} \\times \\dfrac{11}{25} = \\dfrac{33}{125}$.\n\n\tComme $\\dfrac{35}{125} \\neq \\dfrac{33}{125}$, l'égalité n'est pas vérifiée.\n\n\tLes évènements « l'échantillon provient d'une rivière  »{} et « l'échantillon est de qualité\n\tinsatisfaisante  »{} ne sont **pas indépendants**."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex1",
    "title": "Nlle-Calédonie 2026 (Novembre) — Exercice 1",
    "year": 2026,
    "center": "Nlle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Nlle-Calédonie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Nlle-Calédonie 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Un site de revente d'occasion dispose d'un stock de 10000 articles. Ces articles sont répartis selon le tableau ci-dessous :\n\nXX|}}\nVêtements | Chaussures ou autre | Total\n\nPrix strictement inférieur à 20 euros | 2100 | 1900 | 4000\n\nPrix supérieur ou égal à 20 euros | 4900 | $x$ | 6000\n\nTotal | 7000 | 3000 | 10000\n\n• Déterminer la valeur de $x$. Interpréter ce résultat dans le contexte de l'exercice.\n\nOn choisit au hasard un article mis en vente sur ce site. On note les évènements :\n\n• $V$ : « l'article est un vêtement  ».\n\n• $D$ : « l'article est vendu à un prix strictement inférieur à 20 euros  ».\n\n• Déterminer les probabilités $P(V)$ et $P(D)$.\n\n• Déterminer la probabilité que l'article choisi soit un vêtement dont le prix est strictement inférieur à 20 euros.\n\n• Le prix de l'article choisi est strictement inférieur à 20 euros. Déterminer la probabilité que cet article soit un vêtement.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "En 2022, en Afrique du Sud le nombre de rhinocéros blancs était estimé à 10500 individus.\n\nDu fait du braconnage, on estime que 4\\,\\% des rhinocéros blancs sont tués tous les ans en Afrique du Sud.\n\nUn vaste plan de réintroduction de l’espèce est mené depuis 2022 : on réintroduit $200$ rhinocéros par an (d’après la Fondation 30 Millions d’Amis).\n\nOn estime que ce plan est efficace et permet de protéger l’espèce si le nombre d’individus ne descend pas en dessous de 9000.\n\n• $10500\\times 0.96 + 200 = 10080 + 200 = 10280$. En 2023 d'après ce modéle, le nombre de rhinocéros blancs serait de 10280.\n\nOn modélise l’évolution du nombre de rhinocéros par la suite $(u_n),$ définie pour tout entier $n \\geqslant 0$ par :\n$$\\begin{cases}u_0 &= &10500 \\\\ u_{n+1} &=& 0,96u_n + 200\\end{cases}$$\n\noù $u_n$ représente le nombre de rhinocéros pour l’année $2022 + n$.\n\n• On définit, pour tout entier $n \\geqslant 0$, la suite $(v_n)$ par $v_n = u_n - 5000$.\n\n• $v_0 = u_0 - 5000 = 10500 - 5000 = 5500 $\n\n• Pour tout entier $n \\geqslant 0$, $v_{n+1} = u_{n+1} - 5000 = 0,96u_n + 200 - 5000 = 0,96u_n - 4800 =  0,96u_n - 0,96\\times5000 = 0,96\\times\\left(u_n - 5000\\right) = 0,96v_n$\n\n• $(v_n)$ est une suite géométrique de raison $q = 0.96$ et de premier terme $v_0 = 5500$.\n\n\t\tDonc pour tout entier $n\\geqslant 0$, $v_0 = v_0\\times q^n = 5500\\times 0,96^n$.\n\n• Comme, pour tout entier $n \\geqslant 0$, $v_n = u_n - 5000$ et donc $u_n = v_n + 5000$, on en déduit :\n\n\\[u_n = 5500 \\times 0,96^n + 5000.\\]\n\n• Les aides aux calculs permettent d'avancer la conjecture que la suite $\\left(u_n\\right)$ est décroissante.\n\n$u_3 = 5500 \\times 0,96^3 +  5000 \\approx 9866$\n\n$u_8 = 5500 \\times 0,96^8 +  5000 \\approx 8968$\n\n$u_{15} = 5500 \\times 0,96^{15} +  5000 \\approx 7981$\n\n$u_8 <9000$ et $u_{15} <9000$ donc le nombre d'individus descend en dessous de  9000. Ce plan n'est pas efficace.\n\n*Preuve de la conjecture :*\n\nOn calcule pour tout entier $n \\geqslant 0$, la différence $u_{n+1} - u_{n}$ :\n\n$u_{n+1} - u_{n} = \\left(5500 \\times 0,96^{n+1} + 5000\\right) -\\left(5500 \\times 0,96^n + 5000\\right) = 5500 \\times 0,96^{n} \\times \\left(0,96-1\\right)$. Cette différence est du signe de $\\left(0,96-1\\right)=-0.04$ car pour tout entier $n \\geqslant 0$, $5500 \\times 0,96^{n} > 0$ comme produit de nombres strictement positifs.\n\nPour tout entier $n \\geqslant 0$, $u_{n+1} - u_{n} < 0$. La suite $\\left(u_n\\right)$ est donc strictement décroissante."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex2",
    "title": "Nlle-Calédonie 2026 (Novembre) — Exercice 2",
    "year": 2026,
    "center": "Nlle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Nlle-Calédonie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Nlle-Calédonie 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**Aide au calcul pour cet exercice :**  $\\dfrac{400}{25} = 16$\n\nOn plante une haie de troènes de Chine de 90 cm de hauteur, et une haie de cyprès de Leyland mesurant 70 cm de hauteur.\n\nLa hauteur des troènes augmente de 25 cm par an, tandis que la hauteur des cyprès augmente de 30\\,\\% par an.\n\n**Partie A : Étude de la croissance des troènes**\n\nOn note $t_n$ la hauteur, en cm, d'un troène, $n$ années après sa plantation, où $n$ est un entier naturel. On rappelle que la hauteur d'un troène lors de sa plantation est $t_0 = 90$.\n\n• Calculer $t_1$ et $t_2$.\n\n• La suite $\\left(t_n\\right)$ est-elle arithmétique ou géométrique ? Justifier votre réponse. Préciser sa raison.\n\n• Exprimer $t_n$ en fonction de $n$, pour tout entier naturel $n$.\n\n• Au bout de combien d'années la taille d'un troène atteindra 490 cm ? Justifier.\n\n**Partie B : Étude de la croissance des cyprès et comparaison**\n\nOn note $c_n$ la hauteur, en cm, d'un cyprès, $n$ années après sa plantation, où $n$ est un entier naturel.\n\n• Justifier que, pour tout entier naturel $n$, on a : $c_{n+1} = 1,3c_n$.\n\n• La suite $\\left(c_n\\right)$ est-elle arithmétique ou géométrique ? Préciser sa raison.\n\n• Exprimer $c_n$ en fonction de $n$.\n\n• On a obtenu les termes de la suite $\\left(c_n\\right)$ à l'aide d'un tableur :\n\nDans la cellule B3, quelle formule doit-on saisir puis recopier vers le bas, afin d'obtenir les termes de la suite $\\left(c_n\\right)$ ?\n\n}c|c|r|}\n| A | B\n\n1 | n | $c_n$\n\n2 | 0 | 70\n\n3 | 1 | 91\n\n4 | 2 | 118,3\n\n5 | 3 | 153,79\n\n6 | 4 | 199,927\n\n7 | 5 | 259,9051\n\n8 | 6 | 337,87663\n\n9 | 7 | 439,239619\n\n10 | 8 | 571,0115047\n\n• À l'aide des résultats précédents, déterminer au bout de combien d'années la haie composée des cyprès sera plus haute que celle composée des troènes. Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**Partie A**\n\nSoit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x)= 2x^2 + 4x - 6$.\n\n• Dresser, en justifiant, le tableau de variations de $g$ sur $\\mathbb{R}$.\n\n*Première méthode utilisant la connaissance des fonctions polynômes du second degré.*\n\nLe coefficient du terme dominant est 2 qui est positif. La fonction polynôme du second degré est décroissante puis croissante. On peut déterminer le minimum et la valeur en laquelle il est atteint :\n\n$\\alpha = -\\dfrac{4}{2\\times 2} = -1$. Ensuite $g(\\alpha) = g(-1) = 2\\times(-1)^2 + 4 \\times (-1) -  6 = -8$. $-8$ est le minimum de $g$ atteint en $-1$.\n\nOn calcule l'expression de la dérivée de la fonction $g$ :\n\n$g'(x)= 2\\times 2x + 4 = 4x + 4$\n\nOn étudie le signe de la fonction dérivée :\n\n$g'(x) \\geqslant 0 \\iff 4x + 4 \\geqslant 0\\iff 2x + 2 \\geqslant 0 \\iff 2x  \\geqslant -2 \\iff x  \\geqslant -1$\n\nOn résume dans le tableau de variation :\n\n[Figure]\n\n• On remarque que 1 est racine évidente. $g(1) = 2\\times 1^2 + 4 \\times 1 - 6 = 2+4-6 = 0$.\n\nL'autre racine est obtenue avec la relation : $1\\times x_2 = \\dfrac{-6}{2}$ et donc $x_2 = -3$ est la deuxième racine.\n\nLa forme factorisée est donc $g(x) = 2(x-1)(x+3)$\t, et l'ensemble des solutions de $g(x) = 0$ est $\\left\\lbrace -3 ; 1 \\right\\rbrace$.\n\n*On peut également utiliser le discriminant.* $\\Delta = 4^2 - 4\\times 2\\times(-6) = 64$.\n\n$x_1 = \\dfrac{-4 - \\sqrt{64}}{2\\times 2} = \\dfrac{-4-8}{4} = -3$, $x_2 = \\dfrac{-4 + \\sqrt{64}}{2\\times 2} = \\dfrac{-4+8}{4} = 1$\n\n• Comme $g$ admet deux racines réelles, $g(x)$ est du signe opposé à 2 (le coefficient du terme dominant) dans l'intervalle délimité par les racines.\n\n[Figure]\n\n**Partie B**\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x)= \\left(2x^2 - 6\\right) \\e^x$.\n\n• On admet que $f$ est dérivable sur $\\mathbb{R}$.\n\nOn utilise la dérivation d'un produit de fonction dérivable car pour tout $x\\in \\mathbb{R}$, $f(x)=u(x)\\exp(x)$. Avec $u(x)=2x^2 - 6$.\n\nOn a pour tout $x\\in \\mathbb{R}$, $u'(x)=4x$.\n\nOn rappelle que la dérivée de la fonction exponentielle est elle même.\n\nPour tout $x\\in \\mathbb{R}$, $\\exp'(x)=\\exp(x)=\\e^x$.\n\nPour tout $x\\in \\mathbb{R}$, $f'(x)= u'(x)\\e^x + u(x)\\e^x = 4x\\e^x + \\left(2x^2 - 6\\right) \\e^x = \\left(2x^2 + 4x - 6\\right) \\e^x$.\n\n• On remarque que pour tout $x\\in \\mathbb{R}$, $f'(x)= g(x)\\e^x$.\n\nPour tout $x\\in \\mathbb{R}$, $\\e^x > 0$. Donc pour tout $x\\in \\mathbb{R}$,  $f'(x)$ est du signe de $g(x)$.\n\nOn obtient donc le tableau de variations :\n\n[Figure]\n\n• Déterminer une équation de la tangente à la courbe représentative de $f$ au point d’abscisse 0.\n\n$f(0) = \\left(2\\times 0^2 - 6\\right) \\e^0 = -6 \\times 1 = -6$ et $f'(0) = \\left(2\\times 0^2 +4\\times 0 - 6\\right) \\e^0 = -6 \\times 1 = -6$\n\nL'équation de la tangente au point d'abscisse 0 est donnée par :\n\n$y = f'(0)(x-0) + f(0) = -6x - 6$.\n\nL'équation de la tangente à la courbe représentant $f$ au point d'abscisse 0 est $y = -6x -6$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex3",
    "title": "Nlle-Calédonie 2026 (Novembre) — Exercice 3",
    "year": 2026,
    "center": "Nlle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Nlle-Calédonie 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Nlle-Calédonie 2026 (Novembre).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-generale-specifique-sujet-nouvelle-caledonie-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans une forêt, une maladie touchant les arbres a été observée en mars 2025. Un traitement de l'ensemble de ces arbres a été mis en place.\n\nOn modélise le nombre d'arbres malades, en fonction du temps $t$ depuis le début du traitement (exprimé en mois), à l'aide de la fonction $f$ définie sur l'intervalle $[0 ; 12]$ par :\n\\[f(t) = -15t^2 + 150t + 500.\\]\n\n• Calculer $f(0)$. Interpréter dans le contexte de l'exercice.\n\n• Vérifier que pour tout nombre réel $t$ dans l'intervalle $[0 ; 12]$ :\n\\[f'(t) = -30t + 150.\\]\n\n• Résoudre dans l'intervalle $[0 ; 12]$ l'équation $f'(t) = 0$.\n\n• Étudier le signe de $f'(t)$ et dresser le tableau de variation de la fonction $f$ sur l'intervalle $[0 ; 12]$. On donne $f(12) = 140$ et $f(5) = 875$.\n\n• Selon le modèle, au bout de combien de temps après le début du traitement le nombre d'arbres malades atteint-il son maximum ?\n\nQuel est donc le nombre d'arbres malades au pic de la maladie ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on donne les points :\n\nA(3 ; 5), B$(-3 ; 7)$, C$(-5 ; 2)$ et D(1 ; 0).\n\n• \\ {}\n\n[Figure]\n\n• Le quadrilatère ABCD semble être un parallélogramme.\n\n\t\t*On va vérifier que ce n'est pas un rectangle et pas un losange.*\n\n• On calcule les coordonnées des vecteurs $\\overrightarrow{\\text{AD}}$, $\\overrightarrow{\\text{BC}}$ et $\\overrightarrow{\\text{DC}}$ :\n\nPour $\\overrightarrow{\\text{AD}}$ :\n\n• Abscisse : $x_D -  x_A = 1 - 3 = -2$\n\n• Ordonnée : $y_D -  y_A = 0 - 5 = -5$\n\nPour $\\overrightarrow{\\text{BC}}$ :\n\n• Abscisse : $x_C -  x_B = -5 - (-3) = -5 + 3 = -2$\n\n• Ordonnée : $y_C -  y_B = 2 - 7 = -5$\n\nPour $\\overrightarrow{\\text{DC}}$ :\n\n• Abscisse : $x_C -  x_D = -5 - 1 = -6$\n\n• Ordonnée : $y_C -  y_D = 2 - 0 = 2$\n\n• Les coordonnées des vecteurs $\\overrightarrow{\\text{AD}}$ et $\\overrightarrow{\\text{BC}}$ étant identiques, ces deux vecteurs sont égaux : ${\\overrightarrow{\\text{AD}} = \\overrightarrow{\\text{BC}}}$.\n\n• On utilise les coordonnées du vecteur  $\\overrightarrow{\\text{DC}}$ et du vecteur $\\overrightarrow{\\text{AD}}$ dans la base du repère orthonormé $(O ; \\vec{i}, \\vec{j})$ pour calculer le produit scalaire  $\\overrightarrow{\\text{AD}} \\cdot 1$ :\n\n$\\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{DC}} = (-2)\\times (-6) + (-5)\\times (2) = 12 - 10 = 2$.\n\n• $\\left\\|\\overrightarrow{\\text{AD}}\\right\\|^2=\\left(\\overrightarrow{\\text{AD}}\\right)^2 = \\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{AD}}=  \\left(-2\\right)^2 + \\left(-5\\right)^2 = 29$ ; donc $\\text{AD} = \\left\\|\\overrightarrow{\\text{AD}}\\right\\| = \\sqrt{29}$.\n\n\t\t$\\left\\|\\overrightarrow{\\text{DC}}\\right\\|^2=\\left(\\overrightarrow{\\text{DC}}\\right)^2 = \\overrightarrow{\\text{DC}} \\cdot \\overrightarrow{\\text{DC}}=\\left(-6\\right)^2 + (2)^2 = 40$ ; donc $\\text{DC} = \\left\\|\\overrightarrow{\\text{DC}}\\right\\|=\\sqrt{40}$.\n\n• $\\overrightarrow{\\text{AD}} = 1$ (**2. a.**) donc ADCB est un parallélogramme.\n\n$\\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{DC}} \\neq 0$ (**2. b.**) donc les vecteurs $\\overrightarrow{\\text{AD}}$ et $\\overrightarrow{\\text{DC}}$ ne sont pas orthogonaux, les droites (AD) et (DC) ne sont pas perpendiculaires, et donc ABCD n'est pas un rectangle.\n\n$\\text{DC}\\neq \\text{AD}$ (**2. c.**) : deux côtés consécutifs n'ont pas la même longueur,  ABCD n'est pas un losange.\n\n*Remarque * : pour la démonstration du **2. a.**, on peut aussi montrer que les diagonales ont le même milieu de coordonnées $\\left(-1 ; \\dfrac72\\right)$ ce qui entraîne $\\overrightarrow{\\text{AD}} = 1$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex1",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex1-u1",
        "exerciseId": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Une compagnie aérienne mène une enquête de satisfaction auprès de ses clients. Les deux questions posées lors de cette enquête sont les suivantes :\n\n « Avez-vous acheté votre billet d'avion en agence de voyage ou par internet ?  »{}\n\n\t« Êtes-vous satisfait des services proposés par notre compagnie ?  »{}.\n\n\tLes résultats sont donnés dans le tableau suivant :\n\n\t\t,cells={m},row{1}={font=\\bfseries},column{1}={font=\\bfseries}}\nBillet acheté par internet | Billet acheté en agence | Total\n\n\t\t\tSatisfait | 720 | 180 | 900\n\n\t\t\tPas satisfait | 80 | 20 | 100\n\n\t\t\tTotal | 800 | 200 | 1\\,000\n\n\t\t\n\n\tOn choisit au hasard un client ayant répondu aux deux questions.\n\n\tOn considère les deux événements suivants :\n\n• $S$ : « Le client est satisfait  »{} ;\n\n• $I$ : « Le client a acheté son billet par internet  »{}.\n\n• Calculer la probabilité qu'un client soit satisfait.\n\n• Calculer la probabilité de l'événement $S\\cap I$.\n\n\t\tInterpréter le résultat à l'aide d'une phrase.\n\n• Calculer $\\text{P}_{S}(I)$.\n\n• Les deux événements $I$ et $S$ sont-ils indépendants ? Justifier la réponse.\n\n• Le service marketing de la compagnie aérienne affirme que $90 \\%$ des clients qui ont acheté leur billet en agence sont satisfaits.\n\n\t\tEst-ce le cas ? Justifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Une compagnie aérienne mène une enquête de satisfaction auprès de ses clients. Les deux questions posées lors de cette enquête sont les suivantes :\n\n « Avez-vous acheté votre billet d'avion en agence de voyage ou par internet ?  »{}\n\n\t« Êtes-vous satisfait des services proposés par notre compagnie ?  »{}.\n\n\tLes résultats sont donnés dans le tableau suivant :\n\n\t\t,cells={m},row{1}={font=\\bfseries},column{1}={font=\\bfseries}}\nBillet acheté par internet | Billet acheté en agence | Total\n\n\t\t\tSatisfait | 720 | 180 | 900\n\n\t\t\tPas satisfait | 80 | 20 | 100\n\n\t\t\tTotal | 800 | 200 | 1\\,000\n\n\t\t\n\n\tOn choisit au hasard un client ayant répondu aux deux questions.\n\n\tOn considère les deux événements suivants :\n\n• $S$ : « Le client est satisfait  »{} ;\n\n• $I$ : « Le client a acheté son billet par internet  »{}.\n\n\t\n\tOn utilise l'hypothèse d'équiprobabilité : « chacun des clients à la même chance d'être choisi ».\n\n\tOn note $\\Omega$ l'univers (les 1000 clients). $\\text{Card}(\\Omega)$ désigne le nombre d'éléments de $\\Omega$.\n\t\n\n• Calculer la probabilité qu'un client soit satisfait.\n\n\t\t\n\t$\\text{P}(S) = \\dfrac{\\text{Card}(S)}{\\text{Card}(\\Omega)} = \\dfrac{900}{1000} = \\dfrac{9}{10} =0.9$.\n\t\n\n• Calculer la probabilité de l'événement $S\\cap I$.\n\n\t\tInterpréter le résultat à l'aide d'une phrase.\n\n\t\t\n\t$\\text{P}(S\\cap I) = \\dfrac{\\text{Card}(S\\cap I)}{\\text{Card}(\\Omega)} = \\dfrac{720}{1000} = \\dfrac{72}{100} = \\dfrac{18}{25}=0.72$.\n\n\tIl y a 72 \\% de chance de choisir un client satisfait **et** ayant acheté son billet sur Internet.\n\t\n\n• Calculer $\\text{P}_{S}(I)$.\n\n\t\t\nOn calcule la probabilité qu'on choisisse un client ayant acheté son billet  sur Internet **sachant**\t qu'il était satisfait.\n\n\t\t$\\text{P}_{S}(I)= \\dfrac{\\text{Card}(S\\cap I)}{\\text{Card}(S)} = \\dfrac{720}{900} = \\dfrac{80}{100} = \\dfrac{4}{5}$\n\n\t\t\n\n• Les deux événements $I$ et $S$ sont-ils indépendants ? Justifier la réponse.\n\n\t\t\n\t\tOn calcule $\\text{P}(I) = \\dfrac{\\text{Card}(I)}{\\text{Card}(\\Omega)} = \\dfrac{800}{1000} = \\dfrac{4}{5}$\n\n\t\tComme $\\text{P}_{S}(I)=\\text{P}(I)$, on peut dire que les évènenents sont indépendants. On a bien dans ce cas $\\text{P}(S\\cap I) = \\text{P}(S) \\times \\text{P}(I)$.\n\t\t\n\n• Le service marketing de la compagnie aérienne affirme que $90 \\%$ des clients qui ont acheté leur billet en agence sont satisfaits. Est-ce le cas ? Justifier la réponse.\n\n\t\t\n\t\tOn calcule la probabilité qu'un client soit satisfait sachant qu'il a acheté son billet en agence.\n\n\t\t$\\text{P}_{\\overline{I}}(S) = \\dfrac{\\text{Card}(S\\cap \\overline{I})}{\\text{Card}(\\overline{I})} = \\dfrac{180}{200} = \\dfrac{90}{100} = 90 \\%$\n\n\t\tC'est bien le cas."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex2",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex2-u1",
        "exerciseId": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Soit la fonction $f$ définie et dérivable sur $[0\\,;\\,10]$ par : \\[f(x)=-x^{3}+4{,}5\\,x^{2}-6x+2\\]\n• Calculer l'expression de la dérivée $f'$ en fonction de $x$.\n\n• Vérifier que, pour $x$ appartenant à $[0\\,;\\,10]$,\n\t\t\\[f'(x)=(3x-6)(1-x)\\]\n\n• Étudier le signe de $f'(x)$ pour $x$ appartenant à $[0\\,;\\,10]$.\n\n• En déduire les variations de $f$ sur $[0\\,;\\,10]$.\n\n\t\tLes valeurs des éventuels maximums et minimums ne sont pas demandées.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Soit la fonction $f$ définie et dérivable sur $[0\\,;\\,10]$ par : $f(x)=-x^{3}+4{,}5\\,x^{2}-6x+2$.\n\n• Calculer l'expression de la dérivée $f'$ en fonction de $x$.\n\n\t\t\n\t\tOn utilise la dérivation d'une somme de fonctions dérivables.\n\n\t\t$f'(x)=(-1)\\times 3x^{2} + 4{,}5\\times 2x - 6  = -3x^2 + 9x - 6$\n\n\t\t\n\n• Vérifier que, pour $x$ appartenant à $[0\\,;\\,10]$, $f'(x)=(3x-6)(1-x)$.\n\n\t\t\n\t\tOn développe l'expression :\n\n\t\t\\(\n\t\t(3x-6)(1-x) = 3x\\times 1 +3x\\times (-x) + (-6)\\times 1 (-6)\\times (-x)\n\t\t\\)\n\n\t\tOn réduit les produits :\n\n\t\t\\(\n\t\t(3x-6)(1-x) = 3x -3x^2 - 6 + 6x\n\t\t\\)\n\n\t\tOn réduit les sommes :\n\n\t\t\\(\n\t\t(3x-6)(1-x) = -3x^2 + 9x - 6\n\t\t\\)\n\n\t\tDonc $f'(x)=(3x-6)(1-x)$.\n\n\t\t\n\n• Étudier le signe de $f'(x)$ pour $x$ appartenant à $[0\\,;\\,10]$.\n\n\t\t\n\t\tPour étudier le signe de $f'(x)$, on étudie le signe de chacun des facteurs de l'expression factorisée de $f'(x)=(3x-6)(1-x)$.\n\n\t\t,cells={m},row{1}={font=\\bfseries}}\n\t\tSigne de $3x - 6$Signe de $1 - x3x - 6 = 0 \\iff 3x = 6 \\iff x = 2$ $1 - x = 0 \\iff 1 = x \\iff x = 13x - 6 > 0 \\iff 3x > 6 \\iff x > 2$ $1 - x > 0 \\iff 1 > x \\iff x < 1$\n\t\t\n\n\t**Alternative :**\n\n\tLa fonction qui à $x$ associe $3x - 6$ est une fonction affine croissante (car $3>0$), donc $3x - 6$ est négatif pour $x$ inférieur à la racine (déterminée précédemment).\n\n\tLa fonction qui à $x$ associe $1-x$ est une fonction affine décroissante (car $-1<0$), donc $1-x$ est positif pour $x$ inférieur à la racine (déterminée précédemment).\n\n\t\tOn forme le tableau de signes :\n\n[Figure]\n\n\t\t\n\n• En déduire les variations de $f$ sur $[0\\,;\\,10]$.\n\n\t\tLes valeurs des éventuels maximums et minimums ne sont pas demandées.\n\n\t\t\n\t\tSur l'intervalle $[0 ; 1]$, $f'(x)\\leqslant 0$ et donc $f$ est décroissante.\n\n\t\tSur l'intervalle $[1 ; 2]$, $f'(x)\\geqslant 0$ et donc $f$ est croissante. (minimum local en 1)\n\n\t\tSur l'intervalle $[2 ; 10]$, $f'(x)\\leqslant 0$ et donc $f$ est décroissante. (maximum local en 2)\n\n[Figure]"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex3",
    "title": "Centres Étrangers 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Centres Étrangers",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Centres Étrangers 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Centres Étrangers 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex3-u1",
        "exerciseId": "premiere_gen-2026-eam-specifique-sujet-2026-centres-etranger-vt-v2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "En 2025, dans une ville, le club de basketball comptait 900 adhérents.\n\n\tOn estime que chaque année, le club perd 10 adhérents.\n\n\tOn note $B_{n}$ le nombre d'adhérents au club de basket l'année $2025+n$.\n\n• Calculer $B_{1}$ et interpréter le résultat.\n\n• Exprimer $B_{n}$ en fonction de $n$.\n\n• Justifier que le club aura perdu plus de $10 \\%$ de ses adhérents entre 2025 et 2035.\n\n\tDans cette même ville en 2025, le club de handball comptait 200 adhérents.\n\n\tPour les années suivantes, on estime que le nombre d'adhérents au club de handball peut être représenté par le graphique suivant :\n\n[Figure]\n\n• Par lecture graphique, estimer, avec la précision permise par le graphique, le nombre d'adhérents au club de handball en 2028.\n\n• On modélise le nombre d'adhérents au club de handball l'année $2025+n$ par $H_{n}$ et on admet que, pour tout entier naturel $n$, $H_{n+1}=1{,}2\\times H_{n}$. Quelle est la nature de la suite $\\left(H_{n}\\right)$ ? Préciser son premier terme et sa raison.\n\n• À partir de quelle année le nombre d'adhérents au club de handball sera supérieur au nombre d'adhérents au club de basketball ? Justifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "En 2025, dans une ville, le club de basketball comptait 900 adhérents. On estime que chaque année, le club perd 10 adhérents.\n\n\tOn note $B_{n}$ le nombre d'adhérents au club de basket l'année $2025+n$.\n\n• Calculer $B_{1}$ et interpréter le résultat.\n\n\t\t\n\t\t$B_{1} = 900 - 10 = 890$. En 2026 le nombre estimé d'adhérents au club serait de 890.\n\t\t\n\n• Exprimer $B_{n}$ en fonction de $n$.\n\n\t\t\n\t\t$B_{n} = 900 - 10\\times n $\n\t\t\n\n• Justifier que le club aura perdu plus de $10 \\%$ de ses adhérents entre 2025 et 2035.\n\n\t\t\n\t\tEn 2035 le nombre estimé d'adhérents au club serait égal à $B_{10} = 900 - 10\\times 10 = 800$.\n\n\t\tUne baisse de 10 \\% par rapport à 900, correspond à un résultat de $900\\times 0.9 = 810$. $800 < 810$\n\n\t\tD'après le modèle, le club aura perdu plus de 10 \\% de ses adhérents entre 2025 et 2035.\n\t\t\n\n\tDans cette même ville en 2025, le club de handball comptait 200 adhérents.\n\n\tPour les années suivantes, on estime que le nombre d'adhérents au club de handball peut être représenté par le graphique suivant :\n\n[Figure]\n\n• Par lecture graphique, estimer, avec la précision permise par le graphique, le nombre d'adhérents au club de handball en 2028.\n\n\t\t\n\t\tPar lecture graphique, on estime à environ 350 le nombre d'adhérents au club de handball en 2028.\n\n\t\t$2025+\\mathbf{3} = 2028$\n\t\t\n\n• On modélise le nombre d'adhérents au club de handball l'année $2025+n$ par $H_{n}$ et on admet que, pour tout entier naturel $n$, $H_{n+1}=1{,}2\\times H_{n}$. Quelle est la nature de la suite $\\left(H_{n}\\right)$ ? Préciser son premier terme et sa raison.\n\n\t\t\n\t\tPour passer d'un terme au suivant on multiplie toujours par le même nombre $1.2$.\n\n\t\tLa suite est géométrique de raison $1.2$ et de premier terme $H_{0} = 200$.\n\t\t\n\n• À partir de quelle année le nombre d'adhérents au club de handball sera supérieur au nombre d'adhérents au club de basketball ? Justifier la réponse.\n\n\t\t\n\t\t$B_{8} = 900 - 8 \\times 10 = 820 $ et on lit $H_{8} > 850$ donc $H_{8} > B_{8}$.\n\t\t$B_{7} = 900 - 7 \\times 10 = 830 $ et on lit $H_{7} < 750$ donc $H_{7} < B_{7}$.\n\n\t\tAinsi l'année à partir de laquelle le nombre d'adhérents au club de handball sera supérieur au nombre d'adhérents au club de basketball est $2025+8 = 2033$.\n\t\t"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nABC est un triangle tel que AB = 5, AC = 6 et $\\widehat{\\text{BAC}}= \\dfrac{\\pi}{4}$. Alors $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{AC}}$ est égal à :\n\n**a.  **$15\\sqrt{2}$**b.  **$15\\sqrt{3}$**c.  **$\\dfrac{15}{2}$ | **d.  **$15$\n\n**Question 2**\n\nABCD est un carré de centre O tel que AB $=1$. Alors $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{OD}}$ est égal à :\n\n**a.  **$1$**b.  **$0$**c.  **$- 0,5$**d.  **$- 1$\n\n**Question 3**\n\n$\\overrightarrow{u}$ et $\\overrightarrow{u}$ sont deux vecteurs orthogonaux tels que $\\left\\|\\overrightarrow{u}\\right\\| = 2$ et $\\left\\|\\overrightarrow{v}\\right\\| = 1$.\n\n$\\left(\\overrightarrow{u}+\\overrightarrow{v}\\right).\\left(2\\overrightarrow{u} - \\overrightarrow{v}\\right)$ est égal à :\n\n**a.  **$ 6$**b.  **$9$**c.  **$13$**d.  **$7$\n\nOn se place dans un repère orthonormé du plan.\n\nSur la figure ci-dessous, on a tracé la courbe représentative notée $C$ d'une fonction $f$ définie sur $\\mathbb{R}$.\n\nLa droite $D$ est tangente à la courbe $C$ au point A(5 ; 0).\n\n[Figure]\n\n**Question 4**\n\nOn note $f'$ la dérivée de la fonction $f$, alors $f'(5)$ est égal à :\n\n**a.  **$3$**b.  **$- 3$**c.  **$\\dfrac{1}{3}$ | **d.  **$- \\dfrac{1}{3}$\n\n**Question 5**\n\nPour tout réel $x$ de l'intervalle $] - \\infty ;  0]$, on a :\n\n**a.  **$f'(x) \\leqslant 0$**b.  **$f'(x) \\geqslant 0$**c.  **$f(x) \\geqslant 0$**d.  **$f(x) \\leqslant 0$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une entreprise pharmaceutique fabrique un soin antipelliculaire. Elle peut produire entre $200$ et 2000 litres de produit par semaine. Le résultat, en dizaines de milliers d'euros, réalisé pour la production et la vente de $x$ centaines de litres est donné par la fonction $R$ définie par :\n\n\\[R(x) = (5x - 30)\\text{e}^{-0,25x},   \\text{pour tout réel }  x \\in  [2 ; 20].\\]\n\n• Calculer le résultat réalisé par la fabrication et la vente de $7$ centaines de litres de produit. On l'arrondira à l'euro près.\n\n• Vérifier que pour la fabrication et la vente de $400$ litres de produit, l'entreprise réalise un résultat négatif (appelé déficit).\n\n• Résoudre l'inéquation $R(x) \\geqslant 0$, d'inconnue $x$. Interpréter dans le contexte de l'exercice.\n\n• On note $R'$ la dérivée de la fonction $R$.\n\nUn logiciel de calcul formel donne: $R'(x) = (- 1,25x + 12,5)\\text{e}^{-0,25x}$.\n\nEn déduire la quantité de produit que l'entreprise doit produire et vendre pour réaliser le résultat maximal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Lors du lancement d'un hebdomadaire, 1200 exemplaires ont été vendus.\n\nUne étude de marché prévoit une progression des ventes de 2\\,\\% chaque semaine.\n\nOn modélise le nombre d'hebdomadaires vendus par une suite $\\left(u_n\\right)$ où $u_n$ représente le nombre de journaux vendus durant la $n$-ième semaine après le début de l'opération.\n\nOn a donc $u_0 = 1200$.\n\n• Calculer le nombre $u_2$. Interpréter ce résultat dans le contexte de l'exercice.\n\n• Écrire, pour tout entier naturel $n$, l'expression de $u_n$ en fonction de $n$.\n\n• Voici un programme rédigé en langage Python :\n\n`def suite ( ) :`\n\n  `u = 1200`\n\n  `S = 1200`\n\n  `n=0`\n\n  `while S < 30000`\n\n  `n = n+1`\n\n   `u = u*1,02`\n\n   `S=S+u`\n\n  `return(n)`\n\nLe programme retourne la valeur $20$.\n\nInterpréter ce résultat dans le contexte de l'exercice.\n\n• Déterminer le nombre total d'hebdomadaires vendus au bout d'un an.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-1-2020-dv-2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Une agence de voyage propose deux formules week-end pour se rendre à Londres au départ de Nantes. Les clients choisissent leur moyen de transport : train ou avion.\n\nDe plus, s'ils le souhaitent, ils peuvent compléter leur formule par l'option « visites guidées  ».\n\nUne étude a produit les données suivantes:\n\n• 40\\,\\% des clients optent pour l'avion;\n\n• parmi les clients ayant choisi le train, 50\\,\\% choisissent aussi l'option « visites guidées  »{} ;\n\n• 12\\,\\% des clients ont choisi à la fois l'avion et l'option « visites guidées  ».\n\nOn interroge au hasard un client de l'agence ayant souscrit à une formule week-end à Londres.\n\nOn considère les évènements suivants:\n\n• $A$ : « le client a choisi l'avion »{} ;\n\n• $V$ : « le client a choisi l'option « visites guidées  » ».\n\n• Déterminer $P_A(V)$.\n\n• Démontrer que la probabilité pour que le client interrogé ait choisi l'option\n« visites guidées »{} est égale à $0,42$.\n\n• Calculer la probabilité pour que le client interrogé ait pris l'avion sachant qu'il\nn'a pas choisi l'option « visites guidées  ». Arrondir le résultat au centième.\n\n• On interroge au hasard deux clients de manière aléatoire et indépendante.\n\nQuelle est la probabilité qu'aucun des deux ne prennent l'option « visites guidées »{} ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2026-spe2-0-2026-dv-2-2-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-spe2-0-2026-dv-2-2-ex1-u1",
        "exerciseId": "premiere_gen-2026-spe2-0-2026-dv-2-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "En 2020, une ville comptait 10 000 habitants\n\nOn modélise l'évolution du nombre d'habitants de cette ville par la suite $(u_n)$ définie ainsi :\n$$\\begin{cases}u_0&=&10000 \\\\ u_{n+1}&=&1,08u_n - 300,\\quad n \\in \\mathbb{N}\\end{cases}$$\n\noù $u_n$ représente le nombre d'habitants pour l'année $2020 + n$.\n\n• Indiquer ce que représente $u_1$ et calculer sa valeur.\n\n• On considère la suite $(v_n)$ définie pour tout entier naturel $n$ par $v_n = u_n  - 3750$.\n\n• Déterminer $v_0$.\n\n• Démontrer que pour tout entier naturel $n$, on a $v_{n+1} = 1,08v_n$.\n\n• En déduire la nature de la suite $(v_n)$.\n\n• Pour tout entier naturel $n$, exprimer, $v_n$ en fonction de $n$.\n\n• En déduire que pour tout entier naturel, on a\n\n\t\t\\[u_n = 6250 \\times 1,08^n + 3750.\\]\n\nLe tableau ci-contre, extrait d'une feuille automatisée de calcul, a été obtenu par recopie vers le bas après avoir saisi la formule suivante dans la cellule B2 :\n\n`= 6250*1,08\\^{`A2 + 3750}}\n\nLa municipalité envisage d'ouvrir une nouvelle école\n maternelle dès que la population atteindra 19000 habitants.\n\nLa construction d'un tel établissement nécessitant deux ans, déterminer l'année à partir de laquelle la construction de l'école doit commencer.\n\n**Aide au calcul :**\n\n$10000 - 3750 = 6250$;\n\n$1,08 \\times 4050 = 4374$;\n\n$\\dfrac{4050}{1,08}= 3750$ ;\n\n$3750 \\times 1,08 = 4050$\n\n$$\\begin{array}{|>{}c|c|c|}\n&\\text{A}&\\text{B} \\\\ 1&\\text{n}& \\text{Un} \\\\ 2&0&10000 \\\\ 3&1&10500 \\\\ 4&2&11040 \\\\ 5&3&11623,2 \\\\ 6&4&12253,056 \\\\ 7&5&12933,30048 \\\\ 8&6&13667,96456 \\\\ 9&7&14461,40168 \\\\ 10&8&15318,31381 \\\\ 11&9&16243,77892 \\\\ 12&10&17243,28123 \\\\ 13&11&18322,74373 \\\\ 14&12&19488,56323 \\\\ 15&13&20747,64829 \\\\ 16&14&22107,46015 \\\\ 17&15&23576,05696 \\\\ 18&16&25162,14152 \\\\ 19&17&26875,11284 \\\\ 20&18&28725,12187 \\\\ 21&19&30723,13162\n\\end{array}$$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Victor sort un plat du four. La température du plat est alors égale à $180 \\degres$C. II place ce plat dans une pièce dont la température est égale à $25 \\degres$C. Le plat refroidit.\n\nLe plat ne pourra être servi que lorsque sa température sera devenue inférieure ou égale à $40 \\degres$C.\n\nOn étudie le refroidissement du plat selon deux modèles mathématiques.\n\n**Partie A : Premier modèle**\n\nOn suppose que la baisse de la température du plat est *proportionnelle* à la durée du refroidissement, c'est-à-dire au nombre de minutes écoulées depuis la sortie du four.\n\nOn constate que 3 minutes après la sortie du four, la température du plat est égale à $105 \\degres C$.\n\n• $180-105=75$ donc en 3 minutes, la température du plat a baissé de 75 $\\degres$C.\n\nLa baisse de la température du plat est proportionnelle à la durée du refroidissement, donc en 1 minute, la température du plat a baissé de $\\dfrac{75}{3}$, soit 25 $\\degres$C.\n\n• $5\\times 25=125$ donc après 5 minutes, la température du plat a baissé de 125 $\\degres$C.\n\n$180-125=55$; après 5 minutes, elle est donc de 55 $\\degres$C.\n\n• $8\\times 25=200$ donc après 8 minutes, la température du plat aurait baissé de 200 $\\degres$C, ce qui n'est pas possible puisque la température de départ était de 180 $\\degres$C.\n\nCe premier modèle ne semble pas pertinent.\n\n**Partie B : Second modèle**\n\n• la température de la pièce est égale à $25 \\degres$C.\n\n• la température du plat à la sortie du four est égale à $180 \\degres$C.\n\n• la température du plat, 3 minutes après la sortie du four, est égale à $105 \\degres$C.\n\\\n\nPour tout entier naturel $n$ on note $U_{n}$, la différence entre la température du plat et la température de la pièce, $n$ minutes après la sortie du four.\n\n*Exemple* : 3 minutes après la sortie du four, l'écart avec la température de la pièce est égal à $105 - 25 = 80$. On a donc $U_{3} = 80$.\n\n• À la sortie du four, pour $n=0$, le plat est à 180 $\\degres$C et la pièce est à 25 $\\degres$C.\n\n$180-25=155$ donc $U_0=155$.\n\n• On suppose que chaque minute la différence $U_{n}$ diminue de $20\\,\\%$.\n\n• Diminuer de 20\\,\\%, c'est multiplier par $1-\\dfrac{20}{100}$, soit $0,8$.\n\nDonc, pour tout entier naturel $n$, on a $U_{n+1}= 0,8 U_{n}$.\n\n• $U_0=155$ et, pour tout $n$, on a $U_{n+1}=0,8U_n$, donc la suite $\\left (U_n\\right )$ est géométrique de premier terme $U_0=155$ et de raison $q=0,8$.\n\n• On en déduit que, pour tout $n$, on a:\n$U_n=U_0\\times q^n=155\\times 0,8^n$.\n\n• On dispose des données suivantes :\n\n  c|}}\n$n$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15\n\n$U_{n}$ arrondi à $10^{-1}$ | 80 | 64 | 51,2 | 41 | 32,8 | 26,2 | 21 | 16,8 | 13,4 | 10,7 | 8,6 | 6,9 | 5,5\n\nLa température du plat doit être inférieure à 40 $\\degres$C soit 15 $\\degres$C au dessus de la température de la pièce. Il faut donc trouver la plus petite valeur de $n$ telle que $U_n<15$.\n\nVictor pourra servir le plat au bout de 11 minutes."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-spe2-0-2026-dv-2-2-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-spe2-0-2026-dv-2-2-ex2-u1",
        "exerciseId": "premiere_gen-2026-spe2-0-2026-dv-2-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Le plan est muni d'un repère orthogonal.\n\n**Partie A**\n\nOn considère la fonction $P$ définie sur l'intervalle $[-5\\;; 3]$ par :\n\n\\[P(x) = 2 x^{2}+ x - 10\\]\n\n• Déterminer les racines de $P$.\n\n• En déduire l'axe de symétrie de la parabole d'équation $y= P(x)$.\n\n• Établir le tableau de signes de la fonction $P$ sur l'intervalle $[-5 : 3]$.\n\n**Partie B**\n\nOn considère la fonction $f$ définie et dérivable sur l'intervalle  $[-5 : 3]$  dont on donne ci-dessous la courbe représentative $\\mathcal{C}_{f}$.\n\n[Figure]\n\nLa tangente $T$ à la courbe $\\mathcal{C}_{f}$ au point A d'abscisse 2 est horizontale.\n\n• Donner la valeur du nombre dérivé $f'(2)$.\n\n• Résoudre, avec la précision permise par le graphique, l'inéquation $f'(x) < 0$.\n\n• On sait que la fonction $f$ a pour expression sur l'intervalle $[-5 ; 3]$ :\n\n\\[f(x)=\\left(4 x^{2}-14 x + 8\\right) \\e^{0,5x}\\]\n\nDémontrer que, pour tout $x$ appartenant à l'intervalle $[-5 ; 3]$, on a :\n\n\\[f'(x)= P(x) \\e^{0,5 x}\\]\n\n• En utilisant les résultats de la **partie A**, dresser le tableau de variation de la fonction $f$ sur l'intervalle $[-5 ; 3]$. (Il n'est pas demandé de calculer les images).",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Un village propose aux participants de la fête du sport deux épreuves : une randonnée et un cross. Il n'est pas possible de s'inscrire aux deux épreuves à la fois.\n\n{On dispose des informations suivantes:}\n\n• $90\\,\\%$ des participants ont choisi la randonnée, parmi eux, $5\\,\\%$ sont licenciés dans un club.\n\n• 10\\,\\% des participants ont choisi le cross, parmi eux, 40\\,\\% sont licenciés dans un club.\n\\\n\nUn journaliste interroge un participant au hasard.\n\n{On considère les évènements suivants:}\n\n• $R:$ « Le participant a choisi la randonnée  »{}\n\n• $L:$ « Le participant est licencié dans un club »{}.\n\\\n\n• Parmi les participants qui ont choisi la randonnée, $5\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi la randonnée est $\\dfrac{5}{100}$.\n\n• Parmi les participants qui ont choisi le cross, $40\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi le cross est $\\dfrac{40}{100}$.\n\n• La probabilité que le participant interrogé ait choisi le cross et soit licencié dans un club est\n$p\\left(\\overline{R}\\cap L\\right) = \\dfrac{10}{100}\\times \\dfrac{40}{100}=\\dfrac{400}{10000}$.\n\n• La probabilité que le participant interrogé soit licencié dans un club est $p(L)$.\n\nD'après la formule des probabilités totales:\n\n$$\\begin{aligned}p(L) &= p\\left(R\\cap L\\right) + p\\left(\\overline{R}\\cap L \\right) & = \\dfrac{90}{100}\\times \\dfrac{5}{100}+ \\dfrac{400}{10000} = \\dfrac{450}{10000} + \\dfrac{400}{10000} = \\dfrac{850}{10000}\\end{aligned}$$\n, soit $8,5\\,\\%$.\n\n• Le journaliste interroge un participant licencié dans un club.\n\nLa probabilité que ce participant ait choisi le cross est:\n\n$p_L\\left(\\overline{R}\\right)=\\dfrac{p\\left(\\overline{R} \\cap L\\right)}{p(L)} =\\dfrac{\\frac{400}{10000}}{\\frac{850}{10000}} = \\dfrac{400}{850}$.\n\n$\\dfrac{400}{850}<0,5$ donc l'intuition du journaliste n'est pas correcte."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-spe-1-2026-dv-2-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-spe-1-2026-dv-2-ex1-u1",
        "exerciseId": "premiere_gen-2026-spe-1-2026-dv-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On considère la figure suivante, représentée dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n\n[Figure]\n\nOn dispose des données suivantes:\n\n• Le quadrilatère OABC est un carré de côté 4 ;\n\n• On a A(4 ; 0),  B(4 ; 4), C(0 ; 4), I(4 ; 3) ;\n\n• Le point H est le projeté orthogonal du point C sur la droite (OI) ;\n\n• On note $\\mathcal{E}$ le cercle de centre D(2 ; 2) et de rayon 0,5.\n\n• Déterminer les coordonnées des vecteurs $\\overrightarrow{\\text{OI}}$ et $\\overrightarrow{\\text{OC}}$.\n\n• En déduire le produit scalaire $\\overrightarrow{\\text{OI}}\\cdot 1$.\n\n• Exprimer le produit scalaire $\\overrightarrow{\\text{OI}} \\cdot 1$ en fonction des longueurs OH et OI.\n\n• Calculer la longueur OI.\n\n• En déduire que OH $= 2,4$.\n\n• Déterminer une équation cartésienne de la droite (CH).\n\n• Justifier qu'une équation du cercle $\\mathcal{E}$ est:\n\\[x^2 + y^2 - 4x - 4y + 7,75 = 0.\\]\n\n• Le point M(1,5 ; 2) appartient-il à l'intersection du cercle $\\mathcal{E}$\net de la droite (CH) ? Justifier.\n\nAide au calcul :\n\n$0,5^2 = 0,251,5^2 = 2,252,5^2 = 6,255 \\times 2,4 = 12$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Victor sort un plat du four. La température du plat est alors égale à $180 \\degres$C. II place ce plat dans une pièce dont la température est égale à $25 \\degres$C. Le plat refroidit.\n\nLe plat ne pourra être servi que lorsque sa température sera devenue inférieure ou égale à $40 \\degres$C.\n\nOn étudie le refroidissement du plat selon deux modèles mathématiques.\n\n**Partie A : Premier modèle**\n\nOn suppose que la baisse de la température du plat est *proportionnelle* à la durée du refroidissement, c'est-à-dire au nombre de minutes écoulées depuis la sortie du four.\n\nOn constate que 3 minutes après la sortie du four, la température du plat est égale à $105 \\degres C$.\n\n• $180-105=75$ donc en 3 minutes, la température du plat a baissé de 75 $\\degres$C.\n\nLa baisse de la température du plat est proportionnelle à la durée du refroidissement, donc en 1 minute, la température du plat a baissé de $\\dfrac{75}{3}$, soit 25 $\\degres$C.\n\n• $5\\times 25=125$ donc après 5 minutes, la température du plat a baissé de 125 $\\degres$C.\n\n$180-125=55$; après 5 minutes, elle est donc de 55 $\\degres$C.\n\n• $8\\times 25=200$ donc après 8 minutes, la température du plat aurait baissé de 200 $\\degres$C, ce qui n'est pas possible puisque la température de départ était de 180 $\\degres$C.\n\nCe premier modèle ne semble pas pertinent.\n\n**Partie B : Second modèle**\n\n• la température de la pièce est égale à $25 \\degres$C.\n\n• la température du plat à la sortie du four est égale à $180 \\degres$C.\n\n• la température du plat, 3 minutes après la sortie du four, est égale à $105 \\degres$C.\n\\\n\nPour tout entier naturel $n$ on note $U_{n}$, la différence entre la température du plat et la température de la pièce, $n$ minutes après la sortie du four.\n\n*Exemple* : 3 minutes après la sortie du four, l'écart avec la température de la pièce est égal à $105 - 25 = 80$. On a donc $U_{3} = 80$.\n\n• À la sortie du four, pour $n=0$, le plat est à 180 $\\degres$C et la pièce est à 25 $\\degres$C.\n\n$180-25=155$ donc $U_0=155$.\n\n• On suppose que chaque minute la différence $U_{n}$ diminue de $20\\,\\%$.\n\n• Diminuer de 20\\,\\%, c'est multiplier par $1-\\dfrac{20}{100}$, soit $0,8$.\n\nDonc, pour tout entier naturel $n$, on a $U_{n+1}= 0,8 U_{n}$.\n\n• $U_0=155$ et, pour tout $n$, on a $U_{n+1}=0,8U_n$, donc la suite $\\left (U_n\\right )$ est géométrique de premier terme $U_0=155$ et de raison $q=0,8$.\n\n• On en déduit que, pour tout $n$, on a:\n$U_n=U_0\\times q^n=155\\times 0,8^n$.\n\n• On dispose des données suivantes :\n\n  c|}}\n$n$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15\n\n$U_{n}$ arrondi à $10^{-1}$ | 80 | 64 | 51,2 | 41 | 32,8 | 26,2 | 21 | 16,8 | 13,4 | 10,7 | 8,6 | 6,9 | 5,5\n\nLa température du plat doit être inférieure à 40 $\\degres$C soit 15 $\\degres$C au dessus de la température de la pièce. Il faut donc trouver la plus petite valeur de $n$ telle que $U_n<15$.\n\nVictor pourra servir le plat au bout de 11 minutes."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-spe-1-2026-dv-2-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-spe-1-2026-dv-2-ex2-u1",
        "exerciseId": "premiere_gen-2026-spe-1-2026-dv-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On se place dans un repère $(O ; \\vec{i}, \\vec{j})$ orthogonal.\n\n• On considère la fonction $g$ définie pour tout réel $x$ par\n\\[g(x) = x^2 - 5x + 4.\\]\nOn note $\\mathcal{P}$ la courbe représentative de la fonction $g$.\n\n• Étudier le signe de la fonction $g$ sur $\\mathbb{R}$.\n\n• On considère un entier naturel $n$ quelconque.\n\nOn note $\\text{A}_n$ le point de la courbe $\\mathcal{P}$ d'abscisse $n$.\n\nOn note $a_n$ le coefficient directeur de la droite $(\\text{A}_n\\text{A}_{n+1})$.\n\nJustifier que pour tout entier naturel $n$, on a $a_n = 2n - 4$.\n\n• Quelle est la nature de la suite $(a_n)$ ?\n\n• On considère la fonction $f$ définie pour tout réel $x$ de l'intervalle [0,5 ; 8] par\n\n\\[f(x) = x - 5 + \\dfrac 4 x.\\]\n\nOn note $\\mathcal{C}$ la courbe représentative de la fonction $f$.\n\n• Vérifier que pour tout réel $x$, de l'intervalle [0,5 ; 8] on a $f(x) =\\dfrac{ g(x)}{x}$.\n\n• À l'aide de la question 1. a, déterminer la position de la courbe $\\mathcal{C}$ par rapport à l'axe des abscisses.\n\n• On admet que la fonction $f$ est dérivable sur l'intervalle [0,5 ; 8].\n\nMontrer que tout réel $x$ de l'intervalle [0,5 ; 8] on a :\n\n\\[f'(x) = \\dfrac{(x - 2)(x + 2)}{x^2}.\\]\n.\n\n• En déduire le tableau de variations de la fonction $f$ sur l'intervalle [0,5 ; 8].\n\n• Réaliser un schéma de l'allure de la courbe $\\mathcal{C}$ sur lequel apparaîtront les\nrésultats des questions **2.b** et **2.d**.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Un village propose aux participants de la fête du sport deux épreuves : une randonnée et un cross. Il n'est pas possible de s'inscrire aux deux épreuves à la fois.\n\n{On dispose des informations suivantes:}\n\n• $90\\,\\%$ des participants ont choisi la randonnée, parmi eux, $5\\,\\%$ sont licenciés dans un club.\n\n• 10\\,\\% des participants ont choisi le cross, parmi eux, 40\\,\\% sont licenciés dans un club.\n\\\n\nUn journaliste interroge un participant au hasard.\n\n{On considère les évènements suivants:}\n\n• $R:$ « Le participant a choisi la randonnée  »{}\n\n• $L:$ « Le participant est licencié dans un club »{}.\n\\\n\n• Parmi les participants qui ont choisi la randonnée, $5\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi la randonnée est $\\dfrac{5}{100}$.\n\n• Parmi les participants qui ont choisi le cross, $40\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi le cross est $\\dfrac{40}{100}$.\n\n• La probabilité que le participant interrogé ait choisi le cross et soit licencié dans un club est\n$p\\left(\\overline{R}\\cap L\\right) = \\dfrac{10}{100}\\times \\dfrac{40}{100}=\\dfrac{400}{10000}$.\n\n• La probabilité que le participant interrogé soit licencié dans un club est $p(L)$.\n\nD'après la formule des probabilités totales:\n\n$$\\begin{aligned}p(L) &= p\\left(R\\cap L\\right) + p\\left(\\overline{R}\\cap L \\right) & = \\dfrac{90}{100}\\times \\dfrac{5}{100}+ \\dfrac{400}{10000} = \\dfrac{450}{10000} + \\dfrac{400}{10000} = \\dfrac{850}{10000}\\end{aligned}$$\n, soit $8,5\\,\\%$.\n\n• Le journaliste interroge un participant licencié dans un club.\n\nLa probabilité que ce participant ait choisi le cross est:\n\n$p_L\\left(\\overline{R}\\right)=\\dfrac{p\\left(\\overline{R} \\cap L\\right)}{p(L)} =\\dfrac{\\frac{400}{10000}}{\\frac{850}{10000}} = \\dfrac{400}{850}$.\n\n$\\dfrac{400}{850}<0,5$ donc l'intuition du journaliste n'est pas correcte."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex1-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Albert a acquis un étang d'une surface de 2000 m$^2$.\n\nLe jour de son anniversaire, un dimanche, il installe des nénuphars sur une surface de $200$ m$^2$.\n\n• Le dimanche d'après, la surface des nénuphars a augmenté de $40$ m$^2$.\n\n• Quel pourcentage d'augmentation cela représente-t-il ?\n\n• Quelle est à présent la surface occupée par les nénuphars ?\n\n[Figure]\n\n• Dans cette question, on suppose que la surface occupée par les nénuphars augmente de $40$ m$^2$ chaque semaine, depuis la date de l'anniversaire, tant que cela est possible.\n\n• Quelle sera la surface occupée par les nénuphars 10 semaines après l'anniversaire?\n\n• Est-il possible qu'un dimanche, la surface occupée par les nénuphars soit égale à $580$ m$^2$ ? Justifier.\n\n• Au bout de combien de semaines, l'étang sera-t-il entièrement recouvert de nénuphars?\n\n• Dans cette question, on suppose que la surface occupée par les nénuphars augmente de $20\\,\\%$ chaque semaine, depuis la date de l'anniversaire, tant que cela est possible.\n\n• Quelle sera la surface occupée par les nénuphars 2 semaines après l'anniversaire?\n\n• On considère un entier naturel $n$. Déterminer, en fonction de $n$, la surface occupée par les nénuphars $n$ semaines après l'anniversaire ?\n\n• Au bout de combien de semaines, l'étang sera-t-il entièrement recouvert par les nénuphars ? On pourra s'aider du tableau ci-dessous.\n\n$n=$0 | 1 | 2 | 5 | 10 | 12 | 13 | 14 | 15\n\n$1,2^n \\approx$1 | 1,2 | 1,44 | 2,49 | 6,19 | 8,92 | 10,70 | 12,84 | 15,40\n\n• Réaliser sur votre copie un *schéma* sur lequel apparaissent l'allure des nuages de points traduisant la progression de la surface occupée par les nénuphars, aussi bien dans le cas de la question 2 que dans le cas de la question 3, et faire figurer le moment où, dans chacun des cas, l'étang est recouvert par les nénuphars.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Victor sort un plat du four. La température du plat est alors égale à $180 \\degres$C. II place ce plat dans une pièce dont la température est égale à $25 \\degres$C. Le plat refroidit.\n\nLe plat ne pourra être servi que lorsque sa température sera devenue inférieure ou égale à $40 \\degres$C.\n\nOn étudie le refroidissement du plat selon deux modèles mathématiques.\n\n**Partie A : Premier modèle**\n\nOn suppose que la baisse de la température du plat est *proportionnelle* à la durée du refroidissement, c'est-à-dire au nombre de minutes écoulées depuis la sortie du four.\n\nOn constate que 3 minutes après la sortie du four, la température du plat est égale à $105 \\degres C$.\n\n• $180-105=75$ donc en 3 minutes, la température du plat a baissé de 75 $\\degres$C.\n\nLa baisse de la température du plat est proportionnelle à la durée du refroidissement, donc en 1 minute, la température du plat a baissé de $\\dfrac{75}{3}$, soit 25 $\\degres$C.\n\n• $5\\times 25=125$ donc après 5 minutes, la température du plat a baissé de 125 $\\degres$C.\n\n$180-125=55$; après 5 minutes, elle est donc de 55 $\\degres$C.\n\n• $8\\times 25=200$ donc après 8 minutes, la température du plat aurait baissé de 200 $\\degres$C, ce qui n'est pas possible puisque la température de départ était de 180 $\\degres$C.\n\nCe premier modèle ne semble pas pertinent.\n\n**Partie B : Second modèle**\n\n• la température de la pièce est égale à $25 \\degres$C.\n\n• la température du plat à la sortie du four est égale à $180 \\degres$C.\n\n• la température du plat, 3 minutes après la sortie du four, est égale à $105 \\degres$C.\n\\\n\nPour tout entier naturel $n$ on note $U_{n}$, la différence entre la température du plat et la température de la pièce, $n$ minutes après la sortie du four.\n\n*Exemple* : 3 minutes après la sortie du four, l'écart avec la température de la pièce est égal à $105 - 25 = 80$. On a donc $U_{3} = 80$.\n\n• À la sortie du four, pour $n=0$, le plat est à 180 $\\degres$C et la pièce est à 25 $\\degres$C.\n\n$180-25=155$ donc $U_0=155$.\n\n• On suppose que chaque minute la différence $U_{n}$ diminue de $20\\,\\%$.\n\n• Diminuer de 20\\,\\%, c'est multiplier par $1-\\dfrac{20}{100}$, soit $0,8$.\n\nDonc, pour tout entier naturel $n$, on a $U_{n+1}= 0,8 U_{n}$.\n\n• $U_0=155$ et, pour tout $n$, on a $U_{n+1}=0,8U_n$, donc la suite $\\left (U_n\\right )$ est géométrique de premier terme $U_0=155$ et de raison $q=0,8$.\n\n• On en déduit que, pour tout $n$, on a:\n$U_n=U_0\\times q^n=155\\times 0,8^n$.\n\n• On dispose des données suivantes :\n\n  c|}}\n$n$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15\n\n$U_{n}$ arrondi à $10^{-1}$ | 80 | 64 | 51,2 | 41 | 32,8 | 26,2 | 21 | 16,8 | 13,4 | 10,7 | 8,6 | 6,9 | 5,5\n\nLa température du plat doit être inférieure à 40 $\\degres$C soit 15 $\\degres$C au dessus de la température de la pièce. Il faut donc trouver la plus petite valeur de $n$ telle que $U_n<15$.\n\nVictor pourra servir le plat au bout de 11 minutes."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex2-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un vendeur de voitures possède un stock de 1000 voitures dont les caractéristiques sont résumées dans le tableau ci-dessous.\nBlanche | Noire | Rouge | TOTAL\n\nFrançaise | 150 | $x$400 | 750\n\nÉtrangère | 100 | 50 | 100 | 250\n\nTOTAL | 250 | 250 | 500 | 1000\n\n• Indiquer ce que représente $x$ et déterminer sa valeur.\n\n• Quel est le pourcentage de voitures noires parmi les voitures du stock?\n\n• Quel est le pourcentage de  voitures noires étrangères parmi les voitures du stock ?\n\n• Quel est le pourcentage de voitures blanches parmi les voitures françaises ?\n\n• Quel est le pourcentage de voitures françaises parmi les voitures blanches ?\n\n• Alice et Benoît jouent au jeu suivant :\n\n• Alice choisit au hasard une voiture parmi les voitures Françaises. Elle remporte 1 euro si ce n'est pas une voiture rouge.\n\n• Benoit choisit au hasard une voiture parmi les voitures Blanches. Il remporte 1 euro si c'est une voiture étrangère.\n\nLequel des deux a le plus de chance de remporter 1 euro ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Un village propose aux participants de la fête du sport deux épreuves : une randonnée et un cross. Il n'est pas possible de s'inscrire aux deux épreuves à la fois.\n\n{On dispose des informations suivantes:}\n\n• $90\\,\\%$ des participants ont choisi la randonnée, parmi eux, $5\\,\\%$ sont licenciés dans un club.\n\n• 10\\,\\% des participants ont choisi le cross, parmi eux, 40\\,\\% sont licenciés dans un club.\n\\\n\nUn journaliste interroge un participant au hasard.\n\n{On considère les évènements suivants:}\n\n• $R:$ « Le participant a choisi la randonnée  »{}\n\n• $L:$ « Le participant est licencié dans un club »{}.\n\\\n\n• Parmi les participants qui ont choisi la randonnée, $5\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi la randonnée est $\\dfrac{5}{100}$.\n\n• Parmi les participants qui ont choisi le cross, $40\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi le cross est $\\dfrac{40}{100}$.\n\n• La probabilité que le participant interrogé ait choisi le cross et soit licencié dans un club est\n$p\\left(\\overline{R}\\cap L\\right) = \\dfrac{10}{100}\\times \\dfrac{40}{100}=\\dfrac{400}{10000}$.\n\n• La probabilité que le participant interrogé soit licencié dans un club est $p(L)$.\n\nD'après la formule des probabilités totales:\n\n$$\\begin{aligned}p(L) &= p\\left(R\\cap L\\right) + p\\left(\\overline{R}\\cap L \\right) & = \\dfrac{90}{100}\\times \\dfrac{5}{100}+ \\dfrac{400}{10000} = \\dfrac{450}{10000} + \\dfrac{400}{10000} = \\dfrac{850}{10000}\\end{aligned}$$\n, soit $8,5\\,\\%$.\n\n• Le journaliste interroge un participant licencié dans un club.\n\nLa probabilité que ce participant ait choisi le cross est:\n\n$p_L\\left(\\overline{R}\\right)=\\dfrac{p\\left(\\overline{R} \\cap L\\right)}{p(L)} =\\dfrac{\\frac{400}{10000}}{\\frac{850}{10000}} = \\dfrac{400}{850}$.\n\n$\\dfrac{400}{850}<0,5$ donc l'intuition du journaliste n'est pas correcte."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex3",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex3-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-1-dv-2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "• Sur un axe gradué en mètres, on organise une course entre une tortue et un escargot.\n\n• La tortue part du point d'abscisse $x = 0$. Elle se déplace vers la droite à une vitesse de $2$ mètres par minute.\n\n• L'escargot part du point d'abscisse $x = 12$. Il se déplace vers la droite à une vitesse de $50$ centimètres par minute.\n\n• Les deux concurrents partent en même temps.\n\nÀ quel endroit la tortue T rattrapera-t-elle l'escargot E?\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Un employé reçoit des appels téléphoniques.\n\nOn estime que la probabilité qu'un appel dure plus de cinq minutes est égale à 0,3.\n\nOn suppose que les durées des différents appels sont indépendantes.\n\nCe matin, l'employé reçoit deux appels.\n\n{On représente la situation au moyen d'un arbre de probabilité en appelant:}\n\n• $P$ l'événement « l'appel a duré plus de 5 minutes  »{};\n\n• $MP$} {$\\longrightarrow PP 0,3\\times 0,3=0,09$} {$\\longrightarrow PM 0,3\\times 0,7=0,21$} {$\\longrightarrow MP 0,7\\times 0,3=0,21$} {$\\longrightarrow MM 0,7\\times 0,7=0,49$}\n\n**Affirmation 1 :**\n\nLa probabilité que les deux appels durent tous les deux plus de cinq minutes est égale à 0,09.\n\nL'événement « les deux appels durent tous les deux plus de cinq minutes »{} correspond à l'évènement $PP$ dont la probabilité est: $0,3\\times 0,3=0,09$.\n\n**Affirmation 1 vraie**\n\n**Affirmation 2 :**\n\nLa probabilité qu'un appel exactement sur les deux dure plus de cinq minutes est égale à 0,21.\n\nL'événement « un appel exactement sur les deux dure plus de cinq minutes »{} correspond à la réunion des évènements incompatibles $PM$ et $MP$.\n\nLa probabilité de chacun de ces événements est $0,3\\times 0,7=0,21$, donc la probabilité cherchée est de $0,21+0,21=0,42$.\n\n**Affirmation 2 fausse**\n\n• Le gérant d'une piscine s'intéresse à la présence de bactéries dans l'eau. Il effectue un prélèvement. Ce prélèvement montre que la concentration de bactéries est égale à $1000$ bactéries par millilitre. Le seuil maximal autorisé est égal à $1500$ bactéries par millilitre.\n\nOn admet que la concentration de bactéries est modélisée par la fonction $f$ définie sur l'intervalle $[0 ;  +\\infty[$ par :\n$f(t) = 1,1^{t}$,\noù $f(t)$ désigne la concentration, en milliers de bactéries par millilitre, et $t$ désigne la durée, en heure, écoulée depuis que le prélèvement a été effectué.\n\n**Affirmation 3 :**\n\nLa fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\nLa fonction $f$ est une fonction exponentielle de type $t \\longmapsto a^t$, avec $a=1,1$; or $1,1>1$ donc la fonction $f$ est strictement croissante.\n\n**Affirmation 3 vraie**\n\n**Affirmation 4 :**\n\nLa concentration de bactéries deux heures après le prélèvement est inférieure au seuil maximal autorisé.\n\n$f(2)=1,1^2=1,21$; donc la concentration de bactéries deux heures après le prélèvement est de $1210$ bactéries, donc inférieure au seuil maximal autorisé.\n\n**Affirmation 4 vraie**"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex1-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "On étudie la croissance d'une population de champignons.\n\n**Partie A.**\n\nAu début de l'expérience, on dispose de 100 champignons. Toutes les dix minutes, on mesure l'évolution de leur nombre. On obtient les résultats suivants.\n\n|m{3cm}|}\nTemps écoulé (en minutes) | Nombre de champignons\n\n0 | 100\n\n10 | 125\n\n20 | 150\n\n30 | 175\n\n[Figure]\n\nSoit $n$ un entier naturel. On note $u_n$ le nombre de champignons après $n$ périodes de\ndix minutes. Ainsi $u_0 = 100,  u_1 = 125, u_2 = 150, ...$\n\n• Justifier que les termes $u_0,   u_1  u_2,  u_3$ sont en progression arithmétique.\n\n• En supposant que la population de champignons continue d'évoluer selon le\nmême rythme, montrer qu'elle aura quadruplé deux heures après le début de l'expérience.\n\n**Partie B.**\n\nEn réalité, on constate que la population de champignons a quadruplé 80 minutes après le début de l'expérience. De nouvelles mesures donnent les résultats suivants.\n\nTemps écoulé (en minutes) | Nombre de champignons\n\n0 | 100\n\n40 | 200\n\n80 | 400\n\n120 | 800\n\nSoit $n$ un entier naturel. On note $v_n$ le nombre de champignons, après $n$ périodes de **quarante** minutes. Ainsi $v_0 =100, v_1 = 200, v_2 = 400...$\n\n• Montrer que les termes $v_0,  v_1,  v_2,  v_3$ sont en progression géométrique.\n\n• On suppose que la suite $(v_n)$ est une suite géométrique de raison 2.\n\nIndiquer sans justifier lequel des 4 graphiques ci-dessous est susceptible de représenter la suite $(v_n)$.\n\n[Figure]\n[Figure]\n[Figure]\n[Figure]\n\n• Quel sera le nombre de champignons quatre heures après le début\nde l'expérience ?\n\n• Cinq heures après le début de l'expérience, on dénombre environ\n18000 champignons. Est-ce cohérent avec le modèle choisi ?\n\n Aide au calcul 2^6 =64 2^7 =128 2^8 = 256 2^9 =512 2^{10} = 1024",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Victor sort un plat du four. La température du plat est alors égale à $180 \\degres$C. II place ce plat dans une pièce dont la température est égale à $25 \\degres$C. Le plat refroidit.\n\nLe plat ne pourra être servi que lorsque sa température sera devenue inférieure ou égale à $40 \\degres$C.\n\nOn étudie le refroidissement du plat selon deux modèles mathématiques.\n\n**Partie A : Premier modèle**\n\nOn suppose que la baisse de la température du plat est *proportionnelle* à la durée du refroidissement, c'est-à-dire au nombre de minutes écoulées depuis la sortie du four.\n\nOn constate que 3 minutes après la sortie du four, la température du plat est égale à $105 \\degres C$.\n\n• $180-105=75$ donc en 3 minutes, la température du plat a baissé de 75 $\\degres$C.\n\nLa baisse de la température du plat est proportionnelle à la durée du refroidissement, donc en 1 minute, la température du plat a baissé de $\\dfrac{75}{3}$, soit 25 $\\degres$C.\n\n• $5\\times 25=125$ donc après 5 minutes, la température du plat a baissé de 125 $\\degres$C.\n\n$180-125=55$; après 5 minutes, elle est donc de 55 $\\degres$C.\n\n• $8\\times 25=200$ donc après 8 minutes, la température du plat aurait baissé de 200 $\\degres$C, ce qui n'est pas possible puisque la température de départ était de 180 $\\degres$C.\n\nCe premier modèle ne semble pas pertinent.\n\n**Partie B : Second modèle**\n\n• la température de la pièce est égale à $25 \\degres$C.\n\n• la température du plat à la sortie du four est égale à $180 \\degres$C.\n\n• la température du plat, 3 minutes après la sortie du four, est égale à $105 \\degres$C.\n\\\n\nPour tout entier naturel $n$ on note $U_{n}$, la différence entre la température du plat et la température de la pièce, $n$ minutes après la sortie du four.\n\n*Exemple* : 3 minutes après la sortie du four, l'écart avec la température de la pièce est égal à $105 - 25 = 80$. On a donc $U_{3} = 80$.\n\n• À la sortie du four, pour $n=0$, le plat est à 180 $\\degres$C et la pièce est à 25 $\\degres$C.\n\n$180-25=155$ donc $U_0=155$.\n\n• On suppose que chaque minute la différence $U_{n}$ diminue de $20\\,\\%$.\n\n• Diminuer de 20\\,\\%, c'est multiplier par $1-\\dfrac{20}{100}$, soit $0,8$.\n\nDonc, pour tout entier naturel $n$, on a $U_{n+1}= 0,8 U_{n}$.\n\n• $U_0=155$ et, pour tout $n$, on a $U_{n+1}=0,8U_n$, donc la suite $\\left (U_n\\right )$ est géométrique de premier terme $U_0=155$ et de raison $q=0,8$.\n\n• On en déduit que, pour tout $n$, on a:\n$U_n=U_0\\times q^n=155\\times 0,8^n$.\n\n• On dispose des données suivantes :\n\n  c|}}\n$n$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15\n\n$U_{n}$ arrondi à $10^{-1}$ | 80 | 64 | 51,2 | 41 | 32,8 | 26,2 | 21 | 16,8 | 13,4 | 10,7 | 8,6 | 6,9 | 5,5\n\nLa température du plat doit être inférieure à 40 $\\degres$C soit 15 $\\degres$C au dessus de la température de la pièce. Il faut donc trouver la plus petite valeur de $n$ telle que $U_n<15$.\n\nVictor pourra servir le plat au bout de 11 minutes."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex2-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Les deux parties de cet exercice sont indépendantes\n\n**Partie A**\n\nDans un lycée comptant $2000 $ élèves, on donne la répartition des effectifs suivant le sexe et le choix de la LV1.\n\n | Fille | Garçon\n\nAnglais | 712 | 728\n\nAutre LV1 | 288 | 272\n\n• Un élève affirme « Dans ce lycée, il y a autant de filles que de garçons »{}. A-t-il raison ? Justifier.\n\nOn choisit au hasard, de manière équiprobable, un élève dans ce lycée.\n\nOn considère les évènements suivants :\n\n$F$ : « l'élève est une fille »;\n\n$A$ : « l'élève a choisi Anglais pour LV1 ».\n\nDans les questions qui suivent, on donnera les résultats sous forme d'une fraction qu'il n'est pas demandé de simplifier.\n\n• Déterminer la probabilité de l'évènement $A \\cap F$.\n\n• Déterminer la probabilité de l'évènement $A$ sachant que l'évènement $F$ est réalisé.\n\n• Les évènements $A$ et $F$ sont-ils indépendants? Justifier.\n\n• On sait que l'élève choisi est un garçon.\n\nOn considère l'affirmation suivante :\n\n« La probabilité qu'il ait choisi Anglais pour LV1 est plus de trois fois plus grande que la probabilité qu'il n'ait pas choisi Anglais pour LV1 ».\n\nCette affirmation est-elle vraie ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Un village propose aux participants de la fête du sport deux épreuves : une randonnée et un cross. Il n'est pas possible de s'inscrire aux deux épreuves à la fois.\n\n{On dispose des informations suivantes:}\n\n• $90\\,\\%$ des participants ont choisi la randonnée, parmi eux, $5\\,\\%$ sont licenciés dans un club.\n\n• 10\\,\\% des participants ont choisi le cross, parmi eux, 40\\,\\% sont licenciés dans un club.\n\\\n\nUn journaliste interroge un participant au hasard.\n\n{On considère les évènements suivants:}\n\n• $R:$ « Le participant a choisi la randonnée  »{}\n\n• $L:$ « Le participant est licencié dans un club »{}.\n\\\n\n• Parmi les participants qui ont choisi la randonnée, $5\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi la randonnée est $\\dfrac{5}{100}$.\n\n• Parmi les participants qui ont choisi le cross, $40\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi le cross est $\\dfrac{40}{100}$.\n\n• La probabilité que le participant interrogé ait choisi le cross et soit licencié dans un club est\n$p\\left(\\overline{R}\\cap L\\right) = \\dfrac{10}{100}\\times \\dfrac{40}{100}=\\dfrac{400}{10000}$.\n\n• La probabilité que le participant interrogé soit licencié dans un club est $p(L)$.\n\nD'après la formule des probabilités totales:\n\n$$\\begin{aligned}p(L) &= p\\left(R\\cap L\\right) + p\\left(\\overline{R}\\cap L \\right) & = \\dfrac{90}{100}\\times \\dfrac{5}{100}+ \\dfrac{400}{10000} = \\dfrac{450}{10000} + \\dfrac{400}{10000} = \\dfrac{850}{10000}\\end{aligned}$$\n, soit $8,5\\,\\%$.\n\n• Le journaliste interroge un participant licencié dans un club.\n\nLa probabilité que ce participant ait choisi le cross est:\n\n$p_L\\left(\\overline{R}\\right)=\\dfrac{p\\left(\\overline{R} \\cap L\\right)}{p(L)} =\\dfrac{\\frac{400}{10000}}{\\frac{850}{10000}} = \\dfrac{400}{850}$.\n\n$\\dfrac{400}{850}<0,5$ donc l'intuition du journaliste n'est pas correcte."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex3",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex3-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-2-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On dispose d'une pièce de monnaie truquée pour laquelle la probabilité d'obtenir pile lors d'un lancer est égale à $\\dfrac{1}{4}$.\n\n• Déterminer la probabilité d'obtenir face.\n\n• On lance trois fois de suite cette pièce de monnaie, les trois lancers étant indépendants, et on note pour chaque lancer le résultat (pile ou face) obtenu.\n\n• Représenter la situation par un arbre de probabilités.\n\n• Quelle est la probabilité d'obtenir exactement une fois pile lors de ces trois lancers ?\n\n• Quelle est la probabilité de ne jamais obtenir pile ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Un employé reçoit des appels téléphoniques.\n\nOn estime que la probabilité qu'un appel dure plus de cinq minutes est égale à 0,3.\n\nOn suppose que les durées des différents appels sont indépendantes.\n\nCe matin, l'employé reçoit deux appels.\n\n{On représente la situation au moyen d'un arbre de probabilité en appelant:}\n\n• $P$ l'événement « l'appel a duré plus de 5 minutes  »{};\n\n• $MP$} {$\\longrightarrow PP 0,3\\times 0,3=0,09$} {$\\longrightarrow PM 0,3\\times 0,7=0,21$} {$\\longrightarrow MP 0,7\\times 0,3=0,21$} {$\\longrightarrow MM 0,7\\times 0,7=0,49$}\n\n**Affirmation 1 :**\n\nLa probabilité que les deux appels durent tous les deux plus de cinq minutes est égale à 0,09.\n\nL'événement « les deux appels durent tous les deux plus de cinq minutes »{} correspond à l'évènement $PP$ dont la probabilité est: $0,3\\times 0,3=0,09$.\n\n**Affirmation 1 vraie**\n\n**Affirmation 2 :**\n\nLa probabilité qu'un appel exactement sur les deux dure plus de cinq minutes est égale à 0,21.\n\nL'événement « un appel exactement sur les deux dure plus de cinq minutes »{} correspond à la réunion des évènements incompatibles $PM$ et $MP$.\n\nLa probabilité de chacun de ces événements est $0,3\\times 0,7=0,21$, donc la probabilité cherchée est de $0,21+0,21=0,42$.\n\n**Affirmation 2 fausse**\n\n• Le gérant d'une piscine s'intéresse à la présence de bactéries dans l'eau. Il effectue un prélèvement. Ce prélèvement montre que la concentration de bactéries est égale à $1000$ bactéries par millilitre. Le seuil maximal autorisé est égal à $1500$ bactéries par millilitre.\n\nOn admet que la concentration de bactéries est modélisée par la fonction $f$ définie sur l'intervalle $[0 ;  +\\infty[$ par :\n$f(t) = 1,1^{t}$,\noù $f(t)$ désigne la concentration, en milliers de bactéries par millilitre, et $t$ désigne la durée, en heure, écoulée depuis que le prélèvement a été effectué.\n\n**Affirmation 3 :**\n\nLa fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\nLa fonction $f$ est une fonction exponentielle de type $t \\longmapsto a^t$, avec $a=1,1$; or $1,1>1$ donc la fonction $f$ est strictement croissante.\n\n**Affirmation 3 vraie**\n\n**Affirmation 4 :**\n\nLa concentration de bactéries deux heures après le prélèvement est inférieure au seuil maximal autorisé.\n\n$f(2)=1,1^2=1,21$; donc la concentration de bactéries deux heures après le prélèvement est de $1210$ bactéries, donc inférieure au seuil maximal autorisé.\n\n**Affirmation 4 vraie**"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex1-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Victor sort un plat du four. La température du plat est alors égale à $180 \\degres$C. II place ce plat dans une pièce dont la température est égale à $25 \\degres$C. Le plat refroidit.\n\nLe plat ne pourra être servi que lorsque sa température sera devenue inférieure ou égale à $40 \\degres$C.\n\nOn étudie le refroidissement du plat selon deux modèles mathématiques.\n\n**Partie A : Premier modèle.**\n\nOn suppose que la baisse de la température du plat est *proportionnelle* à la durée du refroidissement, c'est-à-dire au nombre de minutes écoulées depuis la sortie du four.\n\nOn constate que 3 minutes après la sortie du four, la température du plat est égale à $105 \\degres C$.\n\n• De combien de degrés le plat a-t-il baissé en 3 minutes? En 1 minute ?\n\n• Vérifier que la température du plat, 5 minutes après la sortie du four, est égale à $55 \\degres C$.\n\n• Selon ce modèle, quelle serait la température du plat, 8 minutes après la sortie du four ? Ce premier modèle semble-t-il pertinent ?\n\n**Partie B : Second modèle.**\n\nOn dispose toujours des données suivantes:\n\n• la température de la pièce est égale à $25 \\degres$C.\n\n• la température du plat à la sortie du four est égale à $180 \\degres$C.\n\n• la température du plat, 3 minutes après la sortie du four, est égale à $105 \\degres$C.\n\nPour tout entier naturel $n$ on note $U_{n}$, la différence entre la température du plat et la température de la pièce, $n$ minutes après la sortie du four.\n\n*Exemple* : 3 minutes après la sortie du four, l'écart avec la température de la pièce est égal à $105 - 25 = 80$. On a donc $U_{3} = 80$.\n\n• Justifier que $U_{0} = 155$.\n\n• On suppose que chaque minute la différence $U_{n}$ diminue de $20\\,\\%$.\n\n• Justifier que, pour tout entier naturel $n$, on a $U_{n+1}= 0,8 U_{n}$.\n\n• En déduire la nature de la suite $\\left(U_{n}\\right)$ et donner sa raison.\n\n• Exprimer $U_{n}$ en fonction de $n$, pour tout entier naturel $n$.\n\n• On dispose des données suivantes :\n\n$n$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15\n\n$U_{n}$ arrondi à $10^{-1}$ | 80 | 64 | 51,2 | 41 | 32,8 | 26,2 | 21 | 16,8 | 13,4 | 10,7 | 8,6 | 6,9 | 5,5\n\nAu bout de combien de minutes, Victor pourra-t-il servir le plat ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Victor sort un plat du four. La température du plat est alors égale à $180 \\degres$C. II place ce plat dans une pièce dont la température est égale à $25 \\degres$C. Le plat refroidit.\n\nLe plat ne pourra être servi que lorsque sa température sera devenue inférieure ou égale à $40 \\degres$C.\n\nOn étudie le refroidissement du plat selon deux modèles mathématiques.\n\n**Partie A : Premier modèle**\n\nOn suppose que la baisse de la température du plat est *proportionnelle* à la durée du refroidissement, c'est-à-dire au nombre de minutes écoulées depuis la sortie du four.\n\nOn constate que 3 minutes après la sortie du four, la température du plat est égale à $105 \\degres C$.\n\n• $180-105=75$ donc en 3 minutes, la température du plat a baissé de 75 $\\degres$C.\n\nLa baisse de la température du plat est proportionnelle à la durée du refroidissement, donc en 1 minute, la température du plat a baissé de $\\dfrac{75}{3}$, soit 25 $\\degres$C.\n\n• $5\\times 25=125$ donc après 5 minutes, la température du plat a baissé de 125 $\\degres$C.\n\n$180-125=55$; après 5 minutes, elle est donc de 55 $\\degres$C.\n\n• $8\\times 25=200$ donc après 8 minutes, la température du plat aurait baissé de 200 $\\degres$C, ce qui n'est pas possible puisque la température de départ était de 180 $\\degres$C.\n\nCe premier modèle ne semble pas pertinent.\n\n**Partie B : Second modèle**\n\n• la température de la pièce est égale à $25 \\degres$C.\n\n• la température du plat à la sortie du four est égale à $180 \\degres$C.\n\n• la température du plat, 3 minutes après la sortie du four, est égale à $105 \\degres$C.\n\\\n\nPour tout entier naturel $n$ on note $U_{n}$, la différence entre la température du plat et la température de la pièce, $n$ minutes après la sortie du four.\n\n*Exemple* : 3 minutes après la sortie du four, l'écart avec la température de la pièce est égal à $105 - 25 = 80$. On a donc $U_{3} = 80$.\n\n• À la sortie du four, pour $n=0$, le plat est à 180 $\\degres$C et la pièce est à 25 $\\degres$C.\n\n$180-25=155$ donc $U_0=155$.\n\n• On suppose que chaque minute la différence $U_{n}$ diminue de $20\\,\\%$.\n\n• Diminuer de 20\\,\\%, c'est multiplier par $1-\\dfrac{20}{100}$, soit $0,8$.\n\nDonc, pour tout entier naturel $n$, on a $U_{n+1}= 0,8 U_{n}$.\n\n• $U_0=155$ et, pour tout $n$, on a $U_{n+1}=0,8U_n$, donc la suite $\\left (U_n\\right )$ est géométrique de premier terme $U_0=155$ et de raison $q=0,8$.\n\n• On en déduit que, pour tout $n$, on a:\n$U_n=U_0\\times q^n=155\\times 0,8^n$.\n\n• On dispose des données suivantes :\n\n  c|}}\n$n$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15\n\n$U_{n}$ arrondi à $10^{-1}$ | 80 | 64 | 51,2 | 41 | 32,8 | 26,2 | 21 | 16,8 | 13,4 | 10,7 | 8,6 | 6,9 | 5,5\n\nLa température du plat doit être inférieure à 40 $\\degres$C soit 15 $\\degres$C au dessus de la température de la pièce. Il faut donc trouver la plus petite valeur de $n$ telle que $U_n<15$.\n\nVictor pourra servir le plat au bout de 11 minutes."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex2-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un village propose aux participants de la fête du sport deux épreuves : une randonnée et un cross. Il n'est pas possible de s'inscrire aux deux épreuves à la fois.\n\nOn dispose des informations suivantes:\n\n• $90\\,\\%$ des participants ont choisi la randonnée, parmi eux, $5\\,\\%$ sont licenciés dans un club.\n\n• 10\\,\\% des participants ont choisi le cross, parmi eux, 40\\,\\% sont licenciés dans un club.\n\nUn journaliste interroge un participant au hasard.\n\nOn considère les évènements suivants :\n\n$R:$ « Le participant a choisi la randonnée  »{}\n\n$L:$ « Le participant est licencié dans un club »{}.\n\n• Par simple lecture de l'énoncé, indiquer:\n\n• La probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi la randonnée.\n\n• La probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi le cross.\n\n*En prenant connaissance de ces deux probabilités, le journaliste estime que s'il choisit un participant parmi ceux qui sont licenciés dans un club, la probabilité qu'il ait effectué le cross sera largement supérieure à $50 \\%$. L'objectif des questions suivantes est de vérifier si cette intuition est correcte.*\n\n• Représenter la situation par un arbre de probabilité.\n\n• Déterminer la probabilité que le participant interrogé ait choisi le cross et soit licencié dans un club.\n\n• Vérifier que la probabilité que le participant interrogé soit licencié dans un club est égale à $\\dfrac{850}{10000}$, soit $8,5 \\%$.\n\n• Le journaliste interroge un participant licencié dans un club. Déterminer la probabilité que ce participant ait choisi le cross.\n\nL'intuition du journaliste est-elle correcte ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Un village propose aux participants de la fête du sport deux épreuves : une randonnée et un cross. Il n'est pas possible de s'inscrire aux deux épreuves à la fois.\n\n{On dispose des informations suivantes:}\n\n• $90\\,\\%$ des participants ont choisi la randonnée, parmi eux, $5\\,\\%$ sont licenciés dans un club.\n\n• 10\\,\\% des participants ont choisi le cross, parmi eux, 40\\,\\% sont licenciés dans un club.\n\\\n\nUn journaliste interroge un participant au hasard.\n\n{On considère les évènements suivants:}\n\n• $R:$ « Le participant a choisi la randonnée  »{}\n\n• $L:$ « Le participant est licencié dans un club »{}.\n\\\n\n• Parmi les participants qui ont choisi la randonnée, $5\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi la randonnée est $\\dfrac{5}{100}$.\n\n• Parmi les participants qui ont choisi le cross, $40\\,\\%$ sont licenciés dans un club.\nDonc la probabilité que le participant interrogé soit licencié dans un club sachant qu'il a choisi le cross est $\\dfrac{40}{100}$.\n\n• La probabilité que le participant interrogé ait choisi le cross et soit licencié dans un club est\n$p\\left(\\overline{R}\\cap L\\right) = \\dfrac{10}{100}\\times \\dfrac{40}{100}=\\dfrac{400}{10000}$.\n\n• La probabilité que le participant interrogé soit licencié dans un club est $p(L)$.\n\nD'après la formule des probabilités totales:\n\n$$\\begin{aligned}p(L) &= p\\left(R\\cap L\\right) + p\\left(\\overline{R}\\cap L \\right) & = \\dfrac{90}{100}\\times \\dfrac{5}{100}+ \\dfrac{400}{10000} = \\dfrac{450}{10000} + \\dfrac{400}{10000} = \\dfrac{850}{10000}\\end{aligned}$$\n, soit $8,5\\,\\%$.\n\n• Le journaliste interroge un participant licencié dans un club.\n\nLa probabilité que ce participant ait choisi le cross est:\n\n$p_L\\left(\\overline{R}\\right)=\\dfrac{p\\left(\\overline{R} \\cap L\\right)}{p(L)} =\\dfrac{\\frac{400}{10000}}{\\frac{850}{10000}} = \\dfrac{400}{850}$.\n\n$\\dfrac{400}{850}<0,5$ donc l'intuition du journaliste n'est pas correcte."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex3",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2026)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Sujet Zéro 2026 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex3-u1",
        "exerciseId": "premiere_gen-2026-sujet-0-hors-spe-3-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Indiquer si les affirmations sont vraies ou fausses. La justification est obligatoire.\n\n*Les deux questions sont indépendantes.*\n\n• Un employé reçoit des appels téléphoniques.\n\nOn estime que la probabilité qu'un appel dure plus de cinq minutes est égale à 0,3.\n\n On suppose que les durées des différents appels sont indépendantes.\n\nCe matin, l'employé reçoit deux appels.\n\n**Affirmation 1 :**\n\nLa probabilité que les deux appels durent tous les deux plus de cinq minutes est égale à 0,09 .\n\n**Affirmation 2 :**\n\nLa probabilité qu'un appel exactement sur les deux dure plus de cinq minutes est égale à 0,21 .\n\n• Le gérant d'une piscine s'intéresse à la présence de bactéries dans l'eau. Il effectue un prélèvement. Ce prélèvement montre que la concentration de bactéries est égale à $1000$ bactéries par millilitre. Le seuil maximal autorisé est égal à $1500$ bactéries par millilitre.\n\nOn admet que la concentration de bactéries est modélisée par la fonction $f$ définie sur l'intervalle $[0 ;  +\\infty[$ par :\n\n\\[f(t) = 1,1^{t}\\]\n\noù $f(t)$ désigne la concentration, en milliers de bactéries par millilitre, et $t$ désigne la durée, en heure, écoulée depuis que le prélèvement a été effectué.\n\n**Affirmation 3 :**\nLa fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\n**Affirmation 4 :**\nLa concentration de bactéries deux heures après le prélèvement est inférieure au seuil maximal autorisé.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "• Un employé reçoit des appels téléphoniques.\n\nOn estime que la probabilité qu'un appel dure plus de cinq minutes est égale à 0,3.\n\nOn suppose que les durées des différents appels sont indépendantes.\n\nCe matin, l'employé reçoit deux appels.\n\n{On représente la situation au moyen d'un arbre de probabilité en appelant:}\n\n• $P$ l'événement « l'appel a duré plus de 5 minutes  »{};\n\n• $MP$} {$\\longrightarrow PP 0,3\\times 0,3=0,09$} {$\\longrightarrow PM 0,3\\times 0,7=0,21$} {$\\longrightarrow MP 0,7\\times 0,3=0,21$} {$\\longrightarrow MM 0,7\\times 0,7=0,49$}\n\n**Affirmation 1 :**\n\nLa probabilité que les deux appels durent tous les deux plus de cinq minutes est égale à 0,09.\n\nL'événement « les deux appels durent tous les deux plus de cinq minutes »{} correspond à l'évènement $PP$ dont la probabilité est: $0,3\\times 0,3=0,09$.\n\n**Affirmation 1 vraie**\n\n**Affirmation 2 :**\n\nLa probabilité qu'un appel exactement sur les deux dure plus de cinq minutes est égale à 0,21.\n\nL'événement « un appel exactement sur les deux dure plus de cinq minutes »{} correspond à la réunion des évènements incompatibles $PM$ et $MP$.\n\nLa probabilité de chacun de ces événements est $0,3\\times 0,7=0,21$, donc la probabilité cherchée est de $0,21+0,21=0,42$.\n\n**Affirmation 2 fausse**\n\n• Le gérant d'une piscine s'intéresse à la présence de bactéries dans l'eau. Il effectue un prélèvement. Ce prélèvement montre que la concentration de bactéries est égale à $1000$ bactéries par millilitre. Le seuil maximal autorisé est égal à $1500$ bactéries par millilitre.\n\nOn admet que la concentration de bactéries est modélisée par la fonction $f$ définie sur l'intervalle $[0 ;  +\\infty[$ par :\n$f(t) = 1,1^{t}$,\noù $f(t)$ désigne la concentration, en milliers de bactéries par millilitre, et $t$ désigne la durée, en heure, écoulée depuis que le prélèvement a été effectué.\n\n**Affirmation 3 :**\n\nLa fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\nLa fonction $f$ est une fonction exponentielle de type $t \\longmapsto a^t$, avec $a=1,1$; or $1,1>1$ donc la fonction $f$ est strictement croissante.\n\n**Affirmation 3 vraie**\n\n**Affirmation 4 :**\n\nLa concentration de bactéries deux heures après le prélèvement est inférieure au seuil maximal autorisé.\n\n$f(2)=1,1^2=1,21$; donc la concentration de bactéries deux heures après le prélèvement est de $1210$ bactéries, donc inférieure au seuil maximal autorisé.\n\n**Affirmation 4 vraie**"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex1",
    "title": "Amérique du Nord 2021 (Juin) — Exercice 1",
    "year": 2021,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Amérique du Nord 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex1-u1",
        "exerciseId": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\n*Pour chacune des questions, une seule des quatre réponses proposées est correcte.\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au\nbrouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.*\n\n**1.** | \\multicolumn{4}{|l|}{Pour tout réel $x$,\\, $\\text{e}^{2x} + \\text{e}^{4x}$ est égal à}\n**a.** $\\text{e}^{6x}$**b.** $\\text{e}^{2x}\\left(1 + \\text{e}^{2}\\right)$**c.** $\\text{e}^{3x}\\left(\\text{e}^{x} + \\text{e}^{-x} \\right)$**d.** $\\text{e}^{8x^2}$\n\n**2.** | \\multicolumn{4}{l|}{Dans le plan muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on considère les }\n\\multicolumn{4}{l|}{vecteurs $\\overrightarrow{u}(-5 ; 2)$ et $\\overrightarrow{v}(4 ; 10)$  et la droite $(d)$ d'équation : $5x + 2y + 3 = 0$.}\n**a.** $\\overrightarrow{u}$ et $\\overrightarrow{v}$ sont\\newline colinéaires | **b.**  $\\overrightarrow{u}$ est un\\newline  vecteur normal à la droite $(d)$**c.** $\\overrightarrow{u}$ et $\\overrightarrow{v}$ sont\\newline   orthogonaux | **d.** $\\overrightarrow{u}$ est un\\newline  vecteur directeur de $(d)$\n\n**3.** | \\multicolumn{4}{p{8cm}|}{La dérivée $f'$ de la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (2x - 1)\\e^{-x}$ est :}\n**a.** $2x\\e^{-x}$**b.** $- 2\\e^{-x}$**c.** $(- 2x + 3)\\e^{- x}$**d.** $2\\e^{-x} + (2x - 1)\\e^{-x}$\n\n**4.** | Pour tout réel $x$, on a $\\sin(\\pi + x) =$**a.** $-\\sin (x)$**b.** $\\cos (x)$**c.** $ \\sin (x)$**d.** $-\\cos (x)$\n\n[Figure]\n\\multicolumn{2}{p{5cm}|}{\nSoit $f$ une fonction définie et dérivable sur $\\mathbb{R}$ dont la courbe représentative est donnée ci-contre.\nLa tangente à la courbe au point A est la droite $T$.} | \n\n[Figure]\n**a.** $f'(0) = 3$**b.** $f'(0) =\\dfrac{1}{5}$ | **c.** $f'(0) = 5$**d.**\n$f'(0) = - 5$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "**1.** | \\multicolumn{4}{|l|}{Pour tout réel $x$,\\, $\\text{e}^{2x} + \\text{e}^{4x}$ est égal à}\n**a.** $\\text{e}^{6x}$**b.** $\\text{e}^{2x}\\left(1 + \\text{e}^{2}\\right)$**c.** $\\text{e}^{3x}\\left(\\text{e}^{x} + \\text{e}^{-x} \\right)$**d.** $\\text{e}^{8x^2}$\n\n**2.** | \\multicolumn{4}{l|}{Dans le plan muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on considère les }\n\\multicolumn{4}{l|}{vecteurs $\\overrightarrow{u}(-5 ; 2)$ et $\\overrightarrow{v}(4 ; 10)$  et la droite $(d)$ d'équation : $5x + 2y + 3 = 0$.}\n**a.** $\\overrightarrow{u}$ et $\\overrightarrow{v}$ sont\\newline colinéaires | **b.**  $\\overrightarrow{u}$ est un\\newline  vecteur normal à la droite $(d)$**c.** $\\overrightarrow{u}$ et $\\overrightarrow{v}$ sont\\newline   orthogonaux | **d.** $\\overrightarrow{u}$ est un\\newline  vecteur directeur de $(d)$\n\n**3.** | \\multicolumn{4}{p{8cm}|}{La dérivée $f'$ de la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (2x - 1)\\e^{-x}$ est :}\n**a.** $2x\\e^{-x}$**b.** $- 2\\e^{-x}$**c.** $(- 2x + 3)\\e^{- x}$**d.** $2\\e^{-x} + (2x - 1)\\e^{-x}$\n\n**4.** | Pour tout réel $x$, on a $\\sin(\\pi + x) =$**a.** $-\\sin (x)$**b.** $\\cos (x)$**c.** $ \\sin (x)$**d.** $-\\cos (x)$\n\n[Figure]\n\\multicolumn{2}{p{5cm}|}{\nSoit $f$ une fonction définie et dérivable sur $\\mathbb{R}$ dont la courbe représentative est donnée ci-contre.\nLa tangente à la courbe au point A est la droite $T$.} | \n\n[Figure]\n**a.** $f'(0) = 3$**b.** $f'(0) =\\dfrac{1}{5}$ | **c.** $f'(0) = 5$**d.**\n$f'(0) = - 5$\n\n**Solutions**\n\n**1. c.**\n\n$\\e^{3x}\\left (\\e^{x}+\\e^{-x}\\right ) = \\e^{4x}+\\e^{2x}$\n\n**2. c.**\n\n$\\overrightarrow{u}\\cdot\\overrightarrow{v} = -4\\times 5 + 2\\times 10 = -20+20=0$ donc $\\vect u \\perp \\vect v$\n\n**3. c.**\n\n$f(x) = (2x - 1)\\e^{-x}$ donc $f'(x)= 2\\times \\e^{-x} + (2x-1) \\times (-1)\\e^{-x} = (2 - 2x +1)\\e^{-x} = (-2x+3)\\e^{-x}$\n\n**4. a.**\n\nLes points correspondant à $x$ et $\\pi+x$ sur le cercle trigonométrique sont diamétralement opposés  donc $\\sin(\\pi+x) = - \\sin(x)$.\n\n**5. d.**\n\n$f'(0)$ est le coefficient directeur de la tangente $T$ qui passe par les points de coordonnées $(0 , 3)$ et $(1 , -2)$; donc $f'(0) = \\dfrac{-2-3}{1-0}=-5$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex2",
    "title": "Amérique du Nord 2021 (Juin) — Exercice 2",
    "year": 2021,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Amérique du Nord 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex2-u1",
        "exerciseId": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "La population d'une ville A augmente chaque année de 2\\,\\%.\n\nLa ville A avait 4600 habitants en 2010.\n\nLa population d'une ville B augmente de 110 habitants par année.\n\nLa ville B avait 5100 habitants en 2010.\n\nPour tout entier $n$, on note $u_n$ le nombre d'habitants de la ville A et $v_n$ le nombre d'habitants de la ville B à la fin de l'année $2010 + n$.\n\n• Calculer le nombre d'habitants de la ville A et le nombre d'habitants de la ville B à la fin de l'année 2011\n\n• Quelle est la nature des suites $\\left(u_n\\right)$ et $\\left(v_n\\right)$ ?\n\n• Donner l'expression de $u_n$ en fonction de $n$, pour tout entier naturel $n$ et calculer le nombre d'habitants de la ville A en 2020.\n\n• Donner l'expression de $v_n$ en fonction de $n$, pour tout entier naturel $n$ et calculer le nombre d'habitants de la ville B en 2020.\n\n• Reproduire et compléter sur la copie l'algorithme ci-dessous qui permet de déterminer au bout de combien d'années la population de la ville A dépasse celle de la ville B.\n\ndef année () :\n\n  $u =4600$\n\n  $v =5100$\n\n  $n = 0$\n\n  while ...\n\n  $u = \\ldots$\n\n  $v = \\ldots$\n\n  $n = \\ldots$\n\n  return $n$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "La population d'une ville A augmente chaque année de 2\\,\\%.\nLa ville A avait 4600 habitants en 2010.\nLa population d'une ville B augmente de 110 habitants par année.\nLa ville B avait 5100 habitants en 2010.\n\nPour tout entier $n$, on note $u_n$ le nombre d'habitants de la ville A et $v_n$ le nombre d'habitants de la ville B à la fin de l'année $2010 + n$.\n\n• \n\n• Le nombre d'habitants de la ville A est:\n[5pt]\n$u_1=u_0 + u_0\\times \\dfrac{2}{100}= 4600 + 4600\\times \\dfrac{2}{100}=  4692$.\n\n• Le nombre d'habitants de la ville B est: $v_1=v_0+110 = 5100+110 = 5210$.\n\\\n\n• \n\n• Ajouter $2\\,\\%$, c'est multiplier par $1+\\dfrac{2}{100}=1,02$; donc la suite $(u_n)$ est géométrique de raison $q=1,02$ et de premier terme $u_0=4600$.\n\n• On passe de $v_n$ à $v_{n+1}$ en ajoutant $110$, donc la suite $(v_n)$ est arithmétique de raison $r=110$ et de premier terme $v_0=5100$.\n\\\n\n• La suite $(u_n)$ est géométrique de raison $q=1,02$ et de premier terme $u_0=4600$ donc, pour tout entier naturel $n$, on a: $u_n=u_0\\times q^n = 4600\\times 1,02^n$.\n\nLe nombre d'habitants dans la ville A en 2020 est: $u_{10}=4600\\times 1,02^{10}\\approx 5607$.\n\n• La suite $(v_n)$ est arithmétique de raison $r=110$ et de premier terme $v_0=5100$ donc pour tout entier naturel $n$, on a:\n$u_n=u_0 + n\\times r = 5100 + 110n$.\n\nLe nombre d'habitants dans la ville B en 2020 est: $v_{10}= 5100+110\\times 10 = 6200$.\n\n• On complète l'algorithme ci-dessous qui permet de déterminer au bout de combien d'années la population de la ville A dépasse celle de la ville B.\n\ndef année () :\n\n  $u =4600$\n\n  $v =5100$\n\n  $n = 0$\n\n  while $u \\leqslant v$\n\n  $u = u \\times 1,02$\n\n  $u = v + 110$\n\n  $n = n+1$\n\n  return $n$\n"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex3",
    "title": "Amérique du Nord 2021 (Juin) — Exercice 3",
    "year": 2021,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Amérique du Nord 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex3-u1",
        "exerciseId": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Soit $h$ la fonction définie sur [0 ; 26] par\n\n\\[h(x) = - x^3 + 30x^2 - 108x - 490.\\]\n\n• Soit $h'$ la fonction dérivée de $h$.\n\nExprimer $h'(x)$ en fonction de $x$.\n\n• On note $\\mathcal{C}$ la courbe représentative  de $h$ et $\\mathcal{C}'$ celle de $h'$.\n\n• Identifier $\\mathcal{C}$ et $\\mathcal{C}'$ sur le graphique orthogonal ci-dessous parmi les trois courbes $\\mathcal{C}_1$,  $\\mathcal{C}_2$ et $\\mathcal{C}_3$ proposées.\n\n• Justifier le choix  pour $\\mathcal{C}'$.\n\n[Figure]\n\n• Soit $(T)$ la tangente à $\\mathcal{C}$ au  point A d'abscisse $0$. Déterminer son équation réduite.\n\n• Étudier le signe de $h'(x)$ puis dresser le tableau de variation de la fonction $h$ sur [0 ; 26].",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Soit $h$ la fonction définie sur [0 ; 26] par\n$h(x) = - x^3 + 30x^2 - 108x - 490.$\n\n• $h'(x) = -3 x^2 +30 \\times 2x - 108 = -3x^2 +60 x - 108$\n\n• On note $\\mathcal{C}$ la courbe représentative  de $h$ et $\\mathcal{C}'$ celle de $h'$.\n\n• La courbe $\\mathcal C$ représentant la fonction $h$ est la courbe $\\mathcal{C}_2$.\n\nLa courbe $\\mathcal{C}'$ représentant la fonction $h'$ est la courbe $\\mathcal{C}_1$.\n\n• $h(0)=-490$ donc la courbe $\\mathcal{C}_2$ représente la fonction $h$; on peut donc voir que la fonction $h$ est décroissante, puis croissante, puis décroissante. La fonction dérivée $h'$ sera donc négative, puis positive, puis négative. Elle est donc représentée par la courbe $\\mathcal{C}_1$.\n\n[Figure]\n\n• Soit $(T)$ la tangente à $\\mathcal{C}$ au  point A d'abscisse $0$.\n\nLa droite $(T)$ a pour équation réduite: $y= h'(0)\\left(x-0\\right) + h(0)$.\n\n$h(0)= -490$ et $h'(0) = -108$\n\nLa droite $(T)$ a donc pour équation réduite: $y= -108x - 490$.\n\n• $h'(x) = -3x^2+60x-108$ est un polynôme de degré 2 dont le discriminant est\n\n$\\Delta = b^2-4ac = 60^2 - 4\\times (-3)\\times (-108) = 2304=48^2$\n\nCe polynôme admet donc deux racines:\n\n$x'=\\dfrac{-b+\\sqrt{\\Delta}}{2a} = \\dfrac{-60+48}{-6}=2$ et\n$x''=\\dfrac{-b-\\sqrt{\\Delta}}{2a} = \\dfrac{-60-48}{-6}=18$\n\nOn en déduit le signe de $h'(x)$ puis le sens de variation de $h$.\n\n$h(0)=-490$, $h(2)=-594$, $h(18)=1454$ et $h(26)=-594$\n\n\\def\\esp{}\n\\def\\hauteur{20pt}\n c|} x | 0 | \\esp | 2 | \\esp | 18 | \\esp | 26 h'(x) | | \\pmb{-} | \\vline0 | \\pmb{+} | \\vline0 | \\pmb{-} | | \\Rnode{max1}{-490} | | | | \\Rnode{max2}{1454} | | h(x) | | | | | | | | | | \\Rnode{min1}{-594} | | | | \\Rnode{min2}{-594}    "
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex4",
    "title": "Amérique du Nord 2021 (Juin) — Exercice 4",
    "year": 2021,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Amérique du Nord 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Amérique du Nord 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex4-u1",
        "exerciseId": "premiere_gen-2021-e3c-2021-amerique-nord-dv-3-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Une entreprise qui fabrique des aiguilles dispose de deux sites de production, le site A et le site B.\n\nLe site A produit les trois-quarts des aiguilles, le site B l'autre quart.\n\nCertaines aiguilles peuvent présenter un défaut. Une étude de contrôle de qualité a révélé que :\n\n• 2\\,\\% des aiguilles du site A sont défectueuses ;\n\n• 4\\,\\% des aiguilles du site B sont défectueuses.\n\nLes aiguilles provenant des deux sites sont mélangées et vendues ensemble par lots.\n\nOn choisit une aiguille au hasard dans un lot et on considère les évènements suivants:\n\n• $A$ : l'aiguille provient du site A ;\n\n• $B$ : l'aiguille provient du site B ;\n\n• $D$ : l'aiguille présente un défaut.\n\nL'évènement contraire de $D$ est noté $\\overline{D}$.\n\n• D'après les données de l'énoncé, donner la valeur de la\nprobabilité de l'évènement $A$ que l'on notera $P(A)$.\n\n• Recopier et compléter sur la copie l'arbre de probabilités ci-\ndessous en indiquant les probabilités sur les branches.\n\n• Quelle est la probabilité que l'aiguille ait un défaut et provienne du site A ?\n\n• Montrer que $P(D) =0,025AD\\overline{D}\\overline{A}D\\overline{D}$}",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "Une entreprise qui fabrique des aiguilles dispose de deux sites de production, le site A et le site B.\nLe site A produit les trois-quarts des aiguilles, le site B l'autre quart.\n\nCertaines aiguilles peuvent présenter un défaut. Une étude de contrôle de qualité a révélé que :\n\n• 2\\,\\% des aiguilles du site A sont défectueuses ;\n\n• 4\\,\\% des aiguilles du site B sont défectueuses.\n\nLes aiguilles provenant des deux sites sont mélangées et vendues ensemble par lots.\n\nOn choisit une aiguille au hasard dans un lot et on considère les évènements suivants:\n\n• $A$ : l'aiguille provient du site A ;\n\n• $B$ : l'aiguille provient du site B ;\n\n• $D$ : l'aiguille présente un défaut.\n\nL'évènement contraire de $D$ est noté $\\overline{D}$.\n\n• Le site A produit les trois-quarts des aiguilles donc $P(A)=0,75A$}\\naput{$0,75D$}\\naput{$0,02\\overline{D}$}\\nbput{$0,98\\overline{A}$}\\nbput{$0,25D$}\\naput{$0,04\\overline{D}$}\\nbput{$0,96$}\n\n• La probabilité que l'aiguille ait un défaut et provienne du site A est:\n\n$P(A\\cap D) = 0,75\\times 0,02 = 0,015$.\n\n• D'après la formule des probabilités totales:\n\n $P(D) = P(A \\cap D) + P\\left(\\overline{A}\\cap D\\right) = 0,75\\times 0,02 + 0,25\\times 0,04 =0,025$.\n\n• Après inspection, l'aiguille choisie se révèle défectueuse.\n\nLa probabilité qu'elle ait été produite sur le site A est:\n\n$P_D(A)=\\dfrac{P(A\\cap D)}{P(D)} = \\dfrac{0,015}{0,025} = 0,6$."
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte. Les questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point\n\n**Question 1**\n\n{La courbe ci-contre $\\mathcal{C}_f$ est la représentation graphique, dans un repère orthonormé, d’une fonction  $f$. Les droites $d$ et $d'$ sont respectivement les tangentes à la courbe  $\\mathcal{C}_f$ aux points d’abscisses 1 et 2.\n\nLes équations réduites de $d$ et $d'$  sont respectivement : $d : y = 2x - 2$ et $d' : y = - x + 2$.}\n\n{\n\n[Figure]\n\nX}\n**a.  **$f'(1) = 0$**b.  **$f'(2) = 2$**c.  **$f'(2) = -1$**d.  **$f'(1) = -2$\n\n**Question 2**\n\nSoit $x \\in \\left[\\dfrac{\\pi}{2} ; \\dfrac{\\pi}{2}\\right]$ tel que $\\sin x = \\dfrac{1}{2}$.\n\nOn sait que sur ce quart de cercle le cosinus est négatif.\n\nComme $\\sin^2 x + \\cos^2 x = 1 \\iff \\dfrac{1}{4} + \\cos^2 x = 1 \\iff \\cos^2 x = 1 -  \\dfrac{1}{4} =  \\dfrac{3}{4} = \\left(\\dfrac{\\sqrt{3}}{2} \\right)^2$, on en déduit que $\\cos x = - \\dfrac{\\sqrt{3}}{2}$.\n\n**Question 3**\n\nOn a $\\overrightarrow{\\text{OA}} \\cdot \\overrightarrow{\\text{OB}} = \\overrightarrow{OH} \\cdot \\overrightarrow{OB} = 3 \\times 4 = 12$  ;\n\n$\\sin \\widehat{\\text{AOB}} = \\dfrac{\\sqrt{17}}{5}$\n\n**Question 4**\n\nSoit (0, I, J) un repère orthonormé du plan.\n\nSoit $d$ une droite dont une équation cartésienne est : $3x + 2y - 10 = 0$.\n\nUne équation cartésienne de la droite $d'$ perpendiculaire à la droite $d$ et passant par le point A de coordonnées (1 ; 2) est :\n\nX}\n**Proposition A **: $ 3x+2y- 7 = 0$**Proposition B **: $2x +3y - 8= 0 $\n\n**Proposition C **: $2x- 3y+4 = 0$ | **Proposition D **: $3x - 2y +1 = 0$\n\n**Question 5**\n\nSoit (O, I, J) un repère orthonormé du plan.\n\nSoit A et B deux points de coordonnées respectives (1 ; 2) et $(5 ; -2)$.\n\nUne équation cartésienne du cercle $C$ de diamètre [AB] est :\n\nX}\n**Proposition A **: $ x^2+y^2 - 8x- 2y + 7 = 0$**Proposition B **: $(x- 1)^2+(y - 2)^2 = 32$\n **Proposition C **: $x^2 + y^2 - 4x +2y - 5 = 0$ | **Proposition D **: $x^2+y^2 -6x + 1 = 0$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une balle en caoutchouc est lâchée sans vitesse initiale d'une hauteur de 2 mètres au-dessus du sol.\n\nLe choc n'étant pas parfaitement élastique, la balle rebondit jusqu'à une hauteur de\n1,60 mètre et continue à rebondir, en atteignant après chaque rebond une hauteur égale au\n$\\dfrac{4}{5}$ de la hauteur du rebond précédent.\n\nOn modélise les hauteurs atteintes par la balle par une suite $\\left(h_n\\right)$ où pour tout entier naturel $n$, $h_n$ est la hauteur, exprimée en mètres, atteinte par la balle au $n$-ième  rebond.On a alors $h_0 = 2$.\n\n• Donner $h_1$ et $h_2$.\n\n• Pour tout entier naturel $n$, exprimer $h_{n+1}$ en fonction de $h_n$.\n\n• En déduire la nature de la suite $\\left(h_n\\right)$. On précisera sa raison et son premier terme.\n\n• Déterminer le sens de variation de la suite $\\left(h_n\\right)$.\n\n• Déterminer le nombre minimal $N$ de rebonds à partir duquel la hauteur atteinte par la balle est inférieure à $20$cm. Expliquer la démarche employée.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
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
    "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un restaurant propose à sa carte deux types de dessert : un assortiment de macarons et une part de tarte tatin. Des études statistiques montrent que:\n\n• l'assortiment de macarons est choisi par 50\\,\\% des clients;\n\n• la part de tarte tatin, est choisie par 30\\,\\% des clients;\n\n• 20\\,\\% des clients ne prennent pas de dessert;\n\n• aucun client ne prend plusieurs desserts.\n\nLe restaurateur a remarqué que:\n\n• parmi les clients ayant pris un assortiment de macarons, 80\\,\\% prennent un café;\n\n• parmi les clients ayant pris une part de tarte tatin, 60\\,\\% prennent un café;\n\n• parmi les clients n'ayant pas pris de dessert, 90\\,\\% prennent un café.\n\nOn interroge au hasard un client de ce restaurant.\n\nOn note les évènements suivants:\n\n• $M$ : « Le client prend un assortiment de macarons  »{};\n\n• $T$ : « Le client prend une part de tarte tatin  »{} ;\n\n• $P$ :« Le client ne prend pas de dessert »{} ;\n\n• $C$ : « Le client prend un café »{} et $\\overline{C}$ l'évènement contraire de $C$.\n\n• En utilisant les données de l'énoncé, préciser la valeur de $P(T)$ probabilité de $T$ et celle de $P_T(C)$ probabilité de l'évènement $C$ sachant que $TMC\\overline{C}TC\\overline{C}PC\\overline{C}$} \n\n• Exprimer par une phrase ce que représente l'évènement $M \\cap C$ puis calculer $P(M \\cap C)$.\n\n• Montrer que $P(C) = 0,76$.\n\n• Quelle est la probabilité que le client prenne un assortiment de macarons sachant qu'il prend un café ? (On donnera le résultat arrondi au centième).",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premie-re-spe-61-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Une entreprise vend des smartphones d'un seul modèle « haut de gamme  ».\n\nLe service marketing modélise le nombre de smartphones modèle « haut de gamme »{}\nvendus par trimestre en fonction du prix de vente $x$ par la fonction $N$ définie par\n\n\\[N(x) = 100\\e^{-2x}\\,  \\text{où :}\\]\n\n• $x$ est le prix de vente en **milliers d'euros** d'un smartphone modèle « haut de gamme  ».\n\n Le prix du smartphone modèle « haut de gamme »{} est compris entre 400 € et 2000 € ; on a donc $x \\in [0,4 ; 2]$.\n\n• $N(x)$ est le nombre de smartphones modèle « haut de gamme »{} vendus trimestriellement en **millions d'unités**.\n\n• Si le service commercial fixe le prix de vente de ce smartphone modèle « haut de gamme »{} à 1000 €, quel sera le nombre de smartphones vendus trimestriellement ?\n\nOn arrondira le résultat à mille unités.\n\nLa recette trimestrielle $R(x)$ est obtenue en multipliant le nombre de smartphones modèle « haut de gamme »{} vendus par le prix de vente.\n\nOn obtient $R(x) = x \\times  N(x)$ en **milliards d'euros**.\n\nLe coût de production en milliards d'euros en fonction du nombre de smartphones modèle « haut de gamme »{} fabriqués est modélisé par la fonction $C$ définie par $C(x) = 0,4 \\times N(x)$ où $x$ est le prix de vente en **milliers d'euros**.\n\nLe bénéfice est obtenu en calculant la différence entre la recette et le coût de production.\n\n• Vérifier que le bénéfice trimestriel peut être estimé à $8,120$ milliards d'euros pour un prix de vente 1000 €.\n\n• Montrer que le bénéfice trimestriel s'exprime en milliards d'euros en fonction du prix de vente $x$ en milliers d'euros par : $B(x) = (100x - 40) \\e^{-2x}.$\n\n• On admet que pour tout réel $x \\in  [0,4 ; 2],  B'(x) = (180 - 200x )\\e^{-2x}$.\n\n Étudier les variations de la fonction $B$ sur l'intervalle [0,4 ; 2].\n\n• À quel prix faut-il vendre ces smartphones pour assurer un bénéfice maximal ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_exponentielle_1g",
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
    "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-10-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte. Les cinq questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie. Aucune justification n'est demandée.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nLors d'une même expérience aléatoire, deux évènements $A$ et $B$ vérifient:\n\n\\[P(A) = 0,4\\quad ;\\quad P(B) = 0,6\\quad ;\\quad  P\\left( A \\cap \\overline{B}\\right )= 0,3\\]\n\nAlors:\n\n**a.  **$P(A \\cap B)= 0,1$**b.  **$P(A \\cap B)= 0,24$**c.  **$P(A \\cup B)=1$**d.  **$P(A \\cup B)= 0,7$\n\n**Question 2**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x^2 - 3x + 4$. L'abscisse du minimum de $f$ est :\n\n**a.  **$-\\dfrac{3}{2}$**b.  **$\\dfrac{2}{3}$**c.  **$\\dfrac{3}{2}$**d.  **$1$\n\n**Question 3**\n\nSoit $\\left(u_n\\right)$ une suite arithmétique telle que $u_5 = 26$ et $u_9 = 8$. La raison de $\\left(u_n\\right)$ vaut :\n\n**a.  **$- 18$**b.  **$\\dfrac{8}{26}$**c.  **$4,5$**d.  **$- 4,5$\n\n**Question 4**\n\nOn considère l'algorithme suivant, écrit en langage usuel:\n\n`Suite(N)`\n\n  `A \\gets 10`\n\n  `Pour k de 1 à N`\n\n  `A \\gets 2*A-4`\n\n  `Fin Pour`\n\n  `Renvoyer A`\n\nPour la valeur $N = 4$ le résultat affiché sera:\n\n**a.  **$4$**b.  **$100$**c.  **$52$**d.  **$196$\n\n**Question 5**\n\nOn considère un rectangle ABCD tel que AB $= 3$ et AD $= 2$.\n\n[Figure]\n\nAlors le produit scalaire $\\overrightarrow{\\text{AC}} \\cdot \\overrightarrow{\\text{DB}}$ vaut:\n\n**a.  **$0$**b.  **$5$**c.  **$6$**d.  **$- 6$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-10-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un industriel souhaite fabriquer une boîte sans couvercle à partir d'une plaque de métal de\n$18$ cm de largeur et de $24$ cm de longueur. Pour cela, il enlève des carrés dont la longueur du côté mesure $x$ cm aux quatre coins de la pièce de métal et relève ensuite verticalement pour fermer les côtés.\n\n[Figure]\n\nLe volume de la boîte ainsi obtenue est une fonction définie sur l'intervalle [0 ; 9] notée\n$V(x)$.\n\n• Justifier que pour tout réel $x$ appartenant à [0 ; 9] : $V(x) = 4x^3 - 84x^2 + 432x$.\n\n• On note $V'$ la fonction dérivée de $V$ sur [0 ; 9].\n\nDonner l'expression de $V'(x)$ en fonction de $x$.\n\n• Dresser alors le tableau de variations de $V$ en détaillant la démarche.\n\n• Pour quelle(s) valeur(s) de $x$ la contenance de la boîte est-elle maximale ?\n\n• L'industriel peut-il construire ainsi une boîte dont la contenance est supérieure ou égale à $650$ cm$^3$ ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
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
    "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-10-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une angine peut être provoquée soit par une bactérie (angine bactérienne) soit par un virus (angine virale). On admet qu'un malade ne peut pas être à la fois porteur du virus et de la bactérie. L'angine est bactérienne dans 20\\,\\% des cas.\n\nPour déterminer si une angine est bactérienne, on dispose d'un test. Le résultat du test peut être positif ou négatif. Le test est conçu pour être positif lorsque l'angine est bactérienne mais il présente des risques d'erreur :\n\n$\\bullet$ si l'angine est bactérienne, le test est négatif dans 30\\,\\% des cas\n\n$\\bullet$ si l'angine est virale, le test est positif dans 10\\,\\% des cas\n\nOn choisit au hasard un malade atteint d'angine. On note:\n\n$\\bulletB$ l'évènement: « l'angine est bactérienne  »{} ;\n\n$\\bulletT$ l'évènement: « le test effectué sur le malade est positif  ».\n\nSi besoin, les résultats seront arrondis à $10^{-3}$ près.\n\n• Représenter la situation par un arbre pondéré.\n\n• Quelle est la probabilité que l'angine soit bactérienne et que le test soit positif ?\n\n• Montrer que la probabilité que le test soit positif est $0,22$.\n\n• Un malade est choisi au hasard parmi ceux dont le test est positif. Quelle est la\nprobabilité pour que son angine soit bactérienne?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-10-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-10-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Un service de vidéos à la demande réfléchit au lancement d'une nouvelle série mise en ligne chaque semaine et qui aurait comme sujet le quotidien de jeunes gens favorisés.\n\nLe nombre de visionnages estimé la première semaine est de 120000. Ce nombre augmenterait ensuite de 2\\,\\% chaque semaine.\n\nLes dirigeants souhaiteraient obtenir au moins 400000 visionnages par semaine.\n\nOn modélise cette situation par une suite $\\left(u_n\\right)$ où $u_n$ représente le nombre de visionnages $n$ semaines après le début de la diffusion. On a donc $u_0 = 120000$.\n\n• Calculer le nombre $u_1$ de visionnages une semaine après le début de la diffusion.\n\n• Justifier que pour tout entier naturel $n$ : $u_n = 120000 \\times  1,02^n$.\n\n• À partir de combien de semaines le nombre de visionnages hebdomadaire sera-t-il supérieur à 150000 ?\n\n• Voici un algorithme écrit en langage Python:\n\n`def seuil():`\n\n `u = 120000`\n\n `n = 0`\n\n `while u < 400000:`\n\n  `n = n+1`\n\n  `u = 1.02*u`\n\n `return n`\n\nDéterminer la valeur affichée par cet algorithme et interpréter le résultat précédent\ndans le contexte de l'exercice.\n\n• On pose pour tout entier naturel $n$ : $S_n = u_0 + \\ldots + u_n$. Montrer que l'on a :\n\n\\[S_n = 6000000 \\times \\left(1,02^{n+1} - 1\\right).\\]\n\nEn déduire le nombre total de visionnages au bout de $52$ semaines (arrondir à\nl'unité).",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-11-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\nUne urne contient $150$ jetons rouges et $50$ jetons bleus, tous indiscernables au toucher. 20\\,\\% des jetons rouges sont gagnants et 40\\,\\% des jetons bleus sont gagnants.\n\n Un joueur tire au hasard un jeton de l'urne.\n\n**Question 1**\n\nLa probabilité que le jeton soit rouge et gagnant est :\n\n**a.  **$0,2$**b.  **$0,45$**c.  **$0,15$**d.  **$0,95$\n\n**Question 2**\n\nLa probabilité que le jeton soit gagnant est :\n\n**a.  **$0,2$**b.  **$0,6$**c.  **$0,25$**d.  **$0,95$\n\n**Question 3**\n\nUn joueur tire successivement et avec remise deux jetons de l'urne. La probabilité\nqu'il tire deux jetons rouges est :\n\n**a.  **$0,5625$**b.  **$0,75$**c.  **$0,30$**d.  **$0,15$\n\nOn note $X$ la variable aléatoire qui représente le gain algébrique en euros d'un joueur.\n\n La loi de probabilité de $X$ est donnée par le tableau suivant:\n\nValeurs $a$ prises par $X$ | $-5$ $0$ $10$\n\n$P(X= a)$ | 0,6 | 0,15 | 0,25\n\n**Question 4**\n\nLa probabilité $P(X > 0)$ est égale à :\n\n**a.  **$0,15$**b.  **$0,6$**c.  **$10$**d.  **$0,25$\n\n**Question 5**\n\nLe gain algébrique moyen en euros que peut espérer un joueur est égale à :\n\n**a.  **$0$**b.  **$-0,5$**c.  **$\\dfrac{5}{3}$**d.  **$5$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-11-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Le plan est muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n\nOn considère les points : A$(-1 ; - 3)$, B(1 ; 2) et C(7 ; 1).\n\n• Le triangle ABC est-il isocèle en B ?\n\n• Déterminer la valeur arrondie au dixième de degré de l'angle $\\widehat{\\text{BAC}}$.\n\n• On considère le point H de coordonnées $(2,6 ; - 1,2)$.\n\nLe point H est-il le projeté orthogonal du point B sur la droite (AC) ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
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
    "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-11-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "En 2002, Camille a acheté une voiture, son prix était alors de 10500 €. La valeur de cette voiture a baissé de 14\\,\\% par an.\n\n• La valeur de cette voiture est modélisée par une suite. On note $P_n$ la valeur de la voiture en l'année $2002+ n$. On a donc $P_0 = 10500$.\n\n• Déterminer la nature de la suite $\\left(P_n\\right)$.\n\n• Quelle était la valeur de cette voiture en 2010 ?\n\n• Camille aimerait savoir à partir de quelle année la valeur de sa voiture est inférieure à 1500 €.\n\nPour l'aider, on réalise le programme Python incomplet ci- dessous.\n\n• Recopier et compléter sur votre copie les deux parties en pointillé du programme ci-dessous :\n\n`def algo( ) :`\n\n  `P= 10500`\n\n  `n = 2002`\n\n  `while P ... ...:`\n\n  `P= ... ....`\n\n  `n=n+1`\n\n  `return(n)`\n\n• Donner la valeur renvoyée par ce programme.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-11-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-11-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Une entreprise fabrique un engrais biologique. Chaque jour, le volume d'engrais fabriqué est compris entre $5$ m$^3$ et 60 m$^3$.\n\nLe coût moyen quotidien de production de cet engrais, exprimé en **centaines d'euros**, est modélisé par la fonction $f$ définie sur l'intervalle [5 ; 60] par:\n\n\\[f(x) = \\dfrac{x^2- 15x +400}{x}\\]\n\noù $x$ est le volume quotidien d'engrais fabriqué, exprimé en m$^3$.\n\n• Déterminer le coût moyen quotidien pour la production de $5$ m$^3$ d'engrais.\n\n• Quels volumes d'engrais faut-il fabriquer pour avoir un coût moyen de\nproduction égal à 4300 €($43$ centaines d'euros) ?\n\n• Pour quel volume d'engrais fabriqué le coût moyen de production est-il\nminimal?\n\nDéterminer ce coût moyen minimal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_second_degre_discriminant",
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
    "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-12-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Cet exercice est un questionnaire à choix multiple (QCM). Pour chaque question, une seule des quatre réponses proposées est exacte. Une bonne réponse rapporte un point. Une mauvaise réponse, une réponse multiple ou l'absence de réponse ne rapporte ni n'enlève aucun point.\n\nRelevez sur votre copie le numéro de la question ainsi que la lettre correspondant à la réponse choisie.Aucune justification n'est demandée.\n\n**Question 1**\n\nQuelle est la forme factorisée de $f(x) = 0,5(x - 2)^2 - 8$ ?\n\n**a.  **$0,5x^2 - 2x - 6$**b.  **$0,5(x + 10)(x - 6)$\n\n**c.  **$0,5(x - 6)(x + 2)$**d.  **$0,5(x - 10)(x + 6)$\n\n**Question 2**\n\n$\\left(u_n\\right)$ est une suite arithmétique de raison $r = 0,5$ telle que $u_{10} = -4$. Quelle est la valeur du terme $u_2$ ?\n\n**a.  **$8$**b.  **$0$**c.  **$- 10$**d.  **$- 8$\n\n**Question 3**\n\nSoit la fonction $f$ définie pour tout $x \\ne -2$ par : $f(x) = \\dfrac{2x - 1}{x+2}$.\n\nParmi les expressions  suivantes, laquelle définit la dérivée $f'$ de la fonction $f$ sur\n$\\mathbb{R}\\backslash \\{-2\\}$ ?\n\n**a.  **$f'(x) = - \\dfrac{5}{(x + 2)^2}$**b.  **$f'(x) =  \\dfrac{3}{(x + 2)^2}$**c.  **$f'(x) = \\dfrac{5}{(x + 2)^2}$**d.  **$f'(x) = 2$\n\n**Question 4**\n\nOn se place dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$. Laquelle de ces équations est une\néquation cartésienne de la droite $\\Delta$, de vecteur directeur $\\overrightarrow{u}$ $$\\begin{pmatrix}-1 \\\\ 2\\end{pmatrix}$$ et passant par le point\nA$(-1 ; 3)$ ?\n\n**a.  **$2x - y + 1 = 0$**b.  **$x + 2y + 1 = 0$**c.  **$-x + 2y- 7= 0$**d.  **$-2x - y + 1 = 0$\n\n**Question 5**\n\nOn se place dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$. Parmi ces propositions, quelle est l'équation cartésienne du cercle de centre A(2 ; 4) et de rayon 3 ?\n\n**a.  **$(x- 2)^2+(y- 4)^2 = 3$**b.  **$(x+2)^2 + (y+4)^2 = 9$\n\n**c.  **$x^2 + y^2 - 4x - 8y+ 11 = 0$**d.  **$x^2 + y^2 + 11 = 0$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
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
    "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-12-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Aujourd'hui les chardons (une plante vivace) ont envahi 300 m$^2$ des champs d'une région.\n Chaque semaine, la surface envahie augmente de 5\\,\\% par le développement des racines, auquel s'ajoutent 15 m$^2$ suite à la dissémination des graines.\n\nPour tout entier naturel $n$, on note $u_n$ la surface envahie par les chardons, en m$^2$, après $n$ semaines; on a donc $u_0 = 300$ m$^2$.\n\n• Calculer $u_1$ et $u_2$.\n\n• Montrer que la suite $\\left(u_n\\right)$ ainsi définie, n'est ni arithmétique ni géométrique.\n\nOn admet dans la suite de l'exercice que, pour tout entier naturel $n$,  $u_{n+1} = 1,05u_n + 15$.\n\n• On considère la suite $\\left(v_n\\right)$, définie pour tout entier naturel $n$, par: $v_n = u_n + 300$.\n• Calculer $v_0$, puis montrer que la suite $\\left(v_n\\right)$ est géométrique de raison $q = 1,05$.\n\n• Pour tout entier naturel $n$, exprimer $v_n$ en fonction de $n$, puis montrer que $u_n = 600 \\times 1,05^n - 300$.\n\n• Est-il correct d'affirmer que la surface envahie par les chardons aura doublé au bout de $8$ semaines ? Justifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-12-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans la figure ci-dessous, on a tracé $\\mathcal{C}_f$ la courbe représentative d'une fonction $f$  définie et dérivable sur $\\mathbb{R}$ ainsi que les tangentes à $\\mathcal{C}_f$ aux points d'abscisses $- 2$, $- 1$ et $0$.\n\n[Figure]\n\n• Recopier sur la copie en le complétant le tableau de valeurs ci-dessous.\n\n$x$-1$ | $$0$ | $f(x)$ \n\n$f'(x)$ | | \n\nOn admet que la fonction $f$ est définie sur $\\mathbb{R}$ par:\n\n\\[f(x) = x^3 +3x^2 +2x +1.\\]\n\n• Calculer $f'(x)$, pour tout réel $x$.\n\n• Résoudre dans $\\mathbb{R}$ l'équation: $f'(x) = 0$.\n\n• Dresser le tableau de variations de la fonction $f$.\n\n[Figure]\n\n• Le point S$(-4 ; -3)$ appartient-il à la tangente à la courbe représentative de $f$ au point d'abscisse $x = -2$ ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-12-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-12-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Une étude statistique menée lors des entraînements montre que, pour un tir au but, Karim marque avec une probabilité de $0,7$.\n\nKarim effectue une série de 3 tirs au but. Les deux issues possibles après chaque tir sont les évènements:\n\n• $M$: « Karim marque un but  »{} ;\n\n• $R$: « Karim rate le tir au but  ».\n\nOn admet que les tirs au but de Karim sont indépendants.\n\n• On note $X$ la variable aléatoire qui prend pour valeur le nombre total de buts marqués à l'issue de cette série de tirs par Karim.\n\n• Réaliser un arbre pondéré permettant de décrire toutes les issues possibles.\n\n• Déterminer la loi de probabilité de $X$.\n\n• Calculer l'espérance $E(X)$ de la variable aléatoire $X$.\n\n• On propose à un spectateur le jeu suivant: il mise $15$ € avant la série de tirs au but de Karim ; chaque but marqué par Karim lui rapporte $6$ €, et chaque but manqué par Karim ne lui rapporte rien.\n\nOn note $Y$ la variable aléatoire qui prend pour valeur le gain algébrique du spectateur, c'est- à-dire la différence entre le gain total obtenu et la mise engagée.\n\n• Exprimer $Y$ en fonction de $X$.\n\n• Calculer l'espérance $E(Y)$ de la variable aléatoire $Y$.\n\nInterpréter ce résultat dans le contexte de l'énoncé.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-13-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Cet exercice est un questionnaire à choix multiple (QCM) comportant cinq questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer la réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nSoit $a$,\\, $b$ et $c$ trois réels tels que $a \\ne 0$ et soit $g$ la fonction définie sur $\\mathbb{R}$ par:\n\n\\[g(x)= ax^2 + bx+ c.\\]\n\nSoit $\\Delta$ son discriminant.\n\nLa représentation graphique de la fonction $g$ dans un repère orthonormé est donnée ci-contre.\n\nAlors on peut affirmer que:\n\n**a.**  $a>0$ et $\\Delta > 0$\n\n**b.** $a > 0$ et $\\Delta < 0$\n\n**c.** $a<0$ et $\\Delta > 0$\n\n**d.** $a<0$ et $\\Delta < 0$}\n\n[Figure]\n\n**Question 2**\n\nOn considère la fonction $f$ dont la fonction dérivée est la fonction $g$ considérée dans la question 1.\n\nLe tableau des variations de $f$ est :\n\n**a.  **\n\n[Figure]\n\n**b.  **\n\n[Figure]\n\n**c.  **\n\n[Figure]\n\n**d.  **\n\n[Figure]\n\n**Question 3**\n\nOn considère à nouveau la fonction $f$ dont la fonction dérivée est la fonction $g$ considérée dans la question 1. On sait de plus que $f(3) = 7$.\n\nLa tangente à la courbe représentative de $f$ au point d'abscisse 3 a pour équation réduite:\n\n**a.  **$-2x + 3y + 11 = 0$**b.  **$3x - 2y - 9 = 0$**c.  **$x - 3y - 10 = 0$**d.  **$3x +2y +3 = 0$\n\n**Question 4**\n\nDans un repère orthonormé, on considère les points A$(5 ; -1)$, B(3 ; 2) et C$(1 ; -3)$.\n\nUne équation cartésienne de la droite perpendiculaire à (AB) et passant par C est :\n\n**a.  **$-2x + 3y + 11 = 0$**b.  **$3x - 2y - 9 = 0$**c.  **$x - 3y - 10 = 0$**d.  **$3x +2y +3 = 0$\n\nLe vecteur $\\overrightarrow{\\text{AB}}\\binom{-2}{3}$ est normal à tout vecteur directeur de la droite perpendiculaire. Une équation de cette droite est donc :\n\n$3x + 2y + c = 0$ et comme le couple (1 ; -3) vérifie cette équation on a $3 - 6 = c = 0 \\iff c  = 3$.\n\nOn a finalement $3x + 2y + 3 = 0$.\n\n**Question 5**\n\nDans un repère orthonormé, on considère les points A$(5 ; -1)$, B(3 ; 2) et C$(1 ; -3)$.\n\nUne mesure, arrondie au degré, de l'angle $\\widehat{\\text{ABC}}$, est:\n\n**a.  **11 | **b.  **25 | **c.  **55 | **d.  **88",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-13-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "En 2000, la production mondiale de plastique était de $187$ millions de tonnes. On suppose que depuis 2000, cette production augmente de 3,7\\,\\% chaque année.\n\nOn modélise la production mondiale de plastique, en millions de tonnes, produite en l'année $2000 + n$ par la suite de terme général $u_n$ où $n$ désigne le nombre d'année à partir de l'an 2000.\n\nAinsi, $u_0 = 187$.\n\n• Montrer que la suite $\\left(u_n\\right)$ est une suite géométrique dont on donnera la raison.\n\n• Pour tout $n \\in \\mathbb{N}$,exprimer $u_n$ en fonction de $n$.\n\n• Étudier le sens de variation de la suite $\\left(u_n\\right)$.\n\n• Selon cette estimation, calculer la production mondiale de plastique en 2019. Arrondir au million de tonnes.\n\n• Des études montrent que 20\\,\\% de la quantité totale de plastique se retrouve dans les océans, et que 70\\,\\% de ces déchets finissent par couler.\n\nMontrer que la quantité totale, arrondie au million de tonnes, de déchets flottants sur l'océan dus à la production de plastique de 2000 à 2019 compris est de $324$ millions de tonnes.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-13-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un cafetier propose à ses clients des cookies au chocolat ou aux noisettes en s'approvisionnant dans trois boulangeries. Un client prend un cookie au hasard.\n\nOn note:\n\n$C$ l'évènement « le cookie est au chocolat  »,\n\n$N$ l'évènement « le cookie est aux noisettes  »,\n\n$B_1$ l'évènement « le cookie provient de la boulangerie 1  »,\n\n$B_2$ l'évènement « le cookie provient de la boulangerie 2  »,\n\n$B_3$ l'évènement « le cookie provient de la boulangerie 3  ».\n\nOn suppose que :\n\n• la probabilité que le cookie provienne de la boulangerie 1 est de 0,49 ;\n\n• la probabilité que le cookie provienne de la boulangerie 2 est de 0,36 ;\n\n• $P_{B_2}(C) = 0,4$ où $P_{B_2}(C)$ est la probabilité conditionnelle de $C$ sachant $B_2$ ;\n\n• la probabilité que le cookie soit aux noisettes sachant qu'il provient de la troisième boulangerie est de $0,3$.\n\nL'arbre pondéré ci-dessous correspond à la situation et donne une information\nsupplémentaire : le nombre $0,6$ sur la branche de $B_1$ à $CB_1CNB_2CNB_3CN$}\n\n• Exprimer par une phrase l'information donnée par le nombre 0,6 sur la branche de $B_1$ à $C$.\n\n• Recopier et compléter sur la copie l'arbre pondéré ci-dessus.\n\n• Définir par une phrase l'évènement $B_1 \\cap C$ et calculer sa probabilité.\n\n• Montrer la probabilité $P(C)$ d'avoir un cookie au chocolat est égale à $0,543$.\n\n• Calculer la probabilité d'avoir un cookie provenant de la boulangerie 2 sachant qu'il est au chocolat. On donnera le résultat arrondi au millième.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-13-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-13-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "• Étudier le signe de la fonction $P$ définie sur $\\mathbb{R}$ par $P(x) = x^2 + 4x + 3$.\n\nOn considère la fonction $f$ définie sur l'intervalle $]- 2 ;  +\\infty[$ par\n\n\\[f(x) = \\dfrac{x^2 +x - 1}{x + 2}\\]\n\net on note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthogonal du plan. On admet que la fonction $f$ est dérivable sur l'intervalle $]- 2 ;  +\\infty[$.\n\n• Montrer que pour tout réel $x$ de l'intervalle $]- 2 ;  +\\infty[$,\n\n\\[f'(x) = \\dfrac{P(x)}{(x + 2 )^2}\\]\n\noù $f'$ est la fonction dérivée de $f$.\n\n• Étudier le signe de $f'(x)$ sur $]- 2 ;  +\\infty[$ et construire le tableau de variations de la fonction $f$ sur $]- 2 ;  +\\infty[$.\n\n• Donner le minimum de la fonction $f$ sur $]- 2 ;  +\\infty[$ et la valeur pour laquelle il est atteint (on donnera les valeurs exactes).\n\n• Déterminer le coefficient directeur de la tangente $T$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $2$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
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
    "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-14-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend $5$ questions indépendantes. Pour chacune d'elles, une seule des réponses proposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie. Aucune justification n'est demandée.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nL'inéquation $x^2 +x + 2 > 0$ :\n\n**a.  **n'a pas de solution | **b.  **a une seule solution | **c.  **a pour ensemble de solutions l'intervalle [1 ; 2] | **d.  **a pour solution l'ensemble des\n nombres réels\n\n**Question 2**\n\nSoient $\\overrightarrow{u}$ et $\\overrightarrow{v}$ deux vecteurs tels que $\\|\\overrightarrow{u}\\|= 3,\\,\\|\\overrightarrow{v}\\|= 2$ et $\\overrightarrow{u} \\cdot \\overrightarrow{v} = - 1$ alors $\\|\\overrightarrow{u} + \\overrightarrow{v}\\|^2$ est égal à:\n\n**a.  **11 | **b.  **13 | **c.  **15 | **d.  **25\n\n**Question 3**\n\nSoient $A$ et $B$ deux évènements d'un univers tels que $P_A(B) = 0,2$ et $P(A) = 0,5$.\n\n Alors la probabilité $P(A \\cap B)$ est égale à :\n\n**a.  **0,4 | **b.  **0,1 | **c.  **0,25 | **d.  **0,7\n\n**Question 4**\n\nSoit $\\left(u_n\\right)$ une suite arithmétique de terme initial $u_0 = 2$ et de raison $3$.\n\nLa somme S définie par $S = u_0 + u_1 +\\ldots + u_{12}$ est égale à :\n\n**a.  **45 | **b.  **222 | **c.  **260 | **d.  **301\n\n**Question 5**\n\nSoit $f$ la fonction définie sur l'ensemble des nombres réels par $f(x) = (2x - 5)^3$.\n\nUne expression de la dérivée de $f$ est :\n\n**a.  **$3(2x- 5)^2$**b.  **$6(2x- 5)^2$**c.  **$2(2x- 5)^2$**d.  **$2^3$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-14-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "La courbe ci-dessous représente dans un repère du plan une fonction $f$ définie et dérivable sur l'ensemble des nombres réels.\n\nLes points G$(-2 ; 5)$ et H $(0 ; 1)$ appartiennent à la courbe représentative de la fonction $f$ et les tangentes à la courbe aux points G et H sont horizontales.\n\n[Figure]\n\n• Déterminer $f(0),\\, f(-2), f'(0)$ et $f'( -2)$.\n\n• On admet que pour tout réel $x$\\,, $f(x)$ peut s'écrire sous la forme :\n\n\\[f(x) = ax^3 +bx^2 +cx +d,\\]\n\noù   $a,\\, b,\\, c$   et  $d$  désignent des nombres réels\n\n• Donner une expression de $f'(x)$.\n\n• Déterminer les valeurs des réels $c$ et $d$.\n\n• Déterminer deux équations que vérifient les réels $a$ et $b$.\n\n• En déduire que $f(x) = x^3 + 3x^2 + 1$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-14-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans une usine, un four cuit des céramiques à la température de 1000 \\degres C.\nÀ la fin de la cuisson, on éteint le four et commence alors la phase de refroidissement. Pour un nombre entier naturel $n$,on note $T_n$ la température en degré Celsius du four au bout de $n$ heures écoulées à partir de l'instant où il a été éteint.\n\nOn a donc $T_0 = 1000$.\n\nLa température $T_n$ est calculée grâce à l'algorithme suivant :\n\n$T \\gets 1000$\n\nPour $i$ allant de 1 à $nT \\gets  0,82\\times T + 3,6$\n\nFin pour\n\n• Quelle est la température du four après une heure de refroidissement ?\n\n• Exprimer $T_{n+1}$ en fonction de $T_n$ ;\n\n• Déterminer la température du four arrondie à l'unité après 4 heures de refroidissement.\n\n• La porte du four peut être ouverte sans risque pour les céramiques dès que sa\ntempérature est inférieure à 70 \\degres C. Afin de déterminer le nombre d'heures au bout duquel le four peut être ouvert sans risque, on définit une fonction « froid  »{} en langage Python.\n\n1 | `def froid() :  `\n\n2 | `T= 1000`\n\n3 | `n=0 `\n\n4 | `while ...`\n\n5 | `T= ...`\n\n6 | `n=n+1`\n\n7 | `return n`\n\nRecopier et compléter les instructions 4 et 5.\n\n• Déterminer le nombre d'heures au bout duquel le four peut être ouvert sans risque pour les céramiques.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-14-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-14-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Le plan est rapporté à un repère orthonormé.\n\nOn considère les points A$(-3 ; 1)$, B$(3 ; 5)$ et C$(7 ; 1)$ dans ce repère.\n\nLe but de cet exercice est de déterminer les coordonnées du centre du cercle circonscrit au triangle ABC et le rayon de ce cercle.\n\nOn rappelle que le cercle circonscrit à un triangle est le cercle passant par les trois sommets de ce triangle.\n\n• Placer les points A, B et C dans le plan puis construire le cercle circonscrit au triangle ABC.\n\n• Vérifier que la droite $\\Delta$ d'équation $3x + 2y - 6 = 0$ est la médiatrice du segment [AB].\n\n• Déterminer les coordonnées du point B$'$, milieu du segment [AC].\n\n• Déterminer les coordonnées du point I, centre du cercle circonscrit au triangle ABC.\n\n• Calculer une valeur exacte du rayon du cercle circonscrit au triangle ABC.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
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
    "id": "premiere_gen-2020-premiere-spe-15-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-15-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-15-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  (5 points)**\n\nCe QCM comprend $5$ questions.\n\n*Pour chacune des questions, une seule des quatre réponses proposées est correcte.*\n\n*Les questions sont indépendantes.*\n\n*Pour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.*\n\n*Aucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.*\n\n*Chaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point.*\n\n **Question 1 :**\n\n On considère la suite $\\left(u_n\\right)$ définie par $u_0=  100$ et pour tout entier naturel $n$, $u_{n+1}=u_n-\\frac{13}{100}u_n$.\n\nQuelle est la nature de la suite $\\left(u_n\\right)$ ?\n\n**A.  ** géométrique de raison 1\n\n**B.  ** arithmétique de raison $-\\dfrac{13}{100}$\n\n**C.  ** géométrique de raison 1 et arithmétique de raison $-\\dfrac{13}{100}$\n\n**D.  ** géométrique de raison $0,87$\n\n **Question 2 :**\n\nOn considère la variable aléatoire $X$ qui prend les valeurs $x_i$ pour $i$ entier naturel allant de 1 à 5.\n\nLa loi de probabilité incomplète de la variable aléatoire $X$ est donnée ci-dessous :\n\n$X = x_i$ $- 6$ $- 3$0 3$x_5P\\left(X = x_i\\right)$0,2 | 0,1 | 0,2 | 0,4 | 0,1\n\nL’espérance de la variable aléatoire $X$ est égale à $0,7$.\n\nQuelle est la valeur $x_5$ prise par la variable aléatoire $X$ ?\n\n**A.  ** $6$**B.  ** 1 **C.  **$10$  **D.  ** $100$.\n\n **Question 3 :**\n\n Soit $f$ la fonction dérivable définie sur $\\left]-\\dfrac{7}{3} ; +\\infty\\right[$ par $f(x)= \\dfrac{2x+3}{3x+7}$ et $f'$ sa fonction dérivée.\n\n**A.  ** $f'(x)=\\dfrac{2}{3}$**B.  ** $f'(x) =\\dfrac{23}{(3x+7)^2}$ **C.  **$f'(x)=\\dfrac{5}{(3x+7)^2}$  **D.  ** $f'(x)=\\dfrac{5}{3x+7}$.\n\n **Question 4 :**\n\nDe 2017 à 2018, le prix d’un article a augmenté de 10\\,\\%. En 2019, ce même article a retrouvé son prix de 2018. Quelle a été l’évolution du prix entre 2018 et 2019 ?\n\n**A.  ** une baisse de 10\\,\\%\n\n**B.  ** une baisse de plus de 10\\,\\%\n\n**C.  ** on ne peut pas savoir\n\n**D.  ** une baisse de moins de 10\\,\\%.\n\n**Question 5 :**\n\nSoit $\\left(u_n\\right)$ la suite définie par $u_0 = 4$ et pour tout entier naturel $n$ par $u_{n+1} = 3u_n - 5$.\n\nOn souhaite qu'à la fin de l'exécution de l'algorithme, la valeur contenue dans la variable $u$ soit celle de $u_5$. Quel algorithme doit-on choisir ?\n\n**A.  **\n$u=4n=0$\n\nFor $k$ in range (5) :\n\n$u=3*n-5n=n+1$\n} | \n**B.  ** $u=4n=0$\n\n For $k$ in range (5) :\n\n$u_{n+1}=3*u_n-5n=n+1$\n**C.  **$u=4$\n\nFor $k$ in range (5) :\n\n$u=3*u-5$\n} | \n**D.  **$u=4n=0$\n\nWhile $\\leqslant$ 5 :\n\n$u=3*u-5n=n+1$\n\n **Exercice 2  (5 points)**\n\nUn restaurant propose à sa carte deux desserts différents :\n\n• le premier dessert est un assortiment de macarons, et est choisi par 40\\,\\% des clients,\n\n• le second dessert est une part de tarte, et est choisie par 30 \\,\\% des clients.\n\nLes autres clients ne prennent pas de dessert. Aucun client ne prend plusieurs desserts.\n\nLe restaurateur a remarqué\nque parmi les clients ayant pris comme dessert un assortiment de macarons, 70\\,\\% prennent un café,\nque parmi les clients ayant pris comme dessert une part de tarte 40\\,\\% prennent un café et,\nque parmi les clients n’ayant pas pris de dessert 90\\,\\% prennent un café.\n\nOn interroge au hasard un client de ce restaurant. On note :\n\n• [*] $M$ l’évènement : « Le client prend un assortiment de macarons. »\n\n• [*] $T$ l’évènement : « Le client prend une part de tarte. »\n\n• [*] $N$ l’évènement : « Le client ne prend pas de dessert. »\n\n• [*]$C$ l’évènement : « Le client prend un café. »\n\n• Construire un arbre de probabilités décrivant la situation.\n\n• Calculer $P(T\\cap C)$  puis $P(C)$.\n\n• On rencontre un client ayant pris un café. Quelle est la probabilité qu’il ait pris une part de tarte ? On donnera le résultat sous forme d’une fraction irréductible.\n\n **Exercice 3  (5 points)**\n\nOn appelle orthocentre d’un triangle le point de concours de ses trois hauteurs.\n\nDans le plan muni d’un repère orthonormé, on considère les points A$(-4 ; 10)$, B(8 ; 16) , C$(8 ; -2)$, H(2 ; 10) et K(5 ; 7). (Voir figure ci-dessous)\n\n[Figure]\n\n• Montrer que $\\vvt{AB}\\cdot\\vvt{HC}=0$ et que $\\vvt{AC}\\cdot\\vvt{HB}= 0$.\n\n• Que représente le point H pour le triangle ABC ?\n\n• Montrer que K est le centre du cercle passant par les sommets du triangle ABC .\n\n• On admet que G, le centre de gravité du triangle ABC, est le point qui vérifie\n$\\vvt{AG} =\\dfrac{2}{3}\\vvt{AM}$ où M est le milieu du segment [BC]. Déterminer les coordonnées de G.\n\n• Montrer que les points G, H et K sont alignés.\n\n**Exercice 4  (5 points)**\n\nUne entreprise produit du tissu.\n\nLe coût total de production (en €) de l'entreprise est modélisé par la fonction\n\n\\[C(x)= 15x^3 - 120x^2 + 500x + 750\\]\n\noù $x$ est la longueur de tissu fabriqué exprimée en kilomètre, $x$ étant compris entre 0 et 10.\n\nChaque kilomètre de tissu est vendu $680$ €.\n\nOn note $B(x)$ le résultat de l'entreprise, c’est-à-dire la différence entre la recette et le coût de production, pour la vente de $x$ kilomètres de tissu.\n\n• Quel est le résultat de l’entreprise pour la vente de 3 kilomètres de tissu ?\n\n• Montrer que : $B(x)=-15x^3+120x^2+180x-750$.\n\n• Donner une expression de $B'(x)$, où $B'$ est la fonction dérivée de la fonction $B$.\n\n• Dresser le tableau de signes de $B'(x)$ sur $[0 ; 10]$ puis le tableau de variations de la fonction $B$.\n\n• Combien de kilomètres de tissu l’entreprise doit-elle produire afin d’obtenir un résultat maximal ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-16-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-16-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-16-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\n*Ce QCM comprend 5 questions.*\n\n*Pour chacune des questions, une seule des quatre réponses proposées est correcte.*\n\n*Les questions sont indépendantes.*\n\n*Pour chaque question, indiquer le numéro de la question et recopier sur la copie la\nlettre correspondante à la réponse choisie.*\n\n*Aucune justification n’est demandée mais il peut être nécessaire d’effectuer des\nrecherches au brouillon pour aider à déterminer votre réponse.*\n\n*Chaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question\nsans réponse n’apporte ni ne retire de point.*\n\n**Question 1**\n\nEFG est un triangle tel que EF = 8, FG = 5 et $\\widehat{\\text{EFG}} = \\dfrac{3\\pi}{4}$.\n\nAlors $\\vv{\\text{FE}}\\cdot \\vv{\\text{FG}}$ est égal à :\n\n**a.  ** $20\\sqrt{2}$**b.  ** $-20\\sqrt{2}$**c.  **$20\\sqrt{3}$**d.  **  $-20\\sqrt{3}$.\n\n**Question 2**\n\nDans un repère orthonormé, on a tracé la courbe représentative d’une fonction $f$ et\nsa tangente au point A d’abscisse 0.\n\n[Figure]\n\nOn note $f'$ la dérivée de la fonction $f$. On a :\n\n**a.  ** $f'(0) = 2$**b.  ** $f'(0) = -1$**c.  **$f'(2) = -1$**d.  ** $f'(-2) = 0$.\n\n**Question 3**\n\nOn se place dans un repère orthonormé. Une équation du cercle de centre B$(2 ; 3)$\net de rayon 4 est :\n\n**a.  ** $(x + 2)^2 + (y + 3)^2 = 4$**c.  ** $(x -2)^2 + (y - 3)^2 = 16$\n\n**b.  **$(x- 2)^2 + (y - 3)^2 = 4$**d.  ** $(x + 2)^2 + (y + 3)^2 = 16$.\n\n**Question 4**\n\nOn se place dans un repère orthonormé du plan. On a tracé ci-dessous la courbe\nreprésentative d’une fonction $f$ définie sur $\\mathbb{R}$.\n\n[Figure]\n\nL’équation $f(x) = -3$ a pour solution(s) :\n\n**a.  ** $3$**b.  ** $0$**c.  **$-3$**d.  ** $0$ et $1$.\n\n**Question 5**\n\nUn vecteur normal à la droite d’équation cartésienne $-3x -2y + 5 = 0$ est :\n\n**a.  ** $ \\vv{n}\\ \\dbinom{2}{-3}$**b.  ** $\\vv{n}\\ \\dbinom{3}{-2}$**c.  **$\\vv{n}\\ \\dbinom{-3}{2} $**d.  ** $\\vv{n}\\ \\dbinom{3}{2}$.\n\n**Exercice 2  5 points**\n\n**Partie A**\n\nOn considère la fonction polynôme du second degré $P$ définie sur $ \\mathbb{R} $ par :\n\n\\[P(x)=x^2-7x+6\\]\n\n• Résoudre l’équation $P(x)= 0$.\n\n• Étudier le signe de $P$ sur $\\mathbb{R}$.\n\n**Partie B**\n\nOn considère la fonction polynôme du troisième degré $f$ définie sur $\\mathbb{R}$ par :\n\\[f(x) = 2x^3 -21x^2 + 36x\\]\n\n• Calculer la dérivée $f'$ de $f$ et vérifier que $f'(x) = 6P(x)$\n\n• Étudier les variations de la fonction $f$.\n\n• On se place dans un repère du plan. Déterminer une équation de la tangente\nT à la courbe représentative de $f$ au point B d’abscisse 3.\n\n**Exercice 3  5 points**\n\nUne chaîne de salons de coiffure propose à ses 5000 clients qui viennent pour une\ncoupe deux prestations supplémentaires cumulables :\n\n• une coloration naturelle à base de plantes appelée « couleur-soin  »,\n\n• des mèches blondes pour donner du relief à la chevelure, appelées « effet\ncoup de soleil  ».\n\nIl apparaît que 2000 clients demandent une « couleur-soin  ». Parmi ceux qui ne\nveulent pas de « couleur soin  », $900$ demandent un « effet coup de soleil  ». Par\nailleurs, $650$ clients demandent une « couleur soin  » et un « effet coup de soleil  ».\n\nOn notera $C$ l’évènement « le client souhaite une « couleur-soin  ».\n\nOn notera $E$ l’évènement « le client souhaite un « effet coup de soleil  ».\n\n• Recopier sur votre copie et compléter le tableau suivant :\n\nX|}m{0.75cm}|}\n\n | $C$$\\overline{C}$ | Total\n\n$E$ | $900$$\\overline{E}$ | |  | \n\nTotal | |  | 5000\n\n• On interroge un client au hasard parmi les 5000 clients.\n\n• Quelle est la probabilité qu’il ait choisi les deux prestations : « couleur soin  »{}\net « effet coup de soleil  » ?\n\n• Calculer $P_E\\left(\\overline{C}\\right)$.\n\n• On a des prix différents suivant la prestation fournie. On appelle $X$ le prix payé\nen euros par chaque client.\n\n|m{2cm}X|}}\nCoupe seule | Coupe avec « couleur soin  » | Coupe avec « effet coup desoleil  » | Coupe avec« couleur soin  »{} et « effet coup de soleil  »\n\nValeurs de $k$ en € | 20 | 50 | 65 | 80\n\n$P(X = k)$ | | | 0,18 | 0,13\n\nAprès avoir recopié et complété le tableau, calculer l’espérance de $X$.\n\n**Exercice 4  5 points**\n\nUn apiculteur souhaite étendre son activité de production de miel à une nouvelle région.\n\nAu printemps 2019, il achète $300$ colonies d’abeilles qu’il installe dans cette région.\n\nIl consulte les services spécialisés de la région et s’attend à perdre 8\\,\\% des colonies\nchaque hiver. Pour maintenir son activité et la développer, il prévoit d’installer 50\nnouvelles colonies chaque printemps, à partir de l’année suivante.\n\n• On donne le programme suivant écrit en langage Python :\n\n```python\n\ndef algo( ) :\n\tC = 300\n\tN = 0\n\twhile C < 400 :\n\t\tC = C*0.92+50\n\t\tN = N+1\n\treturn(N)\n\n```\n\n• Recopier et compléter en ajoutant des colonnes, le tableau ci-dessous qui\nreproduit l’avancement du programme pas à pas :\n\nLes valeurs seront arrondies à l’entier le plus proche.\n\nm{1.92cm}|}m{1.92cm}}\n\nC | 300 | 326 | \\dotfill | \n\n« C < 400  »{} ? | oui | oui | \\dotfill | \n\n• Quelle est la valeur de N renvoyée par le programme ?\n\nInterpréter cette valeur dans le contexte de l’exercice.\n\nLe nombre de colonies est modélisée par une suite. On note $C_n$ une estimation du\nnombre de colonies au printemps de l’année 2019 + $n$.\n\nAinsi $C_0 = 300$ est le nombre de colonies au printemps 2019.\n\nOn admet que pour tout entier naturel $n$, on a :\n\n\\[C_{n+1} = 0,92C_n + 50\\]\n\n• La suite $\\left(C_n\\right)$, est-elle arithmétique ? La suite $\\left(C_n\\right)$ est-elle géométrique ?\n\n• On admet que $C_n = 625 - 325 \\times 0,92^n $ pour tout entier naturel $n$.\n\nL’apiculteur pourra-t-il atteindre les $700$ colonies ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-17-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-17-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-17-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point.\n\n**Question 1**\n\nOn considère la loi de probabilité de la variable aléatoire $X$ donnée par le tableau ci-dessous :\n\n $k$ | $-5$ | $0$ | $10$ | $20$ | $50$\n\n $p(X=k)$0,71 | 0,03 | 0,01 | 0,05 | 0,2\n\nL’espérance de $X$ est :\n\n**a.  ** $15$**b.  ** $0,2$**c.  **$7,55$**d.  ** $17$.\n\n**Question 2**\n\nOn se place dans un repère orthonormé.\n\nLe cercle de centre A$(-2 ; 4)$ et de rayon 9 a pour équation :\n\n**a.  ** $(x+2)^2+(y-4)^2=81$**b.  ** $(x-2)^2+(y+4)^2=81$**c.  **$(x+2)^2+(y-4)^2=9$**d.  ** $(x-2)^2+(y+4)^2=9$.\n\n**Question 3**\n\nSoit $f$ la fonction définie par\n\n$f(x) = ax^2+bx+c$ où $a$, $b$ et $c$ sont des réels.\n\nOn considère dans un repère la courbe représentative de $f$ tracée ci-contre.\n\nOn appelle $\\Delta$ son discriminant.\n\nOn peut affirmer que :\n\n[Figure]\n\n**a.  ** $a > 0$ ou $c < 0$**c.  **$a < 0$ et $c < 0$.\n\n**b.  ** $c$ et $\\Delta$ sont du même signe | **d.  ** $a < 0$ et $\\Delta< 0$.\n\n**Question 4**\n\nOn considère la suite $\\left(u_n\\right)$ définie par $u_0 = - 2$ et $u_{n+1} = 2u_n - 5$.\n\nUn algorithme permettant de calculer la somme $S = u_0 + u_1 + \\dots+ u_{36}$ est :\n\n**a.  **\n\n$U=-2$\n\n$S=0$\n\nPour i de 1 à 37\n\n$U \\leftarrow 2U-5$\n\n$S\\leftarrow  S+U$\n\nFin Pour\n**b.  **\n\n$U=-2$\n\n$S=0$\n\nPour i de 1 à 36\n\n$U \\leftarrow 2U-5$\n\n$S \\leftarrow  S+U$\n\nFin Pour\n**c.  **\n\n$U=-2$\n\n$S=-2$\n\nPour i de 1 à 37\n\n$S \\leftarrow  S+U$\n\n$U \\leftarrow 2U-5$\n\nFin Pour\n**d.  **\n\n$U=-2$\n\n$S=-2$\n\nPour i de 1 à 36\n\n$U\\leftarrow 2U-5$\n\n$S \\leftarrow S+U$\n\nFin Pour\n\n**Question 5**\n\nLa suite $\\left(u_n\\right)$ définie par $u_0 =-2$ et $u_{n+1} = 2u_n - 5$ est :\n\n**a.  ** arithmétique mais pas géométrique | **b.  **géométrique mais pas arithmétique | **c.  **ni arithmétique, ni géométrique | **d.  **à la fois arithmétique et géométrique.\n\n **Exercice 2  5 points**\n\nLa fonction $f$ est définie sur $]-1 ; +\\infty[$ par :\n\n\\[f(x) =\\dfrac{ x^2 + 1}{x + 1}\\]\n\nOn se place dans un repère orthonormé du plan.\n\n• Démontrer que pour tout $x$ appartenant à l’intervalle $]-1 ;  +\\infty[$:\n\\[f'(x) =\\dfrac{x^2 + 2x - 1}{(x + 1)^2}\\]\n\n• Déterminer le sens de variation de la fonction $f$ sur $]-1 ; +\\infty[$.\n\n• Déterminer une équation de la tangente T à la courbe représentative\nde $f$ au point d’abscisse $0$.\n\n• Étudier la position relative de la courbe représentative de $f$ et de la\ndroite d'équation $y = x$.\n\n **Exercice 3  (5 points)**\n\nUn jeu consiste à combattre en duel soit un monstre A, soit un monstre B.\n\nOn a une probabilité de $\\dfrac{4}{5}$ d’affronter le monstre A.\n\nLe joueur gagne contre le monstre A dans 30\\,\\% des cas, et gagne contre le monstre\nB dans 25\\,\\% des cas.\n\nLe joueur lance une partie. On considère les évènements :\n\n• $A$ : « Le joueur affronte le monstre A.  »\n\n• $B$ : « Le joueur affronte le monstre B.  »\n\n• $V$ : « Le joueur est victorieux.  »\n\n• Déterminer $p_B\\left(\\overline{V}\\right)$ et interpréter le résultat.\n\n• Montrer que $p(B \\cap V) = \\dfrac{1}{20}$.\n\n• Calculer $p(V)$.\n\n• Calculer la probabilité d’avoir combattu le monstre B sachant que le joueur est victorieux.\n\n**Exercice 4  5 points**\n\n[Figure]\n\nOABC et ODEF sont des carrés de côtés respectifs 3 et 2. OAMF est un rectangle.\nOn note H le projeté orthogonal du point M sur la droite (DC).\n\nDans cet exercice, on pourra, si on le souhaite, se placer dans le repère\n$(\\text{O},\\frac{1}{3}\\,\\vv{\\text{OA}} ,\\frac{1}{3}\\,\\vv{\\text{OC}} )$.\n\n• La droite (OM) est-elle perpendiculaire à la droite (DC) ?\n\n• Calculer $\\vv{\\text{CD}}\\cdot \\vv{\\text{CM}}$.\n\n• Déterminer la longueur CH.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-18-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-18-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-18-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples (QCM).\n\nLes  questions sont indépendantes.\n\nPour chacune des cinq questions, une seule des quatre réponses proposées est exacte.\n\nLe candidat indiquera sur sa copie le numéro de la question et la lettre correspondant à la\nréponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches\nau brouillon pour aider à déterminer la réponse.\n\nUne réponse exacte rapporte un point, une réponse fausse ou une absence de réponse ne rapporte ni n’enlève aucun point.\n\n• Soit $p$ une probabilité sur un univers $\\Omega$ et $A$ et $B$ deux évènements indépendants tels que\n$p(A) = 0,5$ et $p(B) = 0,2$.\n\nAlors $p(A\\cup B)$ est égal à :\n\n**a.  ** $0,1$**b.  ** $0,7$**c.  **$0,6$**d.  **On ne peut pas savoir.\n\n• La valeur arrondie au centième de $1 + 1,2 + 1,2^2 + 1,2^3 + \\dots + 1,2^{10}$ est :\n\n**a.  ** $3,27$**b.  ** $25,96$**c.  **$26,96$**d.  ** $32,15$.\n\n• Soit $f$ la fonction définie sur $R$ par $f(x) =\\dfrac{x}{\\e^x}$\n\nPour tout réel $x$, $f(x)$ est égal à :\n\n**a.  ** $f(x) = \\dfrac{\\e^{-x}}{-x}$**b.  ** $f(x) = x\\e^{-x}$**c.  **$f(x) = -x\\e^{-x}$**d.  ** $f(x) = \\dfrac{\\e^{-x}}{x}$.\n\n• Soit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = (2x - 5)\\e^x$. On admet que $g$ est dérivable sur $\\mathbb{R}$\net on note $g'$ sa fonction dérivée.\n\nAlors pour tout réel $x$, $g'(x)$ est égal à :\n\n**a.  ** $(2x -3)\\e^x$**b.  ** $(-2x + 7)\\e^x$**c.  **$2\\e^x$**d.  ** $-5\\e^x$.\n\n• Le nombre $\\dfrac{\\e^3\\times \\e^{-5}}{\\e^2}$ est égal à :\n\n**a.  ** $ -1 $**b.  ** $\\e^{-\\dfrac{15}{2}}$**c.  **$ \\dfrac{1}{\\e^{4}}$**d.  ** $\\dfrac{3 \\e^{-5}}{2}$.\n\n **Exercice 2  5 points**\n\nUne banque propose un placement. Le compte est rémunéré et rapporte 5\\,\\% par an. La banque\nprend des frais de gestion qui se montent à 12 euros par an.\n\nAinsi, chaque année la somme sur le compte augmente de 5\\,\\% puis la banque prélève 12 euros.\n\nNoémie place la somme de 1000 euros dans cette banque.\n\nOn appelle $u_n$ la somme disponible sur le compte en banque de Noémie après $n$ années, où\n$n$ désigne un entier naturel.\n\nOn a donc $u_0 = 1000$ et pour tout entier naturel n, $u_{n+1} = 1,05 u_n-12$\n\n• Avec un tableur on a calculé les premiers termes de la suite\n$\\left(u_n\\right)$ :\n\n• Quelle formule a-t-on entrée dans la cellule B3 avant de\nl’étirer pour obtenir ces résultats ?\n\n• En utilisant les valeurs calculées de la suite, indiquer à\nNoémie combien de temps elle doit attendre pour que son\nplacement lui rapporte 20\\,\\%.\n\n | A | B\n1 | \\raggedright n | \\raggedright u(n)\n2 | 0 | 1000\n\n3 | 1 | 1038.00\n\n4 | 2 | 1077.90\n\n5 | 3 | 1119.80\n\n6 | 4 | 1163.78\n\n7 | 5 | 1209.97\n\n8 | 6 | 1258.47\n\n9 | 7 | 1309.40\n\n10 | 8 | 1362.87\n\n11 | 9 | 1419.01\n\n12 | 10 | 1477.96\n\nOn pose $\\left(v_n\\right)$ la suite définie, pour tout entier naturel $n$, par $v_n = u_n- 240$.\n\n• Montrer que la suite $\\left(v_n\\right)$ est géométrique de raison $1,05$.\n\n• Exprimer $v_n$ puis $u_n$ en fonction de l’entier $n$.\n\n• Calculer à partir de cette dernière formule la somme disponible sur le compte en banque de\nNoémie après 20 ans de placement.\n\n **Exercice 3  5 points**\n\n*Dans cet exercice toutes les probabilités seront données sous forme décimale, arrondie au\nmillième.*\n\nUne entreprise récupère des smartphones endommagés, les répare et les reconditionne afin de\nles revendre à prix réduit.\n\n• 45\\,\\% des smartphones qu’elle récupère ont un écran cassé ;\n\n• parmi les smartphones ayant un écran cassé, 30\\,\\% ont également une batterie\ndéfectueuse ;\n\n• par contre, seulement 20\\,\\% des smartphones ayant un écran non cassé ont une batterie\ndéfectueuse.\n\n• Un technicien chargé de réparer et reconditionner les smartphones de l’entreprise prend un\nsmartphone au hasard dans le stock. On note :\n\n• $E$ l’évènement : « Le smartphone choisi a un écran cassé  ».\n\n• $B$ l’évènement : « Le smartphone choisi a une batterie défectueuse  ».\n\n• Représenter la situation décrite ci-dessus par un arbre pondéré.\n\n• Démontrer que la probabilité que le smartphone choisi ait une batterie défectueuse est\négale à $0,245$.\n\n• Sachant que le smartphone choisi a une batterie défectueuse, quelle est la probabilité\nqu’il ait un écran cassé ?\n\n• L’entreprise dépense 20 € pour réparer et reconditionner chaque smartphone qu’elle\n récupère. Si l’écran est cassé, elle dépense 30 € supplémentaires, et si la batterie est\ndéfectueuse, elle dépense 40 € supplémentaires.\n\nOn note $X$ la variable aléatoire égale au coût total de réparation et reconditionnement d’un\nsmartphone choisi au hasard dans le stock.\n\n• Recopier et compléter sur la copie (aucune justification n’est attendue) le tableau\nsuivant pour donner la loi de probabilité de la variable aléatoire $X$.\n\n $x_i$20 | 50 | $\\cdots$\\cdots\n\n $p(X=x_i)$ | $0,44$ | $\\cdots$ | $\\cdots$ | $\\cdots$\n\n• L’entreprise doit réparer et reconditionner $500$ smartphones. Combien doit-elle\ns’attendre à dépenser ?\n\n**Exercice 4  5 points**\n\nOn donne ci-dessous les représentations graphiques respectives $\\mathcal{C}_f$ et $\\mathcal{C}_g$ de deux fonctions $f$ et $g$ définies sur $\\mathbb{R}$ l’ensemble des nombres réels.\n\n[Figure]\n\n• La fonction $f$ est définie sur $\\mathbb{R}$ par\n\n\\[f(x) = x^3 + 3x^2 - 9x - 1.\\]\nOn admet qu’elle est dérivable sur $\\mathbb{R}$ et on note $f'$ [désigne] sa fonction dérivée.\n• Calculer $f'(x)$.\n\n• Déterminer le signe de $f'(x)$ en fonction du réel $x$.\n\nEn déduire le tableau de variation de la fonction $f$.\n\n• Déterminer une équation de la droite $T$ tangente à $\\mathcal{C}_f$ au point d’abscisse $-1$.\n\n• La fonction $g$ est une fonction polynôme du second degré, il existe donc trois réels $a$, $b$ et $c$\ntels que : $g(x) = ax^2 + bx + c$ pour tout réel $x$ . On note $\\Delta$ son discriminant.\n\n• Déterminer, à l’aide du graphique, le signe de $a$ et le signe de $\\Delta$.\n\n• La fonction $g$ est définie, pour tout réel $x$, par $g(x) = 10x^2 + 8x + 8$.\n\nDémontrer que les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$  ont un point commun d’abscisse $-1$ et qu’en ce\npoint elles ont la même tangente.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-19-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-19-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-19-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\nCe QCM comprend cinq questions.\n Pour chacune des questions, une seule des quatre\nréponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches\nau brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans\nréponse n’apporte, ni ne retire aucun point.\n\nQuestion 1\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x)=2x^2 +6x-8$.\n\n Parmi les propositions suivantes, laquelle est juste ?\n\n**a.  ** $f(x)= 2( x - 4)(x +1)$**b.  ** $f(x)= (2x+8)(2x-2) $\n\n**c.  **$f(x)= 2(x+4)(x-1) $**d.  ** $ f(x)= 2(x+3)(x-2)$.\n\nQuestion 2\n\nPour tout réel $x$, $\\dfrac{(\\e^x)^2}{\\e^{-x}}$ est égal à :\n\n**a.  ** $\\e^{x^2+x}$**b.  ** $\\e^{3x} $**c.  **$\\e^2 $**d.  ** $\\e^{-2}$.\n\nQuestion 3\n\n Dans le plan muni d’un repère, soit  $\\mathcal{C}$ la courbe représentative de la fonction $g$ définie sur $\\mathbb{R}$\n par $g(x)=\\e^x$. L’équation de la tangente à la courbe $\\mathcal{C}$ au point d’abscisse 0 est :\n\n**a.  ** $y=-x-1 $**b.  ** $y=-x+1 $**c.  **$ y=x+1$**d.  ** $ y=x$.\n\n Question 4\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (-x + 1)\\e^x$.\nOn note $f'$ la fonction dérivée de la fonction $f$. Parmi les propositions suivantes, laquelle est\njuste ?\n\n**a.  ** $f'(x)=-x\\e^x $**b.  ** $f'(x)=(x-2)\\e^x $\n**c.  **$f'(x)=(-x+2)\\e^x $**d.  ** $f'(x)= x\\e^{-x}$.\n\nQuestion 5\n\nDans le plan muni d’un repère orthonormal, on considère la courbe représentative d’une fonction $f$ définie et dérivable sur $\\mathbb{R}$.\n\n[Figure]\n\nParmi les propositions suivantes, laquelle n’est pas juste ?\n\n**a.  ** $f'(-2)=0 $**b.  ** $f'(3)=-2 $**c.  **$f(0)=3 $**d.  ** $f'(0)=-2$.\n\n **Exercice 2  5 points**\n\nOn administre à un patient un médicament par injection intraveineuse.\n\nLa première injection est de 10 ml, puis toutes les heures on lui en injecte 1 ml .\n\nOn étudie l’évolution de la quantité de médicament présente dans le sang en prenant le modèle suivant :\n\n• on estime que 20\\,\\% de la quantité de médicament présente dans le sang est éliminée chaque heure ;\n\n• pour tout entier naturel $n$, on note $U_n$ la quantité de médicament en ml présente dans le sang au bout de $n$ heures.\n\nAinsi, $U_0=10$.\n\n• Justifier que $U_1=9$.\n\n• Montrer que, pour tout entier naturel $n$, $U_{n+1}=0,8 U_{n}+1$.\n\nOn donne ci-dessous la représentation graphique de la suite $\\left(U_n\\right)$ :\n\n[Figure]\n\n• Conjecturer la limite de la suite $(U_n)$.\n\nOn considère l’algorithme suivant :\n\n$U\\leftarrow 10$\n\n$N\\leftarrow 0$\n\nTant que $U > 5,1$ faire\n\n$U\\leftarrow 0,8*U+1$\n\n$N\\leftarrow N+1$\n\nFin du tant que\n\nAfficher $N$\n\n• À quoi sert cet algorithme ?\n\n• À l’aide de l’extrait du tableau de valeurs de la suite $\\left(U_n\\right)$ donné ci-dessous, donner la valeur de $N$ à l’issue de l’exécution de cet algorithme.\n\n$n$8 | 9 | 10 | 11 | 12 | 13 | 14\n\n$U_n$5,838861 | 5,671089 | 5,536871 | 5,429497 | 5,343597 | 5,274878 | 5,219902\n\n$n$15 | 16 | 17 | 18 | 19 | 20 | 21\n\n$U_n$5,175922 | 5,140737 | 5,11259 | 5,090072 | 5,072058 | 5,057646 | 5,046117\n\n$n$22 | 23 | 24 | 25 | 26 | 27 | 28\n\n$U_n$5,036893 | 5,029515 | 5,023612 | 5,018889 | 5,015112 | 5,012089 | 5,009671\n\n**Exercice 3  (5 points)**\n\nOn considère la fonction $f$ définie sur l’intervalle $[-2 ; 2]$ par\n\n\\[f(x) = 2x^3 + 2x^2 - 2x + 3\\]\n\nSoit $\\mathcal{C}$ sa représentation graphique dans le repère suivant.\n\n[Figure]\n\n• On considère la droite $d$ d’équation $y = 2x+3$.\n\n• Montrer que déterminer les abscisses des points d’intersection entre la droite $d$ et la courbe $\\mathcal{C}$ revient à résoudre l’équation $2x(x^2+x-2)=0$ sur l’intervalle $[-2 ; 2]$.\n\n• Déterminer les coordonnées des points d’intersection entre $d$ et $\\mathcal{C}$.\n\n• On considère la droite $d'$ d'équation $y=2x+a$ où $a$ est un nombre réel.\n\nÀ l’aide du graphique, donner une valeur de $a$ pour laquelle la droite $d'$ et la courbe $\\mathcal{C}$ ont un seul point d’intersection.\n\n• On note $f'$ la fonction dérivée de $f$.\n\n• Démontrer que, pour tout nombre réel $x$ appartenant à l’intervalle $[-2 ; 2]$, \\[f'(x)=6\\left(x+1\\right)\\left(x-\\frac{1}{3}\\right).\\]\n• Étudier les variations de $f$ sur l’intervalle $[- 2 ; 2]$.\n\n **Exercice 4  5 points**\n\nUne résidence de vacances propose uniquement deux formules :\n\n• la formule « pension complète  »{} dans laquelle 3 repas par jour sont fournis ;\n\n• la formule « demi-pension  »{} dans laquelle sont fournis uniquement le petit déjeuner et le dîner.\n\nPour l’année 2018, 65\\,\\% des clients ont choisi la pension complète ; les autres ont choisi la formule « demi-pension  ».\n\nParmi les clients qui ont choisi la demi-pension, 30\\,\\% ont réservé l’option « ménage  »{} en fin de semaine.\n\nDe plus, 70\\,\\% des clients qui ont choisi la pension complète ont réservé l’option « ménage ».\n\nOn choisit un client au hasard parmi ceux de l’année 2018 et l’on considère les évènements suivants :\n\n• C : le client a choisi la formule « pension complète  »{} ;\n\n• M : le client a choisi l’option « ménage  ».\n\n• Recopier sur la copie et compléter l’arbre pondéré ci-dessous :\n\n[Figure]\n\n[Figure]\n\n• Calculer $p(C\\cap M)$.\n\n• Montrer que la probabilité que le client ait réservé l’option « ménage »{} est égale à $0,56$.\n\n• Calculer la probabilité que le client ait choisi la formule « pension complète  »{} sachant qu’il a réservé l’option « ménage ».\n\n• Voici la grille de tarifs de la résidence de vacances pour l’année 2018:\n\nUne semaine de pension complète | 800 €\n\nUne semaine de demi-pension | 650 €\n\nOption  « ménage  » | 50 €\n\nOn note $X$ la variable aléatoire égale au montant payé par un client de 2018.\n\nCalculer $p(X = 850)$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-20-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Cet exercice est un questionnaire à choix multiple (QCM) comportant cinq questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer la réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nSoit ABC un triangle tel que AB $= 6$, AC $= 3$ et $\\widehat{\\text{BAC}} = \\dfrac{\\pi}{3}$.\n\n**a.  ** $\\overrightarrow{\\text{AB}} \\cdot  \\overrightarrow{\\text{AC}} = 9$\n\n**b.  ** $\\overrightarrow{\\text{AB}} \\cdot  \\overrightarrow{\\text{AC}} = 18$\n\n**c.  ** $\\overrightarrow{\\text{AB}} \\cdot  \\overrightarrow{\\text{AC}}= 9\\sqrt{3}$\n\n**d.  ** les données sont insuffisantes pour calculer $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{AC}}$\n.\n\n**Question 2**\n\nSoit $f$ une fonction telle que, pour tout nombre réel $h$ non nul,\n\n\\[\\dfrac{f(1 + h) - f(1)}{h} =  h^2 + 3h - 1.\\]\n\nAlors $f'(1)$ est égal à:\n\n**a.  ** $h^2 + 3h - 1$\n\n**b.  ** $- 1$\n\n**c.  ** 3\n\n**d.  ** les données sont insuffisantes pour déterminer $f'(1)$.\n\n**Question 3**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = (x + 2)\\text{e}^x$.\n\nAlors, la fonction $f'$ dérivée de $f$  est donnée sur $\\mathbb{R}$ par :\n\n**a.  ** $f'(x) = \\text{e}^x$\n\n**b.  ** $f'(x)=(x+3)\\text{e}^x$\n\n**c.  ** $f'(x)=(-x-1)\\text{e}^x$\n\n**d.  ** $f'(x) = \\dfrac{(- x - 1)\\text{e}^x}{\\text{e}^{2x}}$\n\n**Question 4**\n\nSoit $f$ une fonction telle que $f(2) = 5$ et $f'(2) = -1$.\n\nDans un repère, la tangente à la courbe représentative de $f$ au point d'abscisse $2$ a pour équation :\n\n**a.  ** $y = - x - 3$\n\n**b.  ** $y =-x + 3$\n\n**c.  ** $y= - x + 7$\n\n**d.  ** $y = 5x - 11$\n\n**Question 5**\n\nSoit $f$ une fonction définie et dérivable sur $\\mathbb{R}$ dont la courbe représentative $\\mathcal{C}_f$ dans un\nrepère est la courbe ci-dessous.\n\n[Figure]\n\nLa tangente à la courbe $\\mathcal{C}_f$ au point A$\\left(1 ; \\dfrac{4}{3}\\right)$ passe par le point B$\\left(0 ; - \\dfrac{5}{3}\\right)$.\n\nAlors :\n\n**a.  ** $f'(1)= \\dfrac{1}{3}$\n\n**b.  ** $f'(1) = \\dfrac{4}{3}$\n\n**c.  ** $f'(1) = - \\dfrac{5}{3}$\n\n**d.  ** $f'(1) = 3$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-20-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une entreprise fabrique $q$ milliers d'objets, $q \\in [1 ; 20]$. Le coût total de fabrication, exprimé en euros en fonction de $q$, est donné par l'expression :\n\n\\[C(q) = q^3 - 18q^2 +750q + 200.\\]\n\n• Calculer le coût total de fabrication de 5000 objets.\n\n• Déterminer le coût moyen de fabrication d'un millier d'objets lorsqu'on fabrique 5000 objets.\n\n• Le coût moyen $C_M(q)$ de fabrication de $q$ milliers d'objets, exprimé en euros, est donné par l'expression:\n\n\\[C_M(q) = \\dfrac{C(q)}{q}   = q^2 - 18q + 750 + \\dfrac{ 200}{q}.\\]\n\n• On note $C'_M$ la fonction dérivée, sur l'intervalle [1 ; 20], de la fonction $C_M$.\n\n Montrer que, pour tout $q \\in [1 ; 20]$,\n\n\\[C'_M(q) = \\dfrac{2(q - 10)\\left(q^2 + q + 10\\right)}{q^2}\\]\n\n• Étudier le signe de $C'_M$ et dresser le tableau de variation de la fonction $C_M$ sur l'intervalle [1 ; 20].\n\n• Quel est le coût moyen minimal et pour quelle quantité d'objets est-il obtenu ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-20-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "La famille A décide de diminuer de 2\\,\\% par mois sa quantité de déchets produits par mois à partir du 1er janvier 2020.\n\nAu mois de décembre 2019, elle a produit $120$ kg de déchets.\n\n• Justifier qu'au bout de 2 mois, la famille A aura produit environ $115$ kg de déchets.\n\nOn admet que la quantité de déchets produits chaque mois conserve la même évolution toute l'année.\n\nOn modélise l'évolution de la production de déchets de la famille A par la suite de terme général $a_n$, où $a_n$ représente la quantité, en kg, de déchets produits par la famille A $n$ mois après décembre 2019.\n\nAinsi, $a_0$ représente la quantité de déchets produits durant le mois de décembre 2019, $a_1$ représente la quantité de déchets produits durant le mois de janvier 2020, etc.\n\n• Déterminer la nature de la suite $\\left(a_n\\right)$.\n\n• Pour tout entier naturel $n$, exprimer $a_n$ en fonction de $n$.\n\n• Déterminer la quantité totale de déchets que produira la famille A durant l'année\n2020.\n\nOn arrondira le résultat à l'unité.\n\nOn rappelle que :\n\nSoit $\\left(a_n\\right)_{n\\in \\mathbb{N}}$ une suite géométrique de raison $q$,\\,$q \\ne 1$. La somme $S$ de termes consécutifs est égale à $S = u_1 + u_2 +\\ldots + u_n = u_1 \\times \\dfrac{1 - q^n}{1 - q}$.\n\n• On donne le programme ci-dessous.\n\n\\texttt 1 | `{def` S(n) :}\n\n\\texttt 2 | \\vline  `U = 120`\n\n\\texttt 3 | \\vline  `S = 0`\n\n\\texttt 4 | \\vline  `{for` k {in} range (n) :}\n\n\\texttt 5 | \\vline  \\vline  `U = 0.98 * U`\n\n\\texttt 6 | \\vline  \\vline  `S = S + U`\n\n\\texttt 7 | \\vline  `{return` (S)}\n\n\\texttt 8 | \n\nQue représente le résultat renvoyé par la fonction si on entre l'instruction S(6) ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-20-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-20-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Pierre joue à un jeu dont une partie est constituée d'un lancer d'une fléchette sur une cible suivi d'un tirage au sort dans deux urnes contenant des tickets marqués « gagnant » ou\n« perdant »{} indiscernables.\n\n• S'il tire un ticket marqué « gagnant  », il pourra recommencer une partie.\n\n• S'il atteint le centre de la cible, Pierre tire un ticket dans l'urne $U_1$ contenant exactement neuf tickets marqués « gagnant » et un ticket marqué « perdant  ».\n\n• S'il n'atteint pas le centre de la cible (donc même s'il n'atteint pas la cible), Pierre tire un ticket dans l'urne $U_2$ contenant exactement quatre tickets marqués « gagnant » et six tickets marqués « perdant  ».\n\nPierre atteint le centre de la cible avec une probabilité de 0,3.\n\nOn note les évènements suivants:\n\n  $C$ : « Pierre atteint le centre de la cible »{} ;\n\n  $G$ : « Pierre tire un ticket lui offrant une autre partie  ».\n\n• Recopier l'arbre pondéré ci-dessous et justifier la valeur $0,9CG\\overline{G}\\overline{C}G\\overline{G}$}\\nbput{...}\n\n• Compléter sur la copie l'arbre pondéré en traduisant les données de l'exercice.\n\n• Calculer la probabilité de l'évènement $\\overline{C} \\cap G$.\n\n• Montrer que la probabilité qu'à l'issue d'une partie Pierre en gagne une nouvelle est égale à $0,55$.\n\n• Sachant que Pierre a gagné une nouvelle partie, quelle est la probabilité qu'il ait atteint le centre de la cible ? Arrondir le résultat à $10^{-3}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premiere-spe-21-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-21-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-21-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples (QCM).\n\nLes cinq questions sont indépendantes.\n\nPour chacune des questions, une seule des quatre réponses est exacte.\n\nLe candidat indiquera sur sa copie le numéro de la question et la lettre correspondant à la\nréponse exacte.\n\n**Aucune justification n’est demandée.**\n\nUne réponse exacte rapporte un point, une réponse fausse ou une absence de réponse ne rapporte ni n’enlève aucun point.\n\n**Question 1**\n\n$\\left(u_n\\right)$ est la suite arithmétique telle que $u_4 = 3$ et $u_{10} = 18$. On peut affirmer que :\n\n**a.  ** $ u_0 = 7$**b.  **$u_7 = 20,5$**c.  **$u_{12} = 23$**d.  **$u_{14} = -28$.\n\n**Question 2**\n\n$2 + 3 + 4 + \\dots + 999 + 1000$ est égal à :\n\n**a.  ** $500500$**b.  ** $498999$**c.  **$499000$**d.  ** $500499$.\n\n**Question 3**\n\n$\\left(v_n\\right)$ est la suite géométrique de raison $0,3$ telle que $v_0 = -3$.\n\nOn conjecture que la suite $\\left(v_n\\right)$ a pour limite :\n\n**a.  ** $0$**b.  ** $+\\infty$**c.  **$-\\infty$**d.  ** $-3$.\n\n**Question 4**\n\n$f$ est la fonction définie sur $\\mathbb{R}$ par $f(x) = -2(x + 2)^2 - 3$. On peut affirmer qu’elle est :\n\n**a.  **décroissante sur $]-\\infty ; +\\infty[$**c.  **croissante sur $]-\\infty ; 2[$\n\n**b.  **décroissante sur $]-2 ; +\\infty[$**d.  **décroissante sur $]-3 ; +\\infty[$ .\n\n**Question  5**\n\nL’ensemble des solutions de l’inéquation $x^2 -5x + 6 < 0 $ est\n\n**a.  ** $ ]-\\infty ; 2[ \\cup ]3 ; +\\infty[$**b.  **$]-\\infty ; -1[ \\cup ]6 ; +\\infty[ $**c.  **$]2 ; 3[$**d.  **$ ]-1 ; 6[$ .\n\n**Exercice 2  5 points**\n\nUne entreprise fabrique des pièces en acier, toutes identiques, pour l’industrie\naéronautique.\n\nCes pièces sont coulées dans des moules à la sortie du four. Elles sont stockées dans un\nentrepôt dont la température ambiante est maintenue à 25\\textcelsius.\n\nCes pièces peuvent être modelées dès que leur température devient inférieure ou égale à\n600\\textcelsius{} et on peut les travailler tant que leur température reste supérieure ou égale à 500\\textcelsius.\n\nLa température de ces pièces varie en fonction du temps.\n\nOn admet que la température en degré Celsius de ces pièces peut être modélisée par la\nfonction $f$ définie sur l’intervalle $[0 ; +\\infty[$ par :\n\\[f(t) = 1 375\\e^{-0,075t} + 25,\\]\noù $t$ correspond au temps, exprimé en heures, mesuré après la sortie du four.\n\n• Calculer la température des pièces à la sortie du four.\n\n• Étudier le sens de variation de la fonction $f$ sur l’intervalle $[0 ; +\\infty[$.\n\n Ce résultat était-il prévisible dans le contexte de l’exercice ?\n\n• Les pièces peuvent-elles être modelées 10 heures après la sortie du four ? Après 14 heures ?\n\n• On souhaite déterminer le temps minimum d’attente en heures après la sortie du four avant\nde pouvoir modeler les pièces.\n\n• Compléter l’algorithme donné en **annexe 1**, qui est **à rendre avec la copie**, pour qu’il\nrenvoie ce temps minimum d’attente en heure (arrondi par excès à 0,1 près).\n\n• Déterminer ce temps minimum d’attente. On arrondira au dixième.\n\n**Exercice 3  5 points**\n\nDans le plan muni d’un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on considère les points A$(4 ; -1)$,\nB$(3 ; 4)$ et \\mbox{C$(-1 ; 1)$}.\n\n• Calculer le produit scalaire $\\vv{\\text{AB}}\\cdot \\vv{\\text{AC}}$\n\n• Soit D le projeté orthogonal du point C sur la droite (AB), justifier que\n$\\vv{\\text{AB}}\\cdot\\vv{\\text{AD}} = \\vv{\\text{AB}}\\cdot \\vv{\\text{AC}}$ .\n\n• En déduire la longueur AD.\n\n• Déterminer la hauteur du triangle ABC issue de C.\n\n• Calculer l’aire du triangle ABC.\n\n**Exercice 4 5 points**\n\nUne entreprise de 1000 employés est organisée en 3 services « A  », « B  »{} et « C  »{} d’effectifs\nrespectifs $450$, $230$ et $320$ employés. Une enquête effectuée auprès de tous les employés\nsur leur temps de parcours quotidien entre leur domicile et l’entreprise a montré que :\n\n• 40\\,\\% des employés du service « A  »{} résident à moins de 30 minutes de l’entreprise ;\n\n• 20\\,\\% des employés du service « B  »{} résident à moins de 30 minutes de l’entreprise ;\n\n• 80\\,\\% des employés du service « C  »{} résident à moins de 30 minutes de l’entreprise.\n\nOn choisit au hasard un employé de cette entreprise et on considère les évènements\nsuivants :\n\n• $A$ : l’employé fait partie du service « A  »{} ;\n\n• $B$ : l’employé fait partie du service « B  »{} ;\n\n• $C$ : l’employé fait partie du service « C  »{} ;\n\n• $T$ : l’employé réside à moins de $30$ minutes de l’entreprise.\n\nOn rappelle que si $E$ et $F$ sont deux évènements, la probabilité d’un évènement $E$ est notée\n$p(E)$ et celle de $E$ sachant $F$ est notée $p_F(E)$.\n\n• Justifier que $p(A) = 0,45$ puis donner $p_A(T)$.\n\n• Compléter l’arbre pondéré donné en **annexe 2** qui sera **à rendre avec la copie**.\n\n• Déterminer la probabilité que l'employé choisi soit du service « A  » et qu’il réside à moins de\n30 minutes de son lieu de travail.\n\n• Montrer que $p(T) = 0,482$.\n\n• Sachant qu'un employé de l’entreprise réside à moins de 30 minutes de son lieu de travail,\ndéterminer la probabilité qu'il fasse partie du service « C  ». Arrondir à $10^{-3}$ près.\n\n**Annexes (à rendre avec la copie)**\n\n**Annexe 1 – exercice 2**\n\nfrom math import exp\n\ndef f(t) :\n\n\\phantom{xxxx}return 1375*exp (-0.075 t)+25\n\ndef seuil(()\n\n\\phantom{xxxx}t=\\dotfill\n\\\n\\phantom{xxxx}temperature =\\dotfill\n\n\\phantom{xxxx}while temperature >=\\dotfill\n\n\\phantom{xxxxxx}t=t+0.1\n\n\\phantom{xxxxxx}temperature =\\dotfill\n\n\\phantom{xxxx}return t\n\n**Annexe 2 – exercice 4**\n\n[Figure]\n\n[Figure]\n\n[Figure]\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-22-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-22-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-22-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\n*Ce QCM comprend cinq questions indépendantes.*\n\n*Pour chacune des questions, une seule des quatre réponses proposées est correcte.*\n\n*Pour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie.*\n\n* **Aucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches** au brouillon pour aider à déterminer votre réponse.*\n\n*Chaque réponse correcte rapporte $1$ point. **Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point**.*\n\n**Question 1**\n\nSur la figure ci-dessous, nous avons tracé dans un repère orthonormé la courbe représentative $\\mathcal{C}$ d’une fonction $f$ dérivable sur $\\mathbb{R}$ et la tangente à $\\mathcal{C}$ au point d’abscisse 4. Cette tangente est représentée par la droite $\\mathcal{D}$. On note $f'$ la fonction dérivée de la fonction $f$ .\n\n[Figure]\n\nLe réel $f'(4)$ est égal à :\n\n**a.  ** $-1$**b.  ** $-2$**c.  ** $7$**d.  ** $1$.\n\n**Question 2**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $ f(x) = x^3 - 2x^2 + 1$. On admet que $f$ est une fonction dérivable sur $\\mathbb{R}$. Dans un repère, une équation de la tangente à la courbe représentative de la fonction $f$ au point d’abscisse 1 est :\n\n**a.  ** $y=-1$**b.  ** $y=-x$**c.  ** $y=-x+1$**d.  ** $y=x$.\n\n**Question 3**\n\nPour tout réel $x$ , $\\dfrac{\\e^x\\times\\e^{-3x}}{\\e^{-x}}$ est égal à :\n\n**a.  ** $ \\e^{-x}$**b.  ** $\\e^{3x}$**c.  **$\\e^{-3x}$**d.  ** $\\e^{x}$.\n\n**Question 4**\n\nSoit $f$ une fonction polynôme du second degré dont la courbe représentative dans un repère orthonormé est donnée ci-dessous.\n\n[Figure]\n\nPour tout réel $x$, une expression de $f(x)$ est :\n\n**a.  **$ f(x)=x^2+x-2$**b.  **$f(x)=-x^2-4$**c.  **$f(x)=2x^2+2x-4$**d.  **$f(x)=-3x^2-3x+6$\n\n**Question 5**\n\nL’ensemble  $\\mathcal{S}$ des solutions de l’inéquation d’inconnue $x\\in\\mathbb{R}$ : $-x^2-2x+8>0$ est :\n\n**a.  ** $\\mathcal{S} = [-4 ; 2]$**b.  ** $\\mathcal{S}=]-4 ; 2[$**c.  **$\\mathcal{S} = ]-\\infty ; -4]\\cup]2 ; +\\infty[$**d.  **  $\\mathcal{S} = \\{-4 ; 2\\}$\\\n\n **Exercice 2  5 points**\n\nLes résultats seront arrondis à l’unité.\n\nLa quantité (en kg) de déchets ménagers produite par habitant d’une ville de taille moyenne a été de 537 kg en 2019 et la municipalité espère réduire ensuite cette production de 1,5\\,\\% par an.\n\nPour tout entier naturel $n$, on note $d_n$ la quantité (en kg) de déchets ménagers produite par habitant de cette ville durant l’année 2019 +$n$, on a donc $d_0=537$.\n\n• Montrer par un calcul que $d_1=0,985\\times d_0$.\n\n• Pour tout entier naturel $n$ , exprimer $d_{n+1}$ en fonction de $d_n$.\n\n• En déduire la nature de la suite $(d_n)$ puis une expression de $d_n$ en fonction de $n$.\n\n• On souhaite savoir à partir de quelle année la production moyenne de déchets produite par chaque habitant\nsera inférieure à celle enregistrée en 2019 au niveau national, à savoir 513 kg .\n\nPour cela, on considère l’algorithme suivant rédigé en langage Python.\n\n`\n\n1 | def année() :\n\n2 | n = 0\n\n3 | d = 537\n\n4 | While d > $\\cdots$ :\n\n5 | n = n + 1\n\n6 | d = $\\cdots$\n\n7 | return (n)\n\n`\n\n• Recopier et compléter l’algorithme afin de répondre au problème posé\n\n• À partir de quelle année la production moyenne de déchets produite par chaque habitant sera-t-elle inférieure à celle enregistrée en 2019 au niveau national ?\n\n**Exercice 3  5 points**\n\nDans un repère orthonormé on considère le point $A(-3 ; 5)$ et la droite $(d)$ dont une équation cartésienne est $-x+3y+2=0$.\n\n• Tracer la droite $(d)$ dans le repère donné en **annexe 1 à rendre avec la copie**.\n\n• Déterminer les coordonnées d’un vecteur normal à la droite $(d)$.\n\n• Déterminer une équation cartésienne de la droite perpendiculaire à $(d)$ et passant par A.\n\n• En déduire que le point H, projeté orthogonal de A sur la droite $(d)$, a pour coordonnées $(-1;  -1)$.\n\n• En déduire la distance entre le point A et la droite $(d)$.\n\n**Exercice 4  5 points**\n\n**Les résultats seront donnés sous forme de fractions irréductibles.**\n\nUne enquête a été menée auprès de lycéens pour estimer la proportion de ceux qui ont déjà consommé du cannabis. Pour encourager les réponses sincères, on met en place le protocole suivant :\n\nChaque adolescent lance d’abord un dé équilibré à 6 faces et l’enquêteur qui va l’interroger ne connaît pas le résultat du lancer. À la question « Avez-vous déjà consommé du cannabis ? », l’adolescent doit répondre :\n\n• [\\textbullet] « non  »{} si le résultat du lancer est 5, qu’il ait ou non déjà consommé du cannabis ;\n\n• [\\textbullet] « oui  »{} si le résultat du lancer est 6, qu’il ait ou non déjà consommé du cannabis ;\n\n• [\\textbullet] « oui  »{} ou « non » dans les autres cas, mais de façon sincère.\n\nOn note :\n\n• [\\textbullet] $N$ : l’évènement l’adolescent a répondu « non  »{} ;\n\n• [\\textbullet] $O$ : l’évènement l’adolescent a répondu « oui  »{} ;\n\n• [\\textbullet] $C$ : l’évènement l’adolescent a déjà consommé effectivement du cannabis ;\n\n• [\\textbullet] $\\overline{C}$ : l’évènement l’adolescent n'a jamais consommé du cannabis.\n\nSur les lycéens qui ont participé à cette enquête on constate que la probabilité qu’un adolescent ait répondu « oui  »{} est de $\\frac{3}{5}$ , soit $p(0) = \\frac{3}{5}$.\n\nOn veut déterminer la probabilité, notée $p$, qu’un adolescent ait déjà consommé du cannabis.\n\nOn a donc $p(C)= p$.\n\n• Justifier que la probabilité qu’un adolescent ait répondu « oui » sachant qu’il n’a jamais consommé de cannabis est $\\frac{1}{6}$.\n\n• On a représenté en annexe l’arbre de probabilités représentant la situation. Compléter l’arbre sur l’**annexe 2 à rendre avec la copie**.\n\n• Démontrer que la probabilité $p$ qu’un adolescent ait déjà consommé du cannabis vérifie l’équation :\n\n\\[\\frac{2}{3}p+\\frac{1}{6}=\\frac{3}{5}.\\]\n\n• En déduire la valeur de $p$.\n\n• Sachant qu’un adolescent a répondu « non » pendant l’enquête, quelle est la probabilité qu’il n’ait jamais consommé de cannabis ?\n\n**ANNEXES à RENDRE avec la COPIE**\n\n**Annexe 1.**\n\n[Figure]\n\n**Annexe 2.**\n\n[Figure]\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-23-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-23-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-23-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au\nbrouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse\nn’apporte ni ne retire de point.\n\n**Question 1**\n\nOn considère la fonction définie sur $\\mathbb{R}$ par $f(x) = -x^2 - x + 6$. On admet que l’une\ndes quatre courbes ci-dessous représente la fonction $f$. Laquelle ?\n\n**a.  **  .\n\n[Figure]\n**b.  **\n\n[Figure]\n**c.  **\n\n[Figure]\n**d.  **\n\n[Figure]\n\n**Question 2**\n\nOn pose pour tout réel $x$ : $A(x) = \\e^{2x}$. On a alors, pour tout $x \\in \\mathbb{R}$ :\n\n**a.  **$A(x) = 2\\e^{x}$**b.  **$A(x) = \\e^{x^2} $**c.  **$A(x) = \\e^x + \\e^2$**d.  **$A(x) = \\left(\\e^x\\right)^2$.\n\n**Question 3**\n\nLe plan est muni d’un repère orthonormé.\n\nLes droites d’équations $2x + y + 1 = 0$ et $3x -2y + 5 = 0$\n\n**a.  **sont sécantes en $A(1 ; 1)$. | \n**b.  **sont sécantes en $B(1 ; -1)$.\n\n**c.  **sont sécantes en $C(-1 ; 1)$. | \n**d.  **ne sont pas sécantes.\n\n**Question 4**\n\nLe plan est muni d’un repère orthonormé.\n\nLes droites d’équations $x + 3y-5 = 0$ et $3x -y+ 6 = 0 $ sont :\n\n**a.  ** perpendiculaires. | **b.  **  sécantes non perpendiculaires.\n**c.  **parallèles. | **d.  **confondues.\n\n**Question 5**\n\nOn considère la fonction Python ci-dessous :\n\n```python\n\ndef suite(n) :\n\tu=2\n\tk=0\n\twhile k<n :\n\t\tu=u+k\n\t\tk=k+1\n\treturn u\n\n```\n\nQuelle valeur renvoie l’appel suite(5) ?\n\n**a.  ** $5$**b.  ** $8$**c.  **$12$**d.  ** $17$.\n\n**Exercice 2  5 points**\n\nOn considère la fonction $f$ définie sur $[0 ; +\\infty[$ par \\[f(x) =\\dfrac{\\e^x}{1+x}.\\]\nOn note $\\mathcal{C}_f$ la représentation graphique de $f$ dans un repère du plan.\n\n• Déterminer les coordonnées du point A, point d’intersection de la courbe $\\mathcal{C}_f$\navec l’axe des ordonnées.\n\n• La courbe $\\mathcal{C}_f$ coupe-t-elle l’axe des abscisses ? Justifier la réponse.\n\n• On note $f'$ la dérivée de la fonction $f$ sur $[0 ; +\\infty[$. Montrer que, pour tout\nréel $x$ de l’intervalle $[0; +\\infty[$, \\[f'(x) =\\dfrac{x\\e^x}{(1 + x)^2}.\\]\n• Étudier le signe de $f'(x)$ sur $[0 ; +\\infty[$. En déduire le sens de variation de $f$ sur\n$[0 ; +\\infty[$.\n\n• On note $\\mathcal{T}$ la tangente à $\\mathcal{C}_f$ au point B d’abscisse 1,6. La tangente $\\mathcal{T}$ passe-t-elle par l’origine du repère ? Justifier la réponse.\n\n*Remarque : {le texte donnait A mais A était déjà défini autrement}*\n\n**Exercice 3  5 points**\n\n*Dans cet exercice, pour tout évènement A, on note $\\overline{A}$ son évènement contraire, $p(A)$ sa probabilité et, si $B$ est un évènement de probabilité non nulle, $p_B(A)$ la probabilité conditionnelle de $A$ sachant $B$.*\n\nUne entreprise a fabriqué en un mois 1500 chaudières, dont $900$ chaudières à\ncheminée et $600$ chaudières à ventouse.\n\nOn a constaté, dans ce lot, que :\n\n• 1\\,\\% des chaudières à cheminées ont un défaut\n\n• 6\\,\\% des chaudières à ventouses ont un défaut.\n\nOn prélève au hasard le numéro de série d’une chaudière de la production de ce\nmois.\n\nOn considère les évènements suivants :\n\n• $C$ : « Le numéro de série est celui d’une chaudière à cheminée  »\n\n• $V$ : « Le numéro de série est celui d’une chaudière à ventouse  »\n\n• $D$ : « Le numéro de série est celui d’une chaudière défectueuse  »\n\n• Recopier et compléter sur la copie le tableau à double entrée suivant :\nnombre de chaudières à cheminée | nombre de chaudières à ventouse | \n  Total\nnombre de chaudières\ndéfectueuses\n |  | \n\nnombre de chaudières non défectueuses\n |  | \n\n Total | 900 | 600 | 1500\n\n• Recopier et compléter l’arbre pondéré suivant :\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que le numéro de série soit celui d’une chaudière\ndéfectueuse.\n\n• Déterminer $P_D(V)$. Interpréter le résultat dans le contexte de l’exercice.\n\n• Les évènements $D$ et $V$ sont-ils indépendants ?\n\n**Exercice 4  5 points**\n\nUn jeu vidéo fait évoluer un personnage sur un parcours semé d’obstacles.\n\nAu début du parcours, ce personnage est doté de 1000 pions noirs dans son sac et il\nn’a pas de pion blanc.\n\nLe nombre de pions noirs diminue au cours du jeu.\n\nLe personnage gagne 10 pions blancs par minute jouée.\n\nChaque partie est chronométrée et dure 45 minutes. Au bout des 45 minutes, la\npartie s’arrête et le joueur a gagné si le nombre de pions blancs gagnés est supérieur\nou égal au nombre de pions noirs du sac.\n\n• Étude de l’évolution du nombre de pions blancs\n\nOn note $u_n$ le nombre de pions blancs obtenus au bout de $n$ minutes de jeu.\n\nAinsi $u_0 = 0$.\n\nDéterminer la nature de la suite $\\left(u_n\\right)$ et en déduire, pour tout entier $n$, l’expression\nde $u_n$ en fonction de $n$.\n\n• Étude de l’évolution du nombre de pions noirs\n\nLucas estime qu’au cours d’une partie, le nombre de ses pions noirs diminue de 2\\,\\%\npar minute. Il voudrait savoir si cette évolution est suffisante pour gagner, ou s’il doit\npoursuivre son entraînement.\n\nOn note $v_n$ le nombre de pions noirs restant à la $n$-ième minute.\n\nAinsi $v_0 = 1000$.\n\n• Justifier que $v_1 = 980$.\n\n• Déterminer la nature de la suite $\\left(v_n\\right)$ et en déduire, pour tout entier $n$,\nl’expression de $v_n$ en fonction de $n$.\n\n• On a calculé les premiers termes des suites $\\left(u_n\\right)$ et $\\left(v_n\\right)$ à l’aide d’un tableur. La feuille de calcul est donnée ci-dessous.\nLes termes de la suite $\\left(v_n\\right)$ ont été arrondis à l’unité.\nLucas peut-il gagner la partie ?\n\n}m{0.35cm}X|}}\n\n | A | B | C\n\n1 | $n$ $u_n$ $v_n$\n\n2 | 0 | 0 | 1000\n\n3 | 1 | 10 | 980\n\n4 | 2 | 20 | 960\n\n5 | 3 | 30 | 941\n\n6 | 4 | 40 | 922\n\n7 | 5 | 50 | 904\n\n8 | 6 | 60 | 886\n\n9 | 7 | 70 | 868\n\n10 | 8 | 80 | 851\n.........\n41 | 39 | 390 | 455\n\n42 | 40 | 400 | 446\n\n43 | 41 | 410 | 437\n\n44 | 42 | 420 | 428\n\n45 | 43 | 430 | 419\n\n46 | 44 | 440 | 411\n\n47 | 45 | 450 | 403\n\n48 | 46 | 460 | 395\n\n49 | 47 | 470 | 387\n\n50 | 48 | 480 | 379\n\n51 | 49 | 490 | 372\n\n52 | 50 | 500 | 364",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-24-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-24-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-24-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples (QCM).\n\nLes cinq questions sont indépendantes.\n\n Pour chacune des questions, une seule des quatre réponses est exacte.\n\nIndiquer sur la copie le numéro de la question ainsi que la réponse choisie.\n\n Aucune justification n’est attendue.\n\nUne réponse juste rapporte un point, une réponse fausse ou l’absence de réponse n’enlèvent pas de point.\n\n**Question 1**\n\nDans un repère orthonormé, un vecteur normal à la droite d’équation $4x+5y-32=0$ est le vecteur :\n\n**a.  ** $\\vv{v}\\ \\binom{-5}{4} $**b.  ** $\\vv{v}\\ \\binom{-4}{5} $**c.  **$\\vv{v}\\ \\binom{4}{5} $**d.  ** $\\vv{v}\\ \\binom{5}{4}$.\n\n**Question 2**\n\nDans un repère orthonormé, le projeté orthogonal du point A(7 ; 9) sur la droite d’équation\n\n$4x+5y-32=0$ est le point :\n\n**a.  ** H(7 ; 0,8) | **b.  ** H(3 ; 4) | **c.  ** H(4 ; 3,2) | **d.  **  H(4 ; 5).\n\n**Question 3**\n\nDans un repère orthonormé, une équation du cercle de centre A$(-1 ; 3)$ et de rayon 2 est :\n\n**a.  ** $ x^2-1+y^2=2^2 $**b.  ** $x^2+2x+1+y^2-6y+9=2 $\n**c.  **$(x+1)^2+(y-3)^2=2^2 $**d.  ** $(x-1)^2+(y+3)^2=2^2$.\n\n**Question 4**\n\nDans un repère orthonormé, la parabole d’équation $y=3x^2-9x+5$ a pour sommet le point S et pour axe de symétrie la droite $\\Delta$. Les coordonnées de S et l’équation de $\\Delta$ sont :\n\n**a.  ** $ S\\left(\\dfrac{3}{2} ; -\\dfrac{7}{4}\\right)$ et $\\Delta : x=\\dfrac{3}{2}$**b.  ** $S\\left(\\dfrac{3}{2} ; -\\dfrac{7}{4}\\right)$ et $\\Delta : y=-\\dfrac{7}{4}$\n**c.  **$ S(3 ; 5) $ et $\\Delta : x = 3$ | **d.  ** $S(3 ;5)$ et $\\Delta : y = 5$.\n\n**Question 5**\n\nOn considère l’inéquation $- 3x^2 + 9x-5 > 0$. L’ensemble $\\mathscr{S}$ des solutions de cette inéquation est ($x_1$ et $x_2$ sont deux réels tels que $x_1< x_2 $ pour les propositions **b.** et **d.**) :\n\n**a.  ** $ \\emptyset$**b.  **de la forme $]-\\infty ; x_1 [ \\cup ] x_2 ; +\\infty [ $\n**c.  **$\\mathbb{R} $**d.  **de la forme $  ] x_1 ; x_2 [$.\n\n**Exercice 2  5 points**\n\nOn considère une fonction $f$ définie et dérivable sur l’intervalle $[-4 ; 2]$.\n\nLa fonction dérivée de $f$ est notée $f'$.\n\nDans le repère orthonormé ci-dessous, la courbe $\\mathcal{C}$ est la courbe représentative de $f$ sur l’intervalle $[-4 ; 2]$.\n\nLe point A est le point de la courbe $\\mathcal{C}$ d’abscisse $- 1$.\n\nLa droite $\\mathcal{T}$ est la tangente à la courbe $\\mathcal{C}$ en A.\n\n[Figure]\n\n• Par lecture graphique, donner la valeur de $f'(-1)$.\n\n• Résoudre, graphiquement, l’inéquation $f'(x)\\leqslant 0$.\n\nOn admet que la fonction $f$ est définie sur $[-4 ; 2]$ par $f(x)=(-x^2 + 2,5x-1)\\e^x$.\n\n• Vérifier que, pour tout réel $x$ de l’intervalle $[-4 ; 2]$,\n\n\\[f'(x)= (- x^2 + 0,5x + 1,5)\\e^x.\\]\n\n• Étudier le signe de la fonction $f'$ sur l’intervalle $[-4 ; 2]$.\n\n• En déduire les variations de $f$ sur l’intervalle $[-4 ; 2]$.\n\n**Exercice 3  5 points**\n\nLaura reçoit chaque jour beaucoup de courriels. Pour se protéger des courriels indésirables, elle achète un logiciel anti-spam.\n\nChaque jour,\n\n• 35\\,\\% des courriels reçus par Laura sont indésirables ;\n\n• 95 \\,\\% des courriels indésirables sont automatiquement bloqués par le logiciel anti-spam.\n\n• Parmi les courriels qui ne sont pas indésirables, le logiciel anti-spam en bloque 2\\,\\%.\n\nOn choisit au hasard un courriel reçu par Laura.\nChaque courriel a la même probabilité d’être choisi.\n\nOn considère les évènements suivants :\n\n• $I$ : « le courriel choisi est indésirable  »,\n\n• $S$ : « le logiciel anti-spam bloque le courriel choisi  ».\n\nPour tout évènement $A$, on note $\\overline{A}$ l’évènement contraire de l’évènement A.\n\nPour tout évènement $A$ et $B$ avec $B$ un évènement de probabilité non nulle, la probabilité de $A$ sachant $B$ est notée $ p_{B}(A)$.\n\n• Recopier et compléter sur la copie l’arbre de probabilité traduisant la situation.\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que le courriel reçu par Laura ne soit pas indésirable et soit bloqué par le logiciel anti-spam.\n\n• Montrer que $p(S)= 0,3455$.\n\n• Le logiciel anti-spam a bloqué un courriel reçu par Laura. Calculer la probabilité que ce courriel soit indésirable. On donnera le résultat arrondi à $10^{-3}$.\n\n• Le fournisseur du logiciel anti-spam affirme que son logiciel se trompe dans moins de 2\\,\\% des cas. Est-ce vrai ? Justifier votre réponse.\n\n**Exercice 4  5 points**\n\nDurant le mois de janvier 2020, une entreprise produit 2500 flacons de parfum ce qui correspond exactement au nombre de flacons commandés. Le propriétaire de l’entreprise décide d’augmenter chaque mois la production de 108 flacons et il espère que le nombre de flacons commandés augmentera chaque mois de 3,8 \\,\\%.\n\nOn considère la suite ($f_n)$ où pour tout entier naturel $n$, $f_n$ modélise le nombre de flacons produits lors du mois de rang $n$ après janvier 2020 ; ainsi $f_0$ est le nombre de flacons produits en janvier 2020, $f_1$ le nombre de flacons produits en février 2020, etc.\n\nDe la même manière, on considère la suite $(c_n)$ où pour tout entier naturel $n$, $c_n$ modélise le nombre potentiel de flacons commandés lors du mois de de rang $n $ après janvier 2020.\n\nOn a donc $f_0 = c_0 = 2 500$.\n\n• Déterminer, en expliquant les calculs effectués, le nombre de flacons produits et le nombre potentiel de flacons commandés en février 2020.\n\n• Déterminer la nature des suites $(f_n)$ et $(c_n)$.\n\n• Exprimer, pour tout entier $n$, $f_n$ et $c_n$ en fonction de $n$.\n\n• On admet que, selon ce modèle, au bout d’un certain nombre de mois le nombre potentiel de flacons commandés dépassera le nombre de flacons produits.\n\nReproduire et compléter sur la copie l’algorithme ci-contre, écrit en Python, afin qu’après son exécution la variable $n$ contienne le nombre de mois à attendre après le mois de janvier 2020 pour que le nombre potentiel de flacons commandés dépasse le nombre de flacons produits.\n\n|}\n\nn = 0\n\nf = 2500\n\nc = 2500\n\nwhile $\\dots$ :\n\nn = $\\dots$\n\nf = $\\dots$\n\nc = $\\dots$\n\n• De début janvier 2020 à fin décembre 2020, la production globale dépassera-t-elle le nombre de commandes potentielles ? Expliquer votre démarche.\n\nOn rappelle que :\n\n• Si $(u_n)$ est une suite arithmétique de premier terme $u_0$, alors, pour tout entier naturel $n$,\n\\[u_0+ u_1+\\dots+u_n=\\dfrac{(n+1)(u_0+u_n)}{2}\\]\n\n• Si $(v_n)$ est une suite géométrique de raison $q\\not= 1$, alors, pour tout entier naturel $n$,\n\n\\[v_0+v_1+\\dots+v_n=v_0\\dfrac{1-q^{n+1}}{1-q}\\]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-25-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-25-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-25-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point.\n\n**Question 1** :\n\nDans le plan muni d’un repère orthonormé, l’ensemble des points M de coordonnées $(x ; y)$ vérifiant : $(x + 1)^2+(y - 1)^2 = 9$ est :\n\n**a.  ** un cercle | **b.  ** une droite | **c.  **une parabole | **d.  **l’ensemble vide .\n\n**Question 2** :\n\nCombien y-a-t-il de fonctions polynômes du second degré qui s’annulent en 1 et en 3 ?\n\n**a.  ** $0$**b.  ** $ 1 $ seule | **c.  **$2$**d.  ** une infinité.\n\n**Question 3** :\n\nUne fonction polynôme du second degré :\n\n**a.  ** est nécessairement de signe constant sur $\\mathbb{R}$**b.  **n’est jamais de signe constant sur $\\mathbb{R}$ $ $**c.  **est nécessairement positive sur $\\mathbb{R}$**d.  ** peut être ou non de signe constant sur $\\mathbb{R}$.\n\n**Question 4** :\n\nPour tout réel $x$, $\\e^{2x+1}=$\n\n**a.  ** $\\e^{2x} + \\e $**b.  ** $\\e^{2x} \\times \\e $**c.  **$(\\e^{x+1})^2 $**d.  ** $(2x+1)\\times \\e$.\n\n**Question 5** :\n\nDans un repère orthonormé, la droite $d$ d’équation cartésienne $2x-5y-4=0$\n\n**a.  **coupe l’axe des ordonnées au point de coordonnées $(0 ; -4)$**b.  **passe par le point de coordonnées $(2 ; 0,2)$**c.  **admet  $\\vv{u}\\ \\binom{2}{-5}$ pour vecteur normal | **d.  **admet $\\vv{u}\\ \\binom{2}{-5}$   pour vecteur directeur.\n\n **Exercice 2  5 points**\n\nLe principe d’un Escape Game est le suivant : une équipe de participants est enfermée à l’intérieur d’une salle à thème et doit réussir à en sortir en moins d’une heure (on parle alors de partie réussie). Au-delà d’une heure, les participants sont libérés et la partie est perdue.\n\nUn exploitant d’Escape Game propose à ses participants de faire deux parties à la suite : la première partie se déroule dans la salle à thème « Espion  », la seconde partie dans la salle à thème « Musée  »{}. Il dispose des données suivantes :\n\n• lorsqu’une équipe joue dans la salle à thème « Espion  »{}, la probabilité qu’elle réussisse sa partie « Espion  »{} est égale à 0,5 ;\n\n• lorsqu’une équipe a réussi la partie « Espion », la probabilité qu’elle réussisse sa partie « Musée  »{} est égale à 0,6 ;\n\n• lorsqu’une équipe n’a pas réussi la partie « Espion  », la probabilité qu’elle réussisse sa partie « Musée  »{} est égale à 0,45.\n\nUne équipe est choisie au hasard. On note les événements suivants :\n\n• $E$ : « l’équipe réussit la partie « Espion  »{} ;\n\n• $M$ : « l’équipe réussit la partie « Musée  ».\n\n• Sur la copie, recopier et compléter l’arbre de probabilités suivant :\n\n[Figure]\n\n[Figure]\n\n• Déterminer la probabilité que l’équipe réussisse les deux parties.\n\n• Montrer que la probabilité que l’équipe réussisse la partie « Musée  »{} est égale à 0,525.\n\n• Quelle est la probabilité qu’une équipe échoue à la partie « Espion  »{} sachant qu’elle a réussi la partie « Musée  »{} ? On donnera la réponse arrondie à $10^{-2}$.\n\n• Pour chacune des deux parties qui sont gagnées, une équipe reçoit 2 € de réduction pour une prochaine visite. Elle peut donc recevoir 0, 2 ou 4 € de réduction.\n\nSi un très grand nombre d’équipes jouent les deux parties, quel est le montant moyen de la réduction obtenue à la fin des deux parties ? Expliquer la démarche.\n\n**Exercice 3  5 points**\n\nEn France métropolitaine, 2018 a été l'année la plus chaude d’après les relevés météorologiques. La température moyenne y a été de 14 \\textcelsius{} ; elle a dépassé de 1,4 \\textcelsius{} la normale de référence calculée sur la période 1981-2010. (*Source : site Météo France*)\n\n• Pour modéliser la situation, on considère l’année 2018 comme l’année zéro et on suppose que cette hausse moyenne de 1,4 \\textcelsius{} par an se poursuit chaque année. Pour tout entier naturel $n$, on note alors $T_n$ la température moyenne annuelle en France pour l’année 2018+$n$.\n\n• Quelle est la nature de la suite $\\left(T_n\\right)$ ainsi définie ? On donnera son premier terme et sa raison.\n\n• On considère qu’au-delà d’une température moyenne de 35 \\textcelsius{} les corps ne se refroidissent pas et il devient insupportable pour les humains de continuer à habiter cette région que l’on qualifie alors d’inhabitable.\n\nSelon le modèle considéré, en quelle année la France deviendrait-elle inhabitable pour les humains ? Justifier.\n\n• À cause du réchauffement climatique, certaines régions risquent de connaître une baisse de 10\\,\\% par an des précipitations moyennes annuelles mesurées en millimètres (mm). Dans une région du nord de la France, les précipitations moyennes annuelles étaient de 673 mm  en 2018. On considère l’année 2018 comme l’année zéro et on suppose que cette baisse de 10\\,\\% par an se poursuit chaque année. Pour tout entier naturel $n$, on note $P_n$ les précipitations annuelles moyennes en mm dans cette région pour l’année $2018+n$.\n\n• Quelle est la nature de la suite $\\left(P_n\\right)$ ainsi définie ? On donnera son premier terme et sa raison.\n\n• Pour tout entier naturel $n$, exprimer $P_n$ en fonction de $n$.\n\n• On donne le programme Python suivant :\n\n```python\n\ndef precipitations(J):\n\tI=673\n\tn=0\n\twhile I > J:\n\t\tI = 0.9*I\n\t\tn = n+1\nreturn n+2018\n\n```\n\nL’exécution de « precipitations(300)  »{} renvoie la valeur 2026. Que représente cette valeur pour le problème posé ?\n\n**Exercice 4  5 points**\n\nSoit $f$ la fonction définie sur $[0 ; +\\infty[$ par\n\n\\[f(x)= -x^2 +2x + 4.\\]\n\nDans le plan muni d’un repère orthonormé, on note $\\mathcal{C}$  sa courbe représentative.\n\n• Déterminer les variations de la fonction $f$ sur $[0 ; +\\infty[$ .\n\n• Déterminer la valeur exacte de l’abscisse du point A, intersection de la courbe $\\mathcal{C}$ et de l’axe des abscisses, puis en donner une valeur approchée à $10^{-2}$ près.\n\n• On note $\\mathcal{T}$ la tangente à la courbe $\\mathcal{C}$ au point B d’abscisse 2.\nDéterminer l’équation réduite de la droite $\\mathcal{T}$\n\n• Tracer la droite $\\mathcal{T}$ sur le graphique fourni **en annexe, qui est à rendre avec la copie**.\n\n• On admet que la courbe $\\mathcal{C}$ est toujours en-dessous de la droite $\\mathcal{T}$.\n\nLa société Logo reçoit une commande de l’entreprise RapidResto, qui lui demande de confectionner des logos dans des plaques rectangulaires de largeur 4 dm  et de hauteur 8 dm  selon le modèle ci-dessous.\n\nLe bord supérieur du logo est modélisé par la courbe $\\mathcal{C}$ tracée dans le repère orthonormé figurant sur l’annexe dont l’unité graphique est le décimètre (dm).\n\n* Les figures ci-dessous ne sont pas à l’échelle*.\n\n[Figure]\n[Figure]\n\nLogo à réaliser | Découpe selon la diagonale\n\nDans un souci d’économie, l’entreprise Logo espère pouvoir réaliser deux logos identiques dans une seule plaque, en la coupant dans sa diagonale.\n\n Est-ce possible ? Justifier à l’aide des questions précédentes.\n\n**ANNEXE**\n\n**Exercice 4, question 4**.\n\n **À rendre avec la copie**\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-26-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-26-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-26-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point.\n\n**Question 1**\n\nPour tout réel $x,\\dfrac{\\e^{2x}}{\\e^{x+1}}$ est égale à :\n\n**a.  ** $\\e^{x-1} $**b.  ** $\\e^{3x+1} $**c.  **$\\dfrac{2x}{x+1} $**d.  ** $ \\e$.\n\n**Question 2**\n\nDans le plan muni d’un repère, les courbes représentatives des fonctions\n\\[x \\mapsto 15x^2 + 10x - 1 \\ \\text{et  }\\ x\\mapsto  19x^2 - 22x + 10\\] ont :\n\n**a.  **  aucun point\nd'intersection | **b.  ** un seul point d'intersection | **c.  **deux points d'intersection | **d.  **quatre points\nd'intersection.\n\n**Question 3**\n\nLe plan est rapporté à un repère orthonormé. Le cercle de centre A de\ncoordonnées $(3 ; - 1)$ et de rayon 5 a pour équation cartésienne :\n\n**a.  ** $(x + 3)^2 + ( y - 1)^2 = 25$**b.  ** $( x - 3)^2 + ( y + 1)^2 = 5 $\n**c.  **$(x + 3)^2 + ( y - 1)^2 = 5 $**d.  ** $( x - 3)^2 + ( y + 1)^2 = 25$.\n\n**Question 4**\n\nDans un repère orthonormé, la droite $d$ d’équation cartésienne\n$3 x + 2 y + 4 = 0$ admet un vecteur normal de coordonnées :\n\n**a.  ** $\\binom{\\phantom{-}2}{-3}$**b.  **$\\binom{-3}{\\phantom{-}2}$**c.  **$\\binom{3}{2}$**d.  **$\\binom{2}{3}$ .\n\n**Question 5**\n\nLe plus petit entier naturel $n$ tel que la somme $1 + 2 + 3 + 4 + \\dots + n$ soit\nsupérieure à 5000 est égal à :\n\n**a.  ** $1000 $**b.  ** $ 500 $**c.  **$ 200$**d.  ** $100$.\n\n**Exercice 2  5 points**\n\nOn considère la fonction dérivable $f$ définie sur $\\mathbb{R}$ par\n\n\\[f(x) = 8x^3 - 6x^2 - 2.\\]\n\nOn note $f'$ la fonction dérivée de la fonction $f$.\n\nSoit $\\mathcal{C}$ la courbe représentative de $f$ dans un plan muni d’un repère orthogonal.\n\n• Justifier que pour tout réel $x$, \\[f(x) = (x - 1)\\left( 8x^2 + 2x + 2\\right).\\]\n• En déduire que la courbe $\\mathcal{C}$ coupe l’axe des abscisses en un seul point A dont on donnera\nles coordonnées.\n\n• Justifier que pour tout réel $x$, $f'(x) = 12x(2x - 1)$.\n\n• En déduire le tableau de variations de la fonction $f$.\n\n• Le point B de coordonnées $\\left(0 ; -\\dfrac{5}{2}\\right)$ appartient-il à la tangente T à la courbe $\\mathcal{C}$ au point $B$\nd’abscisse $x = \\dfrac{1}{2}$ ? Justifier.\n\n**Exercice 3  5 points**\n\nUn parfumeur propose l’un de ses parfums, appelé « Fleur Rose  », et cela uniquement avec\ndeux contenances de flacons : un de 30 ml  ou un de 50 ml. Pour l'achat d'un flacon « Fleur Rose  », il propose une offre promotionnelle sur un autre parfum appelé « Bois d’ébène  ».\n\nOn dispose des données suivantes :\n\n• 58\\,\\% des clients achètent un flacon de parfum « Fleur Rose  »{} de 30 ml et, parmi ceux là, 24\\,\\% achètent également un flacon du parfum « Bois d’ébène  » ;\n\n• 42\\,\\% des clients achètent un flacon de parfum « Fleur Rose  »{} de 50 ml  et, parmi ceux là,\n13\\,\\% achètent également un flacon du parfum « Bois d’ébène  ».\n\nOn admet qu’un client donné n’achète qu’un seul flacon de parfum « Fleur de Rose  »{} (soit en\n30 ml soit en 50 ml), et que s’il achète un flacon du parfum « Bois d’ébène  », il n’en achète\naussi qu’un seul flacon.\n\nOn choisit au hasard un client achetant un flacon du parfum « Fleur Rose  ». On considère les\névènements suivants :\n\n• $F$ : « le client a acheté un flacon « Fleur Rose  »{} de 30 ml  » ;\n\n• $B$ : « le client a acheté un flacon « Bois d’ébène  ».\n\n• Construire un arbre pondéré traduisant les données de l’exercice.\n\n• Calculer la probabilité $p(F \\cap B)$.\n\n• Calculer la probabilité que le client ait acheté un flacon « Bois d’ébène  ».\n\n• Un flacon « Fleur Rose  »{} de 30 ml est vendu 40 €, un flacon « Fleur Rose  »{} de 50 ml est vendu 60 € et un flacon « Bois d’ébène  »{} 25 €.\n\nOn note $X$ la variable aléatoire correspondant\nau montant total des achats par un client du parfum « Fleur Rose  ».\n\n• Déterminer la loi de probabilité de $X$.\n\n• Calculer l’espérance de $X$ et interpréter le résultat dans le contexte de l’exercice.\n\n**Exercice 4  5 points**\n\nD’après l’ADEME (Agence De l’Environnement et de la Maîtrise de l’Énergie), chaque Français\na produit une masse moyenne de 365 kg  de déchets ménagers en 2018.\n\nUn maire, étant informé que la masse moyenne de déchets ménagers dans sa commune en\n2018 était de 400 kg  par habitant, décide d’une campagne annuelle de sensibilisation au\nrecyclage qui conduit à une réduction de cette production de 1,5\\,\\% par an, et cela dès\nl’année 2019.\n\nOn modélise alors la masse moyenne de déchets ménagers par habitant calculée en fin\nd’année dans cette commune par une suite $(d_n)$ où pour tout entier naturel $n$, $d_n$\ncorrespond à la masse moyenne de déchets ménagers par habitant, en kg, pour l’année\n2018+ $n$.\n\nAinsi, $d_0 = 400$.\n\n• Prouver que $d_1 = 394$. Interpréter ce résultat.\n\n• Déterminer la nature de la suite $(d_n)$. Préciser sa raison et son premier terme.\n\n• Pour tout entier naturel $n$, exprimer $d_n$ en fonction de $n$.\n\n• D’après le tableau de valeurs suivant, en quelle année la masse moyenne de déchets\nménagers par habitant deviendra-t-elle inférieure à 365 kg ?\n\n$n$0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8\n\n$d_n$400 | 394 | 388,09 | 382,27 | 376,53 | 370,89 | 365,32 | 359,84 | 354,45\n\n• Écrire une fonction Python qui retourne l’année à laquelle la masse moyenne de déchets\nménagers par habitant de la commune devient inférieure à 365 kg.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-27-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-27-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-27-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions.\n\n Pour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondante à la réponse choisie.\n\n Aucune justification n’est demandée mais il peut être\nnécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans\nréponse n’apporte ni ne retire de point.\n\n**Question 1 **\n\nSoit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = \\e^{100x}$ . Alors :\n\n**a.  ** $g$ est croissante sur $\\mathbb{R}$. | **b.  ** $g $ est décroissante sur $\\mathbb{R}$.\n**c.  **$g$ change de sens de variation sur $\\mathbb{R}$. | **d.  ** aucune des propositions **a. **, **b. ** et **c. ** n’est correcte.\n\n**Question 2**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = 100x^2 + 10x + 1$. Dans le plan muni d’un repère\northogonal, la courbe représentative de la fonction $f$ est une parabole dont l’axe de\nsymétrie a pour équation :\n\n**a.  ** $x = 10 $**b.  ** $x = -10 $**c.  **$x = 0,05 $**d.  ** $ x = -0,05$.\n\n**Question 3**\n\nSoit $a$ et $b$ les fonctions définies sur $\\mathbb{R}$ par $a(x) = 3x^2 + 15x+ 1$ et\n$b(x) = 25x^2 + 5x - 100$. Dans le plan muni d’un repère orthonormé les courbes\nreprésentatives des fonctions $a$ et $b$ ont :\n\n**a.  ** 0 point d’intersection | **b.  ** 1 point d’intersection\n**c.  **2 points d’intersection | **d.  **4 points d’intersection.\n\n**Question 4**\n\nLa somme $1 + 5 + 5^2 + \\dots + 5^{10}$ est égale à :\n\n**a.  ** $ 2 441 406$**b.  ** $271 $**c.  **$ 5^{55}$**d.  ** $ 12 207 031$.\n\n**Question 5**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ dont la représentation graphique $\\mathcal{C}_f$ est donnée ci-dessous.\nOn sait de plus que la courbe $\\mathcal{C}_f$ admet deux tangentes horizontales : une au point d’abscisse\n$-1$ et l’autre au point d’abscisse 3.\n\n[Figure]\n\nAlors le réel $f'(-1)\\times f'(3)$  est :\n\n**a.  **strictement positif | **b.  **strictement négatif | **c.  ** égal à 0 | **d.  **égal à $f'(-3)$.\n\n**Exercice 2  5 points**\n\nDans le plan muni d’un repère, on a tracé la courbe représentative $\\mathcal{C}_f$ d’une fonction $f$ définie et dérivable sur $\\mathbb{R}$. On note $f'$ la dérivée de $f$.\n\nOn sait que la courbe $\\mathcal{C}_f$ admet exactement deux tangentes horizontales :\n\n• l’axe des abscisses comme tangente à la courbe $\\mathcal{C}_f$ au point $A(-1 ; 0)$ ;\n\n• la droite $T_B$ comme tangente à la courbe $\\mathcal{C}_f$ au point $B\\left(\\dfrac{1}{3} ; -\\dfrac{32}{27}\\right)$.\n\n[Figure]\n\n• Par lecture graphique, donner les solutions de l’équation $f(x)=0$.\n\nLa fonction $f$ est définie sur $\\mathbb{R}$ par $f(x)=x^3+x^2-x-1$. On note $f'$ la dérivée de $f$.\n\n• Déterminer $f'(x)$ pour tout réel $x$.\n\n• En déduire le tableau de variations de $f$.\n\n• En utilisant ce qui précède, déterminer la position relative de la courbe $\\mathcal{C}_g$ de la fonction $g$ définie sur $\\mathbb{R}$ par $g(x)=x^3+x^2$ et de la droite $D$ d’équation $y=x+1$.\n\n**Exercice 3  5 points**\n\nDans cet exercice et si cela est nécessaire, les résultats seront arrondis à 0,1.\n\nLe graphique ci-contre illustre l’évolution du nombre (en milliers) de voitures électriques immatriculées en France entre 2015 et 2018.\n\n[Figure]\n\n• On cherche à modéliser l’évolution du nombre (en milliers) de voitures électriques immatriculées en France à compter de l’année 2015 à l’aide d’une suite. On hésite entre deux modèles :\n\n• Premier modèle :\n\non fait l’hypothèse que ce nombre augmente de 21\\,\\% par an. On définit alors une suite $\\left(u_n\\right)$ où, selon ce modèle, $u_n$ est le nombre (en milliers) de voitures électriques immatriculées en France l’année $2015+n$ avec $n\\in \\mathbb{N}$. Ainsi, on a $u_0=17,3$.\n\n• Second modèle :\n\non définit la suite $\\left(v_n\\right)$ par $v_0= 17,3$ et pour tout entier naturel $n$,\n \\mbox{$v_{n+1}= 0,7v_n + 10$}. D’après ce modèle et pour tout entier naturel $n$, $v_n$ est le nombre (en milliers) de voitures électriques immatriculées en France l’année $2015+n$.\n\n• Donner les valeurs des réels $u_1$, $u_2$, $u_3$, $v_1$, $v_2$ et $v_3$.\n\n• Des deux modèles, lequel apparaît le mieux adapté pour modéliser à l’aide d’une suite l’évolution du nombre de voitures électriques immatriculées en France à compter de l’année 2015 donnée dans le graphique ? Argumenter.\n\n• Dans ce qui suit, on choisit de modéliser le nombre de voitures immatriculées en France à compter de l’année 2015 à l’aide de la suite $\\left(u_n\\right)$ définie dans la question **1**.\n\n• Donner la nature de la suite $\\left(u_n\\right)$ et préciser sa raison.\n\n• Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.\n\n• On considère l’algorithme en langage Python ci-dessous.\n\n```python\n\nu=17.3\nn=0\nwhile u<50 :\n  u=1.21*u\n  n=n+1\n\n```\n\nQuelle est la valeur de la variable $n$ à la fin de l’exécution de cet algorithme ? Interpréter ce\nrésultat dans le contexte de l’exercice.\n\n**Exercice 4  5 points**\n\nUn jeu est organisé à partir d’un sac contenant 6 jetons rouges et 4 jetons noirs. Les jetons\nsont indiscernables au toucher.\n\nUn joueur prend deux jetons au hasard dans le sac selon le déroulé suivant :\n\n• le joueur prend un premier jeton au hasard dans le sac et il met le jeton de côté ;\n\n• le joueur prend un second jeton au hasard dans le sac et il met le jeton de côté.\n\nOn note :\n\n• $R_1$ l’évènement « le premier jeton tiré est de couleur rouge  »;\n\n• $R_2$ l’évènement « le second jeton tiré est de couleur rouge  ».\n\n• Recopier sur la copie et compléter l’arbre ci-dessous :\n\n[Figure]\n\n[Figure]\n\n• On considère l’évènement $A$  « le joueur obtient deux jetons de couleur rouge  ».\n\n• Déterminer la probabilité $p(A)$.\n\n• Décrire l’évènement contraire de l’évènement $A$ par une phrase de la forme\n\n« le joueur obtient $\\ldots$  ».\n\n• Montrer que la probabilité que le second jeton tiré soit de couleur rouge est égale à $0,6$.\n\n• Le second jeton tiré est de couleur noire. Que peut-on alors penser de l’affirmation suivante :\n\n« il y a plus de 50\\,\\% de chance que le premier jeton tiré ait été de couleur rouge  »{} ?\n\nJustifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-28-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-28-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-28-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un QCM comportant 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire de point.\n\nLe plan est muni d’un repère orthonormé.\n\n**Question 1**\n\nLa droite $\\mathcal{D}$ de vecteur directeur $\\vv{u}\\ \\binom{-3}{1}$ passant par $A(-1 ; 2)$ a pour équation :\n\n**a.  ** $-3x+y-5=0 $**b.  ** $x+3y-5=0 $**c.  ** $x-3y-5=0 $**d.  ** $3x+y+1=0$.\n\n**Question 2**\n\nOn considère la droite $\\mathcal{D}$ d’équation $5x-8y+9=0$ Alors :\n\n**a.  ** $ A(6 ; 7) $ appartient à $\\mathcal{D}$**b.  ** $\\vv{n}\\ \\binom{5}{8})$ est un vecteur normal à $\\mathcal{D}$\n\n**c.  **$\\mathcal{D}$ coupe l’axe des ordonnées au point $B\\ (0 ; 1) $**d.  ** $\\mathcal{D}$ est parallèle à la droite $\\mathcal{D}'$ d’équation\n\n$2,5x - 4y + 2 = 0$.\n\n**Question 3**\n\nOn considère la fonction $f$ dont la représentation graphique $\\mathcal{C}_f$ est donnée ci-contre. La droite $\\mathcal{D}$ est la tangente à $\\mathcal{C}_f$ au point A(1 ; 1). Le point $B\\ (0 ; -1)$ appartient à la droite $\\mathcal{D}$. Le nombre dérivé $f'(1)$ est égal à :\n\n**a.  ** $1$**b.  ** $\\frac{1}{2}$**c.  **$2$**d.  ** $-2$.\n\n[Figure]\n\n**Question 4**\n\nOn considère une fonction $f$ polynôme du second degré dont le tableau de signes est donné ci-après :\n\n$x$ | $-\\infty$ | $-1$ | $2$ | $+\\infty$\n\n$f(x)$ | $-$0 | + | 0 | $-$Une expression de $f(x)$ peut être :\n\n**a.  ** $2x^2+5x-2 $**b.  ** $-x^2+1 $**c.  **$-x^2+x+2 $**d.  ** $x^2+x-2$.\n\n**Question 5**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x)= x\\e^x$.\nAlors la fonction dérivée de $f$, notée $f'$, est définie sur $\\mathbb{R}$ par :\n\n**a.  ** $ f'(x)= \\e^x$**b.  ** $f'(x)=(x+1)\\e^x$**c.  **$f'(x)=\\e $**d.  ** $f'(x)=   x^2\\e^x$.\n\n**Exercice 2  5 points**\n\nDans un aéroport, les portiques de sécurité servent à détecter les objets métalliques que pourraient emporter certains voyageurs.\n\nOn choisit au hasard un voyageur franchissant un portique. On note :\n\n• $S$ l’évènement « le voyageur fait sonner le portique ».\n\n• $M$ l’évènement « le voyageur porte un objet métallique ».\n\nOn considère qu’un voyageur sur $500$ porte sur lui un objet métallique.\n\nOn remarque que :\n\n• Lorsqu’un voyageur franchit le portique avec un objet métallique, la probabilité que le portique sonne est égale à $0,98$.\n\n• Lorsqu’un voyageur franchit le portique sans objet métallique, la probabilité que le portique ne sonne pas est aussi égale à $0,98$.\n\n• Recopier et compléter l’arbre de probabilités ci-dessous illustrant cette situation :\n\n[Figure]\n\n[Figure]\n\n• Montrer que : $p(S)= 0.021 92$.\n\n On suppose qu’à chaque fois qu’un voyageur franchit le portique, la probabilité que ce portique sonne est égale à 0.02192, et ce de façon indépendante des éventuels déclenchements de sonnerie lors des passages des autres voyageurs.\n\nDeux personnes passent successivement le portique de sécurité. On note $X$ la variable aléatoire donnant le nombre de fois où le portique sonne.\n\n• Justifier qu’on peut modéliser la loi de $X$ par une loi binomiale $\\mathcal{B}(n ; p)$ dont on précisera les paramètres $n$ et $p$.\n\n• Reprendre et compléter le tableau donnant la loi de $X$ :\n\nm{2cm}|}}\n\n$k$0 | 1 | 2\n\n$p(X=k)$ |  | \n\n• Calculer et interpréter l’espérance de $X$ dans le contexte de l’exercice.\n\n**Exercice 3  5 points**\n\nEn 2019, les déchets d'une entreprise sont évalués à 6 000 tonnes.\n\nCette entreprise s'engage à réduire ses déchets de 5\\,\\% chaque année.\n\n• Avec cette politique, quelle quantité de déchets peut envisager l'entreprise pour l'année 2020 ?\n\n• Pour tout entier naturel $n$, on note $d_n$ la quantité de déchets produits en tonne par cette entreprise l'année $2019+n$.\n\nAvec cette notation, on a alors $d_0 =6000$.\n\n• Exprimer $d_{n+1}$ en fonction de $d_n$ pour tout entier naturel $n$.\n\n• Quelle est la nature de la suite $\\left(d_n\\right)$ ?\n\n• Déterminer la quantité totale de déchets produits par l'entreprise entre 2019 et 2023.\n\n*On arrondira le résultat à la tonne près.*\n\n• L'entreprise souhaite savoir au bout de combien d'années d'application de cette politique de réduction des déchets la quantité annuelle produite aura diminué de 40\\,\\% par rapport à la quantité produite en 2019.\n\nRecopier et compléter l'algorithme ci-dessous sur la copie afin qu'il permette de répondre à la question posée :\n\n|}\n\n$D\\longleftarrow 6000$\n\n $N \\longleftarrow 0$\n\nTant que $D \\dotfill $\n\n$D \\longleftarrow \\dotfill $\n\n$N\\longleftarrow N+1$\n\nFin Tant que\n\n**Exercice 4  5 points**\n\nOn procède, chez un sportif, à l'injection intramusculaire d'un produit.\n\nCelui-ci se diffuse progressivement dans le sang. On admet que la concentration de ce produit dans le sang (exprimée en mg/L = milligramme par litre) peut être modélisée par la fonction $f$, définie sur l'intervalle [0 ; 10] par :\n\n\\[f(x)=\\dfrac{6x}{\\e^x} \\]\n\noù $x$ est le temps exprimé en heure.\n\nSa courbe représentative  est donnée ci-dessous dans un repère orthonormé du plan.\n\n[Figure]\n\n• Montrer que pour tout $x\\in [0 ; 10]$, la fonction dérivée de $f$, notée $f'$, a pour expression :\n\n\\[f'(x)=\\dfrac{6-6x}{\\e^x}.\\]\n\n• Étudier le signe de $f'(x)$ sur [0 ; 10] puis en déduire le tableau de variations de $f$ sur [0 ; 10].\n\n• Quelle est la concentration maximale du médicament dans le sang ?\n\n*(On donnera la valeur exacte et une valeur approchée à $10^{-1}$ près).*\n\nAu bout de combien de temps est-elle atteinte ?\n\n• Ce produit fait l'objet d'une réglementation par la fédération sportive : un sportif est en infraction si, au moment du contrôle, la concentration dans son sang du produit est supérieure à  2 mg/L.\n\nLe sportif peut-il être contrôlé à tout moment après son injection ?\n\n Expliquer votre raisonnement en vous basant sur l'étude de la fonction et/ou une lecture graphique sur la courbe $\\mathcal{C}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-29-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-29-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-29-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiple (QCM).\n\nPour chacune des questions, une seule des  quatre réponses proposées est correcte.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au\nbrouillon pour aider à déterminer la réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse\nn’apporte ni ne retire de point.\n\n**Exercice 1  5 points**\n\n• L’arbre pondéré ci-dessous représente une situation où A, B, C et D sont des\névènements d’une expérience aléatoire :\n\n[Figure]\n\n[Figure]\n\n[Figure]\n\nLa probabilité de l’évènement $D$ est égale à :\n\n**a.  ** $0,06 $**b.  ** $0,8 $**c.  **$ 0,5 $**d.  ** $0,172$.\n\n• L’ensemble des solutions réelles de l’inéquation $- 2x^2 - 5x + 3 < 0 $ est :\n\n**a.  ** $\\left] - 3 ; \\dfrac{1}{2}\\right[$**b.  ** $\\left] -\\infty ; -3  \\right[\\cup \\left] \\dfrac{1}{2} ; +\\infty\\right[ $\n**c.  **$ \\left] -\\infty ; -\\dfrac{1}{2}\\right[\\cup\\left]3 ; +\\infty\\right[ $**d.  ** $\\left] -\\dfrac{1}{2} ; 3\\right[$.\n\n• On considère la droite $\\mathcal{D}$ d’équation $2x - 8y + 1 = 0$.\n\nLes coordonnées d’un vecteur normal à $\\mathcal{D}$ sont :\n\n**a.  **$ \\dbinom{1}{-4}$**b.  ** $\\dbinom{8}{-2} $**c.  **$\\dbinom{-8}{2} $**d.  ** $\\dbinom{-4}{1}$.\n\n• Dans un repère orthonormé, l’équation du cercle de centre $A (-2 ; -4)$ et de rayon 2\nest :\n\n**a.  **$ x^2 - 4x + y^2 - 8y + 16 = 0$**b.  ** $x^2 + 4x + y^2 + 8y + 16 = 0 $\n**c.  **$ x^2 - 4x + y^2 - 8y + 18 = 0$**d.  ** $x^2 + 4x + y^2 + 8y+ 18 = 0$.\n\n• On considère la suite $\\left(u_n\\right)$ définie par : $u_0 = 1$ et pour tout entier naturel non nul $n$,\n\n\\[u_{n+1} = u_n + 2n - 3\\]\n\n**a.  ** $u_1 = 0 $**b.  ** $\\left(u_n\\right)$ est arithmétique\n**c.  **$u_3 = -2 $**d.  ** $\\left(u_n\\right)$ est décroissante.\n\n**Exercice 2  5 points**\n\n*Dans tout l’exercice, on notera $p(E)$ la probabilité d’un évènement $E$.*\n\nLa répartition des $150$ adhérents d’un club de sport est donnée dans le tableau ci-dessous :\n\nÂge | 15 ans | 16 ans | 17 ans | 18 ans\n\nNombre de filles | 17 | 39 | 22 | 10\n\nNombre de garçons | 13 | 36 | 8 | 5\n\nTotal | 30 | 75 | 30 | 15\n\nOn choisit un adhérent au hasard.\n\n• Quelle est la probabilité que l’adhérent choisi ait 17 ans ?\n\n• L’adhérent choisi a 18 ans. Quelle est la probabilité que ce soit une fille ?\n\nOn note $X$ la variable aléatoire donnant l’âge de l’adhérent choisi.\n\n• Déterminer la loi de probabilité de $X$.\n\n• Calculer $p(X\\geqslant 16)$ et interpréter le résultat.\n\n• Calculer l’espérance de $X$. Interpréter le résultat.\n\n**Exercice 3  (5 points)**\n\nLa concentration d’un médicament dans le sang en mg.L$^{-1}$ au cours du temps $t$,\nexprimé en heure, est modélisée par la fonction $f$ définie sur $[0 ; + \\infty[$ par :\n\n\\[f(t) = t\\e^{-0,5t}\\]\n\ndont la représentation graphique est donnée ci-dessous.\n\n[Figure]\n\n• Calculer la valeur exacte de $f(4)$ et interpréter le résultat dans le contexte de\nl’exercice.\n\n• On note $f'$ la fonction dérivée de $f$.\nMontrer que pour tout $t\\in  [0 ; +\\infty[$,\\[ f'(t) = (1 - 0,5t)\\e^{-0,5t}\\].\n• Étudier le signe de $f'(t)$ sur $[0 ; + \\infty[$.\n\n• Déduire de la question précédente le tableau de variations de la fonction $f$\nsur $[0 ; + \\infty[$.\n\n• Quelle est la concentration maximale du médicament dans le sang ? On\ndonnera la valeur exacte, puis une valeur approchée à $10^{-2}$ près.\n\n**Exercice 4  5 points**\n\nUn téléphone coûte $600$ euros lors de son lancement. Tous les ans, le fabricant sort une\nnouvelle version de ce téléphone. Le prix de ce téléphone augmente de 3\\,\\% chaque année.\n\nOn note $u_n$ le prix du téléphone en euros $n$ années après son lancement. On a donc\n$u_0 = 600$.\n\n• Calculer $u_1$ et $u_2$. Interpréter les résultats.\n\n• Exprimer $u_{n+1}$ en fonction de $u_n$, pour tout entier naturel $n$ et en déduire la nature de\nla suite $\\left(u_n\\right)$. Préciser sa raison et son premier terme.\n\n• Exprimer, pour tout entier $n$, $u_n$ en fonction de $n$.\n\n• Recopier et compléter sur la copie la fonction Python ci-dessous pour qu’elle détermine\nle nombre minimum d’années nécessaires afin que le prix du téléphone dépasse 1000\neuros.\n\n|}\n\ndef nombreAnnees():\n\nn = 0\n\nu = 600\n\nwhile \\dots :\n\nn = \\dots\n\nu =\\dots\n\nreturn n\n\n• Quelle est la valeur de $n$ renvoyée par cette fonction Python ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-2-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend cinq questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nL'inéquation $\\text{e}^{-2x} > 0$ d'inconnue $x$ a pour ensemble de solutions :\n\n**a.  **$\\mathbb{R}$**b.  **$]0 ;  +\\infty[$**c.  **$]- \\infty ; 0[$**d.  **$\\emptyset$\n\n**Question 2**\n\nPour tout réel $x$,\\, $\\left(\\text{e}^{x} - 1\\right)^2$ est égal à :\n\n**a.  **$\\text{e}^{2x} - 1$**b.  **$\\text{e}^{2x} + 1$**c.  **$\\text{e}^{2x} - 2\\text{e}^{x}  + 1$**d.  **$\\text{e}^{\\left(x^2 \\right)} - 1$\n\n**Question 3**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par: $f(x) = \\text{e}^{5x- 1}$.\n\nPour tout réel $x$, \\,$f' (x)$ est égal à :\n\n**a.  **$\\text{e}^{5x- 1}$**b.  **$5\\text{e}^{5x}$**c.  **$5\\text{e}^{5x-1}$**d.  **$5x\\text{e}^{5x- 1}$\n\n**Question 4**\n\nDans un repère orthonormé, la droite passant par A(4 ; 7) et de vecteur normal\n$\\overrightarrow{n}$ $$\\begin{pmatrix}-1 \\\\ 3\\end{pmatrix}$$ a pour équation :\n\n**a.  **$3x + y - 19 = 0$**b.  **$3x + y+ 19 = 0 $**c.  **$-x + 3y+ 17 = 0$**d.  **$-x + 3y- 17 = 0$\n\n**Question 5**\n\nLe plan est muni d'un repère orthonormé.\n\nOn considère l'équation de cercle $x^2 - 4x + (y + 3)^2 = 3$.\n\nSon centre a pour coordonnées:\n\n**a.  **$(-2 ; -3)$**b.  **$(2 ; -3)$**c.  **$(-4 ; 3)$**d.  **$(4 ; -3)$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-2-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une chaîne de salons de coiffure propose à ses clients qui viennent pour une coupe deux prestations supplémentaires cumulables:\n\n• une coloration naturelle à base de plantes appelée « couleur-soin  »,\n\n• des mèches blondes pour donner du relief à la chevelure, appelées « effet coup de soleil  ».\n\nIl apparaît que 40\\,\\% des clients demandent une « couleur-soin  ». Parmi ceux qui ne veulent pas de « couleur soin  », 30\\,\\% des clients demandent un « effet coup de soleil  ». Par ailleurs, 24\\,\\% des clients demandent une « couleur soin » et un « effet coup de soleil  ».\n\nOn interroge un client au hasard.\n\nOn notera $C$ l'évènement « Le client souhaite une \"couleur-soin.\" ».\n\nOn notera $E$ l'évènement « Le client souhaite un \"effet coup de soleil.\" ».\n\n• Donner les valeurs de $P(C)$, $P( C \\cap E)$ et $P_{\\overline{C}}(E)$.\n\n• Calculer la probabilité que le client ne souhaite ni une « couleur-soin  », ni un « effet coup de soleil  ».\n\n• Montrer que la probabilité de l'évènement $E$ est égale à $0,42$.\n\n• Les évènements $C$ et $E$ sont-ils indépendants ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-2-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "**Partie A**\n\nSoit $\\left(u_n\\right)$ une suite géométrique de raison 2 de premier terme $u_0 = 0,2$.\n\n• Calculer $u_{18}$ puis $u_{50}$.\n\n• Calculer $u_0 + u_1 + u_2 + u_3 + u_4 + \\ldots + u_{18}$, c'est-à-dire la somme des 19\npremiers termes de la suite $\\left(u_n\\right)$.\n\n• Recopier et compléter les trois parties en pointillé de l'algorithme suivant permettant de déterminer le plus petit entier $n$ tel que la somme des $n + 1$ premiers termes de la suite $u$ dépasse 100000.\n\n$$\\begin{array}{|l|}\nU \\gets  0,2 \\\\ S \\gets 0,2 \\\\ N \\gets 0 \\\\ \\text{Tant que \\ldots \\ldots} \\\\ \\quad U \\gets \\ldots \\\\ \\quad S \\gets \\ldots \\\\ \\quad N \\gets N + 1 \\\\ \\text{Fin tant que} \\\\ \\text{Afficher}  N\n\\end{array}$$\n\n**Partie B**\n\nClaude a donné $20$ centimes d'euros (soit 0,20  €) à son petit-enfant Camille pour sa naissance.\n\nEnsuite, Claude a doublé le montant offert d'une année sur l'autre pour chaque anniversaire jusqu'aux 18 ans de Camille.\n\nLa somme totale versée par Claude à Camille permet-elle de payer un appartement à Angers d'une valeur de 100000 € ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-2-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-2-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Sur le dessin ci-dessous, la largeur du but est de : AB $= 7,32$ mètres.\n\nLes points A, B et D sont alignés.\n\nOn appelle T le point où se trouve un ballon. Le triangle TAD est rectangle en D.\n\n[Figure]\n\n• Pourquoi $\\overrightarrow{\\text{TD}} \\cdot \\overrightarrow{\\text{DB}} = 0$ ?\n\n• Démontrer que $\\overrightarrow{\\text{TA}} \\cdot \\overrightarrow{\\text{TB}} = 470,88$.\n\n• Déterminer une valeur approchée, au dixième de degré près, de l'angle de tir,\nc'est-à-dire de l'angle $\\widehat{\\text{ATB}}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-30-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte. Les questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie. Chaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n• L'inéquation $2x^2 - 9x +4 \\geqslant 0$ a pour ensemble de solutions :\n\n• $S= \\left[\\dfrac{1}{2} ; 4\\right]$\n\n• $S = \\left ]-\\infty ; \\dfrac{1}{2}\\right ] \\cup  [4 ; +\\infty$[\n\n• $S = \\emptyset$\n\n• $S = ]- \\infty ; -4] \\cup \\left [- \\dfrac{1}{2} ; +\\infty\\right [$\n\n• On considère la fonction $g$ définie sur l'ensemble des réels $\\mathbb{R}$ par\n\n\\[g(x) = -x^2 +4x\\]\n\nalors\n\n• le minimum de la fonction $g$ sur $\\mathbb{R}$ est 4\n\n• le maximum de la fonction $g$ sur $\\mathbb{R}$ est 4\n\n• le maximum de la fonction $g$ sur $\\mathbb{R}$ est 2\n\n• $g$ est décroissante sur l'intervalle $[4 ;  +\\infty[$\n\n• Le plan est rapporté à un repère orthonormé. La droite passant par le point A$(0 ; -7)$ et de vecteur normal $\\overrightarrow{n}$ $$\\begin{pmatrix}2 \\\\ -5\\end{pmatrix}$$ a pour équation\n\n• $2x - 5y - 35 = 0$\n\n• $2x- 5y + 35 = 0$\n\n• $-5x - 2y + 14 = 0$\n\n• $5x+ 2y+ 14 = 0$\n\n• Le plan est rapporté à un repère orthonormé. L'ensemble des points $M$ de coordonnées $(x ; y)$ telles que $x^2 - 4x +y^2 + 6y = 12$ est\n\n• le point de coordonnées (5 : 1)\n\n• le cercle de centre A$(2 ; -3)$ et de rayon $\\sqrt{12}$\n\n• le cercle de centre A$(2 ; -3)$ et de rayon $5$\n\n• le cercle de centre B$(-2 ; 3)$ et de rayon $5$\n\n• Le plan est muni d'un repère orthonormé.\n\nOn considère la droite $d$ d'équation $2x + 3y - 1 = 0$.\n\n• La droite $d$ est perpendiculaire à la droite (AB), où A$(-2 ; 3)$ et B(2 ; 9).\n\n• Le vecteur $\\overrightarrow{u}$ $$\\begin{pmatrix}-3 \\\\ 2\\end{pmatrix}$$ est un vecteur normal à la droite $d$$d$.\n\n• La droite perpendiculaire à $d$ passant par le point $(-1 ; 2)$ admet pour équation\n $3x- 2y+1=0$.\n\n• La droite parallèle à $d$ passant par le point (2 ; 3) admet pour équation $2x + 3y + 13 = 0$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-30-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = \\left(2x - 1\\right)\\text{e}^x$.\n\nOn note $f'$ la fonction dérivée de la fonction $f$,\n\n• Montrer que pour tout réel $x$,\\, $f'(x) = \\left(2x + 1\\right)\\text{e}^x$.\n\n• Étudier le signe de $f'(x)$ sur $\\mathbb{R}$.\n\n• En déduire le tableau de variation de la fonction $f$ sur $\\mathbb{R}$. Dans les questions suivantes, on note $\\mathcal C$ la courbe représentative de la fonction $f$ dans un repère.\n\n• Déterminer les coordonnées du point d'intersection de $\\mathcal C$ avec l'axe des ordonnées.\n\n• Déterminer une équation de la tangente $T$ à $\\mathcal C$ au point d'abscisse $0$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-30-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On appelle pourcentage de compression d'une image, le pourcentage de réduction de sa taille en ko (kilo-octets) après compression.\n\nUne image a une taille initiale de 800 ko. Après une première compression, sa taille est de 664 ko.\n\n• Calculer le pourcentage de réduction associé à cette première compression.\n\nDans la suite de l'exercice, on fixe le pourcentage de réduction à 17\\,\\%. On effectue $n$ compressions successives.\n\nPour tout entier naturel $n$, on note $t_n$ la taille de l'image en ko après $n$ compressions.\n\nOn a donc $t_0 = 800$.\n\n• Pour tout entier naturel $n$, exprimer $t_{n+1}$ en fonction de $t_n$ et en déduire la nature de la suite $\\left(t_n\\right)$.\n\n• Pour tout entier naturel $n$, exprimer $t_n$  en fonction de $n$.\n\nAfin de déterminer le nombre minimal $n$ de compressions successives à effectuer pour que cette image ait une taille finale inférieure à $50$ ko, on considère la fonction Python suivante:\n\n`def nombreCompressions(A):`\n\n  `t = 800`\n\n  `n = 0`\n\n  `While t > A:`\n\n    `t = t*0,83`\n\n    `n = n+1`\n\n  `return n`\n%\n\n• Préciser, en justifiant, le nombre A de sorte que l'appel `nombreCompressions(A)` renvoie le nombre de compressions successives à effectuer que l'on cherche à déterminer.\n\n• Quel est le nombre minimal de compressions successives à effectuer pour que ce fichier ait une taille finale inférieure à $50$ ko ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-30-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-30-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Dans un jeu, Jeanne doit trouver la bonne réponse à une question posée.\n\nLes questions sont classées en trois catégories : sport, cinéma et musique.\n\nJeanne, fervente supportrice de ce jeu, est consciente qu'elle a :\n\n$\\bullet$1 chance sur 2 de donner la bonne réponse sachant qu'elle est interrogée en sport ;\n\n$\\bullet$3 chances sur 4 de donner la bonne réponse sachant qu'elle est interrogée en cinéma ;\n\n$\\bullet$1 chance sur 4 de donner la bonne réponse sachant qu'elle est interrogée en musique.\n\nOn note :\n\n $S$ l'évènement: « Jeanne est interrogée en sport »{} ;\n\n $C$ l'évènement: « Jeanne est interrogée en cinéma »{} ;\n\n $M$ l'évènement: « Jeanne est interrogée en musique »{} ;\n\n $B$ l'évènement: « Jeanne donne une bonne réponse  »\n\n*Rappel de notation: la probabilité d'un évènement $A$ est notée $P(A)$.*\n\nDans chaque catégorie, il y a le même nombre de questions. On admet donc que\n$P(S) = P(C) = P(M) = \\dfrac{1}{3}$.\n\n• Construire un arbre pondéré décrivant la situation.\n\n• Jeanne tire au hasard une question. Montrer que $P(B) = \\dfrac{1}{2}$.\n\nPour participer à ce jeu, Jeanne doit payer 10 € de droit d'inscription. Elle recevra:\n\n$\\bullet$ 10 € si elle est interrogée en sport et que sa réponse est bonne ;\n\n$\\bullet$ 20 € si elle est interrogée en cinéma et que sa réponse est bonne ;\n\n$\\bullet$ 50 € si elle est interrogée en musique et que sa réponse est bonne ;\n\n$\\bullet$ rien si la réponse qu'elle donne est fausse.\n\nOn note $X$ la variable aléatoire qui, à chaque partie jouée par Jeanne associe son gain algébrique, c'est-à-dire la différence en euros entre ce qu'elle reçoit et les $10$ € de droit d'inscription.\n\n• Montrer que $P(X = 40) = \\dfrac{1}{12}$.\n\n• Déterminer la loi de probabilité de $X$.\n\n• Calculer l'espérance mathématique de $X$. Jeanne a-t-elle intérêt à jouer ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-31-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-31-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-31-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  (5 points)**\n\nCet exercice est un questionnaire à choix multiple (QCM).\n Pour chaque question, une seule des quatre réponses proposées est exacte.\n\nUne bonne réponse rapporte un point. Une mauvaise réponse, une réponse multiple ou l’absence de réponse ne rapporte ni n’enlève\naucun point.\n\nRelevez sur votre copie le numéro de la question ainsi que la lettre correspondant à la\nréponse choisie.\n\nAucune justification n’est demandée.\n\n**Question 1**\n\nOn considère une fonction $f$ définie sur $\\mathbb{R}$ par :\n$f(x) = ax^2+bx+c$ où $a$, $b$ et $c$  sont des nombres réels.\n\n $\\Delta$  désigne la quantité $b^2-4ac$.\n\nParmi les affirmations suivantes, laquelle est cohérente avec la\nreprésentation graphique, ci-contre, de cette fonction ?\n\n[Figure]\n\n**a.  ** $a > 0$ et $\\Delta > 0 $**b.  ** $a < 0$ et $\\Delta < 0 $**c.  **$a > 0$ et $\\Delta < 0 $**d.  ** $a < 0$ et $\\Delta > 0$.\n\n**Question 2**\n\nLors d’un jeu, on mise 1 euro et on tire une carte au hasard parmi 30 cartes numérotées\nde 1 à 30.\n\nOn gagne 3 euros si le nombre porté sur la carte est premier, sinon, on ne gagne rien.\n\nOn détermine le gain algébrique en déduisant le montant de la mise de celui du gain.\n\nOn note $X$ la variable aléatoire qui prend pour valeur le gain algébrique.\n\nQue vaut l’espérance $E(X)$ de la variable aléatoire $X$ ?\n\n**a.  ** $\\dfrac{1}{3} $**b.  ** $\\dfrac{1}{10} $**c.  **$ 0$**d.  ** $\\dfrac{2}{3}$.\n\n**Question 3**\n\nQuelle est la valeur exacte de $\\dfrac{\\e^6\\times\\e^3}{\\e^2}$ ?\n\n**a.  ** $\\e^{11}$**b.  ** $\\e^{9}  $**c.  **$\\e^{7} $**d.  ** $ \\e^{-7}$.\n\n**Question 4**\n\nOn considère la suite arithmétique $\\left(u_n\\right)$ de raison $-5$ et telle que $u_1 = 2$. Quelle est, pour tout entier naturel $n$, l’expression du terme général $u_n$ de cette suite ?\n\n**a.  ** $u_n = 2- 5n $**b.  ** $u_n = -5 + 2n  $**c.  **$ u_n = 7 - 5n  $**d.  ** $u_n = 2 \\times(-5)^n$.\n\n**Question 5**\n\nLes équations cartésiennes ci-dessous sont celles de droites données du plan. Le vecteur\n$\\vv{u}\\ \\dbinom{-1}{2}$  est un vecteur normal à l’une de ces droites.\n\nQuelle est l’équation de cette droite ?\n\n**a.  ** $2x + y+ 5 = 0 $**b.  ** $x + 2y + 3 = 0  $**c.  **$ -x + 0,5y+ 2 = 0$**d.  ** $ -4x + 8y = 0$.\n\n**Exercice 2  5 points**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par :\n\n\\[f(x) = (5 - 2x)\\e^x.\\]\n\nOn note $\\mathcal{C}$ la courbe représentative de $f$. Sur la figure ci-contre, on a tracé\nla courbe $\\mathcal{C}$ dans un repère orthogonal où les unités ont été effacées.\nA est le point d’intersection de $\\mathcal{C}$ avec l’axe des ordonnées et B le point\nd’intersection de $\\mathcal{C}$ avec l’axe des abscisses.\n\nD est le point de $\\mathcal{C}$ dont l’ordonnée est le maximum de la fonction $f$ sur $\\mathbb{R}$.\n\n[Figure]\n\n• Calculer les coordonnées des points A et B.\n\n• Soit $f'$ la fonction dérivée de $f$ sur $\\mathbb{R}$. Montrer que, pour tout réel $x$,\n\n\\[f'(x) = (3 - 2x)\\e^x .\\]\n\n• Étudier le sens de variation de la fonction $f$.\n\n• En déduire que le point D admet comme coordonnées $\\left(1,5 ; 2\\e^{1,5}\\right)$.\n\n• Déterminer une équation de la tangente à la courbe $\\mathcal{C}$ au point A, puis vérifier, à l’aide de l’équation obtenue, que le point D n’appartient pas à cette tangente.\n\n**Exercice 3  5 points**\n\nOn injecte dans le sang d’un malade $\\np[cm^3]{2}$  d’un médicament. On admet que le processus\nd’élimination du médicament peut être modélisé par une suite $\\left(U_n\\right)$, dont le terme général $U_n$ représente le volume en cm$^3$ de médicament présent dans le sang au bout de $n$ heures,\n$n$ étant un entier naturel. Dans ce modèle, on considère que le volume de médicament\ncontenu dans le sang diminue de 8\\,\\% chaque heure.\n\n• Vérifier que $U_1 = 1,84$ et en donner une interprétation dans le contexte de l’exercice.\n\n• Pour tout entier naturel $n$ , exprimer $U_{n+1}$ en fonction de $U_n$.\n\n• En déduire la nature de la suite $\\left(U_n\\right)$. Préciser sa raison et son premier terme.\n\n• Pour que le médicament soit actif, le volume de médicament présent dans le sang du malade doit rester supérieur à un certain seuil $S$ ; ce seuil dépend du malade.\n\n• À l’aide d’une fonction écrite en langage Python, on se propose de déterminer, en fonction de $S$, le nombre maximal d’heures durant lesquelles le médicament reste actif.\nCompléter le programme écrit en Python sur l’**annexe qui est à rendre avec la copie**.\n\n• On s’intéresse au cas d’un malade pour qui ce seuil est estimé à $S = \\np[cm^3]{1,5}$.\nQue doit-on saisir pour exécuter la fonction volMedicament afin qu’elle renvoie\nle nombre maximal d’heures durant lesquelles le médicament reste actif chez ce malade ?\n\nQuel est alors ce nombre d’heures ?\n\n**Exercice 4  5 points**\n\nUne culture de pois comporte des pois de couleur « jaune  »{} ou « vert  »{} et de forme « lisse  »{} ou « ridé  ».\n\nLe tableau ci-dessous est partiellement renseigné à partir des observations effectuées sur\nun grand nom\\-bre de pois de cette culture.\n\nm{3.9cm}|}c|}\nNombre de pois jaunes | Nombre de pois verts | Total\n\nNombre de pois ridés | 100 | ? | 600\n\nNombre de pois lisses | ? | ? | ?\n\nTotal | 300 | ? | 10000\n\n• Compléter le tableau donné en ** annexe qui est à rendre avec la copie**.\n\nOn choisit au hasard un pois de la culture et on s’intéresse aux évènements suivants :\n\n• $J$ : « le pois est jaune  » ;\n\n• $R$ : « le pois est ridé  ».\n\nL’échantillon étudié est suffisamment important pour être considéré comme représentatif de l’ensemble de la culture de pois.\n\n• Quelle est la probabilité que le pois soit vert et lisse ?\n\n• Calculer la probabilité que le pois soit vert.\n\n• Calculer la probabilité qu’un pois soit jaune sachant qu’il est ridé, et en déduire la probabilité qu’un pois soit vert sachant qu’il est ridé.\n\n• Calculer $P_J(R)$ et en donner une interprétation dans le contexte de l’énoncé.\n\n**Annexe**\n\n**Exercice 3  question 3.a.**\n\ndef volMedicament(S) :\n\nu=2\n\nn=0\n\nwhile u > $S$ :\n\n\tu = u*$\\dots$\n\n\tn = n+1\n\nreturn n\n\n**Exercice 4  question 1. **\n\n X|}m{0.9cm}|}\nNombre de pois jaunes | Nombre de pois verts | Total\n\nNombre de pois ridés | 100 | | 600\n\nNombre de pois lisses | |  | \n\nTotal | 300 | | 10000",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-32-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-32-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-32-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples.\n\nPour chacune des questions suivantes, une seule des quatre réponses proposées est exacte.\n\nAucune justification n’est demandée.\n\nUne bonne réponse rapporte un point. Une mauvaise réponse, une réponse multiple ou l’absence de réponse ne rapporte ni n’enlève aucun point.\n\nIndiquer sur la copie le numéro de la question et la réponse correspondante.\n\n**Question 1**\n\nSoit la fonction $P$ définie sur $\\mathbb{R}$ par $P(x)=(x^2+x+1)(x-1)$.\nL’équation $P(x)=0$ :\n\n**a.  **n’a pas de solution sur $\\mathbb{R}$**b.  **a une unique solution sur $\\mathbb{R}$\n**c.  **a exactement deux solutions sur $\\mathbb{R}$**d.  ** a exactement trois solutions sur $\\mathbb{R}$.\n\n**Question 2**\n\nSoit la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (7x - 23)\\left(\\e^x+1\\right)$.\n\nL’équation $f(x)=0$ :\n\n**a.  **admet $x=1$ comme solution | **b.  **admet deux solutions sur $\\mathbb{R} $\n**c.  ** admet $x=\\frac{23}{7}$ comme solution | **d.  **admet $x=0$ comme solution.\n\n**Question 3**\n\nDans le plan rapporté à un repère orthonormé, le cercle de centre A$(-4 ;2)$ et de rayon $r=\\sqrt{2}$ a pour équation :\n\n**a.  ** $(x+4)^2+(y-2)^2=\\sqrt{2} $**b.  ** $(x-4)^2+(y-2)^2=4 $\n**c.  **$(x+4)^2+(y-2)^2=2 $**d.  ** $(x-4)^2+(y+2)^2=2$.\n\n**Question 4**\n\nDans le plan rapporté à un repère orthonormé, on considère les vecteurs $\\vv{u}(m+1 ; - 1)$ et $\\vv{v}(m ; 2)$ où $m$ est un réel.\n\nUne valeur de $m$ pour laquelle les vecteurs $\\vv{u}$ et $\\vv{v}$ sont orthogonaux est :\n\n**a.  ** $m= -\\frac{2}{3}$**b.  ** $m=-2 $**c.  **$m=2 $**d.  ** $m=-1$.\n\n**Question 5**\n\nDans le plan rapporté à un repère orthonormé, une équation cartésienne de la droite $D$ passant par le point $A(-2 ; 5)$ et admettant pour vecteur normal\n $\\vv{n}\\, (-1 ; 3)$ est :\n\n**a.  ** $-x + 3y + 7 = 0 $**b.  ** $x-3y + 17 = 0 $\n**c.  **$-3x - y - 1 = 0$**d.  ** $-x - 3y + 13 = 0$.\n\n**Exercice 2  5 points**\n\nUne entreprise vend des téléviseurs. Une étude a montré que ces téléviseurs peuvent rencontrer deux types de défauts : un défaut sur la dalle, un défaut sur le condensateur.\nL’étude indique que :\n\n• 3\\,\\% des téléviseurs présentent un défaut sur la dalle et que parmi ceux-ci, 2\\% ont également un défaut sur le condensateur.\n\n• 5\\,\\% des téléviseurs ont un défaut sur le condensateur.\n\nOn choisit un téléviseur au hasard et on considère les évènements suivants :\n\n• $D$ : « le téléviseur a un défaut sur la dalle  »{} ;\n\n• $C$ : « le téléviseur a un défaut sur le condensateur  ».\n\nPour tout évènement $E$, on note $p(E)$ sa probabilité et $\\overline{E}$ l’évènement contraire de $E$. Pour tout évènement $F$ de probabilité non nulle, on note $p_F(E)$ la probabilité de $E$ sachant que $F$ est réalisé.\n\nLes résultats seront approchés si nécessaire à $10^{-4}$ près.\n\n• Justifier que $p(D)= 0,03$ puis donner $p_D(C)$.\n\n• Recopier l’arbre ci-dessous et compléter uniquement les pointillés par les probabilités associées :\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité $p(D\\cap C)$ de l’évènement $D \\cap C$.\n\n• Le téléviseur choisi a un défaut sur le condensateur. Quelle est alors la probabilité qu’il ait un défaut sur la dalle ?\n\n• Montrer que la probabilité que le téléviseur choisi ait un défaut sur le condensateur et n’ait pas de défaut sur la dalle est égale à 0,0494.\n\n**Exercice 3  5 points**\n\nDans le repère ci-dessous, on note $\\mathcal{C}_f$ la courbe représentative d’une fonction $f$ définie sur l’intervalle $[-10 ; 2]$.\n\nOn a placé dans ce repère les points $A (0 ; 2$), $B (2 ; 0)$ et $C (-2 ; 0)$.\n\nOn dispose des renseignements suivants :\n\n• Le point B appartient à la courbe $\\mathcal{C}_f$.\n\n• La droite (AC) est tangente en A à la courbe $\\mathcal{C}_f$.\n\n• La tangente à la courbe $\\mathcal{C}_f$ au point d’abscisse 1 est une droite parallèle à l’axe des abscisses.\n\n[Figure]\n\n• Déterminer la valeur de $f'(1)$.\n\n• Donner une équation de la tangente à la courbe $\\mathcal{C}_f$ au point A.\n\nOn admet que cette fonction $f$ est définie sur $[-10 ; 2]$ par \\[f(x)=(2-x)\\e^x.\\]\n• Montrer que pour tout réel $x$ appartenant à l’intervalle $[-10 ; 2]$,\n\n\\[f'(x)=(-x+1)e^x.\\]\n\n• En déduire le tableau de variations de la fonction $f$ sur l’intervalle $[-10 ;2]$.\n\n• Déterminer une équation de la tangente à la courbe $\\mathcal{C}_f$ au point B.\n\n**Exercice 4  5 points**\n\nLa médiathèque d’une petite ville a ouvert ses portes début janvier 2013 et a enregistré 2 500 inscriptions pour l’année 2013.\n\nElle estime que, chaque année, 80\\,\\% des anciens inscrits renouvellent leur inscription l’année suivante et qu’il y aura également $400$ nouveaux adhérents.\n\nPour tout entier naturel $n$, on peut donc modéliser le nombre d’inscrits à la médiathèque $n$ années après 2013 par une suite numérique $(a_n)$ définie par :\n$a_0=2500$ et $a_{n+1}=0,8a_n + 400$.\n\n• Calculer $a_1$ et $a_2$.\n\n• On pose, pour tout entier naturel $n$, $v_n=a_n- 2000$.\n\n• Démontrer que $\\left(v_n\\right)$ est une suite géométrique de raison 0,8. Préciser son premier terme.\n\n• Exprimer, pour tout entier naturel $n$, $v_n$ en fonction de $n$.\n\n• En déduire que pour tout entier naturel $n$, $a_n=500\\times 0,8^n + 2000$.\n\n• Déterminer le plus petit entier naturel $n$ tel que $a_n\\leqslant 2010$. Interpréter ce résultat dans le contexte de l’exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-33-2020-jcs-2-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-33-2020-jcs-2-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-33-2020-jcs-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples (QCM).\n\nPour chacune des questions, une seule des réponses proposées est exacte.\n\nIndiquer sur la copie le numéro de la question ainsi que la réponse choisie.\n\nAucune justification n'est attendue.\n\n*Une réponse juste rapporte un point, une\nréponse fausse ou l'absence de réponse n'enlèvent pas de point.*\n\n• \\\n\nDans un repère du plan, la droite $(d)$ a pour équation: $2x-3y+1=0$.\n\nUn vecteur directeur de la droite $(d)$ est:\n\n• $\\overrightarrow{u}(2\\,;\\,-3)$\n• $\\overrightarrow{v}(3\\,;\\,2)$\n• $\\overrightarrow{w}(-3\\,;\\,1)$\n• $\\overrightarrow{r}\\left(1\\,;\\,\\dfrac{3}{2}\\right)\\cdotp$\n\n• \\\n\nDans un repère du plan, la droite $(d)$ a pour équation: $2x-3y+1=0$. Un vecteur normal à la droite $(d)$\nest:\n\n• $\\overrightarrow{u}(2\\,;\\,3)$\n• $\\overrightarrow{v}(3\\,;\\,2)$\n• $\\overrightarrow{w}(-3\\,;\\,1)$\n• $\\overrightarrow{r}\\left(1\\,;\\,\\dfrac{3}{2}\\right)\\cdotp$\n\n• \\\n\nOn donne trois points distincts: $\\mathsf{A}$, $\\mathsf{B}$ et $\\mathsf{C}$.\n\nLes points $\\mathsf{D}$ et $\\mathsf{E}$ sont tels que $\\overrightarrow{\\mathsf{EB}}=\\overrightarrow{\\mathsf{BA}}$ et $\\overrightarrow{\\mathsf{ED}}=2\\overrightarrow{\\mathsf{BC}}$.\n\nOn a:\n\n• $\\mathsf{A}$ est le milieu de $[\\mathsf{EB}]$\n• $\\mathsf{B}$ est le milieu de $[\\mathsf{ED}]$\n\n• $\\mathsf{C}$ est le milieu de $[\\mathsf{AD}]$\n• $\\mathsf{D}$ est le milieu de $[\\mathsf{AC}]$.\n\n• \\\n\nSoit $x$ un nombre réel. Dans un repère orthonormé, les vecteurs $\\overrightarrow{u}(-x+4\\,;\\,7)$ et $\\overrightarrow{v}(9\\,;\\,2x-5)$ sont\northogonaux lorsque $x$ est égal à:\n\n• $\\dfrac{1}{5}$\n\n• 10\n\n• $-\\dfrac{1}{5}$\n\n• 6.\n\n• \\\n\nDans un repère orthonormé, on considère les points $\\mathsf{A}(-1\\,;\\,-2)$, $\\mathsf{B}(2\\,;\\,0)$, $\\mathsf{C}(3\\,;\\,-1)$ et\n\n$\\mathsf{D}(-3\\,;\\,4)$.\n\nAlors $\\overrightarrow{\\mathsf{AC}}\\cdot\\overrightarrow{\\mathsf{BD}}$ est égal à:\n\n• $-16$\n\n• 11\n\n• 21\n\n• $-24$.\n\n**Exercice 2  5 points**\n\nÀ partir d'un premier segment de \\qty{2}{\\mm}, on ajoute successivement un nouveau segment mesurant \\qty{150}{\\percent}\nde la longueur du précédent.\n\nPour tout entier naturel $n\\geqslant1$, on désigne par $u_n$ la longueur, en mm, du $n$-ième segment.\n\nAinsi $u_1=2$ et $u_2=3$.\n\n• Déterminer $u_3$ et $u_4$.\n\n• Pour tout entier naturel $n$ supérieur à 1, exprimer $u_{n+1}$ en fonction de $u_n$.\n\nEn déduire la nature de la suite $(u_n)$.\n\n• Pour tout entier naturel $n\\geqslant1$, exprimer $u_n$ en fonction de $n$.\n\n• On cherche à déterminer à partir de combien de segments la longueur totale dépasse 1 mètre.\n\nOn réalise pour cela un programme écrit en langage \\textsf{Python}.\n\nRecopier et compléter sur la copie ce programme pour qu'il affiche le nombre attendu de segments.\n\ni = 1\n\nu = 2\n\nlongueur = 2\n\nwhile longueur < 1000:\n\n\ti = $\\dots$\n\n\tu = $\\dots$\n\n\tlongueur = $\\dots$\n\nprint(i)\n\n• Ce programme affiche 14.\n\nDéterminer, par le calcul, la longueur de la spirale formée des 14 premiers segments. Arrondir le\nrésultat au mm.\n\n**Exercice 3  5 points**\n\nUn libraire dispose d'un stock de magazines. On sait que \\qty{40}{\\percent} des magazines provient d'un fournisseur\nA et le reste d'un fournisseur B.\n\nIl constate que \\qty{91}{\\percent} des magazines reçus sont vendus dans la semaine.\n\nIl constate également que \\qty{85}{\\percent} des magazines provenant du fournisseur A sont vendus dans la semaine.\n\nLe responsable des achats prend au hasard un magazine dans le stock. On considère les évènements\nsuivants:\n\n• $A$: «le magazine provient du fournisseur A».\n\n• $B$: «le magazine provient du fournisseur B».\n\n• $S$: «le magazine est vendu dans la semaine».\n\nPour tout évènement $E$, on note $\\overline{E}$ l'évènement contraire de $E$.\n\nPour tout évènement $E$ et $F$ où $F$ est un évènement de probabilité non nulle, la probabilité de $E$ sachant\n$F$ est notée $p_F(E)$.\n\n• Quelle est la probabilité que le magazine provienne du fournisseur B?\n\n• On note $p_B(S)=x$, $x\\in\\interval{0}{1}$. Recopier et compléter sur la copie avec les trois valeurs demandées\nl'arbre pondéré ci-dessous traduisant la situation:\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que le magazine choisi au hasard provienne du fournisseur A et qu'il soit\nvendu dans la semaine.\n\n• Démontrer que $\\num{0,34}+\\num{0,6}x=\\num{0,91}$. En déduire que $(B\\cap S)=\\num{0,57}$.\n\n• Le magazine choisi est vendu dans la semaine. Calculer la probabilité qu'il provienne du fournisseur\nB. En donner sa valeur arrondie à $10^{-3}$.\n\n**Exercice 4  5 points**\n\nSoit $g$ la fonction définie sur l'intervalle $\\interval{-5}{5}$ par:\n\\[\ng(x)=\\e^x-x+1.\n\\]\n\n• On admet que $g$ est dérivable sur l'intervalle $\\interval{-5}{5}$ et on note $g'$ sa fonction dérivée.\n\nCalculer $g'(x)$.\n\n• Étudier les variations de la fonction $g$ sur l'intervalle $\\interval{-5}{5}$.\n\n• Démontrer que $g$ est strictement positive sur $\\interval{-5}{5}$, c'est-à-dire que:\n\\[\n\\text{pour tout }x\\in\\interval{-5}{5},\\ g(x)>0.\n\\]\n\nSoit $f$ la fonction définie sur $\\interval{-5}{5}$ par:\n\\[\nf(x)=x +1+\\frac{x}{\\e^x}\\cdotp\n\\]\nOn appelle $\\mathcal{C}_f$ sa courbe représentative dans un repère du plan.\n\nOn admet que $f$ est dérivable sur l'intervalle $\\interval{-5}{5}$ et on note $f'$ sa fonction dérivée.\n\n• Démontrer que pour tout réel $x$ de $\\interval{-5}{5}$,\n\\[\nf'(x)=\\frac{1}{\\e^x}\\times g(x).\n\\]\nEn déduire les variations de $f$ sur l'intervalle $\\interval{-5}{5}$.\n\n• Déterminer une équation de la tangente à $\\mathcal{C}_f$ au point d'abscisse 0.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-34-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-34-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-34-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples.\n\nPour chaque question une seule réponse est exacte.\n\nUne mauvaise réponse ou une absence de réponse n'enlève aucun point.\n\nLa bonne réponse rapporte un point.\n\nIl n’est pas demandé de justification.\n\n• L'ensemble des solutions de l'inéquation $-3x^2+2x+1>0$, où $x$ est un nombre réel, est :\n\n**A.  ** $\\left\\{-\\dfrac{1}{3} ; 1\\right\\} $**B.  ** $\\emptyset$\n**C.   **$\\left]-\\dfrac{1}{3} ; 1\\right[  $**D.  **$\\left]-\\infty ; -\\dfrac{1}{3}\\right[\\cup\\left]1 ; +\\infty\\right[$.\n\n• Le plan est muni d'un repère $(O;\\vv{i},\\vv{j})$.\n\nUne équation cartésienne de la droite $(d)$ passant par le point A de coordonnées $(-1 ; 5)$ et de vecteur directeur $\\vv{v}$ de coordonnées $(3 ; -2)$ est :\n\n**A.  ** $-2x+3y+13=0$**B.  **$-2x-3y-13=0 $**C.  **$2x - 3y + 13 = 0 $**D.  ** $-2x - 3y + 13 = 0$.\n\n• Soit $f$ la fonction définie sur $]-\\infty ; 2[ \\cup  ]2 ; +\\infty[$ par $f(x)=\\dfrac{2x+1}{x - 2}$.\n\nLa fonction dérivée de $f$ est définie sur $]-\\infty ; 2[ \\cup  ]2 ; +\\infty[$ par :\n\n**A.  ** $ f'(x)=\\dfrac{5}{(x-2)^2}$**B.  ** $f'(x)= \\dfrac{3x-6}{(x-2)^2} $**C.  **$f'(x)=\\dfrac{-3}{(x-2)^2} $**D.  ** $ f'(x) = \\dfrac{-5}{(x-2)^2 }$.\n\n• Pour tout nombre réel $x$, une expression simplifiée de \\[\\dfrac{(\\e^x)^2\\times \\e^{-x+1}}{\\e^{5x}}\\] est :\n\n**A.  ** $\\e^{-4x+1} $**B.  ** $\\e^{x^2-6x+1} $**C.  **$ \\e^{x^2+4x+1}$**D.  ** $\\e^{-x^3+x^5-5x}$.\n\n• La fonction $f$ est définie pour tout $x$ réel par \\[f(x)=\\e^x(3\\e^x-1).\\]\nLa fonction dérivée de $f$ est définie pour tout $x$ réel par :\n\n**A.  ** $f'(x)=\\e^x(3\\e^x) $**B.  ** $f'(x)=6\\e^{2x}-\\e^x $**C.  **$f'(x)=3\\e^{2x}-\\e{x}$**D.  ** $f'(x)=3(\\e^x)^2-1$.\n\n**Exercice 2  5 points**\n\nUn pépiniériste stocke un grand nombre d’arbustes de la famille des *viburnum* en vue de les\nvendre. Ceux-ci sont de deux espèces différentes : les *viburnum tinus* (nom commun : laurier\ntin) et les *viburnum opulus* (nom commun : boule de neige). Il constate que :\n\n• 80\\,\\% de ses arbustes sont des lauriers tins, les autres sont des boules de neige.\n\n• Parmi les lauriers tins, 41\\,\\% mesurent 1.10 m ou plus.\n\n• Parmi les boules de neige, 32\\,\\% mesurent 1.10 m ou plus.\n\n• Est-il vrai que moins de 15\\,\\% des *viburnum* de ce pépiniériste sont des boules de neige de moins de 1.10 m ?\n\nOn choisit au hasard un *viburnum* chez ce pépiniériste et on considère les évènements\nsuivants :\n\n• $L$ : « le *viburnum* choisi est un laurier tin  »\n\n• $T$ : « le *viburnum* mesure plus de 1.10 m ».\n\n• Décrire par une phrase la probabilité $p_L\\left(\\overline{T}\\right)$.\n\n Décrire également par une phrase l’évènement $\\overline{L}\\cap T$\n\n• Recopier et compléter sur la copie l’arbre de probabilité ci-dessous traduisant les données de l’énoncé.\n\n[Figure]\n\n[Figure]\n\n• Montrer que la probabilité que le *viburnum* mesure 1.10 m ou plus est égale à 0,392.\n\n• Le *viburnum* choisi a une taille inférieure à 1.10 m. Quelle est la probabilité que ce soit un boule de neige ? On arrondira le résultat à  $10^{-3}$.\n\n**Exercice 3  5 points**\n\n*Les deux parties suivantes sont indépendantes.*\n\n**Partie A.**\n\nOn considère la suite $\\left(v_n\\right)$ définie par $v_0=1$ et $v_{n+1} = \\frac{2}{3}v_n$ pour tout entier naturel $n$.\n\n• Quelle est la nature de la suite $\\left(v_n\\right)$ ? En préciser les éléments caractéristiques.\n\n• Donner, pour tout entier naturel $n$, une expression de $v_n$ en fonction de $n$.\n\n• Calculer la somme $\\mathscr{S}$ des dix premiers termes de la suite $\\left(v_n\\right)$.\n\n**Partie B.**\n\nOn modélise une suite $\\left(w_n\\right)$ à l’aide de la fonction suivante écrite en langage Python :\n\n```python\n\ndef terme(n) :\n\t w=4\n     for i in range(n) :\n         w=2*w- 3\n     return w\n   \n```\n\n• Que renvoie l’exécution de \\verb|terme(5)| ?\n\n• En s’inspirant de la fonction \\verb|terme(n)|, proposer une fonction \\verb|somme_termes(n)|, écrite en langage Python, qui renvoie la somme des $n$ premiers termes de la suite\n$\\left(w_n\\right)$.\n\n**Exercice 4 5 points**\n\nOn considère la fonction $f$ définie pour tout nombre réel $x$  de l'intervalle $[-1 ; 5]$ par : \\[f(x)=x^3-6x^2+9x+1.\\]\n• Soit $f'$ la fonction dérivée de $f$. Déterminer, pour tout nombre réel $x$ de $[-1 ; 5]$, l'expression de $f'(x)$.\n\n• Montrer que pour tout nombre réel $x$ de $[-1 ; 5]$, \\[f'(x) = 3(x - 1)(x - 3).\\]\n• Dresser le tableau de signe de $f'(x$) sur $[-1 ; 5]$ et en déduire le tableau de variation de la fonction $f$ sur ce même intervalle.\n\n• Déterminer l'équation de la tangente $T$ à la courbe de la fonction $f$ au point d'abscisse $0$.\n\n• Déterminer l'autre point de la courbe de $f$ en lequel la tangente est parallèle à $T$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-35-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-35-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-35-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples. Pour chaque question une seule réponse est exacte. Une mauvaise réponse ou une absence de réponse n'enlève aucun point. La bonne réponse rapporte un point. Il n’est pas demandé de justification.\n\n• L'ensemble des solutions de l'inéquation $3x^2-4x+1\\geqslant 0$ est :\n\n**A.  ** $]-\\infty ; -1]\\cup[-\\frac{1}{3} ; +\\infty[ $**B.  ** $\\left]-\\infty ; \\frac{1}{3}\\right]\\cup [1 ; +\\infty[$\n**C.  **$\\left]-\\infty ; -\\frac{1}{3}\\right]\\cup\\left[1 ; +\\infty\\right[ $**D.  ** $ \\left[\\frac{1}{3} ; 1\\right]$.\n\n• Dans le plan muni d'un repère orthonormé, on considère les vecteurs $\\vv{u} \\ \\binom{a+2}{-1}$ et $\\vv{v}\\ \\binom{3}{a}$, où $a$ est un nombre réel. Les vecteurs $\\vv{u}$ et $\\vv{v}$ sont orthogonaux si, et seulement si :\n\n**A.  ** $ a(a+2)-3=0$**B.  ** $a(a+2)+3=0 $**C.  **$3(a+2)-a=0 $**D.  ** $3(a+2)+a=0$.\n\n• Dans le plan muni d'un repère orthonormé, on considère le point A $(-2 ; 3)$ et le vecteur $\\vv{u} (1 ; 2)$. Une équation cartésienne de la droite $d$ passant par le point A et de vecteur normal $\\vv{u}$ est :\n\n**A.  ** $-2x+y-7=0 $**B.  ** $x+2y-4=0 $**C.  **$x-2y+8=0 $**D.  ** $2x+y+1=0$.\n\n• On considère la suite $\\left(u_n\\right)$, géométrique de raison 2 et de premier terme $u_0=3$.\n\nLa somme $u_0+u_1+\\dots+u_{10}$ est égale à :\n\n**A.  ** $3\\left(2^{11}-1\\right) $**B.  ** $3\\left(1-2^{11}\\right) $**C.  **$3\\left(2^{10}-1\\right) $**D.  ** $ 3\\left(1-2^{10}\\right)$.\n\n• Soit $f$ la fonction définie et dérivable sur $]1 ; +\\infty[$ par $f(x)=\\dfrac{2x+1}{x-1}$.\n\nLa fonction dérivée de $f$ sur $]1 ; +\\infty[$ a pour expression :\n\n**A.  ** {$f'(x)=-\\dfrac{1}{(x-1)^2}$} | **B.  ** {$f'(x)=-\\dfrac{3}{(x-1)^2} $} | **C.  **{$f'(x)=\\dfrac{4x-1}{(x-1)^2}$} | **D.  ** {$f'(x)=\\dfrac{1}{(x-1)^2}$}.\n\n**Exercice 2  5 points**\n\nUn organisme de vacances propose des séjours en France et à l'étranger pour des jeunes.\n Ces derniers sont répartis en deux catégories suivant leur âge : adolescents ou jeunes enfants.\n\n• 40\\,\\% des participants sont des adolescents et parmi eux, 70\\,\\% choisissent un séjour à l'étranger.\n\n• Parmi les jeunes enfants, 90\\,\\% choisissent un séjour en France.\n\nOn interroge au hasard un participant à un séjour de cet organisme.\n\nOn note :\n\n• $A$ l'évènement « le participant est un adolescent »,\n\n• $F$ l’évènement « le participant choisit un séjour en France  ».\n\n• Recopier et compléter sur la copie les branches de l'arbre de probabilité ci-dessous pour qu'il représente la situation.\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que le participant soit un adolescent et qu'il choisisse un séjour à l'étranger.\n\n• Montrer que la probabilité qu'un participant choisisse un séjour à l'étranger est 0,34.\n\n• Calculer la probabilité que le participant ne soit pas un adolescent, sachant qu'il part à l'étranger. Donner la valeur arrondie au centième de cette probabilité.\n\n• On interroge au hasard, et de manière indépendante, deux participants à des séjours de cet organisme pour connaître s'ils ont choisi un séjour en France ou non. L’organisation de ce sondage est telle qu’une même personne peut être interrogée deux fois.\n\n Calculer la probabilité qu'au moins un des deux participants ait choisi un séjour en France. Donner cette probabilité arrondie au centième.\n\n**Exercice 3  5 points**\n\nUne commune compte $800$ habitants au début de l’année 2019. Le maire prévoit une baisse de 2\\,\\% par an du nombre d’habitants à partir de 2019.\n\nPour tout entier naturel $n$, on note $u_n$ le nombre d’habitants $n$ années après 2019.\n\nAinsi, $u_0 = 800$ et pour tout entier naturel, $u_{n+1}= 0,98u_n$.\n\n• Calculer $u_1$ et préciser ce que cette valeur représente dans le contexte de l'exercice.\n\n• Préciser la nature de la suite $\\left(u_n.\\right)$ ainsi que sa raison.\n\n• Déterminer, pour tout entier naturel $n$, l’expression de $u_n$ en fonction de $n$.\n\n• Calculer une valeur approchée, à l’entier près, du nombre d’habitants dans cette commune en 2025.\n\n• Recopier et compléter sur la copie la fonction écrite en langage Python ci-dessous, afin qu’elle permette de calculer, pour tout entier naturel $n$, le terme $u_n$.\n\ndef u(n):\n\n\tu = $\\dots$\n\n\tfor i in range(1, $\\dots$):\n\n  u = \\dots\n\nreturn \\dots\n\n**Exercice 4  5 points**\n\n**Partie A : lecture graphique**\n\n• Dans le plan muni d’un repère orthonormé, $\\mathcal{C}_f$ est la courbe représentative d’une fonction $f$, défi\\-nie et dérivable sur l'ensemble $\\mathbb{R}$ des nombres réels.\n\nDans la figure ci-dessous, on a tracé la courbe $\\mathcal{C}_f$.\n\nLes points A et B sont les points de $\\mathcal{C}_f$ d’abscisses respectives $- 2$ et 0, et on a tracé les tangentes à $\\mathcal{C}_f$ en ces points.\n\nOn suppose que la tangente en A est parallèle à l'axe des abscisses et que la tangente en B passe par le point C(1 ; 6).\n\nOn note $f'$ la fonction dérivée de $f$.\n\nLire graphiquement les valeurs de $f'(-2)$ et $f'(0)$. Justifier brièvement.\n\n[Figure]\n\n**Partie B : Calcul algébrique**\n\nLa fonction représentée sur le graphique précédent est la fonction $f$ définie\nsur l'ensemble $\\mathbb{R}$ des nom\\-bres réels par : \\[f(x)=\\e^x(2x + 2)\\]\nOn admet que $f$ est dérivable sur $\\mathbb{R}$.\n\n• Montrer que pour tout nombre réel $x$, $f'(x)=\\e^x(2x + 4)$.\n\n• Étudier le signe de $f'$ sur $\\mathbb{R}$, puis en déduire le tableau de variation de $f$ sur $\\mathbb{R}$.\n\n• Déterminer par le calcul, l’équation réduite de la tangente à $\\mathcal{C}_f$ au point d’abscisse 0.\n\n• Justifier par le calcul les deux résultats suivants admis au début de l’exercice :\n\n• La tangente en A est parallèle à l'axe des abscisses.\n\n• La tangente en B passe par le point C(1 ; 6).",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-36-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-36-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-36-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n**ÉPREUVES COMMUNES DE CONTRÔLE CONTINU n° 2 [5pt]Sujet 36 -- mai 2020 **\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiples. Pour chacune des questions suivantes,\nune seule des quatre réponses proposées est exacte. Aucune justification n’est demandée.\nUne bonne réponse rapporte un point. Une mauvaise réponse, une réponse multiple ou\nl’absence de réponse ne rapporte ni n’enlève aucun point.\n\nIndiquer sur la copie le numéro de la question et la réponse correspondante.\n\n• Dans le plan rapporté à un repère orthonormé, on considère la droite D d'équation\ncartésienne $4x + 5y - 7 = 0$.\n\nUn vecteur normal à D a pour coordonnées :\n\n**a.  ** $(5 ; 4) $**b.  ** $(-5 ; 4) $**c.  **$(4 ; 5) $**d.  ** $(4 ; -5)$.\n\n• Dans le plan rapporté à un repère orthonormé, l'ensemble E des points M de coordonnées\n$(x ; y)$ vérifiant : $x^2 - 2x +y^2 = 3$ est un cercle :\n\n**a.  ** de centre $A(1 ; 0)$ et de rayon 2. | **b.  **  de centre $ A(1 ; 0)$ et de rayon 4.\n\n**c.  **de centre $ A(-1 ; 0)$ et de rayon 2. | **d.  ** de centre $A(-1 ; 0)$ et de rayon 4.\n\n• La somme $15 + 16 + 17 + \\dots + 243$ est égale à :\n\n**a.  ** 29403 | **b.  ** 29412 | **c.  **$29541 $**d.  ** $29646$.\n\n• On considère la fonction $f$ dérivable définie sur $\\mathbb{R}$ par $f(x) = (x + 1)\\e^x$.\n\nLa fonction dérivée $f'$ de $f$ est définie sur $\\mathbb{R}$ par :\n\n**a.  ** $f'(x) = (x + 2)\\e^x  $**b.  ** $f'(x) = (x + 1)\\e^x $**c.  **$f'(x) = x\\e^x $**d.  ** $f'(x) = \\e^x$.\n\n• En utilisant l’arbre de probabilité pondéré ci-dessous, on obtient :\n\n**a.  ** $p(B) =\\dfrac{1}{4}$\n\n**b.  ** $p(B) =\\dfrac{2}{5}$\n\n**c.  ** $p(B) =\\dfrac{13}{20}$\n\n**d.  ** $p(B) =\\dfrac{3}{10}$\n\n[Figure]\n\n **Exercice 2  5 points**\n\nDans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$ du plan, on considère les points A$(2 ; -1)$,\nB$(0 ; 3)$ et C$(3 ; 1)$.\n\n• Vérifier que $\\vv{\\text{AB}}\\cdot\\vv{\\text{AC}} = 6$.\n\n• Calculer $\\left\\|\\vv{\\text{AB}}\\right\\|$ et $\\left\\|\\vv{\\text{AC}}\\right\\|$, on donnera les valeurs exactes.\n\n• Vérifier que $\\cos(\\widehat{\\text{BAC}}) = 0,6$ et en déduire la mesure de l'angle $\\widehat{\\text{BAC}}$ au degré près.\n\n• Vérifier qu'une équation cartésienne de la droite (AB) est $2x + y - 3 = 0$.\n\n• On note H le pied la hauteur du triangle ABC issue du sommet C.\n\nDéterminer les coordonnées du point H.\n\n**Exercice 3  5 points**\n\nEn 1995, le taux de scolarisation des jeunes de 18 ans atteignait 84,8\\,\\%, du fait d’une forte\nprogression de la poursuite d’études dans le second cycle général et technologique jusqu’au\nbaccalauréat.\n\nUne étude de l’INSEE montre que ce taux de scolarisation a régulièrement diminué au cours\ndes dix années suivantes.\n\nOn considère que la diminution du taux de scolarisation à 18 ans est chaque année de 1\\,\\% à\npartir de 1995.\n\nPour tout entier naturel $n$, on modélise le taux de scolarisation des jeunes de 18 ans en\n1995 +$ n$, par une suite $\\left(u_n\\right)$ ; ainsi $u_0 = 84,8$.\n\n• Quel est le taux de scolarisation des jeunes âgés de 18 ans en 1996 ?\n\n• Déterminer, en justifiant, la nature de la suite $\\left(u_n\\right)$.\n\n• On donne le programme suivant en langage Python :\n\n```python\n\nU=84.8\nn=0\nwhile U > 80:\n\tU=0.99*U\n\tn=n+1\n\n```\n\nDéterminer la valeur numérique que contient la variable $n$ à l’issue de l’exécution du\nprogramme. Interpréter cette valeur dans le contexte de l’énoncé.\n\n• Exprimer, pour tout entier naturel $n$, $u_n$ en fonction de $n$.\n\n• Quel est le taux de scolarisation des jeunes de 18 ans en 2005 ?\n\n**Exercice 4  5 points**\n\nSoit $f$ la fonction dérivable définie sur $[-3 ; 3]$ par\n\n\\[f(x) = 2x^3 + 2x^2 - 2x + 1.\\]\n\nOn note $\\mathcal{C}$ sa courbe représentative dans un repère donné.\n\n• Déterminer $f'(x)$, où $f'$ est la fonction dérivée de $f$ sur $[-3 ; 3]$.\n\n• Étudier le signe de $f'(x)$ sur $[-3 ; 3]$.\n\n• Dresser le tableau de variations de $f$ sur $[-3 ; 3]$. Les valeurs aux bornes pourront être\ndonnées en valeur approchée à $10^{-2}$ près.\n\n• Vérifier qu’une équation de la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}$ au point A d’abscisse 0, est $y = -2x + 1$.\n\n• Montrer que cette tangente $\\mathcal{T}$ passe par un point B de la courbe $\\mathcal{C}$, avec B distinct du point A.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-37-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-37-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-37-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCet exercice est un questionnaire à choix multiple (QCM) comportant cinq questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte. Les questions\nsont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondant à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches au\nbrouillon pour déterminer la réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse\nn’apporte ni ne retire de point.\n\n**Question 1**\n\nSoit $x$ un nombre réel. On peut affirmer que :\n\n**a.  ** $\\cos(x)=\\sin(x)$ | **b.  **$\\cos(\\pi-x)=\\cos(\\pi+x)$\n**c.  **$\\sin(\\pi+x)=\\sin(\\pi-x) $**d.  **$ \\cos \\left(\\dfrac{\\pi}{2}+ x\\right) = \\cos \\left(\\dfrac{\\pi}{2}- x\\right)$.\n\n**Question 2**\n\nLes solutions dans l’intervalle $[0 ; 2\\pi[$ de l’équation $\\sin(x) = -\\dfrac{\\sqrt{3}}{2}$\n sont :\n\n**a.  ** $\\dfrac{4\\pi}{3}$ et $\\dfrac{5\\pi}{3} $**b.  ** $\\dfrac{2\\pi}{3}$ et $\\dfrac{4\\pi}{3} $**c.  **$ \\dfrac{\\pi}{3}$ et $\\dfrac{2\\pi}{3}$**d.  ** $-\\dfrac{2\\pi}{3}$ et $- \\dfrac{\\pi}{3}$.\n\n**Question 3**\n\nOn considère ABCD un carré direct dans lequel on construit un\ntriangle ABE équilatéral direct.\n\nOn note AB $= a$.\n\nOn peut alors affirmer que :\n\n**a.  ** $ \\vv{\\text{AB}} \\cdot \\vv{\\text{AC}} =\\dfrac{1}{2}a^2$ | **b.  ** $\\vv{\\text{AB}}\\cdot\\vv{\\text{AD}} = a^2 $\n**c.  **$\\vv{\\text{AB}}\\cdot \\vv{\\text{AE}}=\\dfrac{1}{2}a^2$ | **d.  ** $ \\vv{\\text{AD}}\\cdot \\vv{\\text{DC}} = -a^2$.\n\n[Figure]\n\n**Question 4**\n\nSoient $\\vv{u}$ et $\\vv{v}$ deux vecteurs. On peut affirmer que :\n\n**a.  ** $\\vv{u}\\cdot\\vv{v}=0 $**b.  ** $\\vv{u}\\cdot\\vv{v}=-\\vv{v}\\cdot\\vv{u}$\n\n**c.  **$\\vv{u}\\cdot\\vv{u}= \\dfrac{1}{2}\\left\\|\\vv{u}\\right\\|^2$. | **d.  ** $\\left\\|\\vv{u} +\\vv{v}\\right\\|^2= \\left\\|\\vv{u}\\right\\|^2+ \\left\\|\\vv{v}\\right\\|^2+ 2 \\vv{u}\\cdot\\vv{v}$.\n\n**Question 5**\n\nSoit $n$ un entier naturel.\n\nOn cherche à exprimer en fonction de $n$ la somme suivante :\n\n$\\mathscr{S}=1-2+4-8+16-32+\\dots+(-2)^n$.\n\nOn peut affirmer que :\n\n**a.  ** $\\mathscr{S}=\\dfrac{1+(-2^n)}{2}\\times(n+1) $**b.  ** $\\mathscr{S}$ est la somme des termes d’une suite arithmétique de raison $(-2)$\n\n**c.  **$\\mathscr{S}=\\dfrac{1-(-2)^n}{1-2} $**d.  ** $\\mathscr{S}=\\dfrac{1}{3}\\left(1-(-2)^{n+1}\\right)$.\n\n**Exercice 2  5 points**\n\nUn magasin effectue des promotions avant sa liquidation définitive, chaque semaine les prix des articles sont diminués  de 10\\,\\% par rapport à la semaine précédente.\n\nUn manteau coûte $200$ € avant le début de la liquidation, on pose $u_0=200$ et on note $u_n$ son prix lors de la $n$-ième semaine de liquidation.\n\n• Calculer les termes $u_1$ et $u_2$ de la suite $(u_n)$.\n\n• Montrer que la suite $\\left(u_n\\right)$ est une suite géométrique de premier terme $u_0=200$ dont on précisera la raison et exprimer le terme général de la suite $\\left(u_n\\right)$ en fonction de $n$.\n\n• La liquidation dure 12 semaines, déterminer le prix du manteau à la fin de la liquidation s’il est toujours en vente. On donnera le résultat arrondi au centime.\n\n• On considère la fonction suivante, écrite en langage Python :\n\ndef seuil(x) :\n\nu = 200\n\nn = 0\n\n while \\dotfill:\n\nu =\\dotfill\n\n n =\\dotfill\n\nreturn n\n\nRecopier et compléter sur la copie la fonction afin qu’elle renvoie le nombre de semaines nécessaires pour que le terme général de la suite $\\left(u_n\\right)$ soit inférieur au nombre réel $x$.\n\n• Une personne décide d’acheter le manteau dès que son prix sera inférieur à $100$ €. Combien de semaines devra-t-elle attendre ?\n\n**Exercice 3  5 points**\n\nAfin d’établir les liens entre le surpoids et l’alimentation, on interroge les enfants des écoles primaires d’une ville.\n\nL’enquête révèle que 60\\,\\% des enfants boivent 1 boisson sucrée ou plus par jour.\n\nParmi les enfants buvant 1 boisson sucrée ou plus par jour, un enfant sur 8 est en surpoids, contre seulement 8\\,\\% pour les enfants buvant moins d'une boisson sucrée par jour.\n\nOn choisit un enfant au hasard parmi les enfants des écoles primaires de la ville et on considère les évènements suivants :\n\n• $B$ : « l’enfant boit 1 boisson sucrée ou plus par jour  »,\n\n• $S$ : « l’enfant est en surpoids  ».\n\nLes évènements contraires de $B$ et de $S$ sont notés respectivement $\\overline{B}$ et $\\overline{S}$.\n\nPour tout évènement $A$ et $B$, avec $B$ un évènement de probabilité non nulle, la probabilité de $A$ sachant $B$ est notée $p_B(A)$.\n\n• Justifier que $p_B(S) = 0,125$.\n\n• Représenter la situation par un arbre pondéré.\n\n• Calculer $p(B \\cap S)$.\n\n• Déterminer la probabilité que l’enfant soit en surpoids.\n\n• On a choisi un enfant en surpoids. Quelle est la probabilité qu’il boive une boisson sucrée ou plus par jour ? On arrondira le résultat au millième.\n\n**Exercice 4  5 points**\n\nOn considère la fonction $f$ définie sur l’intervalle $[-4 ; 3]$ \\footnote{Le texte donnait $[-4 ; 4]$, en contradiction avec le graphique} par\n\n\\[f(x) = x^3 + 3x^2 - 9x - 20.\\]\n\nOn admet que la fonction $f$ est dérivable sur l’intervalle $[-4 ; 3]$ et on note $f'$ sa fonction dérivée.\n\nLa courbe représentative de la fonction $f$, notée $\\mathcal{C}$, est tracée dans le repère ci-dessous.\n\nLa droite $\\mathcal{T}$ tracée dans le repère est la tangente à la courbe $\\mathcal{C}$ au point d'abscisse 0.\n\n[Figure]\n\n• Déterminer graphiquement les extremums de la fonction $f$.\n\n• Déterminer l’expression de $f'(x)$ sur $[-4 ; 3]$.\n\n• Étudier le signe de $3x^2 + 6x - 9$ en fonction de $x$ sur $[-4 ; 3]$.\n\n• En déduire le tableau de variations de $f$ sur $[-4 ; 3]$ et retrouver les résultats de la question **1.**\n\n• Déterminer l’équation réduite de la droite $\\mathcal{T}$, tangente à la courbe $\\mathcal{C}$ au point d’abscisse 0.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-38-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-38-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-38-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions indépendantes.\n\nPour chacune d’elles, une seule des réponses proposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie. Aucune justification n’est demandée.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de réponse n’apporte ni ne retire de point.\n\n• L’inéquation $-3(x-2)(x+1)>0$ admet pour ensemble des solutions :\n\n**a.  ** $[-1 ; 2] $**b.  **$]-\\infty ; -1[\\cup[2 ; \\infty[ $**c.  **$]-1 ; 2[ $**d.  **$ ]-\\infty ; -1[\\cup]2 ; +\\infty[$.\n\n• Soit $x$ un nombre réel. Le réel $\\cos(x+3\\pi)$ est égal à :\n\n**a.  ** $\\cos(x) $**b.  ** $-\\cos(x) $**c.  **$\\sin(x) $**d.  ** $-\\sin (x)$.\n\n• Dans un repère orthonormé, on considère la droite $d$ passant par le point $A(1 ; 2)$ et dont un vecteur normal est le vecteur $\\vv{v}\\ \\binom{2}{-3}$.\n\nUne équation de la droite $d$ est :\n\n**a.  ** $2x+3y-8=0 $**b.  ** $ x+2y+4=0 $**c.  **$ 2x-3y-4=0$**d.  ** $y=\\frac{2}{3}x+\\frac{4}{3}$.\n\n• On considère la fonction $f$ définie sur $[0 ; +\\infty[$ par $f(x)=\\dfrac{x^2}{x+1}$.\n\nOn note $\\mathscr{C}$ sa courbe représentative sur $[0 ; +\\infty[$.\n\nLe coefficient directeur de la tangente à $\\mathscr{C}$ au point d’abscisse 1 est :\n\n**a.  ** $ \\dfrac{1}{2}$**b.  ** $\\dfrac{3}{4} $**c.  **$\\dfrac{3}{2} $**d.  ** $ 2$.\n\n• L’ensemble des points $M(x ; y)$ dont les coordonnées vérifient l’équation $x^2-2x+y^2+4y=4$ est :\n\n**a.  **une droite $ $**b.  ** le cercle de centre $ A(1 ; -2)$ et de rayon 3\n**c.  **le cercle de centre $ B(-1 ; 2)$ et de rayon 9 | **d.  **l’ensemble vide.\n\n**Exercice 2  5 points**\n\nUn snack propose deux types de plats : des sandwichs et des pizzas.\n\nLe snack propose également plusieurs desserts.\n\nLa gérante constate que 80\\,\\% des clients qui achètent un plat choisissent un sandwich et que parmi\nceux-ci seulement 30\\,\\% prennent également un dessert.\n\nElle constate aussi que 45\\,\\% des clients qui ont choisi une pizza comme plat ne prennent pas de\ndessert.\n\nOn choisit au hasard un client ayant acheté un plat dans ce snack.\n\nOn considère les évènements suivants :\n\n• $S$ : « Le client interrogé a choisi un sandwich  ».\n\n• $T$ : « Le client interrogé a choisi un dessert  ».\n\n• Sans justifier, recopier puis compléter l’arbre pondéré suivant :\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que le client ait choisi un sandwich et un dessert.\n\n• Démontrer que $P(T) = 0,35$.\n\n• Sachant que le client a acheté un dessert, quelle est la probabilité, arrondie à 0.01 près, qu’il ait acheté une pizza ?\n\n• Les évènements $S$ et $T$ sont-ils indépendants ?\n\n**Exercice 3  5 points**\n\nDésirant participer à une course de 150 km, un cycliste prévoit l’entraînement suivant :\n\n• parcourir 30 km en première semaine ;\n\n• chaque semaine qui suit, augmenter la distance parcourue de 9\\,\\% par rapport à celle\nparcourue la semaine précédente.\n\nOn modélise la distance parcourue chaque semaine à l’entraînement par la suite $\\left(d_n\\right)$ où $d_n$\nreprésente la distance en km parcourue pendant la $n$-ième semaine d’entraînement.\n\nOn a ainsi $d_1 = 30$.\n\n• Prouver que $d_3 = 35,643$.\n\n• Quelle est la nature de la suite $\\left(d_n\\right)$ ? Justifier.\n\n• En déduire l’expression de $d_n$ en fonction de $n$.\n\n• On considère la fonction définie de la façon suivante en langage Python.\n\n```python\n\n1 def distance (k) :\n2   d=30\n3   n=1\n4   while d<=k :\n5      d=d*1.09\n6 \t   n=n+1\n7   return n\n\n```\n\nQuelle information est obtenue par le calcul de distance(150) ?\n\n• Calculer la distance totale parcourue par le cycliste pendant les 20 premières semaines\nd’entraînement.\n\n**Exercice 4  5 points**\n\n• Soit $f$ la fonction définie sur l’intervalle [0 ; 2] par $f(x) = 8x - 2x^3$.\n\n• Montrer que pour tout réel $x$ de [0; 2], $f'(x)$ a le même signe que $4 - 3x^2$.\n\n• Étudier les variations de la fonction $f$ sur [0 ; 2].\n\n• Dans un repère orthonormal, on considère la parabole $p$ d’équation $y = x^2$ et la droite $\\mathscr{D}$ d’équation $y = 4$.\n\nOn considère le rectangle $MSFE$ tel que :\n\n• $M$ un point de $p$ dont l’abscisse $x$ est un réel de $]0 ; 2[$.\n\n• $S$ est le symétrique de $M$ par rapport à l’axe des ordonnées.\n\n• $E$ et $F$ sont respectivement les projetés orthogonaux de $M$ et $S$ sur la droite $\\mathscr{D}$.\n\n[Figure]\n\n• Lorsque l’abscisse $x$ du point $M$ varie dans ]0 ; 2[, l’aire du rectangle $MSFE$ est-elle constante ?\n\n• Montrer que l’aire du rectangle $MSFE$ en fonction de l’abscisse $x$ de $M$ est $8x - 2x^3$.\n\n• Montrer que l’aire maximale du rectangle $MSFE$ est $\\dfrac{32}{3\\sqrt{3}}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-39-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-39-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-39-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\nCe QCM comprend 5 questions indépendantes.\n\nPour chacune d’elles, une seule des réponses proposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie.\n\nAucune justification n’est demandée.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de réponse n’apporte ni ne retire de point.\n\n• Pour tout réel $x$, $\\cos(25\\pi+x)$ est égal à :\n\n**a.  ** $ \\cos(x)$**b.  ** $-\\cos(x) $**c.  **$ \\cos(-x)$**d.  ** $-1$.\n\n• On considère une fonction $f$ définie et dérivable sur l’intervalle $[-10 ;10]$.\nOn donne ci-dessous le tableau de variation de la fonction $f$:\n\n[Figure]\n\nOn note $\\mathcal{C}$ la courbe représentative de $f$ dans le plan muni d’un repère $(O ; \\vec{i}, \\vec{j})$.\n\nLa tangente à la courbe $\\mathcal{C}$ au point d’abscisse 3 a pour coefficient directeur :\n\n**a.  ** $  0 $**b.  ** $3 $**c.  **$4 $**d.  ** $  10$.\n\n• $E$ et $F$ sont deux évènements indépendants d’un même univers.\n\nOn sait que $p(E)=0,4$ et $p(F)=0,3$ alors :\n\n**a.  ** $p(E\\cup F)=0,7 $**b.  ** $p(E\\cap F)=1,2$**c.  **$p(E\\cap F)=0 $**d.  ** $p(E\\cap F)=0,12$.\n\n• . L’ensemble des solutions de l’inéquation $-3x^2+11x+1 \\leqslant -3$ est :\n\n**a.  ** $ \\left\\{-\\dfrac{1}{3} ; 4\\right\\} $**b.  ** $\\left[-\\dfrac{1}{3} ; 4\\right]$\n**c.  **$\\left]-\\infty ; -\\dfrac{1}{3}\\right]\\cup\\left[4 ; +\\infty\\right[ $**d.  ** $ \\left]-\\infty  ; -\\dfrac{1}{3}\\right[\\cup\\left]4 ; +\\infty\\right[$.\n\n• La loi de probabilité d’une variable aléatoire $X$ est donnée par ce tableau :\n\n$x_i$ | $-3$ | $2$ | $5$ | $10$\n\n$p(X=x_i)$0,3 | 0,21 | 0,13 | 0,36\n\nOn peut en déduire que :\n\n**a.  ** $P(X>2)=0,49 $**b.  ** $P(X>2)=0,51 $**c.  **$P(X\\geqslant 2)=0,49 $**d.  ** $P(X\\geqslant 2)=0,51$.\n\n**Exercice 2  5 points**\n\n• Soit la fonction $f$ définie sur l’intervalle $[0 ; +\\infty[$ par\n\n\\[f(x) = x^2 - 3x + 4.\\]\n\nÉtudier les variations de $f$ sur $[0 ; +\\infty[$.\n\n• Dans un repère orthonormé, on considère la courbe $\\mathcal{C}$ représentant la fonction racine carrée et le point $A(2 ; 0)$.\n\n[Figure]\n\n• Soit $M(x ; y)$ un point de $\\mathcal{C}$. Exprimer $y$ en fonction de $x$.\n\n• En déduire que $AM^2 = x^2 -3x + 4$.\n\n• Déterminer les coordonnées du point de $\\mathcal{C}$ le plus proche de A.\n\n*Ce point est noté B pour la suite.*\n\n• Un élève affirme que la tangente en B à $\\mathcal{C}$ est perpendiculaire au segment [AB].\nA-t-il raison ? Justifier.\n\n**Exercice 3  5 points**\n\nUne balle est lâchée d’une hauteur de 3 mètres au-dessus du sol. Elle touche le sol et rebondit. À chaque rebond, la balle perd 25\\,\\% de sa hauteur précédente.\n\nOn modélise la hauteur de la balle par une suite $\\left(h_n\\right)$ où $h_n$ désigne la hauteur maximale de la balle, en mètres, après le $n$-ième rebond.\n\nOn a donc $h_0=3$.\n\n• Calculer $h_1$ et $h_2$.\n\n• La suite $\\left(h_n\\right)$ est-elle arithmétique ? Justifier.\n\n• Donner la nature de la suite $\\left(h_n\\right)$ en précisant ses éléments caractéristiques.\n\n• Déterminer la hauteur, arrondie au cm, de la balle après 6 rebonds.\n\n• La fonction « seuil  »{} est définie ci-dessous en langage Python.\n\n|}\n\n1 | def seuil():\n\n2 | h=3\n\n3 | n=0\n\n4 | while \\dotfill :\n\n5 | h=\\dotfill\n\n6 | n=n+1\n\n7 | return n\n\nRecopier et compléter les lignes 4 et 5 pour que cette fonction renvoie le nombre de rebonds à partir duquel la hauteur maximale de la balle sera inférieure ou égale à 10 centimètres.\n\n**Exercice 4  5 points**\n\nUne enquête réalisée dans un camping a donné les résultats suivants :\n\n• 60\\,\\% des campeurs viennent en famille, les autres viennent entre amis ;\n\n• parmi ceux venant en famille, 35\\,\\% profitent des activités du camping ;\n\n• parmi ceux venant entre amis, 70\\,\\% ne profitent pas des activités du camping.\n\nOn choisit au hasard un client de ce camping et on considère les évènements suivants :\n\n• $F$ : « le campeur choisi est venu en famille  »,\n\n• $A$ : « le campeur choisi profite des activités du camping  ».\n\n• Recopier et compléter l’arbre de probabilités donné ci-dessous :\n\n[Figure]\n\n[Figure]\n\n• Calculer $p(F\\cap\\overline{A})$.\n\n• Interpréter ce résultat dans le contexte de l’exercice.\n\n• Montrer que $p(A) = 0,33$.\n\n• Sachant que le campeur choisi a profité des activités du camping, calculer la probabilité qu’il soit venu en famille. Arrondir le résultat au centième.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-3-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Cet exercice est un questionnaire à choix multiples (QCM). Pour chacune des questions, une seule des quatre propositions est correcte.\n\nLes questions sont indépendantes. Pour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie. Aucune justification n'est demandée.\n\nChaque réponse exacte rapporte un point. Une réponse fausse ou une absence de réponse ne rapporte aucun point.\n\n**Question 1**\n\nOn lance deux fois une pièce équilibrée, de manières identiques et indépendantes.\n\nSi le joueur obtient 2 Faces, il perd 5 €, s'il obtient exactement une Face, il gagne 2 €, s'il obtient 2 Piles il gagne 4 €.\n\n On note $G$ la variable aléatoire correspondant au gain algébrique du joueur, en euros.\n\n**a.  **$E(G) = 0,75$**b.  **$E(G) = 3$**c.  **$E(G) = 1$**d.  **$E(G) =- 4$\n\n**Question 2**\n\n$A$ et $B$ sont deux évènements, et on donne $P(A) = \\dfrac{3}{7}$,\\, $P(B) = \\dfrac{3}{20}$,\\, $P(A \\cup B) = \\dfrac{4}{7}$.\n\n**a.  **A et B sont indépendants. | **b.  **$P_A(B) = \\dfrac{3}{980}$**c.  **$P(A \\cap B) = \\dfrac{1}{140}$**d.  **$P_A(B) = \\dfrac{1}{60}$\n\n**Question 3**\n\nOn donne l'arbre de probabilités ci-dessous, ainsi que la probabilité $P(C) = 0,48$.\n\n[Figure]\n\n[Figure]\n\n**a.  **$x = 0,6$**b.  **$x = 0,36$**c.  **$x = 0,45$**d.  **$x = \\dfrac{0,48}{0,12}$\n\n**Question 4**\n\nOn a tracé la courbe représentative $\\mathcal{C}_f$ d'une fonction $f$ dans un repère orthonormé, ainsi que deux de ses tangentes, au point E d'abscisse 2 et au point G d'abscisse 4.\n\nLes coordonnées des points E, F, G, H placés dans le repère ci-contre peuvent être lues graphiquement, ce sont des entiers.\n\nLa tangente à $\\mathcal{C}_f$ au point E est la droite (EF).\n\nLa tangente à $\\mathcal{C}_f$ au point G est la droite (GH).\n\nOn note $f'$ la fonction dérivée de $f$.}\n\n[Figure]\n\n**a.  **$f'(2) = 4$**b.  **$f'(2) = 3$**c.  **$f'(4)=3$**d.  **$f'(4)= - 3$\n\n**Question 5**\n\nOn considère la fonction Python suivante :\n\n$$\\begin{array}{l}\n\\text{def } evolu(k) : \\\\ \\qquad  i = 200 \\\\ \\qquad n = 0 \\\\ \\qquad \\text{while}  i < k : \\\\ \\qquad\\qquad i= 1.2*i + 10 \\\\ \\qquad\\qquad n = n+1 \\\\ \\qquad \\text{return}  n\n\\end{array}$$\n\n**a.  **$evolu(500) = 4$**b.  **$evolu(600) = 5$**c.  **$evolu(300) = 3$**d.  **$evolu(400) = 4$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-3-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un artisan commence la pose d'un carrelage dans une grande pièce.\n\nLe carrelage choisi a une forme hexagonale.\n\nL'artisan pose un premier carreau au centre de la pièce puis procède en étapes successives de la façon suivante :\n\n• à l'étape 1, il entoure le carreau central, à l'aide de $6$ carreaux et obtient une première forme.\n\n• à l'étape 2 et aux étapes suivantes, il continue ainsi la pose en entourant de carreaux la forme précédemment construite.\n\n\\def\\exag2{\\pspolygon[fillstyle= solid,fillcolor=lightgray](1;30)(1;90)(1;150)(1;210)(1;270)(1;330)}\n\n[Figure]\n\nOn note $u_n$ le nombre de carreaux ajoutés par l'artisan pour faire la $n$-ième étape $(n \\geqslant 1)$.\n\nAinsi $u_1 = 6$ et $u_2 = 12$.\n\n• Quelle est la valeur de $u_3$ ?\n\n• On admet que la suite $\\left(u_n\\right)$ est arithmétique de raison 6. Exprimer $u_n$ en fonction de $n$.\n\n• Combien l'artisan a-t-il ajouté de carreaux pour faire l'étape 5 ?\n\nCombien a-t-il alors posé de carreaux au total lorsqu'il termine l'étape 5 (en comptant le carreau central initial) ?\n\n• On pose $S_n = u_1 + u_2 + \\ldots + u_n$. Montrer que $S_n = 6(1 + 2 + 3 + \\ldots + n)$ puis que $S_n = 3n^2 + 3n$.\n\n• Si on compte le premier carreau central, le nombre total de carreaux posés par l'artisan depuis le début, lorsqu'il termine la $n$-ième étape, est donc $3n^2 + 3n + 1$.\n\nÀ la fin de sa semaine, l'artisan termine la pose du carrelage en collant son 2977e carreau. Combien a-t-il fait d'étapes ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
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
    "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-3-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un propriétaire souhaite construire un enclos rectangulaire sur son terrain.\n\nCelui-ci est représenté ci-dessous dans un repère orthonormé, d'unité le mètre. Il est délimité par l'axe des abscisses, l'axe des ordonnées, la droite d'équation $x = 5$ et la courbe $\\mathcal{C}_f$ représentative de la fonction $f$ définie sur [0 ; 5] par\n\n\\[f(x) = 4\\text{e}^{-0,5x}.\\]\n\n[Figure]\n\nL'enclos est représenté par le rectangle OABC où O est l'origine du repère et B un point de $\\mathcal{C}_f$, A et C étant respectivement sur l'axe des abscisses et l'axe des ordonnées. On note $x$ l'abscisse du point A et D le point de coordonnées (5 ; 0).\n\nLe but de l'exercice est de déterminer la position du point A sur le segment [OD] permettant d'obtenir un enclos de superficie maximale.\n\n• Justifier que la superficie de l'enclos, en m$^2$, est donnée en fonction de $x$ par $g(x) = 4x\\text{e}^{-0,5x}$ pour $x$ dans l'intervalle [0 ; 5].\n\n• La fonction $g$ est dérivable sur [0 ; 5]. Montrer que, pour tout réel $x$ de l'intervalle [0 ; 5], on a $g'(x) = (4 - 2x)\\text{e}^{-0,5x}$.\n\n• En déduire le tableau de variations de la fonction $g$ sur [0 ; 5].\n\n• Où doit-on placer le point A sur [OD] pour obtenir une superficie d'enclos maximale ?\n\nDonner la superficie maximale possible en arrondissant le résultat au dm$^2$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-3-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-3-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Le logo d'une entreprise est constitué d'un carré, d'un cercle et d'un triangle.\nIl a été représenté ci-contre dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n\nOn donne les coordonnées des sommets du carré :\n\nA$(-3 ; 3)$, B(3 ; 3), C$(3 ; -3)$,\n\n D$(-3 ; -3)$.\n\nOn considère le point E$\\left(-2 ; 3 + \\sqrt{5}\\right)$.\n\nOn admettra que E est situé sur le cercle de diamètre [AB].\n\nOn note I le milieu de [AB].}\n\n[Figure]\n\n• Donner une équation cartésienne de la droite (BD) et une équation du cercle de diamètre [AB].\n\n• Montrer que la hauteur du triangle BDE issue de E admet pour équation cartésienne\n\n\\[x + y - \\left(1 +\\sqrt{5}\\right) = 0.\\]\n\n• Déterminer les coordonnées du projeté orthogonal H du point E sur la droite (BD).\n\n• Calculer l'aire du triangle BDE (en unités d'aire).\n\n• Montrer que $\\overrightarrow{\\text{DB}} \\cdot \\overrightarrow{\\text{DE}}= 42 + 6\\sqrt{5}$.\n\nOn admet que $\\left\\|\\overrightarrow{\\text{DE}}\\right\\|= \\sqrt{42+12\\sqrt{5}}$ ; en déduire la mesure de l'angle $\\widehat{\\text{BDE}}$ au degré près.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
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
    "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-40-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions indépendantes. Pour chacune d'elles, une seule des réponses proposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie.\n\nAucune justification n'est demandée.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de réponse n'apporte ni ne retire de point.\n\n• Pour tout réel $x$, \\,$\\sin(7\\pi - x)$ est égal à :\n\n**a.  **$\\sin x$**b.  **$- \\sin x$**c.  **$\\cos x$**d.  **$- \\cos x$\n\n• Dans laquelle des quatre situations proposées ci-dessous le produit scalaire $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{AC}}$ est- il égal à 6 ?\n\n**a.  **ABC est un triangle tel que:\n\nAB $= 6$, AC $= 4$ et\n\nBC $= 8$.\n**b.  **Dans un repère orthonormé du plan: A$(-3 ;  5)$, B$(2 ; -2)$\net C(1 ; 7).\n**c.  **ABC est un triangle rectangle en B tel que :\n\nAB $= 3$ et $\\text{BC} = 2$**d.  **ABC est un triangle tel que :\n\nAB $= 6$, AC $= 4$ et\n\n$\\widehat{\\text{BAC}} = 30\\degres$.\n\n• On considère la fonction $f$ définie sur $\\mathbb{R}$ par: $f(x) = \\dfrac{3x + 4}{x^2 + 1}$.\n\n$f$ est dérivable sur $\\mathbb{R}$ et, pour tout réel $x$,\\; $f'(x)$ est égal à :\n\n**a.  **$\\dfrac{3}{2x}$**b.  **$\\dfrac{9x^2+8x+3}{\\left(x^2+1\\right)^2}$**c.  **$\\dfrac{-3x^2- 8x+3}{\\left(x^2+1\\right)^2}$**d.  **$9x^2 + 8x+ 3$\n\n• Le plan est rapporté à un repère orthonormé.\n\nL'ensemble des points $M(x ; y)$ tels que $x^2 + y^2 - 10x +6y +30 = 0$ est :\n\n**a.  **une droite | **b.  **une parabole | **c.  **un cercle | **d.  **ni une droite, ni une parabole, ni un cercle.\n\n• La somme $1 + 5 + 5^2 + 5^3 + \\ldots + 5^{30}$ est égale à :\n\n**a.  **$\\dfrac{1 - 5^{30}}{4}$**b.  **$\\dfrac{5^{30} - 1}{4}$**c.  **$\\dfrac{1 - 5^{31}}{4}$**d.  **$\\dfrac{5^{31} - 1}{4}$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-40-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une enquête a été réalisée auprès des élèves d'un lycée afin de connaître leur point de vue sur la durée de la pause méridienne et sur les rythmes scolaires.\n\nL'enquête révèle que 55\\,\\% des élèves sont favorables à une pause méridienne plus longue.\n\nParmi ceux qui sont favorables à une pause méridienne plus longue, 95\\,\\% souhaitent une répartition des cours plus étalée sur l'année scolaire.\n\nParmi ceux qui ne sont pas favorables à une pause méridienne plus longue, seulement 10\\,\\% souhaitent une répartition des cours plus étalée sur l'année scolaire.\n\nOn tire au hasard le nom d'un élève du lycée. On considère les évènements suivants:\n\n$\\bulletL$: « L'élève concerné est favorable à une pause méridienne plus longue.  »\n\n$\\bulletCLC\\overline{C}\\overline{L}C\\overline{C}$}\\nbput{...}\n\n• Calculer la probabilité que l'élève concerné soit favorable à une pause méridienne plus longue et souhaite une répartition des cours plus étalée sur l'année scolaire.\n\n• Montrer que $P(C) = 0,5675$.\n\n• Calculer la probabilité que l'élève concerné soit favorable à une pause méridienne plus longue sachant qu'il souhaite une répartition des cours plus étalée sur l'année scolaire.\n\nEn donner une valeur arrondie à $10^{-4}$.\n\n• Les évènements $L$ et $C$ sont-ils indépendants ? Justifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-40-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "À l'issue d'une étude conduite pendant plusieurs années, on modélise l'évolution du prix du m$^2$ d'un appartement neuf dans une ville française de la manière suivante:\n\nÀ partir d'un prix de 4200 € le m$^2$ en 2019, on applique chaque année une augmentation annuelle de 3\\,\\%.\n\n• Avec ce modèle, montrer que le prix du m$^2$ d'un appartement neuf dans cette ville en 2021 serait de 4455,78 €.\n\n• On considère la suite de terme général $u_n$ qui permet d'estimer, avec ce modèle, le prix en euro du m$^2$ d'un appartement neuf l'année $2019 + n$. On a donc $u_0 = 4200$.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ? En préciser la raison.\n\n• En déduire l'expression du terme général $u_n$ en fonction de $n$, pour tout entier naturel $n$.\n\n• Selon ce modèle, pourra-t-on acheter en 2024, un appartement de $40$ m$^2$ si l'on dispose d'une somme de 200000 € ?\n\n• On définit, en langage Python, la fonction seuil ci-dessous.\n\n1 | `def seuil():`\n\n2 | `u = 4200`\n\n3 | `n = 0 `\n\n4 | `while u <= 8000 : `\n\n5 | `u = ...`\n\n6 | `n = n+1 `\n\n7 | `return ...`\n%\n\nRecopier et compléter les lignes 5 et 7 de sorte que cette fonction renvoie le nombre d'années nécessaires pour que, selon ce modèle, le prix du m$^2$ d'un appartement neuf dépasse 8000 €.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-40-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-40-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "• Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = 4x^3 - 48x^2 + 144x.$\n\n• Calculer $f'(x)$ et montrer que $f'(x) = 12\\left(x^2 - 8x + 12\\right)$.\n\n• En déduire le tableau de variations de la fonction $f$ sur $\\mathbb{R}$.\n\n• Dans une plaque de carton carrée de $12$ cm de côté, on découpe, aux quatre coins, des carrés identiques afin de construire une boîte sans couvercle, comme indiqué sur les figures ci-dessous.\n\nOn note $x$ la longueur (en cm) du côté de chacun des carrés découpés.\n\nOn admet que $x \\in ]0 ; 6[$.\n\n[Figure]\n\nL'objectif est de déterminer la longueur $x$ permettant d'obtenir une boîte de volume maximal.\n\n• Montrer que le volume de la boîte est égal à $100$ cm$^3$ pour $x = 1$. Détailler le calcul.\n\n• Montrer que, pour $x \\in ]0 ; 6[$, le volume de la boîte est égal à $f(x)$,  $f$ étant la fonction étudiée à la question 1.\n\n• Quelle est la valeur de $x$ permettant d'obtenir une boîte de volume maximal ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-41-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nDans un repère orthonormé, on a : $\\overrightarrow{\\text{AB}}\\binom{-4}{3}$  et $\\overrightarrow{\\text{CB}}\\binom{- 1}{5}$ . Le produit scalaire $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{CB}}$ vaut :\n\n**a.  **$- 23$**b.  **$- 17$**c.  **$19$**d.  **$23$\n\n**Question 2**\n\nDans un repère orthonormé, on a $\\overrightarrow{\\text{CB}}\\binom{-1}{5}$. Alors la longueur CB est égale à :\n\n**a.  **$24$**b.  **$\\sqrt{24}$**c.  **$26$**d.  **$\\sqrt{26}$\n\n**Question 3**\n\nABC est un triangle équilatéral de côté 3.\n\nI et H sont les milieux respectifs de [CB] et de [AB].\n\nD est le projeté orthogonal de I sur (CH).} \n\n[Figure]\n\nOn a :\n\n**a.  **$\\overrightarrow{\\text{HB}} \\cdot \\overrightarrow{\\text{HC}} = 0$**b.  **$\\overrightarrow{\\text{AH}} \\cdot \\overrightarrow{\\text{DI}} = 0$**c.  **$\\overrightarrow{\\text{AH}} \\cdot \\overrightarrow{\\text{AI}} = 0$**d.  **$\\overrightarrow{\\text{BH}} \\cdot \\overrightarrow{\\text{DI}} = 0$\n\n**Question 4**\n\nSoit un réel $x$ tel que $\\cos (x) = \\dfrac{\\sqrt{3}}{2}$. On a :\n\n**a.  **$\\cos (-x) = \\dfrac{\\sqrt{3}}{2}$**b.  **$\\sin (- x) = - \\dfrac{\\sqrt{3}}{2}$**c.  **$\\sin (x) = \\dfrac{\\sqrt{3}}{2}$**d.  **$\\cos (- x) = - \\dfrac{\\sqrt{3}}{2}$\n\n**Question 5**\n\nLe plan est muni d'un repère orthonormé.\n\nOn considère l'équation de cercle $x^2 - 2x + (y + 3)^2 = 3$.\n\nSon centre a pour coordonnées :\n\n**a.  **$(-1 ; -3)$**b.  **$(1 ; -3)$**c.  **$(-2 ; 3)$**d.  **$(-2 ; -3)$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-41-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Au sein d'un lycée, parmi les élèves de première ayant choisi la spécialité mathématique, il y a $110$ filles dont $5$ ne poursuivent pas la spécialité en terminale et $90$ garçons dont $8$ ne poursuivent pas la spécialité.\n\nOn interroge au hasard un élève et on définit les évènements suivants :\n\n• $F$ l'évènement: « L'élève interrogé est une fille  »,\n\n• $G$ l'évènement: « L'élève interrogé est un garçon  »,\n\n• $S$ l'évènement: « L'élève interrogé poursuit la spécialité  ».\n\n*On donnera les valeurs exactes pour chacune des questions.*\n\n• Calculer $p(G)$, $p\\left(G \\cap \\overline{S}\\right)$ et $p\\left(\\overline{S}\\right)$.\n\n• L'élève interrogé ne poursuit pas la spécialité. Calculer la probabilité que ce soit\nun garçon.\n\n• Les évènements $G$ et $S$ sont-ils indépendants ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-41-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "**Partie A**\n\nSoit la suite géométrique $\\left(u_n\\right)$\nde raison $0,999$ et de premier terme $u_0 = 82695$.\n\n• Calculer $u_{19}$.\n\n• Calculer $S = u_0 + u_1 + \\ldots + u_{19}$.\n\n**Partie B**\n\nLa population d'un pays s'élevait à 82695000 habitants au premier janvier 2016.\n\nSans tenir compte des flux migratoires, on estime que la population baisse de 0,1\\,\\% chaque année.\n\nDéterminer une estimation de l'effectif de la population de ce pays au premier janvier 2035.\n\n**Partie C**\n\nDans cette partie, on tient compte des flux migratoires: on estime qu'en 2016, le solde migratoire (différence entre les entrées et les sorties du territoire) est positif et s'élève à 58700 personnes.\n\nDe plus, on admet que la baisse de 0,1\\,\\% de la population ainsi que le solde migratoire restent constants chaque année suivant 2016.\n\nOn propose la fonction suivante écrite sous Python:\n\n`def population(N):`\n\n  `p=82695000`\n\n  `for I in range(1, N+1):`\n\n     `p=0,999*p + 58700`\n\n  `return p`\n\n• Si on saisit: « population (2)  », quelle valeur nous retourne cette fonction ?\n\n• Si on saisit: « population (19)  », la valeur arrondie à l'entier retournée par\ncette fonction est 82243175.\n\nQue représente ce nombre dans le contexte de la partie C ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-41-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-41-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On considère la fonction $f$ définie sur $] - \\infty ; 2[$ par :\n\n\\[f(x) = \\dfrac{x^2- 4x + 8}{x - 2}.\\]\n\nOn se place dans un repère orthonormé.\n\n• Résoudre $f(x) = 0$.\n\n• On note $f'$, la fonction dérivée de $f$.\n\n• Démontrer que pour tout réel $x$ de $] - \\infty ; 2[$ :\n\n\\[f'(x) = \\dfrac{x^2 - 4x}{(x - 2)^2}.\\]\n\n• Déterminer les variations de la fonction $f$.\n\n• Déterminer une équation de la tangente $D$ à la courbe représentative de $f$ au point d'abscisse 1.\n\n• Tracer la droite $D$ et une esquisse de la courbe représentative de la fonction $f$ dans le repère donné en **annexe à rendre avec la copie**.\n\n**Annexe**\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-42-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nOn considère la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = 2x^2 + 5x - 4$.\n\nLa tangente à la courbe représentative de $g$ au point d'abscisse $2$ a pour équation:\n\n**a.  **$y = 14x + 14$**b.  **$y = 14x -14$**c.  **$y = 13x - 15$**d.  **$y = 13x - 12$\n\n**Question 2**\n\nOn se place dans un plan muni d'un repère orthonormé. On considère les points A(4 ; 8),\nB(9 ; 6) et D(2 ; 11). Alors $\\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{BD}}$ est égal à :\n\n**a.  **$-1$**b.  **$11$**c.  **$-31$**d.  **$29$\n\n**Question 3**\n\nDans un plan muni d'un repère orthonormé, on considère la droite $D$ d'équation\n$3x - 4y + 5 = 0$. La droite parallèle à $D$ et passant par A(4 ; 8) a pour équation :\n\n**a.  **$4x +3y - 40 = 0$**b.  **$3x - 4y - 5 = 0$**c.  **$3x - 4y +20 = 0$**d.  **$4x +3y +6 = 0$\n\n**Question 4**\n\nSoit $\\left(u_n\\right)$ la suite géométrique de raison $q = - 1,2$ et de terme initial $u_0 = 10$.\n\nAlors :\n\n**a.  **$0< u_{3000} < 1000$**b.  **$u_{3000} = - 3590$**c.  **$u_{3000} > 1000$**d.  **$u_{3000} = - 36000$\n\n**Question 5**\n\nSoit $\\left(v_n\\right)$ la suite définie par : $v_0 = 1$ et $v_{n+1} = 4v_n +2$ pour tout entier $n$.\n\nOn veut déterminer la plus petite valeur de $n$ telle que $v_n$ est supérieur ou égal\nà 100000. On réalise pour cela le programme incomplet ci-dessous écrit en langage\nPython :\n\n`def algo( ) : `\n\n  `V = 1`\n\n  `n = 0`\n\n  `while ... ... :`\n\n    `n = n + 1`\n\n    `V =4 * V + 2`\n\n   `return(n)`\n\nPour que le programme retourne la valeur demandée, il faut compléter la partie en pointillé par:\n\n**a.  **$V = = 100000$**b.  **$V!= 100000$**c.  **$V > 100000$**d.  **$ V < 100000$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-42-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un fromager fait l'inventaire des produits qu'il a en cave.\n\nLe graphique ci-dessous indique la répartition de ses trois types de fromages : au lait de chèvre, au lait de vache ou au lait de brebis.\n\n[Figure]\n\nChacun de ses trois types de fromages se partage en deux catégories: frais ou affiné. Le tableau suivant donne la répartition des fromages de chaque catégorie suivant leur affinage:\n\nfrais | affiné\n\nLait de vache | 20\\,\\% | 80\\,\\%\n\nLait de chèvre | 40\\,\\% | 60\\,\\%\n\nLait de brebis | 70\\,\\% | 30\\,\\%\n\nLe fromager prend un fromage au hasard. On note les évènements suivants :\n\n• $V$ : « le fromage est fait avec du lait de vache  »{};\n\n• $C$ : « le fromage est fait avec du lait de chèvre  »{} ;\n\n• $B$ : « le fromage est fait avec du lait de brebis  »{} ;\n\n• $F$ : « le fromage est frais  »{} ;\n\n• $A$ : « le fromage est affiné  ».\n\n• Donner les probabilités $P_C(A)$ et $P(B)$.\n\n• Démontrer que $P(A) = 0,675$.\n\n• Le fromager prend au hasard un fromage affiné. Quelle est la probabilité qu'il\ns'agisse d'un fromage au lait de vache? On donnera le résultat à $10^{-3}$ près.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-42-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "**Partie A**\n\nÉtudier sur $\\mathbb{R}$ le signe de $P(x)= - 10x^2 - 40x + 120$.\n\n**Partie B**\n\nOn se place dans un plan muni d'un  repère orthonormé. La courbe $H$ représentée sur le graphique ci -dessous est l'ensemble des points de l'hyperbole d'équation:\n\n\\[y = \\dfrac{10x + 4}{x + 2}\\]\n\navec $x$ appartenant à l'intervalle [0 ; 8].\n\nPour toute abscisse $x$ dans l'intervalle [0 ; 8], on construit le rectangle ABDE comme indiqué sur la figure. On donne les informations suivantes :\n\n• A et B sont sur l'axe des abscisses;\n\n• A est d'abscisse $x$;\n\n• B et D ont pour abscisse 8 ;\n\n• E appartient à la courbe H ;\n\n• D et E ont la même ordonnée.\n\n[Figure]\n\nL'objectif de ce problème est de déterminer la ou les valeurs éventuelles $x$ de l'intervalle [0 ; 8] correspondant à un rectangle ABDE d'aire maximale.\n\n• Déterminer l'aire du rectangle ABDE lorsque $x = 0$.\n\n• Déterminer l'aire du rectangle ABDE lorsque $x =  4$.\n\nOn définit la fonction $f$ qui à tout réel $x$ de [0 ; 8], associe l'aire du rectangle ABDE. On admet que:\n\n\\[f(x) = \\dfrac{-10x^2 + 76x + 32}{x + 2}.\\]\n\n• Répondre au problème posé.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_second_degre_discriminant",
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
    "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-42-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-42-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On applique une tension sinusoïdale $u$ aux bornes d'un circuit électrique comportant en série une résistance et une diode idéale.\n\nLe temps $t$ est exprimé en seconde.\n\nLa tension est donnée par la fonction $u$ définie pour tout réel $t \\geqslant 0$ par:\n\n\\[u(t) = \\sqrt{3}\\sin \\left(100\\pi t + \\dfrac{\\pi}{3}\\right).\\]\n\nLa diode est non passante si $u(t) \\leqslant \\dfrac{\\sqrt{3}}{2}$ et elle est passante si $u(t) > \\dfrac{\\sqrt{3}}{2}$.\n\n• La diode est-elle passante à l'instant $t = 0$ ?\n\n• Calculer $u\\left(\\dfrac{1}{100}\\right)$. Interpréter le résultat.\n\n• On admet que $u\\left(t + \\dfrac{2}{100}\\right) = u(t)$ pour tout $t \\geqslant 0$.\n\nEn déduire une propriété de la fonction $u$.\n\n• On donne ci-dessous la courbe représentative de la fonction $u$ sur l'intervalle [0 ;  0,02] :\n\n[Figure]\n)\n\nOn cherche à savoir au bout de combien de temps la diode devient non\npassante pour la première fois.\n\n• Conjecturer la solution du problème à l'aide du graphique.\n\n• Calculer $u(0,005)$ et conclure.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-43-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nOn définit la fonction $f$ sur $]2,5 ; +\\infty[$ par :\n\n\\[f(x)= \\dfrac{3x+1}{- 2x + 5}.\\]\n\nAlors pour tout $x \\in ]2,5 ; +\\infty[$,   b)\n2\n$f'(x)$ est donnée par l'expression :\n\n**a.  **$- \\dfrac{3}{2}$**b.  **$\\dfrac{17}{(- 2x + 5)^2}$**c.  **$\\dfrac{17}{(- 2x + 5)^2}$**d.  **$-\\dfrac{13}{(- 2x + 5)^2}$\n\n**Question 2**\n\nOn considère une fonction $f$ polynôme de degré 2 dont une représentation graphique est donnée ci-dessous dans un repère orthonormé.\n\n[Figure]\n\nPar lecture graphique, on peut affirmer qu'une forme factorisée de $f$ est:\n\n**a.  **$- 2(x + 1)(x + 3)$**b.  **$- 2(x - 1)(x - 3)$**c.  **$2(x- 1)(x - 3)$**d.  **$2(x + 1)(x + 3)$\n\n**Question 3**\n\nOn se place dans un repère orthogonal. On a tracé ci-dessous la courbe représentative d'une fonction $f$ ainsi que sa tangente au point A.\n\n[Figure]\n\nOn a alors:\n\n**a.  **$f'(0) = 0$**b.  **$f'(0) = 2$**c.  **$f'(0) = 1$**d.  **$f'(0) = 0,5$\n\n**Question 4**\n\nLe plan est rapporté à un repère orthonormé.\n\nOn considère les points G$(1 ; -2)$ et H(6 ; 4).\n\nLa droite (GH) passe par le point :\n\n**a.  **A$(-3 ; 2)$**b.  **B(2,5 ; 0) | **c.  **C$(10 ; 12)$**d.  **D$(-14 ; -20)$\n\n**Question 5**\n\nOn considère un nombre réel $x$ appartenant à l'intervalle $\\left[\\pi ; \\dfrac{3\\pi}{2}\\right]$ tel que $\\cos x = - \\dfrac{\\sqrt{3}}{2}$.\n\nAlors $\\sin (x)$ est égal à :\n\n**a.  **$\\dfrac{\\sqrt{3}}{2}$**b.  **$-\\dfrac{\\sqrt{3}}{2}$**c.  **$-\\dfrac{1}{2}$**d.  **$\\dfrac{1}{2}$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-43-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Camille et Dominique ont été embauchés au même moment dans une entreprise et ont négocié leur contrat à des conditions différentes:\n\n• Camille a commencé en 2010 avec un salaire annuel de 14400 €, alors que le salaire de Dominique était, cette même année, de 13200 €.\n\n• Le salaire de Camille augmente de $600$ € par an alors que celui de Dominique augmente de 4 \\,\\% par an.\n\n• Quels étaient les salaires annuels de Camille et de Dominique en 2012 ?\n\n• On modélise les salaires de Camille et de Dominique à l'aide de suites.\n\n• On note $u_n$ le salaire de Camille en l'année $2010 +n$. On a donc $u_0 = 14400$.\n\nQuelle est la nature de la suite $\\left(u_n\\right)$ ?\n\n• Déterminer en quelle année le salaire de Camille dépassera 20000  €.\n\n• On note $v_n$ le salaire de Dominique en l'année $2010 +n$.\n\nExprimer $v_{n+1}$ en fonction de $v_n$.\n\n• Calculer le salaire de Dominique en 2020. On arrondira le résultat à l'euro.\n\n• On veut déterminer à partir de quelle année le salaire de Dominique dépassera celui de Camille.\n\nPour cela, on dispose du programme incomplet ci-dessous écrit en langage Python.\n\nRecopier et compléter les quatre parties en pointillé du programme ci-dessous:\n\n`def algo ( ) :`\n\n  `A= 14400`\n\n  `B= 13200`\n\n  `n = 0`\n\n  `while ...`\n\n    `A= ...`\n\n    `B= ...`\n\n    `n= ...`\n\n  `return(n)`",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-43-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans un repère orthonormé, on considère les points A$(-1 ; 3)$, B(5 ; 0) et C(9 ; 3).\n\n• Déterminer une équation cartésienne de la droite (AB).\n\n• Déterminer une équation cartésienne de la droite $D$ passant par le point C et de vecteur normal $\\overrightarrow{n}$ $$\\begin{pmatrix}-1 \\\\ 3\\end{pmatrix}$$.\n\n• Démontrer que les droites $D$ et (AB) ne sont pas parallèles.\n\nOn admet que le point E(3 ; 1) est le point d'intersection de ces deux droites.\n\n• Les droites D et (AB) sont-elles perpendiculaires ?\n\n• On donne AE$= 2\\sqrt{5}$ et EC $= 2\\sqrt{10}$.\n\nCalculer la mesure en degrés de l'angle $\\widehat{\\text{AEC}}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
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
    "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-43-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-43-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Un parent d'élèves propose un jeu pour la fête de l'école.\n\nUne urne opaque contient $100$ billes indiscernables au toucher : 10 billes rouges, 30 billes blanches et 60 billes vertes.\n\nPour une partie, chaque joueur doit miser 2 jetons. Ensuite, le joueur prélève une bille au hasard dans l'urne.\n\n• Si la bille prélevée est rouge, le joueur récupère $8$ jetons.\n\n• Si la bille est blanche, le joueur récupère $4$ jetons.\n\n• Si la bille est verte, le joueur ne gagne rien.\n\nOn note $X$ la variable aléatoire égale au gain algébrique du joueur en nombre de jetons, c'est-à-dire, le nombre de jetons gagnés diminué de la mise.\n\n• Établir que la loi de probabilité de $X$ est donnée par :\n\nValeurs $a$ prises par $X$ | $-2$ | $2$ | $6$\n\n$p(X = a)$0,6 | 0,3 | 0,1\n\n• Démontrer que le jeu est équitable, c'est-à-dire que l'espérance de $X$ est nulle.\n\n• Calculer la variance puis l'écart-type de $X$. On arrondira au centième.\n\n• Pour financer les différentes actions de l'école, les organisateurs de la fête veulent modifier le jeu pour qu'il leur devienne favorable. Ils décident alors d'ajouter des billes vertes dans l'urne.\n\nCombien de billes vertes doit-on ajouter dans l'urne pour que l'espérance du jeu soit égale à $-1$ ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-44-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-44-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**Question 1**\n\n$\\cos(x)  = - \\frac{\\sqrt{3}}{2}$ pour:\n\n**a.  **$x = \\dfrac{5\\pi}{6}$**b.  **$x = \\dfrac{4\\pi}{3}$**c.  **$x = -\\dfrac{\\pi}{3}$**d.  **$x = - \\dfrac{\\pi}{6}$\n\n**Question 2**\n\nDans le plan muni d'un repère, on considère la droite (AB) passant par les points\nA(-2 ; 7) et B$(4 ; -5)$. Un vecteur directeur de la droite (AB) est :\n\n**a.  **$\\overrightarrow{u}\\binom{2}{2}$**b.  **$\\overrightarrow{u}\\binom{-12}{6}$**c.  **$\\overrightarrow{u}\\binom{6}{-12}$**d.  **$\\overrightarrow{u}\\binom{2}{-12}$\n\n**Question 3**\n\nDans le plan muni d'un repère, la droite d'équation $y=- 2x + 5$ pour vecteur directeur :\n\n**a.  **$\\overrightarrow{u}\\binom{2}{1}$**b.  **$\\overrightarrow{u}\\binom{-1}{2}$**c.  **$\\overrightarrow{u}\\binom{1}{2}$**d.  **$\\overrightarrow{u}\\binom{-2}{1}$\n\n**Question 4**\n\nDans le plan muni d'un repère, la représentation graphique d'une parabole $P$ est donnée ci-contre. La forme canonique de son équation est :\n\n**a.  **$y = (x + 2)^2 + 5y$**b.  **$y = (x - 5)^2 + 1$\n\n**c.  **$(x - 1) + 2y$**d.  **$y = (x - 2)^2 + 1$\n\n[Figure]\n\n**Question 5**\n\nSoit le cercle d'équation cartésienne $(x + 2)^2 + (y - 3)^2 = 9$ dans le\nplan muni d'un repère orthonormé:\n\n**a.  **Le cercle a pour centre C$(-2 ; 3)$**b.  **Le cercle a pour centre C$(3 ; -2)$**c.  **Le cercle a pour rayon $R = 9^2$**d.  **Le cercle a pour centre C$(2 ; -3)$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_trigonometrie",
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
    "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-44-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Soit la fonction $p$ définie sur $\\mathbb{R}$ par\n\n\\[p(x) = -x^3 +3x^2 + 9x + 5.\\]\n\n**Partie A :**\n\n• Quelle est l'image de 5 par $p$ ?\n\n• Montrer que pour tout réel $x$,  $p(x) = (5- x)\\left(x^2 + 2x + 1\\right)$.\n\n• En déduire le signe de $p(x)$ sur $\\mathbb{R}$.\n\n**Partie B :**\n\n• Déterminer la fonction dérivée de la fonction $p$.\n\n• Démontrer que la fonction $p$ admet un maximum sur l'intervalle [0 ; 5] dont on\nprécisera la valeur.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_second_degre_discriminant",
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
    "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-44-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Au cours de l'hiver, on observe dans une population, 12\\,\\% de personnes malades.\n\nParmi les personnes malades, 36\\,\\% d'entre elles pratiquent une activité sportive régulièrement.\n\nParmi les personnes non malades, 54\\,\\% d'entre elles pratiquent une activité sportive régulièrement.\n\nUne personne est choisie au hasard dans la population.\n\nOn note $M$ l'évènement « la personne est malade  »{} et $S$ l'évènement « la personne a une activité sportive régulière  ».\n\n*Dans cet exercice, les résultats approchés seront donnés à $10^{-3}MS\\overline{S}\\overline{M}S\\overline{S}$}\n\n• Quelle est la probabilité que la personne soit malade et qu'elle pratique une activité sportive régulièrement ?\n\n• Montrer que la probabilité que la personne pratique une activité sportive régulièrement est égale à 0,5184.\n\n• La personne choisie n'a pas d'activité sportive régulière. Quelle est la probabilité pour qu'elle soit malade ?\n\n• Un journaliste annonce qu'une pratique régulière d'une activité sportive diminue par deux le risque de tomber malade. Que peut-on conclure sur la pertinence de cette annonce? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex5",
    "title": "Banque E3C 2020 (Juin) — Exercice 5",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 5 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-44-2020-dv-ex5-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-44-2020-dv-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "En 2012, un artisan batelier a transporté $300$ tonnes de marchandises sur sa péniche.\n\nIl augmente sa cargaison chaque année de 11\\,\\% par rapport à l'année précédente.\n\nOn modélise alors la quantité en tonnes de marchandises transportées par l'artisan batelier par une suite $\\left(u_n\\right)$ où pour tout entier naturel $n$, $u_n$ est la quantité en tonnes de marchandises transportées en $(2012 + n)$. Ainsi $u_0 = 300$.\n\n• Donner la nature de la suite $\\left(u_n\\right)$ et préciser sa raison.\n\n• Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.\n\n• Le batelier décide qu'à partir de 1000 tonnes transportées dans l'année, il achètera une péniche plus grande.\n\n• Recopier et compléter l'algorithme suivant, écrit en langage Python, afin de déterminer en quelle année il devra changer de péniche :\n\n`u = 300`\n\n`n = 0`\n\n`while ... :`\n\n  `u = ...`\n\n   `n = n+1`\n\n• En quelle année changera-t-il de péniche ?\n\n• Une tonne transportée est payée au batelier $15$ €.\n\nLa proposition: « Le chiffre d'affaires total entre 2012 et 2019 de l'artisan batelier sera\nsupérieur à 70000 € »{} est-elle vraie ? Justifier la réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-45-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Cet exercice est un questionnaire à choix multiple (QCM) comportant 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nDans le plan muni d'un repère orthonormé, on considère les vecteurs $\\overrightarrow{u}(-2 ; 4)$ et $\\overrightarrow{v}(3 ; -6)$. Le produit scalaire $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ est égal à :\n\n**a.  **18 | **b.  **$-30$**c.  **$0$**d.  **$24$\n\n**Question 2**\n\nOn considère le triangle ABC tel que AB = 5, AC = 7 et BAC $= 60\\degres$. Quelle est la longueur du côté BC ?\n\n**a.  **BC$ = \\sqrt{109}$**b.  **BC$ = \\sqrt{74}$**c.  **BC$= -35\\sqrt{3} + 74$**d.  **BC$= \\sqrt{39}$\n\n**Question 3**\n\nDans le plan muni d'un repère orthonormé, on considère le cercle $C$ de centre A(2 ; 3) et de rayon $R = 4$.\n\nParmi les équations suivantes, laquelle est une équation du cercle $C$ ?\n\n**a.  **$x^2 + 4x + y^2 + 6y + 9 = 0$**b.  ** $x^2 + 4x + y^2 + 6y - 3 = 0$\n\n**c.  **$x^2 - 4x + y^2 - 6y - 3 = 0$**d.  **$x^2 - 4x + y^2 - 6y+ 9=0$\n\n**Question 4**\n\nLe réel $\\dfrac{- 23\\pi}{3}$ a le même point image sur le cercle trigonométrique que le réel :\n\n**a.  **$\\dfrac{-\\pi}{3}$**b.  **$\\dfrac{\\pi}{3}$**c.  **$\\dfrac{-2\\pi}{3}$**d.  **$\\dfrac{2\\pi}{3}$\n\n**Question 5**\n\nOn considère l'algorithme suivant écrit en langage Python:\n\n1 | def liste(N) :\n\n2 | U = 1\n\n3 | L= [U]\n\n4 | for i in range(1, N) :\n\n5 | U = 2*U + 3\n\n6 | L.append(U)\n\n7 | return(L)\n\n8 | \n\nQue contient la variable L à la fin de l'exécution dans le cas où on choisit N$ = 4$ ?\n\n**a.  **[1, 5, 13, 29, 61] | **b.  **[1, 5, 13, 29] | **c.  **61 | **d.  **9",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-45-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une urne contient deux boules rouges et trois boules noires toutes indiscernables au toucher.\n\nOn tire au hasard une première boule en notant sa couleur puis on la remet dans l'urne.\n\nOn tire ensuite toujours au hasard une deuxième boule en notant sa couleur.\n\nOn note $R$ l'évènement « tirer une boule rouge  »{} et $N$ l'évènement « tirer une boule noire  ».\n\n• Recopier et compléter sur la copie l'arbre pondéré ci-dessous associé à cette expérience.\n\n[Figure]\n\n[Figure]\n\n• Quelle est la probabilité de tirer deux boules rouges ?\n\n• Si un joueur tire une boule rouge, il gagne $20$ euros. S'il tire une boule noire, il perd $10$ euros.\n\nOn note $X$ la variable aléatoire égale au gain algébrique du joueur, en euros, à l'issue des deux tirages successifs.\n\nDéterminer la loi de probabilité de la variable aléatoire $X$.\n\n• Calculer la probabilité que le joueur gagne de l'argent.\n\n• Calculer l'espérance de la variable aléatoire $X$ et en donner une interprétation.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-45-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On considère les suites $\\left(u_n\\right)_{n\\geqslant 0}$ et $\\left(v_n\\right)_{n\\geqslant 0}$ définies par $u_0 = 7$ et, pour tout entier naturel $n$,\n\n\\[u_{n+1} = 0,5u_n + 3 \\text{et} v_n = u_n - 6.\\]\n\n• Montrer que la suite $\\left(v_n\\right)_{n\\geqslant 0}$ est une suite géométrique de raison $0,5$ et de premier terme $1$.\n\n• Pour tout entier naturel $n$, exprimer $v_n$ en fonction de $n$.\n\n• En déduire, pour tout entier naturel $n$, une expression de $u_n$n en fonction de $n$.\n\n• On note $S = v_0 + v_1 + \\ldots + v_{100}$ la somme des $101$ premiers termes de la suite $\\left(v_n\\right)_{n\\geqslant 0}$.\n\n• Déterminer la valeur de $S$.\n\n• En déduire la valeur de la somme des $101$ premiers termes de la suite $\\left(u_n\\right)_{n\\geqslant 0}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-45-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-45-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Soit $f$ la fonction définie sur l'ensemble $\\mathbb{R}$ des nombre réels par\n\n\\[f(x) = 3x^3 - 5x^2 + 2.\\]\n\nOn note $\\mathcal{C}_f$ sa courbe représentative dans un repère du plan.\n\n• On admet que $f$ est dérivable sur Ret on note f' sa fonction dérivée.\nDonner l'expression de $f'(x)$, pour tout nombre réel $x$.\n\n• On note $T$ la tangente à $\\mathcal{C}_f$ au point d'abscisse $- 1$.\n\nDonner l'équation réduite de la tangente $T$.\n\n• Soit $g$ la fonction définie sur $\\mathbb{R}$ par\n\n\\[g(x) = 3x^3 - 4x + 1.\\]\n\nOn note $\\mathcal{C}_g$ sa courbe représentative dans le même repère que la courbe $\\mathcal{C}_f$.\n\n• Montrer que pour tout nombre réel $x$,  $f(x) - g(x) = -5x^2 + 4x + 1$.\n\n• Étudier sur $\\mathbb{R}$ le signe de $f(x) - g(x)$.\n\n• En déduire pour quelles valeurs de $x$ la courbe $\\mathcal{C}_f$ est au-dessus de la courbe $\\mathcal{C}_g$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-46-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "• On munit le plan du repère orthonormé $(O ; \\vec{i}, \\vec{j})$\n\nOn considère trois points du plan A, B et C tels que AB $= 2$, AC $= \\sqrt{3}$ et $\\widehat{\\text{BAC}} = \\dfrac{5\\pi}{3}$.\n\nAlors $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{AC}} = $\n\n**a.  **$ = 2\\sqrt{3}$**b.  **$3$**c.  **$- 2\\sqrt{3}$**d.  **$ - 3$\n\n• Soit $a$ un nombre réel. On munit le plan du repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n, --+ (Sin(a)) .(-cOs(a))\nOn considere les vecteurs $\\overrightarrow{u}\\binom{\\sin (a)}{\\cos (a)}$ et $\\overrightarrow{v}\\binom{-\\cos (a)}{\\sin (a)}$. Alors $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ est égal à\n\n**a.  **BC$ = \\sqrt{109}$**b.  **BC$ = \\sqrt{74}$**c.  **BC$= -35\\sqrt{3} + 74$**d.  **BC$= \\sqrt{39}$\n\n• On munit le plan du repère orthonormé $(O ; \\vec{i}, \\vec{j})$. On considère les points A(2 ; 8), B(35 ; 0), C(7 ; -5) et D(3 ; 0). Alors, les droites (AB) et (CD) sont:\n\n**a.  **parallèles | **b.  **perpendiculaires | **c.  **sécantes | **d.  **confondues\n\n• On munit le plan du repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n\nOn considère la fonction $f$ définie pour tout réel $x$ non nul par $f(x) = \\dfrac{3}{x}$. On note $C$ sa courbe représentative dans ce repère.\n\nL'équation réduite de la tangente à $C$ au point d'abscisse 1 est :\n\n**a.  **$y = -3x + 6$**b.  **$y = -3x$**c.  **$ y = 3x$**d.  **$y = 3x + 6$\n\n• L'ensemble des solutions dans $\\mathbb{R}$ de l'équation $x^2 = 6x - 5$ est :\n\n**a.  **$S =\\{1 ; 5\\}$**b.  **$S = \\{1\\}$**c.  **$S = \\emptyset$**d.  **$S = \\{- 5 ; -1\\}$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_trigonometrie",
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
    "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-46-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Maxime participe à un jeu qui se déroule en deux parties :\n\n• La probabilité qu'il gagne la première partie est de 0,2.\n\n• S'il gagne la première partie, il gagne la deuxième avec une probabilité de 0,9.\n\n• S'il perd la première partie, il perd la suivante avec une probabilité de 0,6.\n\nOn note :\n\n• $G_1$ l'évènement « Maxime gagne la première partie  »\n\n• $G_2$ l'évènement « Maxime gagne la première partie  »\n\n**Partie A**\n\n• Construire un arbre pondéré illustrant la situation.\n\n• Calculer la probabilité que Maxime gagne les deux parties du jeu.\n\n• Montrer que la probabilité que Maxime gagne la deuxième partie du jeu est $0,5$.\n\n**Partie B**\n\nOn sait de plus que :\n\n• à chaque partie gagnée, le joueur gagne $1,50$ €.\n\n• à chaque partie perdue, il perd $1$ €.\n\nOn note $X$ la variable aléatoire qui correspond au gain algébrique en euros de Maxime\nà l'issue des deux parties.\n\n• Recopier sur la copie et compléter le tableau ci-dessous donnant la loi de probabilité de la variable aléatoire $X$.\n\nValeurs de $X$ |  | 3 | Total\n\nProbabilité |  |  | 0,18 | \n\n• Déterminer si ce jeu est équitable. Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-46-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une personne souhaite louer une maison à partir du 1er janvier 2020 et a le choix entre deux formules de contrat :\n\n• Contrat n° 1 : le loyer augmente chaque année de 200 €.\n\n• Contrat n° 2 : le loyer augmente chaque année de 5\\,\\%.\n\nPour tout entier naturel $n$, on note :\n\n• $u_n$ le loyer annuel de l'année $2020 + n$ pour le contrat n° 1.\n\n• $v_n$ le loyer annuel de l'année $2020 + n$ pour le contrat n° 2.\n\nDans les deux cas, le loyer annuel initial est de 3600 €.\n\nOn a donc $u_0 = v_0 = 3600$.\n\n• Étude de la suite $\\left(u_n\\right)$\n\n• Déterminer le loyer annuel de l'année 2021 pour le contrat n°l.\n\n• Déterminer l'expression de $u_n$ en fonction de $n$ puis en déduire le loyer annuel de\nl'année 2030.\n\n• Étude de la suite $\\left(v_n\\right)$\n\n• Déterminer le loyer annuel de l'année 2021 pour le contrat n° 2.\n\n• Déterminer l'expression de $v_n$ en fonction de $n$ puis en déduire le loyer annuel de l'année 2030.\n\n• On considère le script suivant, écrit en langage Python :\n\n`u = 3600`\n\n`v = 3600`\n\n`n = 0`\n\n`while u > = v`\n\n  `u = u + 200`\n\n  `v = 1,05*v`\n\n  `n = n + 1`\n\nAprès exécution, la variable $n$ contient la valeur 6. Donner une interprétation de ce résultat dans le contexte de l'exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-46-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-46-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Des pucerons envahissent une roseraie.\n\nOn introduit alors des coccinelles, prédatrices des pucerons, à l'instant $t = 0$, et on s'intéresse à l'évolution du nombre de pucerons à partir de cet instant et sur une période de $20$ jours.\n\n**Partie A :**\n\nDans le repère ci-dessous, on a tracé :\n\n• La courbe $\\mathcal{C}$ représentant le nombre de milliers de pucerons en fonction du nombre de jours écoulés depuis l'introduction des coccinelles.\n\n• La tangente $T$ à la courbe $\\mathcal{C}$ au point d'abscisse 0 passe par les points A(0 ; 2,1) et B(2 ; 4,3).\n\n[Figure]\n\n• Déterminer par lecture graphique le nombre de pucerons à l'instant où l'on introduit les coccinelles puis le nombre maximal de pucerons sur la période de $20$ jours.\n\n• On assimile la vitesse de prolifération des pucerons à l'instant $t$ au nombre dérivé $f'(t)$.\n\nDéterminer graphiquement la vitesse de prolifération des pucerons à l'instant $t = 0$.\n\n**Partie B :**\n\nOn modélise l'évolution du nombre de pucerons par la fonction $f$ définie, pour tout $t$ appartenant à l'intervalle [0 ; 20], par:\n\n\\[f(t) = 0,003t^3 - 0,12t^2 + 1,1t + 2,1\\]\n\noù $t$ représente le nombre de jours écoulés depuis l'introduction des coccinelles et\n$f(t)$ le nombre de pucerons en milliers.\n\n• Déterminer $f'(t)$ pour tout $t$ appartenant à l'intervalle [0 ; 20] où $f'$ désigne la\ndérivée de la fonction $f$.\n\n• Dresser le tableau de signes de $f'(t)$ sur l'intervalle [0 ; 20].\n\n• En déduire le tableau des variations de la fonction $f$ sur l'intervalle [0 ; 20]. Préciser les images des valeurs de $t$ apparaissant dans le tableau.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-47-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-47-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-47-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\nCe QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte. Les\nquestions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondant à la réponse choisie.\n\nAucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches\nau brouillon pour déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans\nréponse n’apporte ni ne retire de point.\n\n**Question 1**\n\nSoient $\\vv{u}$ et $\\vv{v}$ deux vecteurs de coordonnées respectives $(-1 ; 0)$ et $(-3 ; 4)$ dans un repère orthonormé du plan. Alors $ \\left\\|\\vv{u}-\\vv{v}\\right\\|$ est égale à :\n\n**a.  ** $4\\sqrt{2} $**b.  ** $\\sqrt{32} $**c.  **$20 $**d.  ** $2\\sqrt{5}$.\n\n**Question 2**\n\nLe tableau de signes de la fonction polynôme définie sur $\\mathbb{R}$ par $f(x) = x^2 + 2x + 5$ est :\n\n**a.  **\n\n$x$ $-\\infty | -3 | 1 |  | +\\infty$\nf(x) | + | 0 | -0 | + | \n**b.  **\n\n$x$ | $-\\infty$ | $- 16$ | $+\\infty$\n\n$f(x)$ | + | 0 | + | \n\n[1.2cm]\n\n**c.  **\nr|}\n\n $x$ $-\\infty | +\\infty$\nf(x) | + | \n**d.  **\nr|}\n\n $x$ | $-\\infty$ | $+\\infty$\n\n$f(x$) |  | $-$.\n\n**Question 3**\n\nSur l’intervalle $] -\\pi ; \\pi]$, l’équation $\\sin(x) = \\dfrac{1}{2}$\na pour solution(s)\n\n**a.  ** $\\dfrac{\\pi}{6} $**b.  ** $\\dfrac{\\pi}{3}$ et $\\dfrac{2\\pi}{3} $**c.  **$-\\dfrac{\\pi}{6}$ et $\\dfrac{\\pi}{6} $**d.  ** $\\dfrac{\\pi}{6}$ et $\\dfrac{5\\pi}{6}$.\n\n**Question 4**\n\nOn considère la suite $\\left(u_n\\right)$ définie par $u_0 = 15$ et pour tout entier naturel $n$ :\n\n\\[u_{n+1} = 0,8 u_n + 1.\\]\n\nOn a écrit la fonction suite() ci-contre en langage Python.\n\n```python\n\ndef suite():\n\tn=0\n\tu=15\n\twhile u>6:\n\t\tn=n+1\n\t\tu=0.8*u+1\n\treturn n\n\n```\n\nL’appel de cette fonction renvoie :\n\n**a.  ** Le plus petit entier $n$ tel que $u_n > 6$**b.  **Le plus petit entier $n$ tel que $u_n \\leqslant 6$\n**c.  ** Le premier terme de la suite tel que $u_n > 6$ | **d.  **Le premier terme de la suite tel que $u_n \\leqslant 6$ .\n\n**Question 5**\n\nPour tout réel $x$,\\, $\\e^{3x-5} \\times \\e^{4 - 3x}$ est égal à :\n\n**a.  ** $\\dfrac{1}{\\text{e}}$**b.  ** $ \\e^{(3x-5)\\times(4-3x)}$**c.  **$ \\e $**d.  ** $\\e^{-9x^2+27x-20}$.\n\n**Exercice 2  5 points**\n\nLe président d’un club de handball a constaté une augmentation du nombre d’adhérents dans\nson club depuis 2016 (toutes catégories confondues). En effet en 2016, il y avait $377$ adhérents,\n$396$ en 2017 et $416$ en 2018. Ce qui correspond à une hausse chaque année d’environ 5\\,\\%.\n\nIl souhaite faire une estimation pour les années à venir, en supposant que cette hausse de 5\\,\\%\npar an se poursuit.\n\nOn modélise le nombre d’adhérents l’année 2018 + $n$ par la suite de terme général $u_n$.\n\nOn a donc $u_0 = 416$.\n\n• Calculer $u_1$ et $u_2$. Arrondir les résultats à l’unité.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ? Préciser son premier terme et sa raison.\n\n• Exprimer $u_n$ en fonction de $n$, pour tout entier naturel $n$.\n\n• Calculer $u_7$. Interpréter ce résultat par rapport aux données de l’énoncé.\n\n• À partir de quelle année le président du club peut-il espérer dépasser les $700$ adhérents ?\n\n**Exercice 3  5 points**\n\nUn artisan fabrique de la confiture qu’il vend à un grossiste. Le coût, en euros, de fabrication\nde $x$ kilos de confiture est :\n\n\\[C(x) = 0,1x^2 + 0,7x + 100, \\text{pour } x \\in [0 ; 160].\\]\n\n• Chaque kilo est vendu $14$ €. Exprimer la recette $R$ en fonction de $x$.\n\n• Soit $B$ la fonction représentant le bénéfice de l’artisan, définie sur [0 ; 160].\n\n$B$ a pour expression\n\n\\[B(x) =- 0,1x^2 + 13,3x - 100.\\]\n\nÉtudier le signe de $B(x)$. En déduire l’intervalle dans lequel doit se trouver le nombre de\nkilos de confiture à vendre pour que l’artisan réalise un bénéfice positif.\n\n• On note $B'$ la fonction dérivée de la fonction $B$.\n\n• Déterminer $B'(x)$.\n\n• Dresser le tableau de variation de $B$ sur l’intervalle [0 ; 160].\n\n• Donner le nombre de kilos à vendre pour que le bénéfice soit maximal ainsi que son\nmontant.\n\n**Exercice 4  5 points**\n\nOn dispose d’un dé équilibré à six faces et de deux urnes U et V contenant des boules blanches ou rouges, indiscernables au toucher.\n\nL’urne U contient $40$ boules blanches et $60$ boules rouges.\n\nL’urne V contient $70$ boules blanches et $30$ boules rouges.\n\nUn jeu consiste à lancer le dé puis tirer une boule dans l’une des urnes. Si on obtient 1 ou 6 sur le dé, le tirage s’effectue dans l’urne U. Si on obtient 2, 3, 4 ou 5 sur le dé, le tirage s’effectue dans l’urne V.\n\nOn considère les évènements :\n\n• $U$ : « le tirage s’effectue dans l’urne U  »\n\n• $V$ : « le tirage s’effectue dans l’urne V  »\n\n• $B$ : « la boule tirée est blanche  »\n\n• $R$ : « la boule tirée est rouge  ».\n\nSauf indication contraire, les probabilités seront arrondies au millième.\n\n• Représenter la situation à l’aide d’un arbre pondéré.\n\n• Déterminer la probabilité de l’évènement « la boule tirée est rouge  ».\n\n• On tire une boule rouge. Quelle est la probabilité qu’elle ait été tirée dans l’urne U ?\n\n• Pour jouer, il faut miser 1 €. Le joueur gagne 3 € s’il tire une boule rouge et il ne gagne rien s’il tire une boule blanche. On note $\\mathcal{G}$  la variable aléatoire donnant le gain du joueur.\n\n• Déterminer la loi de probabilité de la variable aléatoire $\\mathcal{G}$.\n\n*On donnera le tableau de la loi de probabilité, mais aucune justification n'est demandée.*\n\n• Calculer l’espérance mathématique de $\\mathcal{G}$. Interpréter ce résultat.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-48-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "• On considère une fonction $f$ définie et dérivable sur l'intervalle $[-1 ; 4]$.\n\nOn a tracé sur la figure ci-dessous la courbe $\\mathcal{C}_f$ et la tangente à cette courbe au point A de coordonnées (2 ; 2).\n\n[Figure]\n\nL'équation de la tangente à $\\mathcal{C}_f$ au point A est:\n\n**Réponse a** | **Réponse b** | **Réponse c** | **Réponse d**\n\n$y = \\dfrac{2}{3}(x - 2) + 2$ $y = 2(x - 2) + \\dfrac{2}{3}$ $y  = \\dfrac{2}{3}(x + 2) + 2$ $y = \\dfrac{3}{2}(x - 2) + 2$\nDans un repère orthonormal (O ; $\\vec{i}$, $\\vec{j}$), le point A, placé ci-contre sur le cercle trigonométrique de centre O, d'origine I, est associé au réel :} \n\n[Figure]\n\n**Réponse a** | **Réponse b** | **Réponse c** | **Réponse d**\n$\\dfrac{11\\pi}{6}$ $\\dfrac{2\\pi}{3}$ $- \\dfrac{2\\pi}{3}$ $-\\dfrac{3\\pi}{4}$\n\n• On considère une fonction du second degré $f$ définie sur $\\mathbb{R}$ par :\n\n\\[f(x) = ax^2 + bx\\]\n\noù $a$ et $b$ sont deux nombres réels strictement positifs.\n\nQuelle est la courbe représentative de cette fonction dans un repère orthonormé ?\n\n**Réponse a** | **Réponse b** | **Réponse c** | **Réponse d**\n\n[Figure]\n[Figure]\n[Figure]\n[Figure]\n\n• Dans le plan muni d'un repère orthonormé une droite $D$ a pour équation : $x - 2y = 1$.\n\nParmi les propositions suivantes, laquelle est correcte ?\n\n**Réponse a** | **Réponse b** | **Réponse c** | **Réponse d**\n\nLe vecteur $\\overrightarrow{u}\\binom{1}{-2}$  est un vecteur directeur\nde la droite $D$. | Le vecteur $\\overrightarrow{u}\\binom{1}{-2}$  est un vecteur normal à la\n droite $D$Le point A de coordonnées $(1 ; -2)$ appartient à la droite $D$L'ordonnée à l'origine de la droite $D$ est égale à $1$.\n\n• Un homme marche pendant $10$ jours. Le premier jour, il parcourt $12$ km. Chaque jour, il parcourt $500$ m de moins que la veille. Durant ces dix jours, il aura parcouru au total:\n\n**Réponse a** | **Réponse b** | **Réponse c** 19 km | **Réponse d** 84 km\n\n95 km | 97,5 km | 19 km | 84 km",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_trigonometrie",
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
    "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-48-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Une entreprise fabrique chaque jour $x$ tonnes d'un produit. Le coût total mensuel, en milliers d'euros, pour produire chaque jour $x$ tonnes de ce produit est modélisé par la fonction $C$ définie sur l'intervalle [0 ; 10] par:\n\n\\[C(x) = (5x - 2)\\text{e}^{-0,2x} + 2.\\]\n\nOn a représenté ci-dessous la courbe $\\mathcal{C}_C$ de la fonction $C$ dans un repère.\n\n[Figure]\n\n• Par lecture graphique, donner une estimation de la quantité journalière de produit pour laquelle le coût total mensuel est maximal.\n\n• Le **coût marginal** $C_m$ qui correspond au supplément de coût total pour la production d'une unité de valeur supplémentaire, est assimilé à la **dérivée** de la fonction coût total.\n\n• Démontrer que le coût marginal $C_m$ est défini sur l'intervalle [0 ; 10] par:\n\n\\[C_m(x) = (-x + 5,4)\\text{e}^{-0,2x}.\\]\n\n• Pour quelle quantité de produit fabriqué par jour le coût marginal est-il négatif ?\n\n• Donner le tableau de variations de la fonction $C$ sur l'intervalle [0 ; 10].\n\n• Déterminer le coût total mensuel maximal sur l'intervalle considéré. On donnera la valeur arrondie à l'euro près.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-48-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On considère qu'en 2019, 3300000 personnes étaient atteintes de diabète en France.\n\nPour étudier l'évolution de la maladie, des chercheurs appliquent un modèle selon lequel le nombre de personnes atteintes augmente de $2$\\,\\% par an.\n\nOn note $u_n$ le nombre de personnes atteintes de diabète en France selon ce modèle durant l'année $(2019 + n)$. On a donc $u_0 = 3300000$.\n\n• Justifier que, selon ce modèle, le nombre de personnes atteintes de diabète en France sera de 3433320 en 2021.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ?\n\n• Donner l'expression de $u_n$ en fonction de $n$.\n\n• En déduire le nombre de personnes qui, selon ce modèle, seront atteintes de diabète en France en 2025.\n\n• On définit en langage Python la fonction suivante.\n\n```python\n\ndef seuil(S):\n    u=33000\n    n=0\n    while u<S :\n       u=u*1,02\n       n=n+1\n    return n\n\n```\n\nAprès exécution dans la console on obtient l'affichage suivant :\n\n$>>>$ seuil(5000000)\n\n21\n\nInterpréter ce résultat dans le contexte de l'exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-48-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-48-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Dans un aéroport, les portiques de sécurité servent à détecter les objets métalliques que peuvent emporter les voyageurs.\n\nOn choisit au hasard un voyageur franchissant un portique.\n\nOn note:\n\n• $S$ l'évènement « le voyageur fait sonner le portique  »{} ;\n\n• $M$ l'évènement « le voyageur porte un objet métallique  ».\n\nOn note $\\overline{S}$ et $\\overline{M}$ les évènements contraires des évènements $S$ et $M$.\n\nOn considère qu'un voyageur sur $500$ porte sur lui un objet métallique.\n\nOn admet que :\n\n• Lorsqu'un voyageur franchit le portique avec un objet métallique, la probabilité que le portique sonne est égale à 0,95.\n\n• Lorsqu'un voyageur franchit le portique sans objet métallique, la probabilité que le portique ne sonne pas est de 0,96.\n\n• À l'aide des données de l'énoncé, préciser les valeurs de $P(M)$, $P_M(S)$ et $P_{\\overline{M}}\\left(\\overline{S}\\right)MS\\overline{S}\\overline{M}S\\overline{S}$}\n\n• Montrer que $P(S) = 0,04182$.\n\n• En déduire la probabilité qu'un voyageur porte un objet métallique sachant qu'il a fait\nsonner le portique en passant. On arrondira le résultat à $10^{-3}$.\n\n• Les évènements $M$ et $S$ sont-ils indépendants?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-49-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-49-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-49-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\nCe QCM comprend 5 questions indépendantes.\n\nPour chacune d’elles, une seule des affirmations proposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie.\n\n Aucune justification n’est demandée.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de réponse n’apporte ni ne retire de point.\n\n• On considère la droite $d$ dont une équation cartésienne dans un repère orthonormé est $2x-3y+4=0$.\n\n**a.  ** Un vecteur directeur de $d$ est $\\vv{u} \\binom{-6}{4}$. | **b.  ** Un vecteur normal de $d$ est $\\vv{n}\\binom{-12}{18}$.\n\n**c.  ** Le point $ C(-5 ; 2)$ appartient à la droite $d$. | **d.  ** La droite $d$ coupe la droite d’équation\n\n$-x+3y-2=0$ au point F (1 ; 2).\n\n• Dans un repère orthonormé le cercle $\\mathcal{C}$ a pour équation $x^2-2x+y^2+y=3$\n\net la droite $\\mathcal{D}$ pour équation $y=1$.\n\n**a.  ** $\\mathcal{C}$ et $\\mathcal{D}$ n'ont aucun point d’intersection.\n\n**b.  ** $\\mathcal{C}$ et $\\mathcal{D}$ ont un seul point d’intersection.\n\n**c.  ** $\\mathcal{C}$ et $\\mathcal{D}$ ont deux points d’intersection.\n\n**d.  **On ne peut pas savoir combien $\\mathcal{C}$ et $\\mathcal{D}$ ont de points d’intersection.\n\n• La fonction $f$ est la fonction définie sur l’ensemble des réels par $f(x)= \\cos(2x)$.\n\n**a.  **$f $est paire. | **b.  **$f$ est impaire.\n**c.  **$f$ n’est ni paire ni impaire. | **d.  **$f$ a pour période $\\dfrac{\\pi}{2}$ .\n\n• Soit la suite $\\left(u_n\\right)$ définie par $u_0=1$ et pour tout entier naturel $n$ par $u_{n+1}=\\dfrac{1}{2}\\left(u_n + \\dfrac{2}{u_n}\\right)$.\n\nOn définit en langage Python une fonction « suite  »{} pour calculer $u_n$ connaissant $n$.\n\n**a.  **\n\n```python\n\n def suite(n):\n\tu=0\n\tfor i in range (1,n+1):\n\t\tu=1/2*(u+2/u)\n\treturn u\n \n```\n\n**b.  **\n\n```python\n\n def suite(n):\n\tu=1\n\tfor i in range (1,n+1):\n\t\tu=1/2*(u+2/u)\n\treturn n\n\n```\n\n**c.  **\n\n```python\n\n def suite(n):\n\tu=1\n\tfor i in range (1,n+1):\n\t\tu=1/2*u+2/u\n\treturn u\n\n```\n\n**d.  **\n\n```python\n\n def suite(n):\n\tu=1\n\tfor i in range (1,n+1):\n\t\tu=1/2*(u+2/u)\n\treturn u\n\n```\n\n• L’équation $\\e^x=1$ :\n\n**a.  **n’a pas de solution. | **b.  **a pour solution le nombre 1.\n**c.  **a pour solution le nombre 0. | **d.  ** a pour solution le nombre $\\e$.\n\n**Exercice 2  5 points**\n\n*Dans cet exercice, les résultats seront arrondis au centième.*\n\nUn gérant d’un salon de thé achète des boîtes de thé vert chez deux fournisseurs.\n\nIl achète 80\\,\\% de ses boîtes chez le fournisseur «  *Au thé de qualité*  »{} et 20\\,\\% de ses boîtes chez le fournisseur « *Bon thé*  ».\n\nDes contrôles de qualité montrent que 10\\,\\% des boîtes provenant du fournisseur «  *Au thé de qualité*  »{} présentent des traces de pesticides et que 20\\,\\% de celles provenant du fournisseur «  *Bon thé*  »{} présentent aussi des traces de pesticides.\n\nOn prélève au hasard une boîte du stock du gérant et on considère les évènements suivants :\n\n• $A$ : « la boîte provient du fournisseur « *Au thé de qualité*  »{}  ;\n\n• $B$ : « la boîte provient du fournisseur « *Bon thé*  »{}  ;\n\n• $T$ : « la boîte présente des traces de pesticides  ».\n\n• Traduire l’énoncé à l’aide d’un arbre pondéré.\n\n• Quelle est la probabilité que la boîte prélevée provienne du fournisseur «  *Au thé de qualité*  »{} et contienne des traces de pesticide ?\n\n• Que représente l’évènement $B\\cap\\overline{T}$ ? Quelle est la probabilité de cet évènement ?\n\n• Justifier que la probabilité que la boîte ne présente aucune trace de pesticides est égale à 0,88.\n\n• On constate que la boîte prélevée présente des traces de pesticides. Quelle est la probabilité que cette boîte provienne du fournisseur « *Bon thé*  »{} ?\n\n**Exercice 3  5 points**\n\nUn propriétaire propose à un commerçant deux types de contrat pour la location d’un local pendant 3 ans.\n\n• un loyer de 200 € pour le premier mois puis une augmentation de 5 € par mois jusqu’à la fin du bail.\n\n• [2e contrat :]\n\n un loyer de 200 € pour le premier mois puis une augmentation de 2\\,\\% par mois jusqu’à la fin du bail.\n\nOn modélise ces deux contrats par des suites $\\left(u_n\\right)$ et $\\left(v_n\\right)$, de sorte que pour tout entier $n\\geqslant 1$, le prix du loyer le $n$-ième mois avec le 1er contrat est représenté par $u_n$ et le prix du loyer le $n$-ième mois avec le 2\\ieme contrat est représenté par $v_n$.\nOn a ainsi $u_1=v_1=200$.\n\n• Calculer, pour chacun des deux contrats, le loyer du deuxième mois puis le loyer du troisième mois.\n\n• Le commerçant a écrit un programme en langage Python qui lui permet de déterminer $u_n$ et $v_n$ pour une valeur donnée de $n$.\n\n1 | | u=200\n\n2 |  | v=200\n\n3 |  | n=int(input(\"Saisir une valeur de n :\"))\n\n4 |  | for i in range(1,n):\n\n5 |  | u= \\dotfill\n\n6 |  | v= \\dotfill\n\n7 |  | print(\"Pour n =\",n,\"on a\",\"u =\",u,\" et v =\",v)\n\n• Recopier et compléter les lignes 5 et 6 de ce programme.\n\n• Quels nombres obtiendra-t-on avec n = 4 ?\n\n• Déterminer, pour tout entier $n\\geqslant 1$, l’expression de $u_n$ et de $v_n$ en fonction de $n$.\n\n• Quel contrat coûtera le moins cher au total pour l’ensemble d’un bail de 3 ans ?\n\n **Exercice 4  5 points**\n\nOn considère la fonction $f$ définie et dérivable sur $\\mathbb{R}$ par\n\n\\[f(x) = (ax + b)\\e^{-0,1x}\\]\n\noù $a$ et $b$ sont des réels fixés.\n\nLa courbe représentative $\\mathcal{C}_f$ de la fonction $f$ est donnée ci-dessous, dans un repère orthogonal.\n\n[Figure]\n\nOn a également représenté la tangente $\\mathcal{T}$ à $\\mathcal{C}_f$ au point A(0 ; 5).\n\nOn admet que cette tangente $\\mathcal{T}$ passe par le point B(4 ; 19).\n\n• En exprimant $f(0)$, déterminer la valeur de $b$.\n\n• À l’aide des coordonnées des points A et B, déterminer une équation de la droite $\\mathcal{T}$.\n\n• Exprimer, pour tout réel $x$, $f'(x)$ en fonction de $x$ et de $a$ et en déduire que pour tout réel $x$, $f(x)=(4x+5)\\e^{-0,1x}$.\n\n• On souhaite déterminer le maximum de la fonction $f$ sur $\\mathbb{R}$.\n\n• Montrer que pour tout $x\\in \\mathbb{R},\\  f'(x)=(- 0,4x + 3,5)\\e^{-0,1x}$.\n\n• Déterminer les variations de $f$ sur $\\mathbb{R}$ et en déduire le maximum de $f$ sur $\\mathbb{R}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-4-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1 :**\n\nDans un repère orthonormé, on considère les points A(4 ; 2), B(2 ; 6). Une équation cartésienne de la médiatrice du segment [AB] est :\n\n**a.  **$x = 3$**b.  **$x - 2y + 5 = 0$**c.  **$x + 2y - 11  = 0$**d.  **$y = 0,5x + 3$\n\n**Question 2 :**\n\nOn donne deux points P et N tels PN $= 6$.\n\nL'ensemble des points M tels que $\\overrightarrow{\\text{MP}} \\cdot \\overrightarrow{\\text{MN}} = 0$ est:\n\n**a.  **la droite (PN). | **b.  **le cercle de diamètre [PN]. | **c.  **un cercle de rayon 6 | **d.  **le milieu du segment [PN].\n\n**Question 3 :**\n\nSoit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = x^3 - 4x + 5$.\n\nUne équation de la tangente à la courbe représentative de $g$ dans un repère orthonormé au point d'abscisse $- 1$ est :\n\n**a.  **$y=8x+7$**b.  **$y=-7 x+1$**c.  **$y= -x +7$**d.  **$x = - 0,5$\n\n**Question 4 :**\n\nL'axe de symétrie de la parabole d'équation $y = x^2 + x + 3$ est:\n\n**a.  **$y =x$**b.  **$y=- 0,5x+1$**c.  **$y= -0,5$**d.  **$x = - 0,5$\n\n**Question 5 :**\n\nL'inéquation $-3\\text{e}^{x+2} > - 3\\text{e}^{4}$ d'inconnue $x$, a pour ensemble de solutions :\n\n**a.  **$]- 2 ; + \\infty[$**b.  **$]2 ; + \\infty[$**c.  **$]- \\infty ; 2[$**d.  **$]- \\infty ; - 2[$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-4-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "**Partie A :** $\\left(u_n\\right)$ est une suite géométrique de premier terme $u_0 = 25000$ et de raison $0,94$.\n\n$\\left(v_n\\right)$ est une suite définie par : $v_n = 50(104 + 25n)$ pour tout entier naturel $n$.\n\n• Déterminer une forme explicite de la suite $\\left(u_n\\right)$.\n\n• Calculer la somme des sept premiers termes de la suite $\\left(u_n\\right)$.\n\n• Comparer les termes $u_0$ et $v_0$ puis $u_{20}$ et $v_{20}$.\n\n• Déterminer le plus petit entier naturel $n$ tel que $u_n < v_n$.\n\n**Partie B :**\n\nUn concessionnaire de voitures propose des voitures équipées d'un moteur diesel ou d'un moteur essence.\n\nDurant sa première année d'existence en 1995, il a vendu 25000 véhicules avec un moteur diesel et 5200 véhicules avec un moteur essence.\n\nSes ventes de voitures avec un moteur diesel ont diminué de 6\\,\\% chaque année, alors que ses ventes de voitures avec un moteur essence ont augmenté de 1250 unités tous les ans.\n\nEn quelle année les ventes de voitures avec un moteur essence ont elles dépassé les ventes de voitures avec un moteur diesel?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-4-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On dispose d'un paquet de cartes contenant un nombre identique de cartes de la catégorie « Sciences »{} et de la catégorie « Économie  ». Une question liée à un de ces deux thèmes figure sur chaque carte.\n\nLes cartes sont mélangées et on en tire une au hasard dans le paquet. Ensuite, on essaye de répondre à la question posée.\n\nUn groupe de copains participe à ce jeu. Connaissant leurs points forts et leurs faiblesses, on estime qu'il a :\n\n$\\bullet$ 3 chances sur 4 de donner la bonne réponse lorsqu'il est interrogé en sciences;\n\n$\\bullet$ 1 chance sur 8 de donner la bonne réponse lorsqu'il est interrogé en économie.\n\nOn note $S$ l'évènement « La question est dans la catégorie Sciences »{} et $B$ l'évènement « La réponse donnée par le groupe est bonne  ».\n\n**Partie A :**\n\n• Calculer $P(B \\cap S)$.\n\n• Déterminer la probabilité que le groupe de copains réponde correctement à la\nquestion posée.\n\n• Les évènements $S$ et $B$ sont-ils indépendants?\n\n**Partie B :**\n\nPour participer à ce jeu, on doit payer 5 € de droit d'inscription. On recevra :\n\n• 10 € si on est interrogé en sciences et que la réponse est correcte ;\n\n• 30 € si on est interrogé en économie et que la réponse est correcte ;\n\n• rien si la réponse donnée est fausse.\n\nSoit $X$ la variable aléatoire qui, à chaque partie jouée, associe son gain. On appelle gain la différence en euros entre ce qui est reçu et les $5$ € de droit d'inscription.\n\n• Déterminer la loi de probabilité de $X$.\n\n• Que retourne la fonction Jeu écrite ci-dessous en langage Python\navec les listes :\n\nL =[-5 ; 5 ; 25] et G = [0,5625 ; 0,375 ; 0,0625] ?\n\ndef `Jeu(L,G):`\n\n `n = len(L)`\n\n `E = 0`\n\n `for i in range(n):`\n\n  `E =E + L[i]*G[i]`\n\n `return(E)`",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-4-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-4-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On souhaite fabriquer des boîtes de rangement sans couvercle.\n\nLes boîtes auront la forme d'un parallélépipède rectangle de hauteur $16$ cm et de base un rectangle ayant pour dimensions $x$ et $y$ exprimées en cm.\n\nChaque boîte a un volume de 10000 cm$^3$.\n\n• Calculer $y$ lorsque $x = 20$ cm.\n\n• Pour toute valeur de $x > 0$, on note $f(x)$ l'aire du parallélépipède rectangle.\n\nDémontrer que: pour tout $x > 0$,\n\n\\[f(x) = \\dfrac{20000}{x} +32x +625.\\]\n\n• Quelles dimensions doit-on donner à ces boîtes pour que leur surface ait une aire minimale ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-50-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte. Les questions sont **indépendantes**.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie. Aucune justification n'est demandée, cependant des traces de recherche au brouillon peuvent aider à trouver la bonne réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nPour tout réel $x$, l'expression $\\text{e}^x\\times \\text{e}^{x+2}$ est égale à :\n\n**a.  **$\\text{e}^{2x+2}$**b.  **$\\text{e}^{x^2+2}$**c.  **$\\text{e}^{\\frac{x}{x+2}}$**d.  **$\\text{e}^{x^2 + 2x}$\n\n**Question 2**\n\nSoit $g$ une fonction définie et dérivable en 1. Dans un repère du plan, une équation de la\ntangente à la courbe de la fonction $g$ au point d'abscisse 1 est :\n\n**a.  **$y=g(1) \\times (x - 1)- g'(1)$**b.  **$y= g'(1) \\times (x - 1) +g(1)$\n\n**c.  **$y = g'(1) \\times (x + 1) - g(1)$**d.  **$y = g(1) \\times (x + 1) + g'(1)$\n\n**Question 3**\n\nLe plan est muni d'un repère $(O ; \\vec{i}, \\vec{j})$. On considère la droite $(d)$ de vecteur directeur $\\overrightarrow{u}(4 ; 7)$ et passant par le point A$(-2 ; 3)$. Une équation cartésienne de la droite $(d)$ est:\n\n**a.  **$- 7x + 4y- 26= 0$**b.  **$4x + 7y - 13 = 0$**c.  **$- 7x+ 4y+ 26= 0$**d.  **$4x - 7y + 29 = 0$\n\n**Question 4**\n\n$t$ est un réel. On sait que $\\cos(t)= \\dfrac{2}{3}$. Alors $\\cos(t+4\\pi) + \\cos (-t)$ est égal à :\n\n**a.  **$- \\dfrac{4}{3}$**b.  **$0$**c.  **$\\dfrac{4}{3}$**d.  **$\\dfrac{2}{3}$\n\n**Question 5**\n\nOn considère, dans un repère du plan, la parabole $(P)$ d'équation : $y= - x^2 +6x - 9$. La parabole $(P)$ n'admet :\n\n**a.  **aucun point d'intersection avec l'axe des abscisses | **b.  **un seul point d'intersection avec l'axe des abscisses | **c.  **deux points d'intersection avec l'axe des abscisses | **d.  **trois points d'intersection avec l'axe des abscisses",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-50-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Dans cet exercice, les distances sont exprimées en mètres.\n\nOn considère un rectangle ABCD d'aire $49$ m$^2$ tel que DC $= x$ et BC $= y$.\n\nOn admet que les nombres $x$ et $y$ sont strictement positifs.\n\n[Figure]\n\nOn souhaite déterminer les dimensions $x$ et $y$ pour que le périmètre de ce rectangle soit\nminimal.\n\n• Montrer que le périmètre, en mètres, du rectangle ABCD est égal à $2x + \\dfrac{98}{x}$.\n\n• Calculer ce périmètre pour $x = 10$.\n\nSoit $f$ la fonction définie sur $]0 ; + \\infty[$ par $f(x) = 2x + \\dfrac{98}{x}$.\n\nOn admet que $f$ est dérivable sur $]0 ; + \\infty[$ et on note $f'$ sa fonction dérivée.\n\n• Montrer que, pour tout $x > 0$,\n\n\\[f'(x) = \\dfrac{2x^2 - 98}{x^2}.\\]\n\n• Déterminer le tableau de variations de la fonction $f$ sur $]0 ; + \\infty[$.\n\n• En déduire les dimensions du rectangle d'aire $49$ m$^2$ dont le périmètre est minimal.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_second_degre_discriminant",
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
    "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-50-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un constructeur de véhicules fabrique deux types d'automobiles: « Citadine »{} ou « Routière  ».\n\nPour ces véhicules, ce constructeur propose deux finitions :\n\n• « Sport »{} au tarif de 2500 euros par véhicule,\n\n• « Luxe »{} au tarif de 4000 euros par véhicule.\n\nEn consultant le carnet de commandes de ce constructeur, on recueille les indications suivantes :\n\n• 80\\,\\% des clients ont commandé une automobile « Citadine  ». Les autres clients ont commandé une automobile « Routière  ».\n\n• Parmi les clients possédant une automobile « Citadine  », 70\\,\\% ont pris la finition « Sport  ».\n\n• Parmi les clients possédant une automobile « Routière  », 60\\,\\% ont pris la finition « Luxe  ».\n\nOn choisit un client au hasard et on considère les évènements suivants :\n\n• $C$ : « Le client a commandé une automobile « Citadine » »,\n\n• $L$ : « Le client a choisi la finition « Luxe » ».\n\nD'une manière générale, on note $\\overline{A}$ l'évènement contraire d'un évènement $A$.\n\nOn note $X$ la variable aléatoire qui donne le montant en euros de la finition choisie par un client.\n\n• Construire l'arbre pondéré de probabilité traduisant les données de l'exercice.\n\n• Calculer la probabilité que le client ait commandé une automobile « Citadine »{} et ait choisi la\nfinition « Luxe  », c'est-à-dire calculer $P(C \\cap L)$.\n\n• Justifier que $P(L) = 0,36$.\n\n• La variable aléatoire $X$ ne prend que deux valeurs $a$ et $b$.\n\n• Déterminer les probabilités $P(X = a)$ et $P(X = b)$.\n\n• Déterminer l'espérance de $X$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-50-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-50-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Fanny est inscrite dans un club d'athlétisme. Elle pratique le penta bond (le penta bond est un enchaînement de cinq bonds après une course d'élan).\n\nLa première semaine d'entraînement, Fanny réalise un saut de $8$ m.\n\nChaque semaine, la longueur de son saut augmente de $0,1$ m.\n\nPour $n$ entier naturel non nul, on note $s_n$ la longueur, en mètres, de son saut la $n$-ième semaine d'entraînement.\n\nPuisque lors de la première semaine d'entraînement, Fanny réalise un saut de $8$ m, on a $s_1 = 8$.\n\n• Pour $n \\geqslant 2$, on considère la fonction Python suivante.\n\n`def saut(n)`\n\n `s=8`\n\n `for k in range(2 n+1):`\n\n  `s=s+0,1`\n\n `return s`\n\n• Quelle valeur $s$ est-elle renvoyée par la commande `saut(4)` ?\n\n• Interpréter cette valeur dans le contexte de l'exercice.\n\n• Exprimer avec justification $s_n$ en fonction de $n$ pour $n$ entier naturel non nul.\n\n• Pour être qualifiée à une compétition, Fanny doit faire un saut d'au moins $12$ mètres.\n\n• À partir de quelle semaine, Fanny réalisera-t-elle un tel saut ?\n\n• Justifier votre réponse.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-51-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-51-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-51-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  (5 points)**\n\n*Pour chacune des questions, une seule des quatre réponses proposées est correcte.*\n\n*Les questions sont indépendantes.*\n\n*Pour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondant à la réponse choisie.*\n\n*Aucune justification n’est demandée, mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.*\n\n*Chaque réponse correcte rapporte un point. Une réponse incorrecte ou une question sans réponse n’apporte ni ne retire aucun point.*\n\n**Question 1**\n\nDans un repère orthonormé, le cercle de centre A$(2 ; -1)$ et de rayon 4 a comme équation :\n\n**a.  ** $(x+2)^2+(y-1)^2=16$**b.  ** $(x-2)^2+(y+1)^2=4$**c.  **$(x-2)^2+(y+1)^2=16$**d.  ** $(x+2)^2+(y-1)^2=4$.\n\n**Question 2**\n\nSoit la droite (d) d’équation cartésienne $2x-y+1 = 0$.\nSachant que la droite $(d_1)$ est perpendiculaire à la droite (d), une équation de $(d_1)$\n peut être :\n\n**a.  ** $x-2y+2 = 0$**b.  ** $x+2y-1 = 0$**c.  **$-2x+y-1 = 0$**d.  ** $x-y+2 = 0$.\n\n**Question 3**\n\nL’expression de $\\sin(\\pi- x)+\\cos \\left(x+ \\frac{\\pi}{2}\\right)$ est égale à :\n\n**a.  ** $-2\\sin(x)$**b.  ** $0$**c.  **$2\\sin(x)$**d.  ** $\\cos(x)-\\sin (x)$.\n\n**Question 4**\n\nOn considère la fonction polynôme du second degré $f$ définie sur $\\mathbb{R}$ par $f(x)= -3x^2+x-5$\n\nLe tableau de variations de cette fonction est :\n\n**a.  ** | \n\n[Figure]\n**b.  ** | \n\n[Figure]\n\n**c.  ** | \n\n[Figure]\n**d.  ** | \n\n[Figure]\n.\n\n**Question 5**\n\nÀ un jeu, la variable aléatoire donnant le gain algébrique $G$ suit la loi de probabilité suivante (en euros) :\n\nValeurs de $G$ $-25$ $-3$ $x$ $100$\n\nProbabilité | $\\dfrac{1}{3}$ | $\\dfrac{1}{6}$ | $0,3$ | $0,2$\n\nSachant que l’espérance de G est égale à $\\dfrac{38}{3}$, la valeur de x est :\n\n**a.  ** 0**b.  ** 5**c.  **20**d.  ** 25.\n\n**Exercice 2  5 points**\n\nUne note de musique est émise en pinçant la corde d’une guitare électrique. La puissance du son émis, initialement de 120 watts, diminue en fonction du temps écoulé après pincement de la corde.\n\nSoit f la fonction définie pour tout réel $t\\geqslant 0$ par :\\[f(t)= 120\\e^{-0,14t}\\]\nOn admet que f(t) modélise la puissance du son, exprimée en watt, à l’instant t où t est le temps écoulé, exprimé en seconde, après pincement de la corde.\n\nOn désigne par f' la fonction dérivée de f.\n\n• Calculer f'(t).\n\n• Dresser le tableau de variations de la fonction f sur [0 ; +\\infty[ et interpréter ce résultat dans le contexte de l’exercice.\n\n• Quelle sera la puissance du son, trois secondes après avoir pincé la corde ? Arrondir au dixième.\n\n• On considère la fonction seuil ci-dessous :\n\n```python\n\ndef seuil():\n\tt=0\n\tpuissance=120\n\twhile puissance>=60:\n\t\tt=t+0.1\n\t\tpuissance=120*exp(-0,14*t)\n\treturn t\n\n```\n\nQue renvoie cette fonction seuil() ?\n\n**Exercice 3  5 points**\n\nUn journal hebdomadaire est sur le point d’être créé.\n\nUne étude de marché aboutit à deux estimations différentes concernant le nombre de journaux vendus :\n\n• 1re estimation : 1000 journaux vendus lors du lancement, puis une progression des ventes de 3\\,\\% chaque semaine.\n\n• 2e estimation : 1000 journaux vendus lors du lancement, puis une progression régulière de 40 journaux supplémentaires vendus chaque semaine.\n\nOn considère les suites $\\left(u_n\\right)$ et $\\left(v_n\\right)$ telles que, pour tout entier naturel $n\\geqslant 1$, $u_n$ représente le nombre de journaux vendus la $n$-ième semaine selon la première estimation et $v_n$ représente le nombre de journaux vendus la $n$-ième semaine selon la deuxième estimation.\nAinsi, u_1 = v_1 = 1000.\n\n• On considère la feuille de calcul ci-dessous :\n\n}m{0.35cm}X|}}\n\n | A | B | C\n\n1 | n$ $u_n$ $v_n\n\n2 | 1 | 1000 | 1000\n\n3 | 2 | 1030 | 1040\n\n4 | 3 | 1060.9 | 1080\n\n5 | 4 | 1092.727 | 1120\n\nQuelle formule, saisie en B3 et recopiée vers le bas, permet d’obtenir les termes de la suite $\\left(u_n\\right)$ ?\n\n• Donner la nature de la suite (u_n) puis celle de la suite (v_n). Justifier.\n\n• Montrer que pour tout entier naturel $n\\geqslant1$, v_n=960+40n.\n\n• Écrire, pour tout entier naturel $n\\geqslant1$, l’expression de u_n en fonction de n.\n\n• On définit, pour tout entier $n\\geqslant 1$, la suite $\\left(w_n\\right)$ par $w_n=v_n-u_n$.\nOn donne ci-dessous un extrait de son tableau de valeurs :\n\nn1 | 2 | | 19 | 20 | 21 | 22\n\n$w_n$ | $0$ | $10$ | $18$ | $6$ | $-6$ | $-20$\n\nÀ partir de quelle semaine le nombre de journaux vendus d’après la première estimation devient-il supérieur au nombre de journaux vendus d’après la deuxième estimation ?\n\n**Exercice 4  5 points**\n\nOn considère deux élevages de chatons sacrés de Birmanie :\n\n• Dans le premier élevage 75\\,\\% des chatons deviennent couleur Chocolat et 25\\,\\% deviennent couleur Blue.\n\n• Dans le second élevage 30\\,\\% des chatons deviennent couleur Chocolat et 70\\,\\% deviennent couleur Blue.\n\nUne animalerie se fournit dans ces deux élevages. Elle achète 40\\,\\% de ses chatons au premier élevage et 60\\,\\% au deuxième.\n\nOn choisit au hasard un chaton de l’animalerie.\n\nOn note $A$ l’évènement « Le chaton provient du premier élevage  »{} et $B$ l’évènement « Le chaton est de couleur Blue  ».\n\nOn note $\\overline{A}$ l’évènement contraire de $A$ et $\\overline{B}$ l’évènement contraire de $B$.\n\n• Recopier sur la copie et compléter l’arbre de probabilité ci-dessous :\n\n[Figure]\n\n[Figure]\n\n• Calculer $p\\left(\\overline{A}\\cap \\overline{B}\\right)$ et interpréter ce résultat.\n\n• Montrer que la probabilité que le chaton soit de couleur Chocolat est $0,48$.\n\n• Sachant que Jules a choisi un chaton couleur Blue dans cette animalerie, quelle est la probabilité que le chaton provienne du deuxième élevage ? \tOn donnera le résultat à $10^{-2}$ près.\n\n• Le responsable du rayon fixe à $100$ € le prix de vente d’un chaton couleur Blue et à 75 € le prix d’un chaton couleur Chocolat.\n\nOn choisit au hasard un chaton de l'animalerie et on désigne par $X$ la variable aléatoire égale au prix en euros du chaton acheté. Déterminer la loi de probabilité de $X$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-52-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-52-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-52-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1– QCM   5 points**\n\nCe QCM comprend 5 questions indépendantes. Pour chacune d’elles, une seule des réponses\nproposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie.\nAucune justification n’est demandée.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.\n\n**Question 1**\n\nPour tout entier naturel $n$, on définit la suite $\\left(u_n\\right)$ par : $u_n= 3 \\times \\dfrac{10^n}{2^{n+1}}$\n\nLa suite $\\left(u_n\\right)$ est une suite :\n\n**A.  ** arithmétique de\nraison 3. | **B.  ** géométrique de\nraison 3.\n**C.  **arithmétique de\nraison 5. | **D.  **géométrique de\nraison 5. .\n\n**Question 2**\n\nDans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$ du plan, on considère les points $A(-2 ;  1)$ et $B(2; 4)$.\n\nLa droite $\\Delta$ passe par le point $C(-1 ; 1)$ et admet le vecteur $\\vv{AB}$ pour vecteur normal.\n\nLa droite $\\Delta$ admet pour équation cartésienne :\n\n**A.  ** $3x - 4y + 7 = 0$**B.  ** $ 4x + 3y + 1 = 0$**C.  **$ 3x - 4y - 1 = 0$**D.  ** $4x + 3y + 7 = 0$.\n\n**Question 3**\n\nDans l’intervalle $\\left[0 ; \\dfrac{\\pi}{2}\\right]$, l’unique solution de l’équation : $2\\cos (x + \\pi) + 1 = 0$ est :\n\n**A.  ** $\\dfrac{\\pi}{3}$**B.  ** $-\\dfrac{5\\pi}{3}$**C.  **$\\dfrac{\\pi}{6}$** D.  ** $\\dfrac{2\\pi}{3}$.\n\n**Question 4**\n\nOn considère la fonction $f$ définie et dérivable sur $\\mathbb{R}$ par : $f(x)=\\dfrac{\\e^x}{ 1+\\e^x}$\n\nLa fonction dérivée $f'$ de la fonction $f$ est définie par :\n\n**A.  ** $f'(x)=\\dfrac{\\e}{1+\\e}$**B.  ** $f'(x)=\\dfrac{\\e^x}{(1+\\e^x)^2}$**C.  **$f'(x)=1$**D.  ** $f'(x)=\\dfrac{-\\e^x}{(1+\\e^x)^2}$.\n\n**Question 5**\n\nOn considère la fonction $f$ définie sur $R$ par : $f(x) = -0,5(x + 2)^2 + 4,5$.\n\nOn peut affirmer que :\n\nA.\n\nLe tableau de variations de la fonction $f$ est donné ci-dessous :\n\n[Figure]\n\nB.\n\nLa courbe représentative de la fonction $f$ admet un sommet de coordonnées $(4,5 ; -2)$.\n\nC.\n\nLe signe de $f(x)$ est donné ci-dessous :\n\nc m{0.5cm}c m{0.5cm} r|}\n\n$x$-\\infty$ $$-5$ | $1$ | $+\\infty$\n\n$f(x)$ | $-$ | + |  | $-$D.\n\nLa fonction $f$ admet un minimum en $-2$ égal à 4,5.\n\n**Exercice 2  5 points**\n\nUne fleuriste met en vente quatre sortes de bouquets dont les tarifs et la composition sont\nindiqués dans le tableau ci-dessous :\n\nBouquet de tulipes orange : 10,50 € | Bouquet de roses orange : 23,50 €\n\nBouquet de tulipes blanches : 11,60 € | Bouquet de roses blanches : 25,50 €\n\n• 72\\,\\% des bouquets mis en vente ne contiennent que des roses.\n\n• Les autres bouquets mis en vente ne contiennent que des tulipes.\n\n• 20\\,\\% des bouquets de tulipe mis en vente ne contiennent que des tulipes orange.\n\n• 36\\,\\% des bouquets mis en vente ne contiennent que des roses blanches.\n\nUn client achète au hasard un bouquet parmi ceux mis en vente par la fleuriste. On note :\n\n• $R$ l’évènement : « Le bouquet acheté par ce client est composé de roses. »\n\n• $B$ l’évènement : « Le bouquet acheté par ce client est composé de fleurs blanches.  »\n\nLes évènements contraires des évènements $R$ et $B$ sont notés respectivement $\\overline{R}$ et $\\overline{B}$.\n\n• Donner, sans justifier, la probabilité $p(R \\cap B)$.\n\n• Recopier et compléter le plus possible l’arbre de probabilité ci-dessous en\ntraduisant uniquement les données de l’énoncé.\n\n[Figure]\n\n[Figure]\n\n• Montrer que $p(B) = 0,584$.\n\n• On note $X$ la variable aléatoire qui donne le prix d’un bouquet acheté par un client.\n\n• Recopier et compléter le tableau ci-dessous donnant, pour chaque valeur $x_i$ de $X$,\nla probabilité de l’évènement $\\{X = x_i \\}$. Justifier.\n\n $x_i$ | | | | \n\n $p(X = x_i)$ | | | | \n\n• Calculer l’espérance de la variable aléatoire $X$. *On arrondira le résultat au centième.*\n\n**Exercice 3  5 points**\n\nSoit $f$ la fonction définie sur l’intervalle [0 ; 10] par :\n\n\\[f(x)= 60x\\,\\e^{- 0,5x}.\\]\n\nLa fonction dérivée de la fonction $f$ est notée $f'$.\n\n• Démontrer que, pour tout réel $x$, $f'(x) = - 30(x - 2)\\e^{-0,5x}$.\n\n• Déterminer le signe de $f'(x)$ sur l’intervalle [0 ; 10].\n\n• Établir le tableau de variation de la fonction $f$ sur l’intervalle [0 ; 10].\n\n*On indiquera dans ce tableau les valeurs exactes des extremums.*\n\n• Quelles sont les coordonnées du point en lequel la tangente à la courbe représentative de\nla fonction $f$ est parallèle à l’axe des abscisses ?\n\n• Déterminer l’équation réduite de la tangente à la courbe représentative de la fonction $f$\nau point d’abscisse 0.\n\n**Exercice 4  5 points**\n\nLe 1er janvier 2019, le propriétaire d’un appartement a fixé à 650 euros le montant des loyers mensuels pour l’année 2019. Chaque 1er janvier, le propriétaire augmente de 1,52\\,\\% le loyer mensuel.\n\nOn modélise l’évolution du montant des loyers mensuels par une suite $\\left(u_n\\right)$. L’arrondi à l’unité du terme $u_n$ représente le montant, en euros, du loyer mensuel fixé le 1er janvier de l’année $(2019+n)$, pour $n$ entier naturel. Ainsi $u_0 = 650$ euros.\n\n• Calculer le montant du loyer mensuel fixé le 1er janvier 2020.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ? Préciser sa raison et son premier terme.\n\n• Calculer le montant du loyer mensuel qui, selon ce modèle, sera fixé pour l’année 2027.\n\n• Pour calculer la somme totale des loyers perçus par le propriétaire durant les années 2019\nà 2019+A, on utilise la fonction ci-dessous, écrite en langage Python.\n\n```python\n\n1 def somme(A):\n2 \tS=0\n3 \tn=0\n4 \twhile n<=A:\n5\t\tS=S+7800*1.0152**n\n6 \t\tn = n + 1\n7 \treturn S\n\n```\n\nL’exécution de ce programme pour quelques valeurs de A donne les résultats ci-dessous :\n\n>\\! >\\! > somme(\\textcolor{ballblue}{0})\n\n\\textcolor{ballblue}{7800.0}\n\n>\\! >\\! > somme(\\textcolor{ballblue}{1})\n\n\\textcolor{ballblue}{15718.560000000001}\n\n>\\! >\\! > somme(\\textcolor{ballblue}{2})\n\n\\textcolor{ballblue}{23757.482112000005}\n\n>\\! >\\! > somme(\\textcolor{ballblue}{3})\n\n\\textcolor{ballblue}{31918.595440102407}\n\n>\\! >\\! > somme(\\textcolor{ballblue}{8})\n\n\\textcolor{ballblue}{74623.04180934158}\n\n• Interpréter, dans le contexte de l’exercice, le résultat obtenu lors de l’appel somme(1).\n\n• Déterminer la somme totale des loyers perçus par le propriétaire durant les années\n2022 à 2027 incluses. On arrondira le résultat à l’unité.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-53-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-53-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-53-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\nCe QCM comprend 5 questions indépendantes. Pour chacune d’elles, une seule des réponses\nproposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie.\nAucune justification n’est demandée.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.\n\n**Question 1**\n\nL’équation $2x^2 - 8x + 6 = 0 $ admet deux solutions. Leur somme $S$ et leur produit $P$ sont :\n\n**A.  **\n$S = -8$\n\n$P = 6$**B.  ** $S= -4$\n$P = 3$**C.  **$S = 4$\n\n$P = 3$**D.  ** $S = 3$\n$P =-4$.\n\n**Question 2**\n\n$\\alpha$ est un nombre réel tel que $\\sin(\\alpha) = 0,5$. On a alors :\n\n**A.  ** $\\sin(\\pi-\\alpha) = 0,5$**B.  ** $\\sin(\\pi-\\alpha) = -0,5$**C.  **$\\sin(\\pi-\\alpha) = -\\dfrac{\\sqrt{3}}{2}$**D.  ** $\\sin(\\pi-\\alpha) =\\dfrac{\\pi}{6}$.\n\n**Question 3**\n\nDans un repère orthonormé du plan, on considère le cercle d’équation :\n$(x-3)^2 + (y+ 0,5)^2 = \\dfrac{25}{4}$\n\nOn peut affirmer que :\n\n**A.  ** ce cercle a un rayon\nde 6,25. | **B.  ** ce cercle passe par\nle point $R(5 ; -2$). | **C.  **le centre de ce cercle a pour\ncoordonnées $(-3 ; 0,5)$**D.  ** aucune des réponses A., B. ou C. n’est\ncorrecte.\n\n**Question 4**\n\nDans un repère orthonormé du plan, une équation cartésienne de la droite passant par le\npoint $A(2 ; -4)$ et de vecteur normal $\\vv{n} \\ (5 ; 6)$ est :\n\n**A.  ** $6x -5y - 32 = 0$**B.  ** $6x + 5y + 8 = 0$ **C.  **$5x+ 6y + 14 = 0$  **D.  ** $5x + 6y - 14 = 0$.\n\n**Question 5**\n\nOn considère la fonction $f$ définie sur $R$ par $f(x) = (2x + 3)\\e^x$.\n\nLa fonction dérivée de la fonction $f$ est notée $f'$. On a alors :\n\n**A.  ** $f'(x) = 2\\e^x$**B.  **$f'(x) = (2x + 3)\\e^x$**C.  **$f'(x) = (2x + 1)\\e^x$**D.  **$f'(x) = (2x + 5)\\e^x$ .\n\n**Exercice 2  5 points**\n\nUne entreprise fabrique des jeux en bois. Avant sa commercialisation, chaque jeu est soumis\nà deux contrôles : un contrôle de peinture et un contrôle de solidité.\n\nAprès un très grand nombre de vérifications, on constate que :\n\n• 8\\,\\% des jeux ont un défaut de peinture,\n\n• parmi les jeux qui n’ont pas de défaut de peinture, 5\\,\\% ont un défaut de solidité,\n\n• 2\\,\\% des jeux présentent les deux défauts.\n\nOn choisit au hasard un jeu parmi ceux fabriqués par l’entreprise. On note :\n\n• $T$ l’évènement : « le jeu a un défaut de peinture.  »\n\n• $S$ l’évènement : « le jeu a un défaut de solidité.  »\n\n• Démontrer que $p_T(S) = 0,25$.\n\n• Recopier et compléter l’arbre pondéré de probabilité ci-dessous traduisant les données de\nl’énoncé.\n\n[Figure]\n\n[Figure]\n\n• Démontrer que la probabilité que le jeu choisi au hasard n’ait pas de défaut de solidité est\négale $0,934$.\n\n• Les jeux qui présentent un défaut de solidité sont détruits. Dans cette question, on leur\nattribuera un prix de vente de 0 €.\n\nLes jeux ne présentant aucun défaut sont vendus $14$ € chacun.\n\nLes autres jeux sont vendus 9 € chacun.\n\nOn note $X$ la variable aléatoire qui donne le prix de vente, en euros, d’un jeu.\n\n• Recopier et compléter le tableau ci-dessous donnant, pour chaque valeur $x_i$ de $X$,\nla probabilité de l’évènement $ \\{X=x_i\\}$.\n\n $x_i$0 | 9 | 14\n\n$P(X=x_i)$ | |  | \n\n• Quel est le prix de vente moyen d’un jeu fabriqué par cette entreprise ?\n\n*On arrondira le résultat au centime d’euro.*\n\n**Exercice 3  5 points**\n\nL’évolution d’une population de bactéries dépend de l’environnement dans lequel ces bactéries sont placées. Cette population peut être modélisée par la suite $(P_n)$ définie, pour tout entier naturel $n$, par : $P_{n+1}= (1+\\alpha)P_n+\\beta$, où $\\alpha$ et $\\beta$ sont des paramètres liés à l’environnement, notamment à la température et à l’humidité.\n\n$P_n$ modélise alors le nombre de bactéries, en milliers, qui composent cette population $n$ jours après les avoir introduites dans un certain environnement.\n\n• Une population, initialement composée de 500 mille bactéries, est étudiée dans un\nenvironnement pour lequel $\\alpha=0,2$ et $\\beta=70$.\n\n• Combien y a-t-il de bactéries dans cet environnement au bout de deux jours ?\n\n• Recopier et compléter le programme suivant, écrit en langage Python, pour que la\nfonction Nombrebacteries renvoie le nombre de bactéries présentes dans cet environnement au bout de N jours.\n\ndef Nombrebacteries(N):\n\n\tp=500\n\n\tfor i in range(0,N):\n\n\t\\phantom{xxx}\t\tP = $\\dots$\n\n\treturn $\\dots$\n\n• Une autre population, initialement composée de $500$ mille bactéries, est étudiée dans un\nnouvel environnement. On constate que le nombre de bactéries de cette population augmente de 9\\,\\% par jour.\n\n• Déterminer les valeurs des paramètres $\\alpha$ et $\\beta$ pour cet environnement.\n\n• Quelle est, dans ce cas, la nature de la suite $\\left(P_n\\right)$ ?\n\n• Justifier qu’après 9 jours dans cet environnement, le nombre de bactéries de cette population\na doublé.\n\n**Exercice 4  5 points**\n\nOn considère la fonction $f$ définie sur l’intervalle $[0 ; +\\infty[$ par\n\n\\[f(x)=3x\\e^{-0,4x}.\\]\n\nLa fonction dérivée de la fonction $f$ est notée $f'$.\n\n**On admet** que la fonction $f'$ a pour expression $f'(x)=(- 1,2x + 3)\\e^{-0,4x}$\n\n• Déterminer le signe de $f'(x)$ sur l’intervalle $[0 ; +\\infty[$.\n\n• En déduire le tableau de variation de la fonction $f$ sur l’intervalle $[0 ; +\\infty[$.\n\n• Un sportif a pris un produit dopant. La fonction $f$ modélise la quantité, en mg/L, de\nce produit dopant présent dans le sang du sportif $x$ heures après la prise.\n\n• Pourquoi peut-on affirmer que ce produit dopant n’est pas naturellement présent\ndans l’organisme du sportif ?\n\n• Combien de temps après son absorption, ce produit dopant sera-t-il présent en\nquantité maximale dans le sang du sportif ?\n\n• Le sportif absorbe ce produit dopant au début d’une séance d’entraînement.\n\nLe même jour, 6 heures après le début de cette séance d’entraînement, il est soumis à un contrôle anti-dopage.\n\nCelui-ci se révélera positif si la quantité de produit dopant présent dans l’organisme de ce sportif dépasse 1,4 mg/L.\n\nCe contrôle anti-dopage sera-t-il positif ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-54-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-54-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-54-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\n*Ce QCM comprend 5 questions indépendantes. Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Indiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie.*\n\n *Aucune justification n’est demandée.*\n\n*Chaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de réponse n’apporte ni ne retire de point.*\n\n• Si $\\sin x=\\dfrac{1}{3}$ alors\n\n**a.  ** $ \\sin(x+\\pi)=-\\frac{1}{3}$**b.  ** $\\sin(x-\\pi)=\\dfrac{1}{3}$**c.  **$\\cos(x)=\\dfrac{2}{3}$**d.  ** $\\sin(x+15\\pi)=\\frac{1}{3}$.\n\n• Parmi les paraboles ci-dessous laquelle représente une fonction qui n’admet aucune racine ?\n\n**a.  **\n\n[Figure]\n**b.  **\n\n[Figure]\n\n**c.  **\n\n[Figure]\n**d.  **\n\n[Figure]\n\n• Soit la fonction $f$ définie sur l’intervalle $]0 ; +\\infty[$ par $f(x)= 2x- \\dfrac{1}{x}$\n\nLe coefficient directeur de la tangente à la courbe représentative de $f$ au point d’abscisse 1 est :\n\n**a.  ** $1$**b.  ** $3$**c.  **$-1$**d.  ** $0$.\n\n• Dans le plan muni d’un repère orthonormé, l’ensemble des points $M(x ; y)$ tels que\n\n$x^2-2x+y^2+6y+2=0$ est :\n\n**a.  **une parabole | \n**b.  **\n{le cercle de centre $\\Omega$ de coordonnées} \\mbox{$(-1 ; 3)$} et de rayon 8. | \n**c.  **\n{le cercle de centre $\\Omega$ de coordonnées} \\mbox{$(1 ; -3)$} et de rayon $2\\sqrt{2}$. | \n **d.  ** une droite.\n\n• La loi de probabilité d’une variable aléatoire $X$ donnant le gain en euros, d’un joueur, à un jeu, est donnée par le tableau suivant :\n\n $x_i$ | $-10$ | $-6$ | $10$\n\n$P(X=x_i)$ $\\dfrac{1}{4}$ $\\dfrac{3}{8}$ $\\dfrac{3}{8}$\n\nSur un grand nombre de parties, le gain moyen que peut espérer le joueur est :\n\n**a.  ** 3,5 euros | **b.  **4 euros | **c.  **2 euros | **d.  6 euros** .\n\n**Exercice 2  5 points**\n\nLe directeur d’une maternité en milieu rural a enregistré $900$ accouchements entre le 1er\njanvier 2019 et le 31 décembre 2019.\n\nDepuis déjà 10 ans, il constate que le nombre d’accouchements baisse d’environ 4\\,\\% chaque\nannée par rapport à l’année précédente.\n\nEn supposant que cette diminution se poursuive avec ce même taux les prochaines années, il\nmodélise le nombre d’accouchements de cette maternité pour l’année $2019 + n$ à l’aide du\n$n$-ième terme d’une suite $\\left(u_n\\right)$. Il a ainsi $u_0 = 900$.\n\n• Montrer que la suite $\\left(u_n\\right)$ est une suite géométrique dont on précisera la raison.\n\n• On considère la fonction Suite définie ci-dessous en langage Python.\n\n```python\n\n1 def Suite(n):\n2 \t  u=900\n3   for i in range(1,n+1):\n4 \t  u=0.96*u\n5   return u\n\n```\n\nQuelle sera la valeur obtenue pour Suite(5) ?\n\n• Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.\n\n• Le directeur sait que la maternité devra fermer dès le nombre d’accouchements\ndeviendra inférieur à 600.\n\nAvec ce modèle, la maternité sera-t-elle fermée en 2030 ? Justifier.\n\n• Selon ce modèle, en quelle année la maternité fermera-t-elle ses portes ?\n\n**Exercice 3  5 points**\n\nSoit la fonction $f$ définie sur [0 ; 3] par $f(x) = 4x\\e^{-x}$.\n\n• On a tracé ci-dessous la courbe représentative de la fonction $f$ dans un repère\northonormé d’origine **O**.\n\n[Figure]\n\nConjecturer une valeur approchée du maximum de $f$ sur [0 ; 3].\n\n• La fonction $f$ est dérivable sur [0 ; 3].\n\nMontrer que pour tout réel $x$ de l’intervalle [0 ; 3], $f'(x) = 4(1 -x)\\e^{-x}$.\n\n• En déduire le tableau de signes de $f'(x)$ sur [0 ; 3].\n\n• En déduire le tableau des variations de $f$ sur [0 ; 3] puis la valeur exacte du maximum de\n$f$ sur [0 ; 3].\n\n• Soit A le point d’abscisse 1 de $\\mathcal{C}_f$ et soit $\\mathcal{T}$ la tangente à $\\mathcal{C}_f$ au point d’abscisse $0,5$.\n\nQui, de la droite (AO) ou de la droite $\\mathcal{T}$, a le plus grand coefficient directeur ? Justifier.\n\n**Exercice 4  5 points**\n\n$150$ élèves d’un établissement sont inscrits aux activités du midi :\n\n• $30$ sont inscrits en musique.\n\n• $45$ sont inscrits en sport.\n\n• $75$ sont inscrits en cinéma.\n\nChaque élève pratique une et une seule activité.\n\n• Parmi les élèves inscrits en musique, 30\\,\\% sont des filles.\n\n• Parmi les élèves inscrits en sport, 60\\,\\% sont des filles.\n\n• Parmi les élèves inscrits en cinéma, 72\\,\\% sont des filles.\n\nOn choisit au hasard un élève inscrit aux activités du midi.\n\nOn note :\n\n• $F$ l’évènement : « l’élève choisi est une fille  »,\n\n• $M$ l’évènement : « l’élève choisi est inscrit en musique  »,\n\n• $S$ l’évènement : « l’élève choisi est inscrit en sport  »,\n\n• $C$ l’évènement : « l’élève choisi est inscrit en cinéma  ».\n\n• Recopier et compléter l’arbre pondéré représentant la situation.\n\n[Figure]\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que l’élève choisi soit une fille inscrite en musique.\n\n• Montrer que la probabilité que l’élève choisi soit une fille est égale à $0,6$.\n\n• Les évènements $M$ et $F$ sont-ils indépendants ?\n\n• Sachant que l’élève choisi est un garçon, calculer la probabilité qu’il soit inscrit en cinéma.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-55-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-55-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-55-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  (5 points)**\n\n*Cet exercice est un QCM et comprend cinq questions. Pour chacune des questions, une seule\ndes quatre réponses proposées est correcte. Les questions sont indépendantes.*\n\n*Pour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondante à la réponse choisie.*\n\n*Aucune justification n’est demandée mais il peut être nécessaire d’effectuer des recherches\nau brouillon pour aider à déterminer votre réponse.*\n\n*Chaque réponse correcte rapporte un point. Une réponse incorrecte ou une question sans\nréponse n’apporte ni ne retire de point.*\n\n**Question 1**\n\nUne équation de la tangente à la courbe représentative de la fonction exponentielle au point\nd'abscisse 0 est :\n\n**a.  **$y=x+1$**b.  **$y=\\e x$**c.  $y=\\e^x $** | **d.  **$y= x-1 $ .\n\n**Question 2**\n\nLa fonction $f$ définie sur $\\mathbb{R}$ par : $f(x) = \\e^{-2x+6}$ admet pour dérivée la fonction $f'$ définie\nsur $\\mathbb{R}$ par :\n\n**a.  **$f'(x) = \\e^{-2x+6}$**b.  ** $f'(x) = -2\\e^{-2x+6}$\n**c.  **$f'(x) = -2x\\e^{-2x+6}$**d.  **$f'(x) = (-2x + 6)\\e^{-2x+6}$ .\n\n**Question 3**\n\nDans le repère orthonormé $(O ; \\vec{i}, \\vec{j})$, le vecteur $\\vv{AB}$ représenté ci-dessous est égal à :\n\n[Figure]\n\n**a.  **$-2\\vv{\\imath} + 6 \\vv{\\jmath}$**b.  **$-6\\vv{\\imath}+ 2\\vv{\\jmath}$**c.  **$2\\vv{\\imath} -6\\vv{\\jmath}$**d.  **$6\\vv{\\imath}- 2\\vv{\\jmath}$ .\n\n**Question 4**\n\nOn considère la fonction $f$ définie pour tout réel $x$ par $f(x)=\\sin x -\\cos x$. Parmi les quatre propositions suivantes, une seule est correcte. Laquelle ?\n\n**a.  ** $f$ est une fonction paire.\n**b.  **$f$ est une fonction impaire.\n**c.  **$f$ n’est ni paire ni impaire.\n **d.  **$f (0)=0$ .\n\n**Question 5**\n\nDans le plan muni d’un repère, on considère la droite $(d)$ d’équation : $5x-2y+8=0$.\n\nLa droite $(d)$ a pour coefficient directeur :\n\n**a.  ** $\\vv{u}(2 ;5)$**b.  **$\\dfrac{5}{2}$**c.  **$\\dfrac{ 2}{5}$**d.  ** $ -2$.\n\n **Exercice 2  5 points**\n\nUn fermier souhaite réaliser un enclos rectangulaire pour des poules et des poussins, adossé à un mur de sa ferme afin d’économiser du grillage. Ainsi, il ne grillagera que 3 côtés de son enclos.\n\nIl possède $28$ mètres de grillage. Il souhaite construire un enclos d’aire maximale.\n\nOn appelle $x$ la longueur du côté de l’enclos perpendiculaire au mur.\n\n[Figure]\n\nOn appelle $\\mathcal{A}$ la fonction qui à un nombre $x$ associe $\\mathcal{A}(x)$ l’aire de l’enclos. La fonction $\\mathcal{A}$ est ainsi définie sur\nl’intervalle $[0 ; 14]$.\n\n• Vérifier que l’aire $\\mathcal{A}(x)=-2x^2+28x$.\n\n• Montrer que la forme canonique de $\\mathcal{A}(x)$ est $-2(x-7)^2+98$.\n\n• Quatre courbes ont été tracées sur le graphique ci-dessous. Identifier celle qui représente la fonction $\\mathcal{A}$.\n\n[Figure]\n\n• Dresser le tableau de variation de la fonction $\\mathcal{A}$.\n\n• Pour quelle valeur de $x$ l’aire de l’enclos est-elle maximale ? Donner la valeur de cette aire.\n\n **Exercice 3  (5 points)**\n\nLe plan est muni d’un repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n\nOn considère les points A, B et C de coordonnées : A$(7 ; -2)$, B (7 ; 4) et C (1 ; 1).\n\n• Montrer que $y=1$ est une équation de la droite $(d_1)$ passant par C et perpendiculaire à (AB).\n\n• Que représente cette droite pour le triangle ABC ?\n\n• Donner une équation de la droite $(d_2)$, hauteur du triangle ABC issue du sommet B.\n\n• On appelle H le point d’intersection des droites $(d_1)$ et $(d_2)$.\nDonner en justifiant la valeur du produit scalaire : $\\vv{AH}\\cdot \\vv{CB}$.\n\n[Figure]\n\n **Exercice 4  (5 points)**\n\nLa bibliothèque municipale étant devenue trop petite, une commune a décidé d’ouvrir une médiathèque qui pourra contenir 100000 ouvrages au total. Pour l’ouverture prévue le 1er janvier 2020, la médiathèque dispose du stock de 35000 ouvrages de l’ancienne bibliothèque, augmenté de 7000 ouvrages supplémentaires neufs offerts par la commune.\n\n**Partie A**\n\nChaque année, le bibliothécaire est chargée de supprimer 5\\,\\% des ouvrages, trop vieux ou abîmés, et d’acheter 6 000 ouvrages neufs.\n\nOn appelle $u_n$ le nombre, en milliers, d’ouvrages disponibles le 1er janvier de l’année (2020+$n$).\n\nOn donne $u_0 = 42$.\n\n• Justifier que, pour tout entier naturel n, on a $u_{n+1} = u_n\\times  0,95+6$.\n\n• On propose ci-dessous un programme en langage Python :\n\n```python\n\ndef suite(n) :\nu=42\nfor i in range(n) :\nu=0.95*u+6\nreturn u\n\n```\n\nExpliquer ce que permet de déterminer ce programme.\n\n**Partie B**\n\nLa commune doit finalement revoir ses dépenses à la baisse, elle ne pourra financer que 4000 nouveaux ouvrages par an au lieu des 6000 prévus.\n\nOn appelle $v_n$ le nombre, en milliers, d’ouvrages disponibles le 1er janvier de l’année (2020+$n$).\n\n• On admet que $v_{n+1} = 0,95\\times v_n + 4$ pour tout entier naturel $n\\geqslant 0$ avec $v_0 = 42$.\n\nOn considère la suite $(w_n)$ définie, pour tout entier naturel $n$, par $w_n= v_n-80$.\n\n• Montrer que $\\left(w_n\\right)$ est une suite géométrique de raison $q = 0,95$ et préciser son premier terme $w_0$.\n\n• En déduire l’expression de $w_n$ puis de $ v_n$ en fonction de $n$.\n\n• On donne ci-dessous un programme en langage Python.\n\n```python\n\ndef objet(A) :\nv=42\nn=0\nwhile v<A :\nv=0.95*v+4\nn=n+1\nreturn n\n\n```\n\nL’appel à la fonction objet(70) renvoie 27. Interpréter ce résultat dans le contexte de l’exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-56-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-56-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-56-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\n*Ce QCM comprend $5$ questions indépendantes.*\n\n*Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Indiquer pour chaque question sur la copie la lettre correspondant à la réponse\nchoisie. Aucune justification n’est demandée.*\n\n*Chaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de réponse n’apporte ni ne retire de point.*\n\n**QUESTION 1**\n\n**a.  ** Si le discriminant\nd’un polynôme\ndu second degré\nest strictement\npositif, alors ce\npolynôme admet\n2 racines\npositives. | \n**b.  ** Si le discriminant\nd’un polynôme\ndu second degré\nest strictement\nnégatif, alors ce\npolynôme admet\n2 racines\nnégatives. | \n**c.  ** Si un polynôme\ndu second degré\nest toujours\nstrictement\npositif, alors ce\npolynôme\nn’admet pas de\nracine. | \n**d.  **Si le discriminant\nd’un polynôme\ndu second degré\nest nul, alors ce\npolynôme admet\nle nombre 0 pour\nracine.\n\n**QUESTION 2**\n\n**a.  **\nL’équation\n\n $\\cos x =-\\frac{1}{2}$\nadmet 2 solutions dans l’intervalle\n $\\left]-\\frac{\\pi}{2};\\frac{\\pi}{2}\\right]$.\n**b.  **\n L’équation\n\n$\\cos x= -\\frac{1}{2}$\nadmet 1\nsolution dans\nl’intervalle $[0 ; \\pi[$.\n**c.  **\nL’équation\n\n$\\sin x = -\\frac{1}{2}$ admet 1\nsolution dans\nl’intervalle \\mbox{$[0 ; \\pi[$}.\n**d.  **\n\\L’équation\n\n$\\sin x= -\\frac{1}{2}$ admet 2\nsolutions dans\nl’intervalle $\\left]-\\frac{\\pi}{2} ;\\frac{\\pi}{2}\\right]$.\n\n**QUESTION 3**\n\nLa courbe représentative d’une fonction $f$, définie et dérivable sur l’ensemble\ndes nombres réels, est donnée ci-dessous avec ses tangentes, aux points A\net B d’abscisses respectives 2 et 4. On note $f'$ la fonction dérivée de $f$.\n\n[Figure]\n\n**a.  ** $f(0) = 1$**b.  ** $f'(2) = 1$**c.  **$f'(2) = -2 $**d.  ** $f'(4) = 0,5$.\n\n**QUESTION 4**\n\nOn considère la fonction $g$ définie sur l’ensemble des nombres réels $\\mathbb{R}$ par :\n$g(x)= x^3 - 0,0012x + 1$.\n\n**a.  ** $g$ est strictement\ncroissante sur $\\mathbb{R}$. | \n**b.  ** $g$ est croissante\nsur $R$. | \n**c.  ** $g$ est constante\nsur l’intervalle\n\\mbox{$[- 0,02 ; 0,02]$}. | \n**d.  ** $g$ est\ndécroissante sur\nl’intervalle\n\\mbox{$[- 0,02 ; 0,02]$}.\n\n**QUESTION 5**\n\n**a.  ** L’équation\n\\mbox{$(\\e^x)^2 = 1$}\nadmet deux solutions\ndans $\\mathbb{R}$.\n**b.  ** L’ensemble de\ndéfinition de la\nfonction\nexponentielle est\n\\mbox{$]0 ; + \\infty[$}.\n**c.  ** La fonction\ndérivée de la\nfonction\n$x\\mapsto \\e^{-x}$ est la\nfonction $x \\mapsto \\e^{-x}$.\n**d.  ** L’ensemble de\ndéfinition de la\nfonction\nexponentielle est\n$\\mathbb{R}$.\n\n**Exercice 2   5 points**\n\nLorsqu’il s’entraîne au tennis, Roger utilise un lance-balle.\n\nCette machine lance les balles soit sur le coup droit soit sur le revers du joueur.\nOn la remplit de balles et on la programme de la façon suivante : deux tiers des\nballes seront lancées sur le coup droit du joueur, le reste sur son revers.\nOn s’intéresse à la réussite des frappes de Roger pendant une séance\nd’entraînement.\n\n• On note $D$ l'évènement : « le joueur reçoit la balle sur son coup droit  ».\n\n• On note $\\overline{D}$ l’évènement contraire de l’évènement D.\n\nRoger réussit $\\dfrac{9}{10}$ de ses coups droits et 75\\,\\% de ses revers.\n\nOn note $S$ l'évènement : « La frappe de Roger est un succès  ».\n\n• Donner $ p\\left(\\overline{D}\\right)$.\n\n• Compléter l’arbre pondéré situé en **annexe 1** représentant la situation.\n\n• Calculer $p\\left(\\overline{D}\\cap S\\right)$. Interpréter ce résultat dans le contexte de l’exercice.\n\n• Montrer que la probabilité que la frappe de Roger soit un succès est égale à 0,85.\n\n• Sachant que la frappe que vient de réaliser Roger est un succès, calculer la probabilité que ce soit sur un revers. Arrondir l résultat au centième.\n\n**Exercice 3  5 points**\n\nLe plan est rapporté à un repère orthonormé $(O ; \\vec{i}, \\vec{j})$. On considère le triangle OAB où O est l’origine du repère, A le point de coordonnées (8 ; 0) et B celui de coordonnées (0 ; 6).\n\nOn considère le point E, milieu du segment [AB].\n\nLa figure est donnée en **annexe 2**, elle sera complétée au fur et à mesure et sera rendue avec la copie.\n\nOn rappelle que dans un triangle, la médiane issue d’un sommet est la droite\npassant par ce sommet et par le milieu du côté opposé et que le centre de gravité d’un triangle est le point de concours de ses trois médianes.\n\n• Calculer les deux (3 *sic*) produits scalaires suivants :\n\n• $\\vv{\\text{OA}}\\cdot\\vv{\\text{OB}}$\n\n• $\\vv{\\text{OA}}\\cdot\\vv{\\text{OE}}$\n\n• Justifier que l’équation $1,5x + y - 6 = 0$ est une équation cartésienne de la médiane issue du point B dans le triangle OAB. Tracer cette médiane sur la figure annexe.\n\n• Déterminer une équation de la médiane issue de O dans le triangle OAB.\n\n• Déterminer les coordonnées du point G, centre de gravité du triangle OAB.\nPlacer le point G sur la figure annexe.\n\n **Exercice 4  5 points**\n\nEn 2016, a été lancée une plate-forme de streaming par abonnement.\n\nLe tableau suivant donne le nombre d’abonnés (en million) au 31 décembre de\nchaque année de 2016 jusqu’en 2019.\n\nRang de l’année | 1 | 2 | 3 | 4\n\n31 décembre de l’année : | 2016 | 2017 | 2018 | 2019\n\nNombre d’abonnés (en millions) | 12 | 13,7 | 15,8 | 18,2\n\nLes responsables de cette plate-forme étudient l’évolution du nombre d’abonnés afin\nd’adapter leurs investissements.\n\n• Quelle a été en pourcentage l’évolution du nombre d’abonnés entre 2016 et\n2017 ?\n\n• Expliquer pourquoi le taux moyen d’évolution par an entre 2016 et 2019,\narrondi au centième, est de 14,89\\,\\%.\n\n• On considère que le nombre d’abonnés a augmenté de 15\\,\\% par an à partir de\n2016. On décide de modéliser ce nombre d’abonnés (en millions) par une\nsuite de premier terme 12.\n\nPréciser la nature de cette suite et sa raison.\n\n• Quel sera selon ce modèle, le nombre d’abonnés au 31 décembre 2020 ?\n\n• Pour déterminer en quelle année, selon ce modèle, sera obtenu l’objectif de\n40 millions d’abonnés, on a défini en langage Python la fonction Seuil ci-dessous.\n\n1 | def Seuil():\n\n2 | n=2016\n\n3 | A=12\n\n4 | while ... :\n\n5 | \\phantom{w}A= \\dots\n\n6 | \\phantom{w}n=n+1\n\n7 | return n\n\nRecopier et compléter les instructions 4 et 5 afin que ce programme fournisse\nl’année où cet objectif sera atteint.\n\n**Annexes (à rendre avec la copie)**\n\n**Annexe 1 (exercice 2)**\n\n[Figure]\n\n[Figure]\n\n**Annexe 2 (exercice 3)**\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-57-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-57-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-57-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\n*Ce QCM comprend 5 questions indépendantes.*\n\n*Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Indiquer pour chaque question sur la copie la lettre correspondant à la réponse\nchoisie. Aucune justification n’est demandée.*\n\n*Chaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.*\n\n**Question 1**\n\nDans un repère orthonormé, on considère la parabole $\\mathcal{P}$ d’équation $y = 2x^2 + 4x - 11$, de\nsommet S et d’axe de symétrie la droite $\\mathcal{D}$. Quelle est la bonne proposition ?\n\n• S$(-4 ; 5)$ et $\\mathcal{D}$ a pour équation $y = 5$.\n\n• [B.  ] $S (-1 ; -17)$ et $\\mathcal{D}$ a pour équation $x = -1$.\n\n• $S (-1 ; -13)$ et $\\mathcal{D}$ a pour équation $x = -1$.\n\n• [D  .] $S (-1 ; -13)$ et $\\mathcal{D}$ a pour équation $y = -1$.\n\n**Question 2**\n\nUne expérience aléatoire met en jeu des évènements $A$ et $B$ et leurs évènements contraires\n$\\overline{A}$ et $\\overline{B}$. L’arbre pondéré ci-dessous traduit certaines données de cette expérience aléatoire.\n\nOn a alors :\n\n• $p(B) = 0,5$\n\n• $p(A \\cap B) = 0,9$\n\n• $p_A(B)  = 0,18$\n\n• $p_B(A) = \\dfrac{9}{13}$ \n\n**Question 3**\n\nOn considère le nombre réel $a = \\dfrac{18\\pi}{5}$.\n\nUn des nombres réels suivants a le même point image que le nombre réel $a$ sur le cercle\ntrigonométrique. Lequel ?\n\n**A.  ** $\\dfrac{3\\pi}{5}$**B.  ** $\\dfrac{63\\pi}{5}$ **C.  **$\\dfrac{-12\\pi}{5}$  **D.  **$\\dfrac{-3\\pi}{5}$\n\n**Question 4**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x\\e^x$.\n\nLa fonction dérivée de la fonction $f$ est notée $f'$. On a alors :\n\n**A.  ** $f'(x) = \\e^x$**B.  ** $f'(x) = (1 + x)\\e ^x$ **C.  **$f'(x) = x\\e^x$  **D.  ** $f'(x) = 2x\\e^x$.\n\n**Question 5**\n\nParmi les relations suivantes, quelle est celle qui permet de définir une suite géométrique de\nterme général $u_n$ ?\n\n**A.  ** $u_n =\\dfrac{u_{n-1}}{2}$**B.  ** $u_n = u_{n-1} + 2$ **C.  **$u_ n = 2u_{ n-1}^2$  **D.  ** $u_n = 2u_{n-1} + 10$.\n\n **Exercice 2  5 points**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x^3 + 3x^2 + 3x -63$.\nOn appelle $\\mathcal{C}$ sa courbe représentative dans un repère orthonormé.\n\n• Déterminer $f'(x)$.\n\n• Étudier le signe de $f'(x)$ sur $\\mathbb{R}$.\n\n• Établir le tableau de variations de la fonction $f$ sur $\\mathbb{R}$.\n\n• Justifier que la tangente à la courbe $\\mathcal{C}$ au point d’abscisse $-1$ est la droite $\\mathcal{D}$ d’équation\n$y= -64$.\n\n• Déterminer en quels points de la courbe $\\mathcal{C}$ la tangente à la courbe est parallèle à la droite\nd’équation $y = 3x - 100$.\n\n**Exercice 3  5 points**\n\nPour placer un capital de 5000 euros, une banque propose un placement à taux fixe de 5\\,\\%\npar an. Avec ce placement, le capital augmente de 5\\,\\% chaque année par rapport à l’année\nprécédente. Pour bénéficier de ce taux avantageux, il ne faut effectuer aucun retrait\nd’argent durant les quinze premières années.\n\nOn modélise l’évolution du capital disponible par une suite $\\left(u_n\\right)$. On note $u_n$ le capital\ndisponible après $n$ années de placement.\n\nOn dépose 5000 euros le 1er janvier 2020. Ainsi $u_0 = 5000$.\n\n• Montrer que $u_2 = 5512,5$. Interpréter ce résultat dans le contexte de l’exercice.\n\n• Exprimer $u_{n+1}$ en fonction de $u_n$.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ? Préciser son premier terme et sa raison.\n\n• Exprimer $u_n$ en fonction de $n$.\n\n• Justifier que le capital aura doublé après $15$ années de placement.\n\n**Exercice 4  5 points**\n\nDans un repère orthonormé du plan, on considère les points A$(-2 ; 1)$, B$(1 ; 2)$ et\nE$(0 ; -5)$.\n\nOn appelle $\\mathscr{C}$ le cercle de centre A passant par B.\n\n• Justifier qu’une équation du cercle $\\mathscr{C}$ est $(x + 2)^2 + (y - 1)^2 = 10.$\n\n• Calculer $\\vv{AB}\\cdot\\vv{AE}$.\n\n• Que peut-on en déduire pour les droites (AB) et (AE) ?\n\n• Déterminer une équation cartésienne de la droite (AE).\n\n• Calculer les coordonnées des points d’intersection de (AE) et du cercle $\\mathscr{C}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-58-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-58-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-58-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale**\n\n**Exercice 1  5 points**\n\n*Ce QCM comprend $5$ questions indépendantes.*\n\n*Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Indiquer pour chaque question sur la copie la lettre correspondant à la réponse\nchoisie. Aucune justification n’est demandée.*\n\n*Chaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.*\n\n• Pour tout réel $x$, $\\e^{2x}+\\e^{4x}$ est égal à\n\n**a.  ** $\\e^{6x}$**b.  ** $\\e^{2x}(1+\\e^{2})$**c.  **$\\e^{3x}(\\e^{x}+\\e^{-x})$**d.  ** $\\e^{8x^2}$.\n\n• Dans le plan muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, on considère les vecteurs $\\vv{u}(-5 ; 2)$ et \\mbox {$\\vv{v}(4 ; 10)$} et la droite (d) d'équation : $5x + 2y + 3 = 0$.\n\n**a.  ** $\\vv{u}$ et $\\vv{v}$  sont colinéaires | **b.  ** $\\vv{u}$ est un vecteur normal à la droite (d) | **c.  ** $\\vv{u}$ et $\\vv{v}$  sont orthogonaux | **d.  ** $\\vv{u}$ est un vecteur directeur de (d) .\n\n• La dérivée $f'$ de la fonction $f$ définie sur $\\mathbb{R}$ par $f(x)=(2x-1)\\e^{-x}$  est :\n\n**a.  **  $2x\\e^{-x}$**b.  **$-2x\\e^{-x}$**c.  **$(-2x+3)\\e^{-x}$**d.  **$2\\e^{-x}+(2x-1) \\e^{-x}$  .\n\n• Pour tout réel $x$, on a $\\sin(\\pi+x)=$\n\n**a.  ** $-\\sin (x)$**b.  ** $\\cos (x)$**c.  **$\\sin (x)$**d.  ** $-\\cos (x)$ .\n\n• Soit $f$ une fonction définie et dérivable sur $\\mathbb{R}$ dont la courbe représentative est donnée ci-contre. La tangente à la courbe au point A est la droite T.\n\n[Figure]\n\n**a.  **$f'(0)=3$**b.  **$f'(0)=\\frac{1}{5}$**c.  **$f'(0)=5$**d.  **$f'(0)=-5$.\n\n**Exercice 2  5 points**\n\nLa population d’une ville A augmente chaque année de 2\\,\\%. La ville A avait 4600 habitants en 2010.\n\nLa population d’une ville B augmente de $110$ habitants par année. La ville B avait 5100 habitants en 2010.\n\nPour tout entier $n$, on note $u_n$ le nombre d'habitants de la ville A et $v_n$ le nombre d'habitants de la ville B à la fin de l'année $2010+n$.\n\n• Calculer le nombre d'habitants de la ville A et le nombre d'habitants de la ville B à la fin de l’année 2011.\n\n• Quelle est la nature des suites $\\left(u_n\\right)$ et $\\left(v_n\\right)$ ?\n\n• Donner l'expression de $u_n$ en fonction de $n$, pour tout entier naturel $n$ et calculer le nombre d’habitants de la ville A en 2020.\n\n• Donner l'expression de $v_n$ fonction de $n$, pour tout entier naturel $n$ et calculer le nombre d’habitants de la ville B en 2020.\n\n• Reproduire et compléter sur la copie l'algorithme ci-dessous qui permet de déterminer au bout de combien d’années la population de la ville A dépasse celle de la ville B.\n\ndef année ():\n\n u =4600\n\n v =5100\n\n n =0\n\nwhile ... :\n\n u =...\n\n v =...\n\n n =...\n\nreturn n\n\n **Exercice 3  5 points**\n\nSoit $h$ la fonction définie sur $[-6 ; 26]$ par :\n\\[h(x)=-x^3+30x^2-108x-490.\\]\n\n• Soit $h'$ la fonction dérivée de $h$. Exprimer $h'(x)$ en fonction de $x$.\n\n• On note $\\mathcal{C}$ la courbe représentative de $h$ et $\\mathcal{C}'$ celle de $ h'$.\n\n• Identifier $\\mathcal{C}$ et $\\mathcal{C}'$ sur le graphique orthogonal ci-dessous parmi les trois courbes $\\mathcal{C}_1$,$\\mathcal{C}_2$ et $\\mathcal{C}_3$ proposées.\n\n• Justifier le choix pour $\\mathcal{C}'$.\n\n[Figure]\n\n• Soit ($\\mathcal{T}$) la tangente à $\\mathcal{C}$ au point A d'abscisse 0. Déterminer son équation réduite.\n\n• Étudier le signe de $h'(x)$ puis dresser le tableau de variation de la fonction $h$ sur $[-6 ; 26]$.\n\n*L'intervalle d'études a été changé  car les graphiques ne correspondaient pas aux intervalles donnés $[0 ; 26]$ ou $[0 ; 30]$*\n\n**Exercice 4  5 points**\n\nUne entreprise qui fabrique des aiguilles dispose de deux sites de production, le site A et le site B. Le site A produit les trois-quarts des aiguilles, le site B l’autre quart. Certaines aiguilles peuvent présenter un défaut. Une étude de contrôle de qualité a révélé que :\n\n• 2\\,\\% des aiguilles du site A sont défectueuses ;\n\n• 4\\,\\% des aiguilles du site B sont défectueuses.\n\nLes aiguilles provenant des deux sites sont mélangées et vendues ensemble par lots.\n\nOn choisit une aiguille au hasard dans un lot et on considère les évènements suivants :\n\n• $A$ : l’aiguille provient du site A ;\n\n• $B$ : l’aiguille provient du site B ;\n\n• $D$ : l’aiguille présente un défaut.\n\nL’évènement contraire de $D$ est noté $\\overline{D}$\n\n• D’après les données de l’énoncé, donner la valeur de la probabilité de l’évènement $A$ que l’on notera $p(A)$.\n\n• Recopier et compléter sur la copie l'arbre de probabilités ci-dessous en indiquant les probabilités sur les branches.\n\n• Quelle est la probabilité que l’aiguille ait un défaut et provienne du site A ?\n\n• Montrer que $p(D)=0,025$.\n\n• Après inspection, l’aiguille choisie se révèle défectueuse. Quelle est la probabilité qu’elle ait été produite sur le site A ?\n\n[Figure]\n\n[Figure]\n\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-59-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-59-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-59-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\n*Ce QCM comprend 5 questions indépendantes.*\n\n*Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Indiquer pour chaque question sur la copie la lettre correspondant à la réponse\nchoisie. Aucune justification n’est demandée.*\n\n*Chaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.*\n\n **Question 1**\n\n Soit la suite arithmétique $\\left(u_n\\right)$ de premier terme $u_0 = 2$ et de raison $0,9$. On a :\n\n**a.  ** $u_{50}= 47$**b.  ** $u_{50}= 100,9$**c.  **$u_{50}= -47$**d.  ** $u_{50}= -100,9$.\n\n **Question 2**\n\nSoit la suite géométrique $\\left(v_n\\right)$ de premier terme $v_0 = 2$ et de raison 0,9.\nLa somme des 37 premiers termes de la suite $\\left(v_n\\right)$ est :\n\n**a.  ** $2 \\times \\dfrac{1-0,9^{38}}{1-0,9}$**b.  ** $2\\times \\frac{1-0,9^{37}}{1- 0,9}$**c.  **$ 0,9\\times \\dfrac{1-2^{38}}{1-2}$**d.  ** $0,9 \\times \\dfrac{1-2^{37}}{1-2}$.\n\n**Question 3**\n\n Un programme en langage Python qui retourne la somme des entiers de 1 à 100 est :\n\n **a.  **Def Somme() :\ns=0\nWhile s<100\n \\phantom{defdefw}s=s+1\nreturn (s) | \n **b.  ** Def Somme() :\ns=0\n While s<100\n\\phantom{defdefw}s=2*s+1\n return (s) | \n**c.  ** Def Somme() :\n s=0\n for k in range 101\n\\phantom{defdefw} s=s+k\nreturn(s) | \n**d.  **Def Somme() :\ns=0\n for k in range 100\n\\phantom{defdefw} s=s+k\nreturn(s) .\n\n**Question 4**\n\n On a $ x\\in \\left[-\\dfrac{\\pi}{2} ; 0\\right]$ et $\\cos x=0,8$ alors :\n\n**a.  ** $\\sin x=0,6$**b.  ** $\\sin x=-0,6$**c.  **$\\sin x=-0,2$**d.  ** $ \\sin x=0,2$.\n\n**Question 5**\n\nLe nombre réel $\\frac{13 \\pi}{4}$ est associé au même point du cercle trigonométrique que le réel :\n\n**a.  ** $-\\dfrac{14 \\pi}{4}$**b.  **$-\\dfrac{3\\pi}{4}$**c.  **$\\dfrac{7 \\pi}{4}$**d.  **$\\dfrac{19\\pi}{4}$ .\n\n**Exercice 2  5 points**\n\nLe dépistage d’une maladie particulière que l’on appelle M s'effectue par un test basé sur le dosage d’une hormone particulière. D’après une étude, cette maladie M touche 1,5\\,\\% de la population.\n\nSi une personne est atteinte par la maladie M, le test sera positif dans 95\\,\\% des cas ; alors que si la personne n’est pas atteinte par la maladie M, le test sera négatif dans 99\\,\\% des cas.\n\nOn soumet à ce test une personne prise au hasard dans la population.\n\nOn note :\n\n• $A$ l’évènement « La personne est atteinte par la maladie M. »{} ;\n\n• $T$ l’évènement « Le test est positif ».\n\n• Déterminer la probabilité pour que le test soit positif et que la personne choisie ne soit pas malade.\n\n• Déterminer la probabilité pour que le test soit positif.\n\n• Calculer $P_T\\left(\\overline{A}\\right)$. (Arrondir à $10^{-3}$ près). Interpréter ce résultat dans le contexte de l’exercice.\n\n**Exercice 3  5 points**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x)=(x^2-2,5x+1) \\e^x$.\n\n• On note $f'$ la fonction dérivée de $f$.\n\n• Montrer que, pour tout réel $x$, $f'(x)=(x^2-0,5x-1,5)\\e^x$.\n\n• Étudier les variations de $f$ sur  $\\mathbb{R}$.\n\n• On note $\\mathcal{C}_f$ la courbe représentative dans un repère et $\\mathcal{T}$ la tangente à $\\mathcal{C}_f$ de la fonction $f$ au point A d’abscisse 0.\n\n• Déterminer une équation de la tangente $\\mathcal{T}$.\n\n• On admet que la tangente $\\mathcal{T}$ recoupe la courbe $\\mathcal{C}_f$ au point P d’abscisse $a$ strictement positive. À l’aide de votre calculatrice, donner un encadrement de $a$ au dixième près.\n\n **Exercice 4  5 points**\n\nLe centre commercial « L’autre faubourg » de Cholet a été conçu en forme circulaire de 110 m de rayon permettant une visibilité à 360\\textdegree{} et une accessibilité optimale, notamment aux personnes à mobilité réduite.\n\nLe parking, situé à l’intérieur du disque, dessert l’ensemble des 32 magasins.\n\nOn munit le plan d’un repère orthonormé de centre O.\n\nL’unité est le mètre.\n\nLes entrées des magasins du centre commercial sont situées sur le cercle $\\mathcal{C}$ de\ncentre O et de rayon 110.\n\n[Figure]\n\n• Une allée centrale couverte a été construite afin de permettre aux automobilistes de rejoindre les magasins en cas d’intempéries. Elle est modélisée par la droite (AD) avec A$(-30 ; 15)$ et D$(80 ; - 40)$.\n\n• Déterminer une équation du cercle $\\mathcal{C}$.\n\n• Démontrer que le point O appartient à la droite (AD).\n\n• Camille qui vient de garer sa voiture en $G(-10 ; -10)$ sous une pluie battante, souhaite se mettre à l’abri sous cette allée centrale, le plus rapidement possible.\n\n• Calculer le produit scalaire $\\vv{AG}\\cdot\\vv{AO}$ .\n\n• Le point de la droite (AD) le plus proche de G est-il O ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-5-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\sin(x) - x$.\n\nParmi les propositions suivantes, laquelle est vraie  ?\n\n**a.  **$f$ est paire | **b.  **$f$ est impaire | **c.  **Pour tout réel $x$,  $f(x +2\\pi) = f(x)$**d.  **Pour tout réel $x$,  $f(x +\\pi) = - f(x)$\n\n**Question 2**\n\nDans l'intervalle $]-\\pi ; \\pi]$, l'équation $2 \\cos(x) - \\sqrt{3} = 0$ a pour solutions :\n\n**a.  **$- \\frac{\\pi}{6}$ et $\\frac{\\pi}{6}$**b.  **$- \\frac{\\pi}{4}$ et $\\frac{\\pi}{4}$**c.  **$- \\frac{\\pi}{3}$ et $\\frac{\\pi}{3}$**d.  **$- \\frac{2\\pi}{3}$ et $\\frac{2\\pi}{3}$\n\n**Question 3**\n\nSoit ABCD un parallélogramme tel que :\n\nAB $= 3$, AD $= 4$ et $\\widehat{\\text{BAD}} = \\dfrac{\\pi}{3}$.\n\nAlors $\\overrightarrow{\\text{DA}} \\cdot  \\overrightarrow{\\text{DC}}$ est égal à :}\n\n[Figure]\n\n**a.  **$12$**b.  **$- 12$**c.  **$6$**d.  **$- 6$\n\n**Question 4**\n\nLe plan est muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$.\n\nOn considère la droite $\\left(d_1\\right)$ d'équation $3x - 4y + 1 = 0$. La droite $\\left(d_2\\right)$ perpendiculaire à $\\left(d_1\\right)$ et passant par le point A(1 ; 1) a pour équation :\n\n**a.  **$4x + 3y = 0$**b.  **$4x + 3y - 7 = 0$**c.  **$x + y - 2 = 0$**d.  **$-4x + 3y + 1 = 0$\n\n**Question 5**\n\nLe plan est muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$. Les droites $(d)$ et $\\left(d'\\right)$ d'équations respectives $2x - y + 5 = 0$ et $-4x + 2y + 7 = 0$ sont:\n\n**a.  **confondues | **b.  **sécantes | **c.  **parallèles | **d.  **perpendiculaires",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-5-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "*Dans tout l'exercice, les résultats seront arrondis, si nécessaire, au dix millième.*\n\nOn étudie un test de dépistage pour une certaine maladie dans une population donnée. On sait que 1\\,\\% de la population est atteint de la maladie. Des études ont montré que si une personne est malade, alors le test se révèle positif dans 97\\,\\% des cas et si une personne n'est pas malade, le test est négatif dans 98\\,\\% des cas.\n\nPour une personne à qui on fait passer le test de dépistage on associe les évènements :\n\n• $M$ : la personne est malade,\n\n• $TMT\\overline{T}\\overline{M}T\\overline{T}$}\n\n• Justifier que $P\\left(\\overline{M} \\cap T\\right) = 0,0198$.\n\n• Montrer que  $P(T) = 0,0295$.\n\n• Calculer $P_T(M)$.\n\n• Une personne dont le test se révèle positif est-elle nécessairement atteinte par cette maladie?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-5-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On s'intéresse à la consommation d'essence d'un véhicule en fonction de sa vitesse.\n\n**Lecture graphique**\n\nLe graphique ci-dessous représente la consommation d'essence en litres pour $100$ km en fonction de la vitesse en km.h$^{-1}$ du véhicule.\n\n[Figure]\n\nAvec la précision permise par le graphique, répondre aux questions suivantes:\n\n• Quelle est la consommation du véhicule lorsque celui-ci roule à 40 km.h$^{-1}$ ?\n\n• Pour quelle(s) vitesse(s) le véhicule consomme-t-il 8 litres pour 100 km ?\n\n• Pour quelle vitesse la consommation du véhicule semble-t-elle minimale ?\n\n**Modélisation**\n\nSi on note $x$  la vitesse du véhicule en km.h$^{-1}$, avec $30 \\leqslant x \\leqslant 130$, la consommation d'essence en litres pour 100 km est modélisée par la fonction $f$ d'expression :\n\n\\[f(x) = \\dfrac{20x^2  - 1600x + 40000}{x^2}.\\]\n\nOn désigne par $f'$ la fonction dérivée de la fonction $f$ sur l'intervalle [30 ; 130].\n\n• Montrer que pour tout $x \\in [30 ; 130]$,\n\\[f'(x) = \\dfrac{800\\left(2x - 100\\right)}{x^3}.\\]\n\n• Démontrer la conjoncture de la question 3.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_second_degre_discriminant",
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
    "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-5-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-5-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On considère la suite $\\left(u_n\\right)$ définie pour tout entier naturel $n$, par $u_n = \\dfrac{n+2}{n+1}$.\n\n• Calculer $u_0$,\\, $u_1$,\\,$u_2$ puis $u_{99}$.\n\n• Exprimer, pour tout entier naturel $n$, $u_n - 1$ en fonction de $n$.\n\n• Montrer que, pour tout entier naturel $n$, on a :\n\n\\[u_{n+1} - u_n = \\dfrac{- 1}{(n+1)(n+2)}.\\]\n\n• En déduire le sens de variation de la suite $\\left(u_n\\right)$.\n\n• Soit $a$ un nombre réel dans l'intervalle ]1  ; 2].\n\nRecopier et compléter sur la copie le programme Python suivant pour qu'il permette de déterminer le plus petit entier naturel $n$ tel que $u_n \\leqslant a$, où $a$ est un nombre de l'intervalle ]1 ; 2].\n\n```python\nDef seuil(a) :\n\tn = 0\n\twhile (n+2) / (n+1) ... a :\n\t\tn = ...\n\treturn ...\n```",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-60-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Cet exercice est un QCM en 5 questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte. Les questions sont **indépendantes**.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie. Aucune justification n'est demandée, cependant des traces de recherche au brouillon peuvent aider à trouver la bonne réponse.\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nDans le repère orthogonal suivant on a tracé quatre courbes, chacune associée à une\nfonction de variable réelle $x$ et d'expression $\\text{e}^{\\lambda x}$ où $\\lambda$ est un paramètre réel.\n\n[Figure]\n\nQuelle courbe possède le plus petit paramètre $\\lambda$ ?\n\n**a.  **$\\mathcal{C}_f$**b.  **$\\mathcal{C}_g$**c.  **$\\mathcal{C}_h$**d.  **$\\mathcal{C}_k$\n\n**Question 2**\n\nOn choisit au hasard un couple ayant deux enfants et on note $X$ la variable aléatoire égale au nombre de filles du couple. On admet que la probabilité qu'un enfant soit une fille est égale à 0,5 et qu'il y a indépendance du sexe de l'enfant entre deux naissances.\n\nDéterminer $P(X \\geqslant 1)$.\n\n**a.  ** 0,25 | **b.  ** 0,5 | **c.  ** $\\dfrac{1}{3}$**d.  ** 0,75\n\n**Question 3**\n\nOn a représenté ci-dessous la courbe $\\mathcal{C}$ de la fonction sinus dans un repère orthogonal.\n\n[Figure]\n\n$A_0,\\, A_1,\\, A_2,\\, A_3$ et $A_4$ sont des points de $\\mathcal{C}$ et ils ont tous la même ordonnée.\n\nParmi les segments suivants, lequel a pour longueur la période de la fonction sinus ?\n\n**a.  **$\\left[A_0 ; A_1 \\right]$ | **b.  **$\\left[A_0 ; A_2 \\right]$ | **c.  **$\\left[A_0 ; A_3 \\right]$ | **d.  **$\\left[A_0 ; A_4 \\right]$\n\n**Question 4**\n\nSoit la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = 0,5x^2 - 2x + 1$.\n\nOn considère l'équation $f(x) = 0$, d'inconnue $x \\in \\mathbb{R}$.\n\n L'ensemble des solutions de cette équation est:\n\n**a.  **$\\emptyset$**b.  **$\\left\\{2 - \\sqrt{2} ; 2 + \\sqrt{2}\\right\\}$**c.  **$\\left\\{2 - \\sqrt{6} ; 2 + \\sqrt{6}\\right\\}$**d.  **$\\left\\{4 - 2\\sqrt{2} ; 4 + 2\\sqrt{2}\\right\\}$\n\n**Question 5**\n\nABC est un triangle tel que: AB = 5, BC = 2, $\\widehat{\\text{ABC}} = 60\\degres$.\n\n[Figure]\n\nLa longueur AC est égale à :\n\n**a.  **$\\sqrt{19}$**b.  **$\\sqrt{21}$ | **c.  **$\\sqrt{28}$**d.  **$\\sqrt{29}$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-60-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "On modélise la diffusion dans le sang d'un médicament de 1 gramme par intraveineuse (fonction $f_1$, courbe représentative $C_1$) ou par voie orale (fonction $f_2$, courbe représentative $C_2$) pendant une durée de 10 heures.\n\nPlus précisément :\n\n• $f_1(t)$ modélise la proportion du médicament dans le sang à l'instant $t$, où $t$ est le temps en heure après injection par intraveineuse ;\n\n• $f_2(t)$ modélise la proportion du médicament dans le sang à l'instant $t$, où $t$ est le temps en heure après administration par voie orale.\n\nPour tout réel $t$ de l'intervalle [0 ; 10], on admet que\n\n\\[f_1(t) = \\e^{-0,57t} \\text{et}  f_2(t) = 1,75t\\e^{-t}.\\]\n\nLes courbes $C_1$ et $C_2$ de $f_1$ et $f_2$ sont représentées ci-dessous.\n\n[Figure]\n\n• *Injection par voie intraveineuse*\n\n• Déterminer le sens de variation de la fonction $f_1$.\n\n• Résoudre graphiquement $f_1(t) < 0,1$.\n\nInterpréter la réponse dans le contexte.\n\n• *Administration par voie orale*\n\nOn note $f'_2$ fonction dérivée de la fonction $f_2$.\n\n• Montrer que, pour tout $t$ de [0 ; 10], $f'_2(t) = 1,75(1- t)\\e^{-t}$.\n\n• Construire le tableau de variations de la fonction $f_2$.\n\n• À quel instant $t$ la proportion de médicament dans le sang est-elle la plus élevée ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_exponentielle_1g",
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
    "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-60-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Dans un pays, le nombre de créations d'entreprise augmente $1,5\\,\\%$ par mois.\n\nEn janvier 2018 on compte 50000 créations d'entreprise.\n\nOn modélise le nombre de créations d'entreprise au $n$-ième mois par une suite $\\left(u_n\\right)$ telle que \\[u_0 = 50  \\text{et}  u_{n+1} = u_n \\times 1,015,\\]\noù $u_n$ est exprimé en milliers d'euros.\n\n• Calculer $u_1$.\n\n• Interpréter ce résultat dans le contexte de l'exercice.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ?\n\n• Exprimer $u_n$ en fonction de $n$.\n\n• Un journaliste annonce qu'au total dans l'année 2018, près de 652000 entreprises se sont\ncréées.\n\nDonner un calcul permettant de justifier les propos du journaliste.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-60-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-60-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "$(O ; \\vec{i}, \\vec{j})$ est un repère orthonormé du plan.\n\nOn considère les points A, B et C de coordonnées respectives $(-2 ; 0)$, (6 ; 0) et (0 ; 6).\n\nLes points A$'$, B$'$ et C$'$ milieux respectifs des segments [BC], [AC] et [AB].\n\nLe cercle $\\Gamma$ passant par les points A$'$, B$'$ et C$'$ a pour centre le point I de coordonnées (1 ; 2).\n\n[Figure]\n\n• Calculer le rayon de ce cercle.\n\n• En déduire qu'une équation du cercle $\\Gamma$ est $(x - 1)^2 + (y - 2)^2 = 5$.\n\n• Propriété des hauteurs du triangle ABC\n\n• On admet que O est le pied de la hauteur issue de C.\n\nMontrer que le point O est sur le cercle $\\Gamma$.\n\n• Soit H$_{\\text{A}}$ le pied de la hauteur issue de A.\n\nMontrer que H$_{\\text{A}}$ a pour coordonnées (2; 4).\n\n• Justifier que la point H$_{\\text{A}}$ est sur le cercle $\\Gamma$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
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
    "id": "premiere_gen-2020-premiere-spe-62-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-62-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-62-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n**ÉPREUVES COMMUNES DE CONTRÔLE CONTINU n° 2 [5pt]Sujet 62 mai 2020 **\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n**Exercice 1  5 points**\n\n*Ce QCM comprend 5 questions indépendantes.*\n\n*Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Indiquer pour chaque question sur la copie la lettre correspondant à la réponse\nchoisie. Aucune justification n’est demandée.*\n\n*Chaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.*\n\n• Soit $c$ un nombre réel strictement supérieur à 1. Sur l’ensemble des nombres réels, la\nfonction polynôme $f$ définie par $f(x) = x^2 + 2x + c$.\n\n**a.  **  change de signe exactement 2 fois | **b.  **change de signe exactement une fois | **c.  **est toujours positive | **d.  **est toujours négative .\n\n• Si $x$ est un nombre réel appartenant à l’intervalle $[ - \\pi ; 0] $ tel que $\\cos x =\\frac{3}{5}$\n alors $\\sin x$ a pour valeur\n\n**a.  ** $\\dfrac{4}{5}$**b.  ** $-\\dfrac{4}{5}$**c.  **$ -\\dfrac{2}{5}$**d.  **On ne peut pas savoir .\n\n• Le quadrilatère ABCD est un carré. On a :\n\n**a.  ** $\\vv{AB}\\cdot\\vv{AD}= 0$**b.  ** $\\vv{AB}\\cdot\\vv{AC}= 0$**c.  **$ \\vv{AB}\\cdot\\vv{AB}= 0$**d.  ** $\\vv{AB}\\cdot\\vv{DC} = 0$.\n\n• La droite d’équation $2x - y + 1 = 0$ coupe l’axe des abscisses au point A de\ncoordonnées :\n\n**a.  ** $A(0 ; 1)$**b.  ** $A\\left(\\frac{1}{2} ; 0\\right)$**c.  **$A(0 ; - 1)$**d.  ** $A(-\\frac{1}{2} ; 0)$.\n\n• Pour tout réel $x$, $\\frac{\\e^x}{ \\e^{-x}}$ est égal à\n\n**a.  ** $- 1$**b.  ** $ \\e^{-2x}$**c.  **$(\\e^x)2$**d.  **$\\e^0$.\n\n**Exercice 2  5 points**\n\nUn biologiste étudie une population de bactéries dans un milieu fermé. À l’instant initial, il y a 10 000 bactéries et la population augmente de 15\\,\\% par heure.\n\nOn modélise la situation par une suite $(u_n)$ pour laquelle, pour tout entier naturel $n$, $u_n$ représente une estimation du nombre de bactéries au bout de $n$ heures.\nOn a donc $u_0= 10000$.\n\n• Expliquer pourquoi la suite $\\left(u_n\\right)$ vérifie pour tout entier naturel $n$ :\n\n$u_n=10 000 \\times 1,15^n$.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$. On précisera le premier terme et la raison.\n\n• Combien y aura-t-il de bactéries au bout de 10 heures ?\n\n• On considère la fonction suivante définie en langage Python.\n\n```python\n\ndef bacteries(N) :\nu=10000\n\tfor i in range(N) :\nu=u*1.15\n\treturn u\n\n```\n\nOn a appelé cette fonction en donnant différentes valeurs au paramètre $n$ et l’on a dressé le tableau suivant.\n\n$n$10 | 100 | 1 000 | 10 000\n\nBactéries (N) | 40 455 | $1,2 \\times 10^{10}$ | $4,99 \\times 10^{64}$ | $3,052 \\times 10^{307}$\n\nQuelle interprétation peut-on donner de ces résultats dans le contexte de l’exercice ?\n\n• Lorsque la population atteint 200000 bactéries, le biologiste répand un désinfectant afin de tester son efficacité. Une heure plus tard, il reste 4000  bactéries. Quel est le pourcentage de diminution du nombre de bactéries ?\n\n**Exercice 3  5 points**\n\nClaire joue régulièrement à un jeu de simulation de tournois de judo en ligne. Les\nadversaires qu’elle combat sont générés automatiquement de manière aléatoire selon le\nniveau atteint dans le jeu.\n\nElle a atteint le niveau le plus élevé, celui de la ceinture noire. Les scores relevés par le jeu\nmontrent qu’elle gagne dans 45\\,\\% des cas si son adversaire est ceinture noire et dans 70\\,\\%\nsi son adversaire n’est pas ceinture noire.\n\nClaire commence un tournoi et un premier adversaire est généré par le jeu. À ce niveau la\nprobabilité d’affronter un adversaire ayant une ceinture noire est 0,6.\n\nOn note :\n\n• $N$ l’évènement : « l’adversaire est ceinture noire  »{} ;\n\n• $G$ l’évènement : « Claire gagne le combat  ».\n\n• Recopier et compléter l’arbre pondéré ci-dessous modélisant cette situation.\n\n[Figure]\n\n[Figure]\n\n• Calculer la probabilité que l’adversaire soit ceinture noire et que Claire gagne son\ntournoi.\n\n• Montrer que la probabilité que Claire gagne son combat est $0,55$.\n\n• Claire vient de perdre un combat. Quelle est la probabilité que le combat ait été\ncontre une ceinture noire ?\n\n• On considère dans cette question que la probabilité que Claire gagne est $0,55$. Elle\nfait deux combats successifs.\n\nOn note $X$ la variable qui compte le nombre de victoires.\nDonner la loi de probabilité de $X$.\n\n**Exercice 4  5 points**\n\nOn modélise la valeur de vente (en milliers d’euros) d’une voiture électrique en fonction du\nnombre $x$ d’années à partir de sa mise sur le marché par la fonction $f$ définie sur l’intervalle\n[0 ; 10] par\n\n\\[f(x) = 35\\e^{-0,22x} .\\]\n\n• Calculer $f(0)$. Quel est le prix de vente de cette voiture au moment de la mise sur le\nmarché ?\n\n• Donner une valeur approchée du prix de vente au bout de $5$ ans et $6$ mois.\n\n• On admet que la fonction $f$ est dérivable et on note $f'$ sa fonction dérivée. Montrer\nque pour tout $x$ appartenant à [0 ; 10], $f'(x) = - 7,7\\e^{- 0,22x}$.\n\n• Dresser le tableau de variation de la fonction $f$.\n\n• Un client souhaite revendre sa voiture dès que celle-ci aura un prix de vente inférieur\nà 10000 euros. Après combien de mois après avoir acheté sa voiture pourra-t-il la\nrevendre ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-63-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions. Pour chacune des questions, une seule des quatre réponses proposées est correcte. Les questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nUne fonction du second degré $f$ a pour forme canonique valable pour tout réel $x$ :\n\n\\[f(x) = 3(x + 2)^2 + 5.\\]\n\nConcernant son discriminant :\n\n**a.  ** on peut dire qu'il est nul | **b.  ** on peut dire qu'il est nul est strictement\npositif | **c.  ** on peut dire qu'il est strictement négatif | **d.  **on ne peut rien dire sur son signe\n\n**Question 2**\n\nUn vecteur directeur de la droite d'équation $2x + 3y + 5 = 0$ est :\n\n**a.  **$\\overrightarrow{u}(2 ; 3)$**b.  **$\\overrightarrow{u}(-3 ; 2)$**c.  **$\\overrightarrow{u}(3 ; 2)$**d.  **$\\overrightarrow{u}(- 2 ; 3)$\n\n**Question 3**\n\nDans un repère orthonormé du plan, on considère les points A$(3 ; -1)$, B$(4 ; 2)$ et C$(1 ; 1)$.\n\nLe produit scalaire $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{AC}}$ est égal à :\n\n**a.  **$- 4$**b.  **$2$**c.  ** $4$**d.  **$8$\n\n**Question 4**\n\nSoit $g$ la fonction définie sur l'ensemble des nombres réels par $g(x) = (2x + 1)\\text{e}^x$.\n\nPour tout réel $x$,\\, $g'(x)$ est égal à :\n\n**a.  **$2\\text{e}^x$**b.  **$2x\\text{e}^x$**c.  ** $ (2x +2)\\text{e}^x$**d.  **$(2x +3)\\text{e}^x$\n\n**Question 5**\n\nPour tout réel $x$,\\, $\\sin(x + \\pi)$ est égal à :\n\n**a.  **$\\cos x$**b.  **$\\sin x$**c.  ** $- \\cos x$**d.  **$- \\sin x$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-63-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Durant l'été, une piscine extérieure perd chaque semaine 4\\,\\% de son volume d'eau par évaporation. On étudie ici un bassin qui contient 80 m$^3$ après son remplissage.\n\n• Montrer par un calcul que ce bassin contient $76,8$ m$^3$ d'eau une semaine après son remplissage.\n\n• On ne rajoute pas d'eau dans le bassinet l'eau continue à s'évaporer. On modélise le volume d'eau contenue dans la piscine par une suite $\\left(V_n\\right)$ : pour tout entier naturel $n$, on note $V_n$ la quantité d'eau en m$^3$ contenue dans la piscine $n$ semaines après son remplissage. Ainsi\n$V_0 = 80$.\n\n• Justifier que pour tout entier naturel $n$,  $V_{n+1} = 0,96 V_n$ et préciser la nature de la suite $\\left(V_n\\right)$ ainsi définie.\n\n• Donner une expression de $V_n$ en fonction de $n$.\n\n• Quelle quantité d'eau contient le bassin au bout de $7$ semaines ?\n\n• Pour compenser en partie les pertes d'eau provoquées par l'évaporation, on décide de rajouter 2 m$^3$ d'eau chaque semaine dans le bassin.\n\nOn souhaite déterminer au bout de combien de semaines, le volume d'eau contenu dans la piscine devient inférieur à $70$ m$^3$.\n\nCompléter la fonction Python suivante afin que l'appel nombreJour(70) renvoie le nombre de semaines à partir duquel le volume d'eau de la piscine sera inférieur à $70$ m$^3$.\n\n`def nombreJour(U) :`\n\n `N=0`\n\n `V= 80`\n\n `while ...  >= ...`\n\n  `N=N+1`\n\n  `V = ...`\n\n return ...",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-63-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Une petite entreprise de textile commercialise des nappes et des lots de serviettes assorties. Un client achète au plus une nappe et au plus un lot de serviettes.\n\nEn consultant le fichier des ventes de l'entreprise, on constate que :\n\n• 20\\,\\% des clients achètent une nappe ;\n\n• Parmi les clients ayant acheté une nappe, 70\\,\\% ont acheté un lot de serviettes;\n\n• Parmi les clients n'ayant pas acheté de nappe, 10\\,\\% ont tout de même acheté un lot de serviettes.\n\nOn choisit au hasard un client de cette entreprise.\n\nPour tout évènement $A$,on note $\\overline{A}$ l'évènement contraire de $A$ et $P(A)$ la probabilité de l'évènement $A$.\n\nOn note les évènements suivants:\n\n• $N$ « le client achète une nappe  »{} ;\n\n• $S$ « le client achète un lot de serviettes  ».\n\n• Reproduire sur la copie et compléter l'arbre pondéré ci-dessous décrivant la situation:\n\n[Figure]\n• Calculer la probabilité que le client achète une nappe et un lot de serviettes.\n\n• Montrer que la probabilité de l'évènement $S$ est égale à $0,22$.\n\n• Calculer la probabilité que le client achète une nappe sachant qu'il a acheté une serviette.\n\n• Une nappe est vendue $45$ € et un lot de serviettes $25$ €.\n\nOn appelle $D$ la variable aléatoire donnant la dépense effectuée par un client.\n\nCalculer l'espérance mathématique de $D$ et donner une interprétation de ce nombre dans le contexte de l'exercice.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-63-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-63-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On considère la fonction $P$ définie sur l'intervalle [0 ; 5] par\n\n\\[P(t) = 100t\\text{e}^{-t}.\\]\n\n• Calculer $P(0)$ et $P(5)$ (on arrondira à l'unité).\n\n• À l'aide d'un logiciel de calcul formel, on a obtenu une expression de la dérivée de la fonction $P$: pour tout réel $t$ de l'intervalle [0 ; 5], $P'(t) = 100(1 - t)\\text{e}^{-t}$.\n\n• Utiliser cette expression pour étudier le signe de $P'(t)$ sur l'intervalle [0 ; 5].\n\n• En déduire le tableau de variations de la fonction $P$ sur l'intervalle [0 ; 5].\n\n• Pour quelle valeur de $t$ la fonction $P$ admet-elle un maximum ? Quelle est la valeur de ce maximum ? (on arrondira à l'unité).\n\n• Une station pompe l'eau d'une rivière pour la transformer ensuite en eau potable. Lors d'un épisode de pollution, il faut interrompre le pompage en attendant que la vague de pollution soit évacuée par le courant. On étudie ici un épisode de pollution ayant duré $5$ heures environ.\n\nLa concentration en polluant, exprimée en milligrammes par litre (mg/L) est modélisée par la fonction $P$ définie précédemment, où $t$ est le temps écoulé depuis le début de l'alerte, exprimé en heures.\n\nOn donne ci-dessous la représentation graphique de la fonction $P$ dans le plan muni d'un repère orthogonal.\n\n[Figure]\n\nLes normes en vigueur indiquent que ce polluant devient dangereux pour la santé si sa concentration dépasse $5$ mg/L.\n\nLors d'un épisode déclaré de pollution dans la rivière et après arrêt du pompage, à partir de combien d'heures peut-on considérer que la pollution ne représente plus de danger pour la santé ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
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
    "id": "premiere_gen-2020-premiere-spe-64-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-64-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-64-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n**ÉPREUVES COMMUNES DE CONTRÔLE CONTINU n° 2 [5pt]Sujet 64 mai 2020 **\n\n**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\n*Cet exercice est un QCM et comprend cinq questions.Les questions sont indépendantes.*\n\n*Pour chacune d’elles, une seule des réponses proposées est exacte.*\n\n*Pour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre\ncorrespondant à la réponse choisie.*\n*Aucune justification n’est demandée, mais il peut être nécessaire d’effectuer des recherches au brouillon pour aider à déterminer votre réponse.*\n*Chaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de\nréponse n’apporte ni ne retire de point.*\n\n**Question 1**\n\nOn donne ci-contre la courbe représentative\n$\\mathcal{C}_f$ d’une fonction $f$.\nCette courbe a une tangente $\\mathcal{T}$ au point\n$A(-3 ; 3)$.\n\n[Figure]\n\nL’équation réduite de cette tangente est :\n\n**a.  ** $y =\\dfrac{1}{5}x - 3,7$**b.  ** $ y =\\dfrac{1}{5} x + 18$**c.  **$y = 5x + 18$**d.  ** $y = 5x -3,7$.\n\n**Question 2**\n\nOn reprend la fonction $f$ de la question précédente. La représentation graphique de sa\nfonction dérivée est :\n\n**a.  **\n\n[Figure]\n**b.  **\n\n[Figure]\n\n**c.  **\n\n[Figure]\n**d.  **\n\n[Figure]\n\n**Question 3**\n\nL’expression $\\cos(x + \\pi) + \\sin (x +\\frac{\\pi}{2})$ est égale à :\n\n**a.  ** $-2 \\cos(x)$**b.  ** $0 $**c.  **$\\cos(x) + \\sin (x)$**d.  ** $2\\cos(x)$.\n\n**Question 4**\n\nOn considère la fonction polynôme du second degré $f$ définie sur $\\mathbb{R}$ par\n$f (x) = -2x^2 + 4x + 6$.\n\nCette fonction est strictement positive sur l’intervalle :\n\n**a.  ** $] -\\infty ; -1[\\cup ]3; +\\infty[$**b.  **$] -1 ; 3[ $**c.  **$] - \\infty; -3[ \\cup  ]1; +\\infty[$**d.  **$] - 3 ; 1[$ .\n\n**Question 5**\n\nOn considère la fonction $h$ définie sur $\\mathbb{R}$ par $h(x) = (2x -1)\\e^x$ .\n\nLa fonction dérivée de la fonction $h$ est définie sur $\\mathbb{R}$ par :\n\n**a.  ** $h'(x) = 2\\e^x$**b.  **$h'(x) = (2x + 1)\\e^x$**c.  **$ h'(x) = (2x -1)e^x$**d.  ** $h'(x) = -e^x$.\n\n **Exercice 2  5 points**\n\nUn globe-trotter a comme objectif de parcourir 2000 km  à pied. Il peut parcourir 50 km  en\nune journée, mais, la fatigue s'accumulant, la distance qu'il parcourt diminue de 2\\,\\% chaque\nnouvelle journée.\n\nOn note la distance $d_n$ la distance parcourue durant le $n$-ième jour.\n\nLe premier jour de son périple, il parcourt donc $d_1 = \\np[km]{50}$.\n\n• Calculer la distance parcourue le deuxième jour.\n\n• Quelle est la nature de la suite $\\left(d_n\\right)$ ? Donnez ses éléments caractéristiques.\n\n• Pour tout entier naturel $n\\geqslant 1$, déterminer l'expression de $d_n$ en fonction de $n$.\n\n• Pour calculer le nombre de jours qu’il faudra au globe-trotter pour atteindre son objectif, on\na écrit le programme Python suivant :\n\n```python\n\ndef nb jours :\n\tj=1\n\tu=50\n\tS=50\n\tWhile ...... :\n\t\tu=0,98*u\n\t\tS=S+u\n\t\tj=......\n\treturn j\n\n```\n\nCompléter les deux lignes incomplètes de ce programme.\n\n• À l’aide de l’extrait de tableur ci-contre, déterminer\nquand le globe-trotter aura atteint son objectif.\n\n}m{0.35cm}X|}}\n\n | A | B | C\n\n1 | j | u | s\n\n2 | 1 | 50 | 50\n\n76 | 75 | 11 | 1951\n\n77 | 76 | 11 | 1962\n\n78 | 77 | 11 | 1972\n\n79 | 78 | 11 | 1983\n\n80 | 79 | 10 | 1993\n\n81 | 80 | 10 | 2003\n\n82 | 81 | 10 | 2013\n\n **Exercice 3  5 points**\n\nSoit $(O ; \\vec{i}, \\vec{j})$ un repère orthonormé.\n\nOn considère le cercle $\\mathcal{C}$ de centre A(2 ; 5) et de rayon 5\n\n• Montrer qu'une équation du cercle $\\mathcal{C}$ est : $x^2 + y^2 - 4x - 10y= -4$.\n\n• Vérifier que le point $B(5 ; 9$) appartient à ce cercle.\n\n• Que peut-on dire de la tangente au cercle au point B et de la droite (AB) ?\n\n• Déterminer une équation de la tangente au cercle au point B.\n\n• Calculer les coordonnées des points d’intersection du cercle $\\mathcal{C}$ avec l'axe des ordonnées.\n\n**Exercice 4  5 points**\n\nLors des journées classées « rouges  »{} selon Bison Futé, l’autoroute qui relie Paris à Limoges\nen passant par Orléans est surchargée.\n\nLors de ces journées classées « rouges  »{}, on a pu observer le comportement des\nautomobilistes faisant le trajet de Paris à Limoges en passant par Orléans.\n\n• Pour le trajet de Paris à Orléans, 30\\,\\% d’entre eux prennent la route nationale, les\nautres prennent l’autoroute.\n\n• Pour le trajet d’Orléans à Limoges :\n\n• parmi les automobilistes ayant pris la route nationale entre Paris et Orléans,\n\n40\\,\\% prennent la route départementale, les autres prennent l’autoroute ;\n\n• parmi les automobilistes n’ayant pas pris la route nationale entre Paris et Orléans,\n\n45\\,\\% prennent la route départementale, les autres prennent l’autoroute.\n\nOn choisit un automobiliste au hasard parmi ceux effectuant, en journée classée rouge, le\ntrajet Paris – Limoges en passant par Orléans.\n\nOn note $N$ l’événement « l’automobiliste prend la route nationale entre Paris et Orléans  »{}\net $D$ l’événement « l’automobiliste prend la route départementale entre Orléans et\nLimoges  ».\n\nSi $A$ est un évènement, on note $\\overline{A}$ l’évènement contraire de A.\n\n• Recopier sur la copie et compléter l’arbre ci-dessous.\n\n[Figure]\n\n[Figure]\n\n• Calculer $p\\left(\\overline{N}\\cap \\overline{D}\\right)$  et interpréter le résultat.\n\n• Montrer que la probabilité que l’automobiliste ne choisisse pas la Route Départementale\nentre Orléans et Limoges est 0,565.\n\nLors de ces journées classées « rouges  », on donne les temps de parcours suivants :\n\nParis – Orléans, par autoroute : 3 heures ;\n\nParis – Orléans, par nationale : 2 heures ;\n\nOrléans – Limoges, par autoroute : 4 heures ;\n\nOrléans – Limoges, par départementale : 3 heures et demie.\n\n• Recopier et compléter le tableau ci-dessous, qui donne pour chaque trajet, le temps en\nheure et la probabilité :\n\nÉvènement | $N\\cap D$ | $N\\cap \\overline{D}$ | $\\overline{N}\\cap D$ | $\\overline{N}\\cap\\overline{D}$\n\nTemps en heure | 5,5 |  |  | \n\nProbabilité | 0,12 |  |  | \n\n• Calculer l’espérance de la variable aléatoire qui donne la durée du trajet en heure et en\ndonner une interprétation.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-65-2020-jcs-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-65-2020-jcs-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-65-2020-jcs-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "**ÉPREUVE DE MATHÉMATIQUES - CLASSE : Première Générale **\n\n **Exercice 1  5 points**\n\nPour chacune des cinq affirmations suivantes, dire si elle est vraie ou fausse. Chaque réponse devra être justifiée.\n\n*Toute démarche de justification même non aboutie sera prise en compte.*\n\n• Dans le plan muni d’un repère orthonormé, on donne les points :\n\\[\\text{A}(2 ; -2), \\text{B}(4 ; 0), \\text{C}(0 ; -5), \\text{D}(-7 ; 1).\\]\n\n• Les droites (AB) et (CD) sont perpendiculaires.\n\n• Une équation de la droite perpendiculaire à (AB) passant par C est : \\[y = x-5\\]\n\n• [Affirmation 3 :] Une équation du cercle de centre A passant par B est : \\[(x - 2)^2+(y + 2)^2 = 8\\]\n\n• Soit $f$ la fonction définie pour tout $x\\in]0 ; +\\infty[$ par : \\[f(x)=\\frac{\\e^x}{x}.\\]\n On note $f'$ sa fonction dérivée.\n\n• $f'(1) = 0$\n\n• On donne : $\\cos\\left(\\dfrac{2\\pi}{5}\\right)=\\dfrac{-1+\\sqrt{5}}{4}$\n\n• $\\sin\\left(\\dfrac{2\\pi}{5}\\right)< 0$\n\n **Exercice 2  5 points**\n\nUne entreprise produit entre 1 millier et 5 milliers de pièces par jour. Le coût moyen de production d'une pièce, en milliers d'euros, pour $x$ milliers de pièces produites, est donné par la fonction $f$ définie pour tout réel $x\\in[1 ; 5]$ par :\n\n\\[f(x)=\\dfrac{0,5x^3-3x^2+x+16}{x}\\]\n\n• Calculer le coût moyen de production d’une pièce lorsque l’entreprise produit 2 milliers de pièces.\n\n• On admet que [de] $f$ est dérivable sur [1 ; 5] et on note $f'$ sa fonction dérivée.\n\n Montrer que pour tout réel $x\\in[1 ; 5]$, \\[f'(x)=\\dfrac{x^3-3x^2-16}{x^2}\\]\n• Vérifier que, pour tout réel $x$, \\[x^3 - 3x^2 - 16 =(x - 4)(x^2 +x + 4)\\]\n• En déduire le tableau de variation de $f$ sur [1 ; 5].\n\n• Déterminer le nombre de pièces à fabriquer pour que le coût moyen de production d’une pièce soit minimal, ainsi que la valeur de ce coût minimal.\n\n **Exercice 3  5 points**\n\nUn complexe cinématographique a ouvert ses portes en 2018 en périphérie d’une ville.\nEn 2018, le complexe a accueilli 180 mille spectateurs. La gestionnaire du complexe prévoit une augmentation de 4\\,\\% par an de la fréquentation du complexe.\n\nSoit $n$ un entier naturel. On note $u_n$ le nombre de spectateurs, en milliers, du complexe cinématographique pour l’année $(2018+n)$. On a donc $u_0=180$.\n\n• Étude de la suite $\\left(u_n\\right)$.\n\n• Calculer le nombre de spectateurs en 2019.\n\n• Justifier que la suite $\\left(u_n\\right)$ est géométrique. Préciser sa raison.\n\n• Exprimer $u_n$ en fonction de $n$, pour tout entier naturel $n$.\n\n• Un cinéma était déjà installé au centre-ville. En 2018, il a accueilli 260 000 spectateurs. Avec l’ouverture du complexe, le cinéma du centre-ville prévoit de perdre 10 000 spectateurs par an.\nPour $n$, entier naturel, on note $v_n$ le nombre de spectateurs, en milliers, accueillis dans le cinéma du centre-ville l’année $(2018 + n)$. On a donc $v_0 = 260$.\n\n• Quelle est la nature de la suite $\\left(v_n\\right)$ ?\n\n• On donne le programme ci-dessous, écrit en Python.\n\n```python\ndef cinema() :\n\tn = 0\n\tu = 180\n\tv = 260\n\twhile u < v :\n\t\tn = n + 1\n\t\tu = 1.04*u\n\t\tv = v - 10\n\treturn n\n```\n\nQuelle est la valeur renvoyée lors de l’exécution de la fonction cinema() ?\n\nL’interpréter dans le contexte de l’exercice.\n\n **Exercice 4  5 points**\n\nLa gestionnaire d’un cinéma s’intéresse à la catégorie des films vus par ses spectateurs, ainsi qu’à leur consommation au rayon « friandises ». Une étude sur plusieurs mois a montré que 40\\,\\% des spectateurs sont allés voir un film d’action, $35$\\,\\% un dessin animé et les autres une comédie.\n\nParmi les spectateurs allant voir un film d’action, la moitié achètent des friandises, alors qu’ils sont 80\\,\\% pour ceux allant voir un dessin animé et $70$\\,\\% pour ceux allant voir une comédie.\n\nOn interroge au hasard un spectateur sortant du cinéma et on note :\n\n• $A$ l’évènement : « le spectateur a vu un film d’action »,\n\n• $D$ l’évènement : « le spectateur a vu un dessin animé »,\n\n• $C$ l’évènement : « le spectateur a vu une comédie »,\n\n• $FAF\\overline{F}DF\\overline{F}CF\\overline{F}$}\n\n• Démontrer que $p(F) = 0,655$.\n\n• On interroge au hasard un spectateur ayant acheté des friandises. Quelle est la probabilité qu’il ait vu un dessin animé ? On donnera l’arrondi à $10^{-3}$.\n\n• Une place de cinéma coûte 10 €. On considérera que si un spectateur achète des friandises, il dépense 18 € pour sa place de cinéma et ses friandises.\n\nOn note $X$ la variable aléatoire donnant le coût d’une sortie au cinéma pour un spectateur.\n\n• Déterminer la loi de probabilité de $X$.\n\n• En déduire le coût moyen par spectateur d’une sortie dans ce cinéma.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-6-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte 1 point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\nDans cet exercice, on se place dans un repère orthonormé.\n\n**Question 1 :** Un vecteur normal à la droite d'équation cartésienne $2x - 5y + 3 = 0$ a pour coordonnées:\n\n**a.  **$$\\begin{pmatrix}-5 \\\\ 2\\end{pmatrix}$$ **b.  **$$\\begin{pmatrix}2 \\\\ 5\\end{pmatrix}$$ **c.  **$$\\begin{pmatrix}5 \\\\ 2\\end{pmatrix}$$ **d.  **$$\\begin{pmatrix}-2 \\\\ 5\\end{pmatrix}$$\n\n**Question 2 :** Le centre A du cercle d'équation $x^2+y^2 + 6x - 8y = 0$ est:\n\n**a.  **A(3 ; 4) | **b.  **A$(-3 ; 4)$**c.  **A$(-4 ; 3)$**d.  **A$(4 ; -3)$\n\n**Question 3 :** On considère un triangle ABC tel que AB $= 3$, BC $= 5$ et AC $= 6$, on a alors $\\overrightarrow{\\text{AB}} \\cdot \\overrightarrow{\\text{AC}}$ égal à :\n\n**a.  **$-18$**b.  **$10$**c.  **$26$**d.  **$0$\n\n**Question 4 :** Le nombre réel $\\dfrac{- 3\\pi}{4} $ est associé au même point du cercle trigonométrique que le réel:\n\n**a.  **$\\dfrac{- 14\\pi}{4}$**b.  **$\\dfrac{7\\pi}{4}$**c.  **$\\dfrac{13\\pi}{4}$**d.  **$\\dfrac{19\\pi}{4}$\n\n**Question 5 :** La fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = (4x - 7)^3$ a pour fonction dérivée :\n\n**a.  **$g'(x) = 3(4x - 7)^2$**b.  **$g'(x) = 12(4x - 7)$\n\n**c.  **$g'(x) = 12x - 21$**d.  **$g'(x) =  12(4x - 7)^2$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-6-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un modèle de téléphone portable d'une grande entreprise est produit par deux sous-traitants A et B.\n\nChez le sous-traitant A, qui assure 40\\,\\% de la production totale, 4\\,\\% des téléphones sont défectueux.\nLe sous-traitant B assure le reste de la production.\n\nOn constate que la probabilité qu'un téléphone pris au hasard dans les stocks de l'entreprise soit défectueux est de 0,034.\n\n• Quel pourcentage de la production totale le sous-traitant B assure-t-il ?\n\n• Quelle est la probabilité qu'un téléphone provienne du sous-traitant B\nsachant qu'il est défectueux ? On arrondira le résultat à $10^{-3}$ près.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_arbre_totales",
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
    "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-6-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Soit la suite $\\left(u_n\\right)$ de premier terme $u_0= 400$ vérifiant la relation, pour tout entier naturel $n$,\n\n\\[u_{n+1} = 0,9u_n +60.\\]\n\nSoit la suite géométrique $\\left(v_n\\right)$ de premier terme $v_0= - 200$ et de raison $0,9$.\n\n• Calculer $u_2$ et $v_2$.\n\n• Calculer la somme des 20 premiers termes de la suite $\\left(v_n\\right)$.\n\n• La suite $\\left(u_n\\right)$ est-elle arithmétique ? La suite $\\left(u_n\\right)$ est-elle géométrique ?\n\n• Recopier et compléter la fonction Suite suivante écrite en Python qui permet\nde calculer la somme $S$ des 20 premiers termes de la suite $\\left(u_n\\right)$.\n\n`def Suite ( ) :`\n\n `U = 400`\n\n `S = 0`\n\n `for i in range (20)`\n\n  `S = \\dotfill`\n\n  `U = \\dotfill`\n\n`return (...)`\n\n• On admet que $u_n= v_n + 600$. En déduire $u_{20}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-6-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-6-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On considère un cône de révolution ayant une génératrice de longueur $20$ cm et d'une hauteur $h$ en cm.\n\nOn rappelle que le volume $V$ en cm$^3$ d'un cône de révolution de base un disque d'aire $\\mathcal{A}$ en cm$^2$ et de hauteur $h$ en cm est : $V = \\dfrac{1}{3}\\mathcal{A}h$.\n\nDans cet exercice, on cherche la valeur de la hauteur $h$ qui rend le volume du cône maximum.\n\n[Figure]\n\n• Exprimer le rayon de la base en fonction de $h$.\n\n• Démontrer que le volume du cône, en fonction de sa hauteur $h$, est :\n\n\\[V(h) = \\dfrac{\\pi}{3}\\left(400h - h^3\\right).\\]\n\n• Quelle hauteur $h$ choisir pour que le volume du cône soit maximum ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_derivation_variations",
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
    "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-7-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nLes questions sont indépendantes.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\nAucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question sans réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nOn considère les points E$(3 ; -4)$ et F(7 ; 2).\n\nLa droite (EF) passe par le point:\n\n**a.  **A(0 ; 8) | **b.  **B(5,5 ; 0) | **c.  **C(13 ; 11) | **d.  **D$(-25 ; 45)$\n\n**Question 2**\n\nOn considère la droite $D$ qui a pour équation réduite $y = - 2x + 4$.\n\nParmi les vecteurs suivants, déterminer celui qui est un vecteur normal de la droite $D$ :\n\n**a.  **$\\overrightarrow{n_1}(2 ; 1)$ | **b.  **$\\overrightarrow{n_2}(-1 ; 2)$**c.  **$\\overrightarrow{n_3}(1 ; -2)$**d.  **$\\overrightarrow{n_4}(-2 ; 1)$\n\n**Question 3**\n\nSoit ABCD un carré de côté 6 et I le milieu de [BC]. Alors le produit scalaire $\\overrightarrow{\\text{AD}} \\cdot \\overrightarrow{\\text{AI}}$ vaut :\n\n**a.  **$- 18$**b.  **$18$**c.  **$36$**d.  **$9\\sqrt{5}$\n\n**Question 4**\n\nSur le cercle trigonométrique ci-dessous, le nombre $\\dfrac{14\\pi}{3}$ a pour image le point :\n\n[Figure]\n\n**a.  **E | **b.  **F | **c.  **G | **d.  **H\n\n**Question 5**\nSoit le réel $x$ appartenant à l'intervalle $\\left[\\dfrac{\\pi}{2} ; \\pi\\right]$ tel que $\\sin x = 0,8$. Alors :\n\n**a.  **$\\cos(x)= 0,6 $**b.  **$\\cos(x)=- 0,6$**c.  **$\\cos(x)=0,2$**d.  **$\\cos(x)=- 0,2$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_proba_independance",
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
    "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-7-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "Un magasin de téléphonie mobile lance une offre sur ses smartphones de la marque Pomme vendus à $800$ € : il propose une assurance complémentaire pour $50$ € ainsi qu'une coque à $20$ €.\n\nCe magasin a fait les constatations suivantes concernant les acheteurs de ce smartphone :\n\n• 40\\,\\% des acheteurs ont souscrit à l'assurance complémentaire.\n\n• Parmi les acheteurs qui ont souscrit à l'assurance complémentaire, 20\\,\\% ont acheté en plus la coque.\n\n• Parmi les acheteurs qui n'ont pas souscrit à l'assurance complémentaire, deux sur trois n'ont pas acheté la coque.\n\nOn interroge au hasard un client de ce magasin ayant acheté un smartphone de la marque Pomme.\n\nOn considère les évènements suivants:\n\n• $A$ : « le client a souscrit à l'assurance complémentaire  »{} ;\n\n• $C$ : « le client a acheté la coque  ».\n\n• Calculer la probabilité que le client ait souscrit à l'assurance complémentaire et ait acheté la coque.\n\n• Montrer que $P(C) = 0,28$.\n\n• Le client interrogé a acheté la coque.\n\nQuelle est la probabilité qu'il n'ait pas souscrit à l'assurance complémentaire ?\n\n• Déterminer la dépense moyenne d'un client de ce magasin ayant acheté un smartphone de la marque Pomme.\n\nOn pourra noter $X$ la variable aléatoire qui représente la dépense en euros d'un client de ce magasin ayant acheté un smartphone de la marque Pomme.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-7-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "On considère les deux suites suivantes :\n\n• la suite $\\left(u_n\\right)$ définie pour tout entier $n$ par:\n\n\\[u_n =  \\dfrac{8n-4}{n+1}\\]\n\n• la suite $\\left(u_n\\right)$ définie par $v_0 = 0$ et $v_{n+1} = 0,5v_n +3,5$ pour tout entier $n$.\n\n• Calculer les termes d'indice 3 des suites $\\left(u_n\\right)$ et $\\left(v_n\\right)$.\n\n• On s'intéresse aux variations de la suite $\\left(u_n\\right)$.\n Pour cela, on considère la fonction $f$ définie sur $[0 ; + \\infty[$ par :\n\n \\[f(x) = \\dfrac{8x- 4}{x + 1}\\]\n\n• Démontrer que la fonction $f$ est croissante sur $[0 ; + \\infty[$.\n\n• En déduire la monotonie de la suite $\\left(u_n\\right)$.\n\n• On considère l'affirmation suivante :\n\n\\[« \\text{pour tout entier }\\, n,  u_n < v_n  ».\\]\n\nCamille pense que cette affirmation est vraie alors que Dominique pense le contraire.\n\nPour les départager, on réalise le programme suivant écrit en langage Python:\n\n `def algo( )  :`\n\n `n = 0`\n\n `u = -4`\n\n `v = 0`\n\n `while u < v`\n\n  `n = n+1`\n\n  `u = (8*n - 4)/(n + 1)`\n\n  `v = 0,5*v + 3,5`\n\n `return(n)`\n\nLe programme renvoie la valeur 11. Qui de Camille ou Dominique a raison ?\n\nExpliquer.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_analyse",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-7-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-7-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Le plan est muni d'un repère orthonormé. La courbe représentative $\\mathcal{C}$ d'une fonction $f$ définie sur $\\mathbb{R}$ est donnée ci-dessous:\n\n[Figure]\n\n• Par lecture graphique, résoudre l'équation $f(x) = 0$ d'inconnue $x$.\n\n• On donne $f'(x) = -x + 0,5$ pour tout réel $x$.\n\nDéterminer qu'une équation de la tangente $T$ à la courbe $\\mathcal{C}$ au point d'abscisse $-1$ est $y = 1,5x + 3,5$.\n\n• On considère le point E de coordonnées (1 ; 5).\n\nDans cette question, on cherche à déterminer les points de la courbe $\\mathcal{C}$ en\nlesquels la tangente passe par le point E.\n\n• Montrer que le point E appartient à la tangente $T$.\n\n• Déterminer l'autre point de la courbe en lequel la tangente passe par le\npoint E.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_nombre_derive_tangente",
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
    "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_probas",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-8-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend cinq questions indépendantes.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nPour chaque question, indiquer le numéro de la question et recopier sur la copie la lettre correspondante à la réponse choisie.\n\n**Aucune justification n'est demandée mais il peut être nécessaire d'effectuer des recherches au brouillon pour aider à déterminer votre réponse.**\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une question **sans réponse n'apporte ni ne retire de point.**\n\n**Question 1**\n\n$\\dfrac{\\text{e}^{5x}}{\\text{e}^{2x - 2}} = $\n\n**a.  **$\\text{e}^{3x + 2}$**b.  **$\\text{e}^{3x - 2}$**c.  **$\\text{e}^{2,5x - 2,5}$**d.  **$\\text{e}^{7x - 2}$\n\n**Question 2**\n\nSoit la suite définie par : $$\\begin{cases}u_0&=&2 \\\\ u_{n+1} &=& 3u_n - 2\\end{cases}$$ pour $n \\in \\mathbb{N}$.\n\n**a.  **$u_3 = 7$**b.  **$u_3 = 10$**c.  **$u_3 = 28$**d.  **$u_3 = 4$\n\n**Question 3**\n\nDans un atelier 3\\,\\% des pièces produites sont défectueuses. On constate qu'au cours du\ncontrôle qualité, si la pièce est bonne, elle est acceptée dans 95\\,\\% des cas, et que si elle est défectueuse, elle est refusée dans 98\\,\\% des cas.\n\nLa probabilité qu'une pièce soit refusée est égale à :\n\n**a.  **$0,0779$**b.  **$0,0294$**c.  **$0,0485$**d.  **$0,98$\n\n**Question 4**\n\nSachant que $\\cos x = \\dfrac{5}{13}$ et que $x$ est compris entre $- \\dfrac{\\pi}{2}$ et $0$, la valeur de $\\sin x$ est:\n\n**a.  **$\\dfrac{8}{13}$**b.  **$- \\dfrac{8}{13}$**c.  **$\\dfrac{12}{13}$**d.  **$- \\dfrac{12}{13}$\n\n**Question 5**\n\nLa loi de probabilité d'une\nvariable aléatoire $X$ est donnée par le tableau ci-dessous :\n\nValeurs $x_i$-2$ $0$5$\n\n$p_i = P\\left(X = x_i\\right)$0,3 | 0,5 | 0,2\n\nL'espérance $E(X)$ de la variable aléatoire $X$ est égale à :\n\n**a.  **$3$**b.  **$0,9$**c.  **$0,4$**d.  **$0,5$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_variable_aleatoire",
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
    "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-8-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "En 2019, le nombre d'abonnés à une page de réseau social d'un musicien était de 6000.\n\nOn suppose que chaque année, il obtient $750$ abonnés supplémentaires.\n\nOn désigne par $u_n$ le nombre d'abonnés en $2019 + n$ pour tout entier naturel $n$.\n\n• Calculer le nombre d'abonnés en 2020 et 2021.\n\n• Exprimer $u_{n+1}$ en fonction de $u_n$.\n\n• Quelle est la nature de la suite $\\left(u_n\\right)$ ?\n\n• En déduire une expression de $u_n$ en fonction de $n$.\n\n• En quelle année le nombre d'abonnés aura triplé par rapport à l'année 2019 ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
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
    "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-8-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Un médicament contre la douleur est administré par voie orale. La concentration du produit actif dans le sang, en milligramme par litre de sang, est modélisé par la fonction $f$ qui, au temps écoulé $x$ en heure, $x$ étant compris entre 0 et 6, associe:\n\n\\[f(x) = x^3 -12x^2 + 36x \\quad \\text{où} \\quad x \\in  [0 ; 6].\\]\n\nLe produit actif est efficace si sa concentration dans le sang est supérieure ou égale à $5$ mg/L.\n\n• En exécutant le script Python ci-dessous, on obtient la liste $[0,\\, 1,\\,  1,\\,  1,\\,  1,\\,  1,\\, 0]$.\n\n1 | `liste=[0, 0, 0, 0, 0, 0, 0]`\n\n2 | `{for` x {in range}(0,7) :}\n\n3 | $\\vline$ `{if` x$**$3-12$*$x$**$2+36$*$x>=5:}\n4 | $\\vline$ $\\vline$ `liste[x]= l`\n5 | `{print`(liste)}\n\nÀ l'aide de ce résultat, indiquer l'intervalle de temps en unité d'heures sur lequel le\nmédicament est efficace.\n\n• On admet que la fonction $f$ est dérivable sur l'intervalle [0 ; 6], calculer sa fonction dérivée.\n\n• Justifier que la tangente $T$ à la courbe représentative de la fonction $f$  au point A d'abscisse 4 admet pour équation réduite $y = -12x + 64$.\n\n• Démontrer que $f(x) - (-12x + 64) = (x - 4)^3$.\n\n• En déduire la position relative de la courbe représentative de la fonction $f$ par rapport à la tangente T au point A.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-8-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-8-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "Dans le plan muni d'un repère orthonormé, on considère le point A de coordonnées (3 ; 1) ainsi que la droite $(d)$ d'équation cartésienne $x - 3y - 4 = 0$.\n\n• Déterminer les coordonnées du point B d'abscisse 7 appartenant à la droite $(d)$.\n\n• Donner un vecteur normal à la droite $(d)$.\n\n• Déterminer une équation de la droite $(\\Delta)$ perpendiculaire à la droite $(d)$ passant par le point A.\n\n• Calculer les coordonnées du projeté orthogonal H du point A sur la droite $(d)$.\n\n• Calculer la distance AH et en donner une interprétation.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_geometrie_reperee",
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
    "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex1",
    "title": "Banque E3C 2020 (Juin) — Exercice 1",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex1-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-9-2020-dv-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "Ce QCM comprend 5 questions indépendantes. Pour chacune d'elles, une seule des affirmations proposées est exacte.\n\nIndiquer pour chaque question sur la copie la lettre correspondant à la réponse choisie. Aucune justification n'est demandée.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou une absence de réponse n'apporte ni ne retire de point.\n\n**Question 1**\n\nOn choisit au hasard un individu parmi les passagers en transit dans un aéroport. On a représenté ci-dessous un arbre de probabilités lié à certains évènements dont certains éléments ont été effacés.\n\nOn considère les évènements suivants:\n\n• $A$ : « le passager parle anglais  »\n\n• $B$ : « le passager ne parle pas anglais  »\n\n• $E$ : « le passager est un membre de l'Union Européenne  »\n\n[Figure]\n\n[Figure]\n\n**a.  **$P_B(E) = 0,12$**b.  **$p(E) = 0,42$**c.  **La probabilité que le passager choisi soit européen et ne parle pas anglais est 0,3 | **d.  **$P(A \\cup B) = 1,1$\n\n**Question 2**\n\nLe plan est muni d'un repère orthonormé. Soit $D$ la droite d'équation $3x + y - 2 = 0$.\n\n**a.  **Le point de coordonnées $(6 ; -15)$ appartient à $D$**b.  **$D$ est perpendiculaire à la droite d'équation $12x + 4y = 0$**c.  **Le vecteur de coordonnées\n(1 ; 3) est un vecteur directeur de $D$. | **d.  **Le vecteur de coordonnées\n(3 ; 1) est un vecteur directeur des droites perpendiculaires à $D$.\n\n**Question 3** On considère dans l'ensemble des réels l'équation trigonométrique $\\sin x = 1$.\n\n**a.  **Cette équation admet une unique solution dans l'ensemble des réels | **b.  **Cette équation admet une infinité de solutions dans l'ensemble des réels | **c.  **$2\\pi$ est une solution de cette équation | **d.  **$- \\dfrac{57\\pi}{2}$ est une solution de cette équation\n\n**Question 4**\n\nSoit $f$ la fonction définie sur l'ensemble des nombres réels par $f(x) = \\dfrac{2x}{x^2 + 1}$\net $\\mathcal{C}$ sa courbe représentative dans un repère du plan.\n\n**a.  ** La courbe $\\mathcal{C}$ n'admet pas de tangente au point d'abscisse $0$**b.  **La tangente à $\\mathcal{C}$ au point d'abscisse $0$ pour équation $y = 2x$**c.  ** La tangente à $\\mathcal{C}$ au point d'abscisse $0$ a pour coefficient directeur 1 | **d.  **La tangente à $\\mathcal{C}$ au point d'abscisse $0$ est parallèle à l'axe des abscisses\n\n**Question 5**\n\nSoit la fonction $f$ définie sur l'intervalle $]-2 ;  +\\infty[$ par:\n\n\\[f(x) = \\dfrac{x - 3}{x+2}\\]\n\n$f$ est dérivable sur l'intervalle $]-2 ;  +\\infty[$ et pour tout réel $x$ de $]-2 ;  +\\infty[$, on a :\n\n**a.  **$f'(x) = 1$**b.  **$f'(x) = \\dfrac{2x - 1}{(x + 2)^2}$**c.  **$f'(x) = \\dfrac{5}{(x + 2)^2}$**d.  **$f'(x) = 2x - 1$",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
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
    "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex2",
    "title": "Banque E3C 2020 (Juin) — Exercice 2",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 2 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex2-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-9-2020-dv-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "À la naissance de Lisa, sa grand-mère a placé la somme de 5000 euros sur un compte et cet argent est resté bloqué pendant $18$ ans.\n\nLisa retrouve dans les papiers de sa grand-mère l'offre de la banque :\n\n**Offre**\n\nIntérêts composés au taux annuel constant de 3\\,\\%.\n\nÀ la fin de chaque année le capital produit 3\\,\\% d'intérêts qui sont intégrés au capital.\n\nOn considère que l'évolution du capital acquis, en euro, peut être modélisée par une suite\n$\\left(u_n\\right)$ dans laquelle, pour tout entier naturel $n$,\\, $u_n$ est le capital acquis, en euro, $n$ années après la naissance de Lisa.\n\nOn a ainsi $u_0 = 5000$.\n\n• Montrer que $u_1 = 5150$ et $u_2 = 5304,5$.\n\n• Pour tout entier naturel $n$, exprimer $u_{n+1}$ en fonction de $u_n$.\n\nEn déduire la nature de la suite $\\left(u_n\\right)$  en précisant sa raison et son premier terme.\n\n• Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.\n\n• Calculer le capital acquis par Lisa à l'âge de $18$ ans. Arrondir au centième.\n\n• Si Lisa n'utilise pas le capital dès ses $18$ ans, quel âge aura-t-elle quand celui-ci dépassera 10000 euros ?",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_geometriques",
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
    "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex3",
    "title": "Banque E3C 2020 (Juin) — Exercice 3",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "pgen_trigo_geo",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 3 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex3-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-9-2020-dv-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "Le rectangle OABC ci-dessous représente une place touristique vue de dessus. Le plan est muni d'un repère orthonormé $(O ; \\vec{i}, \\vec{j})$ tel que $\\overrightarrow{\\text{OC}} = 241 et $$\\text{OA} = 35$.\n\nAfin d'éclairer le plus grand nombre de monuments, on place au point O, un projecteur lumineux qui permet d'éclairer la partie du plan délimitée par les segments\nde droite [OK] et [OL] tels que K est le milieu de [AB] et $\\overrightarrow{\\text{CL}} = \\dfrac{1}{5}$1.\n\n[Figure]\n\n• Déterminer par lecture graphique les coordonnées des points A, B, C, K et L.\n\n• Un visiteur affirme : « Moins de 70\\,\\% de la surface de la place est éclairée  ».\n\nCette affirmation est-elle exacte ?\n\n• Donner les coordonnées des vecteurs $\\overrightarrow{\\text{OK}}$ et $\\overrightarrow{\\text{OL}}$.\n\n• Montrer que le produit scalaire $\\overrightarrow{\\text{OK}} \\cdot 1$ est égal à $533$.\n\n• En déduire la mesure, arrondie au degré, de l'angle $\\widehat{\\text{KOL}}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_produit_scalaire",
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
    "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex4",
    "title": "Banque E3C 2020 (Juin) — Exercice 4",
    "year": 2020,
    "center": "Banque E3C",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Banque E3C 2020)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 4 — Banque E3C 2020 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2020-premiere-spe-9-2020-dv-ex4-u1",
        "exerciseId": "premiere_gen-2020-premiere-spe-9-2020-dv-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "On considère la fonction $f$ définie et dérivable sur l'intervalle $[0 ;  +\\infty[$ par $f(x) =x^3 -x^2 -x-1$.\n\n• On note $f'$ la fonction dérivée de $f$.\n\n• Montrer que, pour tout réel $x$,  $f'(x) = 3\\left(x + \\dfrac{1}{3}\\right)(x - 1)$\n\n• En déduire le tableau de variation de $f$ sur $[0 ;  +\\infty[$.\n\n• Déterminer l'abscisse du point de la courbe représentative de $f$ pour lequel le\ncoefficient directeur de la tangente vaut $7$.\n\n• On note $x_0$ l'unique solution de l'équation $f(x) = 0$. On admet que $x_0 \\in [1 ; 2]$.\n\n On considère la fonction suivante définie en langage Python.\n\n1 | `{def` zero\\_de\\_f(n) :}\n\n2 | `a = 1`\n\n3 | `b = 2`\n\n4 | `{for` k {in range}(n) :}\n\n5 | `x = (a + b)/2`\n\n6 | `{if` x$**$3 - x**2 - x - 1 < 0 :}\n\n7 | `a = x`\n\n8 | `{else` :}\n\n9 | `b = x`\n\n10 | `{return` a, b}\n\n• On applique cette fonction pour $n = 3$. Reproduire sur la copie et compléter le tableau suivant, jusqu'à l'arrêt de l'algorithme.\n\nItération | $x = \\dfrac{a+b}{2}$ $f(x) < 0 : a$ $b$Amplitude de $[a ; b]k = 0$1,5 | OUI | 1,5 | 2 | 0,5\n\n$k = 1$ | | | |  | \n\n$k = 2$ | | | |  | \n\n\\end\n\n• En déduire un encadrement de $x_0$, d'amplitude $0,125$, par deux nombres décimaux.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arith_geo_algo",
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
    "id": "premiere_gen-2021-specimen-1re-1-2-2-ex1",
    "title": "Sujet Zéro 2021 (Juin) — Exercice 1",
    "year": 2021,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_suites",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-specimen-1re-1-2-2-ex1-u1",
        "exerciseId": "premiere_gen-2021-specimen-1re-1-2-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "{**ÉPREUVES COMMUNES DE CONTRÔLE CONTINU [7pt]\nSpécialité « Mathématiques  »{} -- Sujet 1 -- 2021**\n[7pt]\nClasse de première  -- 2 heures }\n\n**Exercice 1  5 points**\n\nUne ancienne légende raconte que le jeu d'échecs a été inventé par un vieux sage.\n\nSon roi voulut le remercier en lui accordant n'importe quel cadeau en récompense.\n\nLe vieux sage demanda qu'on lui fournisse un peu de riz pour ses vieux jours, et plus précisément qu'on place :\n\nun grain de riz sur la première case du jeu qu'il venait d'inventer, puis deux grains de riz sur la case suivante, puis quatre grains de riz sur la troisième case, et ainsi de suite, en doublant le nombre de grain de riz entre une case et la suivante, et ce jusqu'à la 64\\ieme{} case (puisqu'un plateau de jeu d'échecs comporte 64 cases).\n\n\\def\\xmin {0}   \\def\\xmax {8}\n\\def\\ymin {0}   \\def\\ymax {8}\n\n[Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_suites_arithmetiques",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\n\n**Exercice 1  5 points**\n\n**Question 1**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x)= (x+1)\\e^{x}$.\n\nLa fonction dérivée $f'$ de $f$ est donnée sur $\\mathbb{R}$ par:\n\n{\n**a.**  $f'(x)=\\e^{x}$ | $**b.**$  $f'(x)=(x+2)\\e^{x}$\n**c.**  $f'(x)=-x\\e^{x}$ | **d.**  $f'(0)=0$\n\n**Réponse b.**\n\n**Question 2**\n\nPour tous réels $a$ et $b$, le nombre $\\dfrac{\\e^{a}}{\\e^{-b}}$ est égal à:\n\n{\n**a.**  $\\e^{a-b}$ | **b.**  $\\e^{\\frac{a}{-b}}$**c.** $\\dfrac{\\e^{b}}{\\e^{-a}}$ | **d.** $\\e^{a}-\\e^{-b}$\n\n$\\e^{a}$ = $\\dfrac{1}{\\e^{-a}}$ et $\\dfrac{1}{\\e^{-b}}$= $\\e^{b}$ donc $\\dfrac{\\e^{a}}{\\e^{-b}}$ = $\\dfrac{\\e^{b}}{\\e^{-a}}$\n\n**Réponse c.**\n\n**Question 3**\n\nSoit $\\left(u_n\\right)$  une suite arithmétique telle que u_3= $\\dfrac{9}{2}$ et $u_6=3$.\nAlors le premier terme u_0 et la raison R de la suite sont :\n\n{\n**a.** $u_0=6$  et  R=-$\\dfrac{1}{2}$ | **b.**  u_0=$\\dfrac{1}{2}$ et $R=6$\n**c.**  $u_0=6$ et R=$\\dfrac{1}{2}$   | **d.**  u_0=$\\dfrac{3}{2}$ et R=$\\dfrac{1}{2}$\n\nLa suite est arithmétique de raison R donc\nu_6=u_5+R=u_4+2R=u_3+3R.\n\nOn déduit que 3 = $\\frac{9}{2}$ + 3R donc que 3R = 3 - $\\frac{9}{2}$ = -$\\frac{3}{2}$ soit R=-$\\frac{1}{2}$.\n\nu_3=u_0+3R donc u_0=u_3-3R = $\\frac{9}{2}$+ $\\frac{3}{2}$=$\\frac{12}{2}$$R=-6$\n**Réponse a.**\n\n**Question 4**\n\nOn considère le programme écrit en langage Python ci-dessous.\n\n\\tt\n\ns = 0\n\nfor i in range(51) :\n\n  s = s + i\n\nQuelle est la valeur contenue dans la variable `s` après exécution du programme ?\n\n{\n**a.**  51 | **b.**  1326$**c.** 1275$ | **d.**  $2500$\n\n « `for i in range(51)`  »{} signifie que `i` prend toutes valeurs entières entre 0 et 50.\n\nLa valeur contenue dans la variable `s` après exécution du programme est donc\n$0+1+2+\\cdots+50$, soit la somme des 50 premiers entiers de 1 à 50.\n\nD'après le cours, $1+2+\\cdots+n = \\frac{n(n+1)}{2}$ donc\n$1+2+\\cdots+50 = \\frac{50\\times 51}{2}=1275$.\n\n**Réponse c.**\n\n**Question 5**\n\nLa valeur exacte de la somme  $S= 1+ \\dfrac{1}{2} + \\left (\\dfrac{1}{2}\\right )^2 + \\cdots + \\left ( \\dfrac{1}{2}\\right )^{15}$ est:\n\n{\n**a.**  $1,750030518$**b.**$  2 - \\left ( \\frac{1}{2}\\right )^{15}$\n**c.**  $2 - \\left ( \\frac{1}{2}\\right )^{14}$ | **d.**  $1,999969482$\n\nSoit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=\\frac{1}{2}$; donc, pour tout $n$, on a $u_n=u_0\\times q^{n} = \\left (\\frac{1}{2}\\right )^n$.\n\nIl s'agit donc de calculer la somme des premiers termes d'une suite géométrique.\n\n$S=u_0 + u_1 + \\cdots + u_{15}= u_0\\times \\dfrac{1-q^{16}}{1-q} = 1\\times \\dfrac{1-\\left (\\frac{1}{2}\\right ) ^{16}}{1-\\frac{1}{2}} = 2\\times \\left ( 1- \\left (\\frac{1}{2}\\right )^{16}\\right ) =  2- \\left (\\frac{1}{2}\\right )^{15}$\n\n**Réponse b.**\n\n**Exercice 2  5 points**\n\nUn rameur est une machine d'exercice physique simulant les mouvements d'une personne qui fait de l'aviron.\nIl est souvent utilisé pour l'entraînement sportif afin d'améliorer sa condition physique.\nLa courbe ci-dessous représente la puissance (en Watt) en fonction du temps (en dixième de seconde) développée par un rameur débutant.\n\n**Partie A** :  lecture graphique\n\n• La puissance maximale atteinte par ce rameur est d'environ 160 Watts.\n\n• La puissance développée reste au-dessus de 100 Watts entre environ $1,7$ et $3,7$ dixièmes de seconde, soit pendant 2 dixièmes de seconde.\n\n\\def\\xmin {0}   \\def\\xmax {4.6}\n\\def\\ymin {-10}   \\def\\ymax {170}\n\n[Figure]\n\n**Partie B** : Modélisation par une fonction\n\nOn suppose que la courbe est la courbe représenta"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-specimen-1re-2-2-ex1",
    "title": "Sujet Zéro 2021 (Juin) — Exercice 1",
    "year": 2021,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-specimen-1re-2-2-ex1-u1",
        "exerciseId": "premiere_gen-2021-specimen-1re-2-2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**Exercice 1  5 points**\n\n*Cet exercice est un questionnaire à choix multiples (QCM). Les cinq questions sont indépendantes. Pour chacune des questions, une seule des quatre réponses est exacte.\n\nLe candidat indiquera sur sa copie le numéro de la question et la lettre correspondant à la réponse exacte.\n\nAucune justification n'est demandée. Une réponse exacte rapporte un point, une réponse fausse ou une absence de réponse ne rapporte ni n'enlève aucun point.*\n\n**Question 1**\n\nPour $x$ pièces produites, le coût de fabrication $C(x)$, en milliers d'euros est donné par\n\n$C(x)= 0,01x^3 - 0,135x^2 + 0,6x +15$, avec $x\\in [0 ; 30]$.\n\nPour 2 pièces produites, le coût de fabrication en euros est:\n\n{\n**a.**  $15,74$ | **b.**  $157,4$ | **c.**  $1574$ | **d.**  $15740$\n\n**Question 2**\n\nSoit $f$ une fonction polynôme du second degré donnée, pour tout nombre réel $x$ par\n\n$f(x)= ax^2+bx+c$, où $a$, $b$, $c$ sont réels. On note $\\Delta$ son discriminant. On donne ci-dessous $\\mathcal{C}_f$ la courbe représentative de $f$ et on suppose qu'elle admet l'axe des abscisses comme tangente en un de ses points.\n\n\\scalebox{0.7}{\n\n\\def\\xmin {-10.9}   \\def\\xmax {1.8}\n\\def\\ymin {-15}   \\def\\ymax {3.2}\n\n[Figure]\n\nOn peut affirmer que:\n\n{\n**a.**  $a<0$ et $\\Delta<0$**b.**  $a>0$ et $\\Delta=0$**c.**  $a<0$ et $\\Delta=0$**d.**  $a<0$ et $\\Delta>0$\n\n**Question 3**\n\n$\\cos \\left (x+\\dfrac{\\pi}{2}\\right)$ est égal à :\n\n{\n\n**a.**  $\\cos(x)-\\sin(x)$**b.**  $\\cos \\left (x-\\dfrac{\\pi}{2}\\right )$\n**c.**  $\\sin(x)$**d.**  $-\\sin(x)$\n\n**Question 4**\n\nDans le plan rapporté à un repère orthonormé, on donne les points A\\,$(-7 ; 4)$ et B\\,$(1 ; -2)$.\n\nLe cercle $\\Gamma$ de diamètre [AB] admet comme équation dans ce repère :\n\n{\n**a.**  $(x+7)^2+(y-4)^2=100$**b.**  $(x+3)^2+(y-1)^2=25$\n\n **c.**  $(x+3)^2+(y-1)^2=100$**d.**  $(x+7)^2+(y-4)^2=25$\n\n**Question 5**\n\nDans le plan rapporté à un repère orthonormé, les droites $\\mathcal{D}$ et $\\mathcal{D}'$ d'équations cartésiennes respectives $3x+2y-1=0$  et $6x+4y+2=0$ sont :\n\n{\n\\shortstack{**a.**  sécantes et non\n perpendiculaires}\n\\shortstack{**b.**  confondues\n\\phantom{confondues}}\n\\shortstack{**c.**  strictement\nparallèles}\n\\shortstack{**d.**  perpendiculaires\n\\phantom{confondues}}\n\n**Exercice 2  5 points**\n\nUne collectivité locale octroie une subvention de 116610 € pour le forage d'une nappe d'eau souterraine. Une entreprise estime que le forage du premier mètre coûte 130 €; le\nforage du deuxième mètre coûte 52 € de plus que celui du premier mètre ; le forage du\ntroisième mètre coûte 52 € de plus que celui du deuxième mètre, etc.\n\nPlus généralement, le forage de chaque mètre supplémentaire coûte 52 € de plus que celui\ndu mètre précédent.\n\nPour tout entier $n$ supérieur ou égal à 1, on note: $u_n$ le coût du forage du $n$-ième mètre en\neuros et $S_n$ le coût du forage de $n$ mètres en euros; ainsi $u_1=130$.\n\n• Calculer $u_2$ et $u_3$.\n\n• Préciser la nature de la suite $\\left(u_n\\right)$. En déduire l'expression de $u_n$ en fonction de $n$, pour tout $n$ entier naturel non nul.\n\n• Calculer $S_2$ puis $S_3$.\n\n• Afin de déterminer le nombre maximal de mètres que l'entreprise peut forer avec la subvention qui est octroyée, on considère la fonction Python suivante:\n\n\\tt\n\ndef nombre\\_metre(S) :\n\n  C = 130\n\n  n = 1\n\n  while C < S :\n\n  C = C + ...\n\n  n = n + 1\n\n   return n\n\nCompléter cet algorithme de sorte que l'exécution de la fonction \\verb!nombre_metre(S)! renvoie le nombre maximal de mètres que l'entreprise peut forer avec la subvention octroyée. Justifier votre réponse.\n\n• On admet que, pour tout entier naturel non nul, $S_n=26n^2 +104n$. En déduire la valeur de\n$n$ que fournit la fonction Python donnée à la question 4. On expliquera la démarche utilisée.\n\n**Exercice 3  5 points**\n\n• On lance deux dés cubiques équilibrés « classiques  »{} et on note les numéros apparaissant sur la face supérieure de chaque dé.\n\nSoit $X$ la variable aléatoire égale au produit des numéros apparaissant sur les deux faces.\n\nLe jeu est gagné si le produit des numéros apparaissant sur les faces supérieures des deux\ndés lancés est strictement inférieur à 10.\n\n• Donner les valeurs prises par la variable aléatoire $X$.\n\n• Déterminer la loi de probabilité de  $X$.\n\n• Déterminer la probabilité de gagner.\n\n• On lance à présent deux dés spéciaux : ce sont des dés cubiques parfaitement équilibrés dont les faces sont numérotées différemment des dés classiques.\n\n• Les faces du premier dé sont numérotées avec les chiffres : 1, 2, 2, 3, 3, 4.\n\n• Les faces du deuxième dé sont numérotées avec les chiffres : 1, 3, 4, 5, 6, 8.\n\\\n\nOn note $Y$ la variable aléatoire égale au produit des numéros apparaissant sur les deux faces après lancer de ces deux dés spéciaux.\n\nDéterminer $P(Y < 10)$.\n\n• Est-il préférable de jouer au jeu de la question 1 avec des dés classiques ou avec des dés\nspéciaux ?\n\n**Exercice 4  5 points**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par:\n\n\\[f(x)=\\e^{2x} + 6 \\e^{x} - 8x-4.\\]\n\n• $\\mathcal{C}_f$ la courbe représentative de la fonction $f$;\n\n• $\\mathcal{D}$ la droite d'équation cartésienne $y=-8x-4$.\n\\\n\n• Montrer que, pour tout $x \\in \\mathbb{R}$, $f'(x)=2\\left (\\e^{x}-1\\right )\\left (\\e^{x}+4\\right )$.\n\n• Étudier le signe de $f'(x)$ sur $\\mathbb{R}$.\n\n• Dresser le tableau de variations de la fonction $f$ sur $\\mathbb{R}$.\n\n• En déduire le signe de $f(x)$ sur $\\mathbb{R}$.\n\n• La courbe $\\mathcal{C}_f$ et la droite $\\mathcal{D}$ ont-elles un point commun ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\n\n**Exercice 1  5 points**\n\n**Question 1**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x)= (x+1)\\e^{x}$.\n\nLa fonction dérivée $f'$ de $f$ est donnée sur $\\mathbb{R}$ par:\n\n{\n**a.**  $f'(x)=\\e^{x}$ | $**b.**$  $f'(x)=(x+2)\\e^{x}$\n**c.**  $f'(x)=-x\\e^{x}$ | **d.**  $f'(0)=0$\n\n**Réponse b.**\n\n**Question 2**\n\nPour tous réels $a$ et $b$, le nombre $\\dfrac{\\e^{a}}{\\e^{-b}}$ est égal à:\n\n{\n**a.**  $\\e^{a-b}$ | **b.**  $\\e^{\\frac{a}{-b}}$**c.** $\\dfrac{\\e^{b}}{\\e^{-a}}$ | **d.** $\\e^{a}-\\e^{-b}$\n\n$\\e^{a}$ = $\\dfrac{1}{\\e^{-a}}$ et $\\dfrac{1}{\\e^{-b}}$= $\\e^{b}$ donc $\\dfrac{\\e^{a}}{\\e^{-b}}$ = $\\dfrac{\\e^{b}}{\\e^{-a}}$\n\n**Réponse c.**\n\n**Question 3**\n\nSoit $\\left(u_n\\right)$  une suite arithmétique telle que u_3= $\\dfrac{9}{2}$ et $u_6=3$.\nAlors le premier terme u_0 et la raison R de la suite sont :\n\n{\n**a.** $u_0=6$  et  R=-$\\dfrac{1}{2}$ | **b.**  u_0=$\\dfrac{1}{2}$ et $R=6$\n**c.**  $u_0=6$ et R=$\\dfrac{1}{2}$   | **d.**  u_0=$\\dfrac{3}{2}$ et R=$\\dfrac{1}{2}$\n\nLa suite est arithmétique de raison R donc\nu_6=u_5+R=u_4+2R=u_3+3R.\n\nOn déduit que 3 = $\\frac{9}{2}$ + 3R donc que 3R = 3 - $\\frac{9}{2}$ = -$\\frac{3}{2}$ soit R=-$\\frac{1}{2}$.\n\nu_3=u_0+3R donc u_0=u_3-3R = $\\frac{9}{2}$+ $\\frac{3}{2}$=$\\frac{12}{2}$$R=-6$\n**Réponse a.**\n\n**Question 4**\n\nOn considère le programme écrit en langage Python ci-dessous.\n\n\\tt\n\ns = 0\n\nfor i in range(51) :\n\n  s = s + i\n\nQuelle est la valeur contenue dans la variable `s` après exécution du programme ?\n\n{\n**a.**  51 | **b.**  1326$**c.** 1275$ | **d.**  $2500$\n\n « `for i in range(51)`  »{} signifie que `i` prend toutes valeurs entières entre 0 et 50.\n\nLa valeur contenue dans la variable `s` après exécution du programme est donc\n$0+1+2+\\cdots+50$, soit la somme des 50 premiers entiers de 1 à 50.\n\nD'après le cours, $1+2+\\cdots+n = \\frac{n(n+1)}{2}$ donc\n$1+2+\\cdots+50 = \\frac{50\\times 51}{2}=1275$.\n\n**Réponse c.**\n\n**Question 5**\n\nLa valeur exacte de la somme  $S= 1+ \\dfrac{1}{2} + \\left (\\dfrac{1}{2}\\right )^2 + \\cdots + \\left ( \\dfrac{1}{2}\\right )^{15}$ est:\n\n{\n**a.**  $1,750030518$**b.**$  2 - \\left ( \\frac{1}{2}\\right )^{15}$\n**c.**  $2 - \\left ( \\frac{1}{2}\\right )^{14}$ | **d.**  $1,999969482$\n\nSoit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=\\frac{1}{2}$; donc, pour tout $n$, on a $u_n=u_0\\times q^{n} = \\left (\\frac{1}{2}\\right )^n$.\n\nIl s'agit donc de calculer la somme des premiers termes d'une suite géométrique.\n\n$S=u_0 + u_1 + \\cdots + u_{15}= u_0\\times \\dfrac{1-q^{16}}{1-q} = 1\\times \\dfrac{1-\\left (\\frac{1}{2}\\right ) ^{16}}{1-\\frac{1}{2}} = 2\\times \\left ( 1- \\left (\\frac{1}{2}\\right )^{16}\\right ) =  2- \\left (\\frac{1}{2}\\right )^{15}$\n\n**Réponse b.**\n\n**Exercice 2  5 points**\n\nUn rameur est une machine d'exercice physique simulant les mouvements d'une personne qui fait de l'aviron.\nIl est souvent utilisé pour l'entraînement sportif afin d'améliorer sa condition physique.\nLa courbe ci-dessous représente la puissance (en Watt) en fonction du temps (en dixième de seconde) développée par un rameur débutant.\n\n**Partie A** :  lecture graphique\n\n• La puissance maximale atteinte par ce rameur est d'environ 160 Watts.\n\n• La puissance développée reste au-dessus de 100 Watts entre environ $1,7$ et $3,7$ dixièmes de seconde, soit pendant 2 dixièmes de seconde.\n\n\\def\\xmin {0}   \\def\\xmax {4.6}\n\\def\\ymin {-10}   \\def\\ymax {170}\n\n[Figure]\n\n**Partie B** : Modélisation par une fonction\n\nOn suppose que la courbe est la courbe représenta"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-specimen-1re-3-ex1",
    "title": "Sujet Zéro 2021 (Juin) — Exercice 1",
    "year": 2021,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-specimen-1re-3-ex1-u1",
        "exerciseId": "premiere_gen-2021-specimen-1re-3-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**Exercice 1  5 points**\n\n*Ce questionnaire à choix multiples (QCM) comprend cinq questions indépendantes.\n\nPour chacune des questions, une seule des quatre réponses proposées est correcte.\n\nPour chaque question, indiquer sur la copie le numéro de la question et la lettre de la réponse choisie. Aucune justification n’est demandée.\n\nChaque réponse correcte rapporte $1$ point. Une réponse incorrecte ou l'absence de réponse ne rapporte ni ne retire de point.*\n\n**Question 1**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = x^2+x+1$.\n\nCette fonction est dérivable sur $\\mathbb{R}$. Sa fonction dérivée $f'$ est donnée sur $\\mathbb{R}$ par:\n\n{\n**a.**  $f'(x)=x+1$ | **b.**  $f'(x)=2x+1$**c.**  $f'(x)=2x$ | **d.**  $f'(x)=2x^2+x$\n\n**Question 2**\n\nLa somme $1+2+2^2 + 2^3 + \\cdots + 2^{10}$ est égale à:\n\n{\n**a.**  $2^{10}-1$ | **b.**  $2^{10}$**c.**  $2^{11}-1$ | **d.**  $2^{11}$\n\n**Question 3**\n\nOn considère l'équation $x^2+2x-8=0$.\n\nOn note $S$ la somme des racines de cette équation et $P$ leur produit.\n\nLaquelle des affirmations suivantes est vraie ?\n\n{}\n**a.**  $S=2$ et $P=-8$ | **b.**  $S=-2$ et $P=-8$**c.**  $S=-2$ et $P=8$ | **d.**  $S=2$ et $P=8$\n\n**Question 4**\n\nOn désigne par $\\mathcal C$ le cercle trigonométrique.\n\nSoit $x$ un réel strictement positif et M le point de $\\mathcal{C}$ associé au réel $x$.\n\n\\def\\xmin {-1.2}   \\def\\xmax {1.2}\n\\def\\ymin {-1.2}   \\def\\ymax {1.2}\n\n[Figure]\n\nAlors le point M$'$, symétrique de M par rapport à O, est associé au réel:\n\n{\n**a.**  $-x$ | **b.**  $\\pi + x$**c.**  $\\pi - x$ | **d.**  $-\\pi - x$\n\n**Question 4**\n\nParmi les égalités suivantes, laquelle est vraie pour tout réel $x$?\n\n{\n**a.**  $\\cos(x+2\\pi)=\\cos(x)$ | **b.**  $\\sin(-x)=\\sin(x)$\n\n**c.**  $\\cos(-x)=-\\cos(x)$ | **d.**  $\\cos^2(x)+\\sin^2(x)=2$\n\n**Exercice 2  5 points**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x)=(2x+1)\\e^{x}$.\n\nSur le graphique ci-dessous, sont tracées la courbe $\\mathcal{C}_f$ représentative de la fonction $f$, et la droite $T$, tangente à cette courbe au point d'abscisse 0.\n\n\\def\\xmin {-6}   \\def\\xmax {6} \\def\\ymin {-2.1}   \\def\\ymax {4}\n\n[Figure]\n\n• Déterminer les coordonnées des éventuels points d'intersection de la courbe $\\mathcal{C}_f$  avec l’axe des abscisses.\n\n• Montrer que, pour tout $x$ réel, que $f'(x)=(2x+3)\\e^{x}$.\n\n• Dresser le tableau de signes de $f'(x)$ sur $\\mathbb{R}$, puis préciser les variations de $f$ sur $\\mathbb{R}$.\n\n• Déterminer l'équation réduite de la tangente $T$.\n\n• Justifier graphiquement que, pour tout réel $x$, on a: $(2x+1)\\e^{x} \\geqslant 3x+1$.\n\n**Exercice 3  5 points**\n\nDans une école d'ingénieurs, certains étudiants s'occupent de la gestion des associations\ncomme par exemple le BDS (bureau des sports).\n\nSur les cinq années d'études, le cycle « licence  »{}  dure les trois premières années, et les deux\ndernières années sont celles du cycle de « spécialisation  »{}.\n\nOn constate que, dans cette école, il y a 40\\,\\% d'étudiants dans le cycle « licence  »{} et 60\\,\\%\ndans le cycle de « spécialisation  ».\n\n• Parmi les étudiants du cycle « licence  », 8\\,\\% sont membres du BDS ;\n\n• Parmi les étudiants du cycle de « spécialisation  », 10\\,\\% sont membres du BDS.\n\\\n\nOn considère un étudiant de cette école choisi au hasard, et on considère les évènements suivants:\n\n• $L$: « L'étudiant est dans le cycle  licence  »; $\\overline{L}$ est son évènement contraire.\n\n• $B$: « L'étudiant est membre du BDS  »; $\\overline{B}$ est son évènement contraire.\n\\\n\nLa probabilité d'un évènement $A$ est notée $P(A)$.\n\n**Partie A**\n\n• Recopier et compléter l'arbre pondéré modélisant la situation.\n\n  \n[Figure]\n\n \t\n[Figure]\n\n• Calculer la probabilité que l'étudiant choisi soit en cycle « licence  »{} et membre du BDS.\n\n• En utilisant l'arbre pondéré, montrer que $P(B)=0,092$.\n\n**Partie B**\n\nLe BDS décide d'organiser une randonnée en montagne. Cette sortie est proposée à tous les étudiants de cette école mais le prix qu'ils auront à payer pour y participer est variable. Il est de 60 €{ pour les étudiants qui ne sont pas membres du BDS, et de 20 € pour les étudiants qui sont membres du BDS.\n\nOn désigne par $X$ la variable aléatoire donnant la somme à payer pour un étudiant qui désire\nfaire cette randonnée.\n\n• Quelles sont les valeurs prises par $X$ ?\n\n• Donner la loi de probabilité de $X$, et calculer l'espérance de $X$.\n\n**Exercice 4  5 points**\n\nBob s'est fixé un objectif : participer à un marathon qui aura lieu très bientôt dans sa ville.\n\nPour cela, il désire programmer sa préparation au marathon de la manière suivante :\n\n• lors du premier entraînement, il décide de courir 20 km ;\n\n• il augmente ensuite, à chaque entraînement, la distance à courir de 5\\,\\%.\n\\\n\nOn peut modéliser la distance parcourue lors de ses entraînements par une suite $(d_n)$, où, pour tout entier naturel $n$ non nul, le nombre $d_n$ désigne la distance à courir en kilomètre, lors de son $n$-ième entraînement.\n\nOn a ainsi $d_1 = 20$.\n\n• Calculer $d_2$, puis vérifier que $d_3=22,05$.\n\n• Pour tout entier naturel $n$ non nul, exprimer $d_{n+1}$ en fonction de $d_n$.\n\n• Justifier que, pour tout entier naturel $n \\geqslant 1$, $d_n= 20\\times 1,05^{n-1}$.\n\n• Quelle distance, arrondie à 1 m près, va courir Bob lors de son 10\\ieme{} entraînement ?\n\n• La distance à courir lors d'un marathon est de $42,195$ km. Bob estime qu'il sera prêt pour la\ncourse, s'il parvient à courir au moins 43 km lors d'un de ses entraînements.\n\nRecopier et compléter le script suivant, écrit en langage Python, dont la valeur de $n$, après exécution de ce script, est le nombre minimal d'entraînements permettant à Bob d'être prêt pour le marathon.\n\n\\tt\n\nn = 1\n\nd = 20\n\nwhile ......... :\n\n  n = ......\n\n  d = 1.05*d\n",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\n\n**Exercice 1  5 points**\n\n**Question 1**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x)= (x+1)\\e^{x}$.\n\nLa fonction dérivée $f'$ de $f$ est donnée sur $\\mathbb{R}$ par:\n\n{\n**a.**  $f'(x)=\\e^{x}$ | $**b.**$  $f'(x)=(x+2)\\e^{x}$\n**c.**  $f'(x)=-x\\e^{x}$ | **d.**  $f'(0)=0$\n\n**Réponse b.**\n\n**Question 2**\n\nPour tous réels $a$ et $b$, le nombre $\\dfrac{\\e^{a}}{\\e^{-b}}$ est égal à:\n\n{\n**a.**  $\\e^{a-b}$ | **b.**  $\\e^{\\frac{a}{-b}}$**c.** $\\dfrac{\\e^{b}}{\\e^{-a}}$ | **d.** $\\e^{a}-\\e^{-b}$\n\n$\\e^{a}$ = $\\dfrac{1}{\\e^{-a}}$ et $\\dfrac{1}{\\e^{-b}}$= $\\e^{b}$ donc $\\dfrac{\\e^{a}}{\\e^{-b}}$ = $\\dfrac{\\e^{b}}{\\e^{-a}}$\n\n**Réponse c.**\n\n**Question 3**\n\nSoit $\\left(u_n\\right)$  une suite arithmétique telle que u_3= $\\dfrac{9}{2}$ et $u_6=3$.\nAlors le premier terme u_0 et la raison R de la suite sont :\n\n{\n**a.** $u_0=6$  et  R=-$\\dfrac{1}{2}$ | **b.**  u_0=$\\dfrac{1}{2}$ et $R=6$\n**c.**  $u_0=6$ et R=$\\dfrac{1}{2}$   | **d.**  u_0=$\\dfrac{3}{2}$ et R=$\\dfrac{1}{2}$\n\nLa suite est arithmétique de raison R donc\nu_6=u_5+R=u_4+2R=u_3+3R.\n\nOn déduit que 3 = $\\frac{9}{2}$ + 3R donc que 3R = 3 - $\\frac{9}{2}$ = -$\\frac{3}{2}$ soit R=-$\\frac{1}{2}$.\n\nu_3=u_0+3R donc u_0=u_3-3R = $\\frac{9}{2}$+ $\\frac{3}{2}$=$\\frac{12}{2}$$R=-6$\n**Réponse a.**\n\n**Question 4**\n\nOn considère le programme écrit en langage Python ci-dessous.\n\n\\tt\n\ns = 0\n\nfor i in range(51) :\n\n  s = s + i\n\nQuelle est la valeur contenue dans la variable `s` après exécution du programme ?\n\n{\n**a.**  51 | **b.**  1326$**c.** 1275$ | **d.**  $2500$\n\n « `for i in range(51)`  »{} signifie que `i` prend toutes valeurs entières entre 0 et 50.\n\nLa valeur contenue dans la variable `s` après exécution du programme est donc\n$0+1+2+\\cdots+50$, soit la somme des 50 premiers entiers de 1 à 50.\n\nD'après le cours, $1+2+\\cdots+n = \\frac{n(n+1)}{2}$ donc\n$1+2+\\cdots+50 = \\frac{50\\times 51}{2}=1275$.\n\n**Réponse c.**\n\n**Question 5**\n\nLa valeur exacte de la somme  $S= 1+ \\dfrac{1}{2} + \\left (\\dfrac{1}{2}\\right )^2 + \\cdots + \\left ( \\dfrac{1}{2}\\right )^{15}$ est:\n\n{\n**a.**  $1,750030518$**b.**$  2 - \\left ( \\frac{1}{2}\\right )^{15}$\n**c.**  $2 - \\left ( \\frac{1}{2}\\right )^{14}$ | **d.**  $1,999969482$\n\nSoit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=\\frac{1}{2}$; donc, pour tout $n$, on a $u_n=u_0\\times q^{n} = \\left (\\frac{1}{2}\\right )^n$.\n\nIl s'agit donc de calculer la somme des premiers termes d'une suite géométrique.\n\n$S=u_0 + u_1 + \\cdots + u_{15}= u_0\\times \\dfrac{1-q^{16}}{1-q} = 1\\times \\dfrac{1-\\left (\\frac{1}{2}\\right ) ^{16}}{1-\\frac{1}{2}} = 2\\times \\left ( 1- \\left (\\frac{1}{2}\\right )^{16}\\right ) =  2- \\left (\\frac{1}{2}\\right )^{15}$\n\n**Réponse b.**\n\n**Exercice 2  5 points**\n\nUn rameur est une machine d'exercice physique simulant les mouvements d'une personne qui fait de l'aviron.\nIl est souvent utilisé pour l'entraînement sportif afin d'améliorer sa condition physique.\nLa courbe ci-dessous représente la puissance (en Watt) en fonction du temps (en dixième de seconde) développée par un rameur débutant.\n\n**Partie A** :  lecture graphique\n\n• La puissance maximale atteinte par ce rameur est d'environ 160 Watts.\n\n• La puissance développée reste au-dessus de 100 Watts entre environ $1,7$ et $3,7$ dixièmes de seconde, soit pendant 2 dixièmes de seconde.\n\n\\def\\xmin {0}   \\def\\xmax {4.6}\n\\def\\ymin {-10}   \\def\\ymax {170}\n\n[Figure]\n\n**Partie B** : Modélisation par une fonction\n\nOn suppose que la courbe est la courbe représenta"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  },
  {
    "id": "premiere_gen-2021-specimen-1re-4-ex1",
    "title": "Sujet Zéro 2021 (Juin) — Exercice 1",
    "year": 2021,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "pgen_automatismes",
    "totalPoints": 5,
    "recommendedMinutes": 25,
    "genericSourceLabel": "Sujet d'entraînement Première Générale (Sujet Zéro 2021)",
    "genericUrl": "https://www.apmep.fr/Epreuve-anticipee-2026",
    "context": "Exercice 1 — Sujet Zéro 2021 (Juin).",
    "units": [
      {
        "id": "premiere_gen-2021-specimen-1re-4-ex1-u1",
        "exerciseId": "premiere_gen-2021-specimen-1re-4-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "\n\n**Exercice 1  5 points**\n\nCet exercice est un QCM (**Q**uestionnaire à **C**hoix **M**ultiples). Pour chacune des questions posées, une seule des quatre réponses est exacte. Recopier le numéro de la question et la réponse choisie. Aucune justification n'est demandée. Une réponse exacte rapporte 1 point, une réponse fausse ou l'absence de réponse ne rapporte ni n'enlève de point. Une réponse multiple ne rapporte aucun point.\n\n**Question 1**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x)= (x+1)\\e^{x}$.\n\nLa fonction dérivée $f'$ de $f$ est donnée sur $\\mathbb{R}$ par:\n\n{\n**a.**  $f'(x)=\\e^{x}$ | **b.**  $f'(x)=(x+2)\\e^{x}$**c.**  $f'(x)=-x\\e^{x}$ | **d.**  $f'(0)=0$\n\n**Question 2**\n\nPour tous réels $a$ et $b$, le nombre $\\dfrac{\\e^{a}}{\\e^{-b}}$ est égal à:\n\n{\n**a.**  $\\e^{a-b}$ | **b.**  $\\e^{\\frac{a}{-b}}$**c.**  $\\dfrac{\\e^{b}}{\\e^{-a}}$   | **d.**  $\\e^{a}-\\e^{-b}$\n\n**Question 3**\n\nSoit $\\left(u_n\\right)$  une suite arithmétique telle que $u_3= \\dfrac{9}{2}$ et $u_6=3$.\n\nAlors le premier terme $u_0$ et la raison $R$ de la suite sont :\n\n{\n**a.**  $u_0=6$ et $R=-\\dfrac{1}{2}$ | **b.**  $u_0=\\dfrac{1}{2}$ et $R=6$\n\n**c.**  $u_0=6$ et $R=\\dfrac{1}{2}$   | **d.**  $u_0=\\dfrac{3}{2}$ et $R=\\dfrac{1}{2}$\n\n**Question 4**\n\nOn considère le programme écrit en langage Python ci-dessous.\n\n\\tt\n\ns = 0\n\nfor i in range(51) :\n\n  s = s + i\n\nQuelle est la valeur contenue dans la variable `s` après exécution du programme ?\n\n{\n**a.**  $51$ | **b.**  $1326$**c.**  $1275$ | **d.**  $2500$\n\n**Question 5**\n\nLa valeur exacte de la somme  $S= 1+ \\dfrac{1}{2} + \\left (\\dfrac{1}{2}\\right )^2 + \\cdots + \\left ( \\dfrac{1}{2}\\right )^{15}$ est:\n\n{\n**a.**  $1,750030518$ | **b.**  $2 - \\left ( \\frac{1}{2}\\right )^{15}$**c.**  $2 - \\left ( \\frac{1}{2}\\right )^{14}$ | **d.**  $1,999969482$\n\n**Exercice 2  5 points**\n\nUn rameur est une machine d'exercice physique simulant les mouvements d'une personne qui fait de l'aviron.\n\nIl est souvent utilisé pour l'entraînement sportif afin d'améliorer sa condition physique.\n\nLa courbe ci-dessous représente la puissance (en Watt) en fonction du temps (en dixième de seconde) développée par un rameur débutant.\n\n**Partie A** : Répondre par lecture graphique aux deux questions suivantes\n\n• Quelle est la puissance maximale atteinte par ce rameur ?\n\n• Pendant combien de temps la puissance développée reste-t-elle au-dessus de 100 Watts ?\n\n\\def\\xmin {-0.8}   \\def\\xmax {4.6}\n\\def\\ymin {-10}   \\def\\ymax {170}\n\n[Figure]\n\n**Partie B** : Modélisation par une fonction\n\nOn suppose que la courbe est la courbe représentative de la fonction $f$ définie sur l'intervalle $[0,2 ; 4]$ par :\n\n\\[f(x)=(-8x+32)\\e^{x}.\\]\n\nOn note $f'$ la fonction dérivée de $f$. On admet que pour tout réel $x$ de l'intervalle $[0,2 ; 4]$,\n\n\\[f'(x)=(-8x+24)\\e^{x}.\\]\n\n• Étudier le signe de $f'(x)$  puis en déduire les variations de $f$ sur $[0,2 ; 4]$.\n\n• Déterminer la valeur exacte du maximum de la fonction $f$.\n\nOn suppose que le sportif améliore sa meilleure performance de 5\\,\\% tous les mois. Combien de mois d'entrainement seront-ils nécessaires pour qu'il dépasse les 200 W ?\n\n**Exercice 3  5 points**\n\nUn magasin commercialise des canapés et des tables de salon.\n\nQuand un client se présente, il achète au plus un canapé et au plus une table de salon. Une étude a montré que :\n\n• la probabilité pour qu'un client achète un canapé est $0,24$;;\n\n• la probabilité pour qu'un client achète une table de salon quand il a acheté un canapé est $0,25$;\n\n• la probabilité pour qu'un client achète une table de salon quand il n'achète pas de canapé est $0,1$.\n\\\n\nOn choisit un client au hasard parmi ceux ayant participé à l'étude. On note :\n\n• $C$ l'évènement « le client achète un canapé  »{} et $\\overline{C}$ son évènement contraire;\n\n• $T$ l'évènement « le client achète une table de salon  »{} et $\\overline{T}$ son évènement contraire.\n\\\n\n• Construire un arbre pondéré décrivant la situation.\n\n• Calculer la probabilité que le client achète un canapé et une table de salon.\n\n• Montrer que la probabilité $P(T)$ est égale à $0,136$.\n\n• Dans ce magasin, le prix moyen d'un canapé est de 1000 € et le prix moyen d'une table de salon est de 300 €. On note $X$ la variable aléatoire correspondant à la somme payée par le client.\n\n• Recopier et compléter le tableau suivant donnant la loi de probabilité de $X$.\n\n$x_i$ | 0 | 300 | 1000 | 1300\n\n$P\\left(X=x_i\\right)$ | | | | \n\n• Calculer l'espérance de $X$.\n\nDonner une interprétation de ce nombre dans le contexte de l'exercice.\n\n**Exercice 4  5 points**\n\nLe plan est rapporté à un repère orthonormé $(O ; \\vec{i}, \\vec{j})$ d'unité 1 cm.\n\nOn considère la droite $\\mathcal D$ d'équation $x+3y-5=0$.\n\n• Montrer que le point A de coordonnées $(2 ; 1)$ appartient à la droite $\\mathcal D$ et tracer la droite $\\mathcal D$ dans le repère $(O ; \\vec{i}, \\vec{j})$.\n\n• Montrer que la droite $\\mathcal D'$ passant par le point B de coordonnées $(4 ; 2)$ et perpendiculaire à la droite $\\mathcal D$, admet pour équation $3x-y-10=0$.\n\n• Soit H le projeté orthogonal de B sur la droite $\\mathcal D$.\n\nDéterminer, par le calcul, les coordonnées de H.\n\n• On considère le cercle $\\mathcal C$ de diamètre [AB] et on note $\\Omega$ son centre.\n\n• Déterminer une équation de $\\mathcal C$ ; préciser son rayon et les coordonnées de $\\Omega$.\n\n• Le point H appartient-il à $\\mathcal C$ ? Justifier.",
        "admittedPrerequisites": "Données et notations de l'énoncé.",
        "primaryArchetypeId": "pgen_automatismes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord l'archétype et les formules clés du chapitre.",
          "Rédige chaque étape en justifiant précisément tes calculs."
        ],
        "officialSolution": "\n\n**Exercice 1  5 points**\n\n**Question 1**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x)= (x+1)\\e^{x}$.\n\nLa fonction dérivée $f'$ de $f$ est donnée sur $\\mathbb{R}$ par:\n\n{\n**a.**  $f'(x)=\\e^{x}$ | $**b.**$  $f'(x)=(x+2)\\e^{x}$\n**c.**  $f'(x)=-x\\e^{x}$ | **d.**  $f'(0)=0$\n\n**Réponse b.**\n\n**Question 2**\n\nPour tous réels $a$ et $b$, le nombre $\\dfrac{\\e^{a}}{\\e^{-b}}$ est égal à:\n\n{\n**a.**  $\\e^{a-b}$ | **b.**  $\\e^{\\frac{a}{-b}}$**c.** $\\dfrac{\\e^{b}}{\\e^{-a}}$ | **d.** $\\e^{a}-\\e^{-b}$\n\n$\\e^{a}$ = $\\dfrac{1}{\\e^{-a}}$ et $\\dfrac{1}{\\e^{-b}}$= $\\e^{b}$ donc $\\dfrac{\\e^{a}}{\\e^{-b}}$ = $\\dfrac{\\e^{b}}{\\e^{-a}}$\n\n**Réponse c.**\n\n**Question 3**\n\nSoit $\\left(u_n\\right)$  une suite arithmétique telle que u_3= $\\dfrac{9}{2}$ et $u_6=3$.\nAlors le premier terme u_0 et la raison R de la suite sont :\n\n{\n**a.** $u_0=6$  et  R=-$\\dfrac{1}{2}$ | **b.**  u_0=$\\dfrac{1}{2}$ et $R=6$\n**c.**  $u_0=6$ et R=$\\dfrac{1}{2}$   | **d.**  u_0=$\\dfrac{3}{2}$ et R=$\\dfrac{1}{2}$\n\nLa suite est arithmétique de raison R donc\nu_6=u_5+R=u_4+2R=u_3+3R.\n\nOn déduit que 3 = $\\frac{9}{2}$ + 3R donc que 3R = 3 - $\\frac{9}{2}$ = -$\\frac{3}{2}$ soit R=-$\\frac{1}{2}$.\n\nu_3=u_0+3R donc u_0=u_3-3R = $\\frac{9}{2}$+ $\\frac{3}{2}$=$\\frac{12}{2}$$R=-6$\n**Réponse a.**\n\n**Question 4**\n\nOn considère le programme écrit en langage Python ci-dessous.\n\n\\tt\n\ns = 0\n\nfor i in range(51) :\n\n  s = s + i\n\nQuelle est la valeur contenue dans la variable `s` après exécution du programme ?\n\n{\n**a.**  51 | **b.**  1326$**c.** 1275$ | **d.**  $2500$\n\n « `for i in range(51)`  »{} signifie que `i` prend toutes valeurs entières entre 0 et 50.\n\nLa valeur contenue dans la variable `s` après exécution du programme est donc\n$0+1+2+\\cdots+50$, soit la somme des 50 premiers entiers de 1 à 50.\n\nD'après le cours, $1+2+\\cdots+n = \\frac{n(n+1)}{2}$ donc\n$1+2+\\cdots+50 = \\frac{50\\times 51}{2}=1275$.\n\n**Réponse c.**\n\n**Question 5**\n\nLa valeur exacte de la somme  $S= 1+ \\dfrac{1}{2} + \\left (\\dfrac{1}{2}\\right )^2 + \\cdots + \\left ( \\dfrac{1}{2}\\right )^{15}$ est:\n\n{\n**a.**  $1,750030518$**b.**$  2 - \\left ( \\frac{1}{2}\\right )^{15}$\n**c.**  $2 - \\left ( \\frac{1}{2}\\right )^{14}$ | **d.**  $1,999969482$\n\nSoit $(u_n)$ la suite géométrique de premier terme $u_0=1$ et de raison $q=\\frac{1}{2}$; donc, pour tout $n$, on a $u_n=u_0\\times q^{n} = \\left (\\frac{1}{2}\\right )^n$.\n\nIl s'agit donc de calculer la somme des premiers termes d'une suite géométrique.\n\n$S=u_0 + u_1 + \\cdots + u_{15}= u_0\\times \\dfrac{1-q^{16}}{1-q} = 1\\times \\dfrac{1-\\left (\\frac{1}{2}\\right ) ^{16}}{1-\\frac{1}{2}} = 2\\times \\left ( 1- \\left (\\frac{1}{2}\\right )^{16}\\right ) =  2- \\left (\\frac{1}{2}\\right )^{15}$\n\n**Réponse b.**\n\n**Exercice 2  5 points**\n\nUn rameur est une machine d'exercice physique simulant les mouvements d'une personne qui fait de l'aviron.\nIl est souvent utilisé pour l'entraînement sportif afin d'améliorer sa condition physique.\nLa courbe ci-dessous représente la puissance (en Watt) en fonction du temps (en dixième de seconde) développée par un rameur débutant.\n\n**Partie A** :  lecture graphique\n\n• La puissance maximale atteinte par ce rameur est d'environ 160 Watts.\n\n• La puissance développée reste au-dessus de 100 Watts entre environ $1,7$ et $3,7$ dixièmes de seconde, soit pendant 2 dixièmes de seconde.\n\n\\def\\xmin {0}   \\def\\xmax {4.6}\n\\def\\ymin {-10}   \\def\\ymax {170}\n\n[Figure]\n\n**Partie B** : Modélisation par une fonction\n\nOn suppose que la courbe est la courbe représenta"
      }
    ],
    "createdAt": "2027-01-01T05:50:00.000Z",
    "updatedAt": "2027-01-01T05:50:00.000Z"
  }
];

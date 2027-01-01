import type { Exercise } from '@/domain/types';

export const ANNALES_BAC_COMPLET: readonly Exercise[] = [
  {
    "id": "generic-2025-metropole-novembre-ex1",
    "title": "Métropole 2025 (Novembre) — Exercice 1",
    "year": 2025,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session Novembre 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-novembre-ex1-u1",
        "exerciseId": "generic-2025-metropole-novembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "6 points}\n\nemph{Dans cet exercice, tous les résultats seront arrondis à $10^{-3}$ près en cas de besoin.\n\nLes deux parties de cet exercice sont indépendantes l'une de l'autre.}\n\n**Partie A**\n\nAu tennis, le joueur qui est au service peut, en cas d'échec lors du premier service, servir une deuxième balle.\n\nEn match, Abel réussit son premier service dans 70 \\% des cas. Lorsque le premier service est réussi, il gagne le point dans 80 \\% des cas.\n\nEn revanche, après un échec à son premier service, Abel gagne\nle point dans 45 \\% des cas.\n\nAbel est au service.\n\nOn considère les évènements suivants:\n\n• $S$ : « Abel réussit son premier service »\n\n• $G$ : « Abel gagne le point ».\nend{itemize}\n\n• Décrire l'évènement $S$ puis traduire la situation par un arbre pondéré.\n\n• Calculer $P(S \\cap G)$.\n\n• Justifier que la probabilité de l'évènement $G$ est égale à $0,695$.\n\n• Abel a gagné le point. Quelle est la probabilité qu'il ait réussi son premier service ?\n\n• Les évènements $S$ et $G$ sont-ils indépendants ? Justifier.\nend{enumerate}\n\n**Partie B**\n\nÀ la sortie d'une usine de fabrication de balles de tennis, une balle est jugée conforme dans 85 \\% des cas.\n\n• On teste successivement $20$ balles. On considère que le nombre de balles est suffisamment grand pour assimiler ces tests à un tirage avec remise. On note $X$ la variable aléatoire qui compte le nombre de balles conformes parmi les $20$ testées.\n \n\n \n• Quelle est la loi suivie par $X$ et quels sont ses paramètres ? Justifier.\n \n• Calculer $P(X \\leqslant 18)$.\n \n• Quelle est la probabilité qu'au moins deux balles ne soient pas conformes parmi les $20$ balles testées ?\n \n• Déterminer l'espérance de $X$.\n end{enumerate}\n\n• On teste maintenant $n$ balles successivement. On considère les $n$ tests comme un échantillon\nde $n$ variables aléatoires $X$ indépendantes suivant la loi de Bernoulli de paramètre $0,85$.\n \nOn considère la variable aléatoire\n \n\\[M_n = \\sum_{i=1}^n \\frac{X_i}{n} = \\frac{X_1}{n} + \\frac{X_2}{n} + \\frac{X_3}{n} + \\ldots + \\frac{X_n}{n}\\]\n\n \n\n \n• Déterminer l'espérance et la variance de $M_n$.\n \n• Après avoir rappelé l'inégalité de Bienaymé-Tchebychev, montrer que, pour tout entier naturel $n$, $P(0,75 < M_n < 0,95) \\geqslant 1 - \\frac{12,75}{n}$.\n \n• En déduire un entier $n$ tel que la moyenne du nombre de balles conformes pour un échantillon de taille $n$ appartienne à l'intervalle ]0,75 ; 0,95 [ avec",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_somme_tchebychev",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\nemph{Dans cet exercice, tous les résultats seront arrondis à $10^{-3}$ près en cas de besoin.\n\nLes deux parties de cet exercice sont indépendantes l'une de l'autre.}\n\n**Partie A**\n\nAu tennis, le joueur qui est au service peut, en cas d'échec lors du premier service, servir une deuxième balle.\n\nEn match, Abel réussit son premier service dans 70 \\% des cas. Lorsque le premier service est réussi, il gagne le point dans 80 \\% des cas.\n\nEn revanche, après un échec à son premier service, Abel gagne\nle point dans 45 \\% des cas.\n\nAbel est au service.\n\n• $S$ : « Abel réussit son premier service »;\n\n• $G$ : « Abel gagne le point ».\nend{list}\n\n• $\\overline{S}$ est l'événement: « Abel ne réussit pas son premier service. ».\n\nOn traduit la situation par un arbre pondéré.\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=4pt,levelsep=2.5cm,treesep=1cm]{\\TR{}}\n{\n \\pstree[nodesepA=4pt]{\\TR{$S$}\\naput{$0,7$}}\n { \n \\TR{$G$}\\naput{$0,8$}\n \\TR{$\\overline{G}$}\\nbput{$0,2$} \n }\n \\pstree[nodesepA=4pt]{\\TR{$\\overline{S}$}\\nbput{$0,3$}}\n {\n \\TR{$G$}\\naput{$0,45$}\n \\TR{$\\overline{G}$}\\nbput{$0,55$} \n }\n}\n\nend{center}\n\n• $P\\left (S \\cap G\\right ) = P\\left (S\\right ) \\times P_{S}\\left (G\\right ) = 0,7\\times 0,8 = 0,56$\n\n• \n$\\left \\{ S , \\overline{S}\\strut \\right \\}$ forme une partition de l'univers donc, d'après la formule des probabilités totales, on a:\n$P\\left (G\\right ) = P\\left (S\\cap G\\right ) + P \\left (\\overline{S}\\cap G\\right )\n= 0,56 + 0,3\\times 0,45 = 0,695$\n\n• Abel a gagné le point. La probabilité qu'il ait réussi son premier service est:\n\n$P_{G}\\left (S\\right ) = \\frac{P\\left (S\\cap G \\right )}{P\\left (G\\right )}=\\frac{0,56}{0,695}\\approx 0,806$\n\n• \n\n• $P\\left (S\\cap G\\right )=0,56$\n\n• $P\\left (S\\right )\\times P\\left (G\\right ) = 0,7 \\times 0,695 = 0,4865$\nend{list}\n\n$P\\left (S\\cap G\\right ) \\neq P\\left (S\\right )\\times P\\left (G\\right )$ donc les événements $S$ et $G$ ne sont pas indépendants.\n\nend{enumerate}\n\n**Partie B**\n\nÀ la sortie d'une usine de fabrication de balles de tennis, une balle est jugée conforme dans 85 \\% des cas.\n\n• On teste successivement $20$ balles. On considère que le nombre de balles est suffisamment grand pour assimiler ces tests à un tirage avec remise. On note $X$ la variable aléatoire qui compte le nombre de balles conformes parmi les $20$ testées.\n \n\n \n• \nL'épreuve élémentaire consiste à voir si une balle est conforme, avec une probabilité de $0,85$, ou si elle ne l'est pas.\n\nOn exécute cette épreuve élémentaire 20 fois et on considère que le nombre de balles est suffisamment grand pour assimiler ces tests à un tirage avec remise.\n\nDonc la"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-novembre-ex2",
    "title": "Métropole 2025 (Novembre) — Exercice 2",
    "year": 2025,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session Novembre 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-novembre-ex2-u1",
        "exerciseId": "generic-2025-metropole-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "4points}\n\nCet exercice est un questionnaire à choix multiple. Pour chaque question, une seule des trois propositions est exacte.\n\nIndiquer sur la copie le numéro de la question et la lettre de la proposition\nchoisie.\n\nAucune justification n'est demandée.\n\nemph{Pour chaque question, une réponse exacte rapporte un point.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse ne rapporte ni n'enlève de point.}\n\nDans toutes les questions suivantes, l'espace est rapporté à un repère orthonormé.\n\n• On considère la droite $\\Delta_1$ de représentation paramétrique \n$\\left\\{\n\nx &=& 1 - 3t\n\ny &=& 4 + 2t\n\nz &=&\\phantom{4 +2}t\nend{array}\\right.$, où $t \\in \\mathbb{R}$\nainsi que la droite $\\Delta_2$ de représentation paramétrique \n$\\left\\{\n\nx& =& -4 + \\phantom{2}s\n\ny& =& \\phantom{-}2 + 2s\n\nz& =& - 1 + \\phantom{2}s\nend{array}\\right.$, où $s \\in \\mathbb{R}$.\n\n• Les droites $\\Delta_1$ et $\\Delta_2$ sont parallèles.\n\n• Les droites $\\Delta_1$ et $\\Delta_2$ sont orthogonales.\n\n• Les droites $\\Delta_1$ et $\\Delta_2$ sont sécantes.\nend{enumerate}\n\n• On considère la droite $d$ de représentation paramétrique $\\left\\{\nx&=&1 + \\phantom{2}t\n\ny &=& 3 - \\phantom{2}t\n\nz &=& 1 + 2t\nend{array}\\right.$, où $t \\in R$,\net le plan $P$ d'équation cartésienne : $4x + 2y - z + 3 = 0.$\n \n\n \n• La droite $d$ est incluse dans le plan $P$.\n \n• La droite $d$ est parallèle strictement au plan $P$.\n \n• La droite $d$ est sécante au plan $P$.\n end{enumerate}\n\n• On considère les points A(3 ; 2 ; 1), B(7 ; 3 ; 1), C$(-1 ; 4 ; 5)$ et D$(- 3 ; 3 ; 5)$.\n \n\n \n• Les points A, B, C et D ne sont pas coplanaires.\n \n• Les points A, B et C sont alignés.\n \n• $\\vec{\\text{AB}}$ et $\\vec{\\text{CD}}$ sont colinéaires.\n end{enumerate}\n\n• On considère les plans $Q$ et $Q'$ d'équation cartésienne respective $3x - 2y + z + 1 = 0$ et $4x + y - z + 3 = 0$.\n \n\n \n• Le point R$(1 ; 1 ; -2)$ appartient aux deux plans.\n \n• Les deux plans sont orthogonaux.\n \n• Les deux plans sont sécants avec pour intersection la droite de représentation\nparamétrique $\\left\\{\n\nx&=& \\phantom{17}t\n\ny& =& \\phantom{1}7t + 4 \n\nz& =& 11t + 7\nend{array}\\right.$, où $t \\in \\mathbb{R}$.\n end{enumerate}\nend{enumerate}\n\n\\vspace{0,5cm}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_droite_intersection",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "4points}\n\nCet exercice est un questionnaire à choix multiple. Pour chaque question, une seule des trois propositions est exacte.\n\nIndiquer sur la copie le numéro de la question et la lettre de la proposition\nchoisie.\n\nAucune justification n'est demandée.\n\nemph{Pour chaque question, une réponse exacte rapporte un point.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse ne rapporte ni n'enlève de point.}\n\nDans toutes les questions suivantes, l'espace est rapporté à un repère orthonormé.\n\n• \n\n$\\bullet $ $\\Delta_1$ a pour vecteur directeur $\\delta_1\\begin{pmatrix}-3\n2\n1end{pmatrix}$ et $\\Delta_2$ a pour vecteur directeur $\\delta_2\\begin{pmatrix}1\n2\n1end{pmatrix}$ : les premières coordonnées ne sont pas égales, les vecteurs directeurs ne sont pas colinéaires, les droites $\\Delta_1$ et $\\Delta_2$ ne sont pas parallèles ; \n\nEn remplaçant respectivement dans les équations paramétriques $s$ par 2 et $t$ par 1, on trouve que le point de coordonnées $(-2 ; 6 ; 1)$ appartient bien aux deux droites.\n\n• \n\n \n\n \n• \n$M(x = 1 + 2t ; y = 3 - t ; z = 1 + 2t) \\in d$ appartient à $P$ si ses coordonnées vérifient l'équation cartésienne de $P$, donc si \n\n$4(1 + t) + 2(3 - t) -(1 + 2t) + 3 = 0 \\iff 4 + 4t + 6 - 2t - 1 - 2t + 3 = 0 \\iff 0t + 12 = 0 \\iff 0t = -12$ : cette équation n'a pas de solution : cela signifie que la droite $d$ est parallèle strictement au plan $P$.\n\n end{enumerate}\n\n• On considère les points A(3 ; 2 ; 1), B(7 ; 3 ; 1), C$(-1 ; 4 ; 5)$ et D$(- 3 ; 3 ; 5)$.\n\nCommençons par la deuxième affirmation : on a \n\n$\\vec{\\text{AB}}\\begin{pmatrix}4\n1\n0end{pmatrix}, \\vec{\\text{AC}}\\begin{pmatrix}-4\n2\n4end{pmatrix}$ : ces vecteurs ne sont pas colinéaires, donc A, B et C ne sont pas alignés.\n\n$\\vec{\\text{CD}}\\begin{pmatrix}-2\n-1\n0end{pmatrix}$ : ces vecteurs ne sont pas colinéaires.\n\nIl reste donc la première affirmation que l'on peut démontrer :\n\nA, B, C et D sont coplanaires, c'est-à-dire si par exemple D appartient au plan (ABC) et dans ce cas si $\\vec{\\text{AD}} = x\\vec{\\text{AB}} + y\\vec{\\text{AC}}$, avec $x \\in \\mathbb{R}, y \\in \\mathbb{R}$ (car $\\vec{\\text{AB}}$ et $\\vec{\\text{AC}}$ ne sont pas des vecteurs colinéaires.\n\nAvec $\\vec{\\text{AD}}\\begin{pmatrix}-6\n1\n4end{pmatrix}$, l'égalité vectorielle précédente se traduit par le système :\n\n$\\left\\{\n\n-6&=&4x - 4y\n\n1&=&x + 2y\n\n4 &=& 4y\nend{array}\\right. \\iff \\left\\{\n\n-6&=&4x - 4\n\n1&=&x + 2\n\n1 &=& y\nend{array}\\right. \\iff\n\\left\\{\n\n-2&=&4x\n\n-1&=&x\n\n1 &=& y\nend{array}\\right. \\iff \\left\\{\n\n-\\frac12&=&x\n\n-1&=&x\n\n1 &=& y\nend{array}\\right.$\n\nCe système n'a pas de solution. Donc le point D n'appartient pas au pl"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-novembre-ex3",
    "title": "Métropole 2025 (Novembre) — Exercice 3",
    "year": 2025,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session Novembre 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-novembre-ex3-u1",
        "exerciseId": "generic-2025-metropole-novembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "4 points}\n\nOn considère les suites $(v_n)$ et $(w_n)$ définies pour tout entier naturel $n$\npar :\n\n\\[ \\left\\{\n\nv_0 &=& \\ln (4)\n\nv_{n+1} &=& \\ln \\left(- 1 +2e^{v_n}\\right)\nend{array}\\right. \\text{et} w_n = - 1 + e^{v_n}.\\]\n\nOn admet que la suite $(v_n)$ est bien définie et strictement positive.\n\n• Donner les valeurs exactes de $v_1$ et $w_0$.\n\n• \n \n\n \n• Une partie d'une feuille de calcul où figurent les indices et\nles termes des suites $(v_n)$ et $(w_n)$ est reproduite ci-contre.\n \nParmi les trois formules ci-dessous, choisir la formule qui,\nsaisie dans la cellule B3 puis recopiée vers le bas, permettra\nd'obtenir les valeurs de la suite $(v_n)$ dans la colonne B.\n\n \nFormule 1 &LN($-1 + 2$ * EXP(B2))\n \nFormule 2 &= LN($-1 + 2$ * EXP(B2))\n \nFormule 3 &= LN($-1 + 2$ * EXP(A2))\n \nend{tabular}\n \n• Conjecturer le sens de variation de la suite $(v_n)$.\n \n• À l'aide d'un raisonnement par récurrence, valider votre\nconjecture concernant le sens de variation de la suite $(v_n)$.\n end{enumerate}\nend{enumerate}\nend{minipage} \n\n{\\small\n \n &A &B &C\n \n1 &$n$&$v_n$ & $w_n$\n \n2 &0 &1,38629436 &3\n \n3 &1 &1,94591015 &6\n \n4 &2 &2,56494936 &12\n \n5 &3 &3,21887582 &24\n \n6 &4 &3,8918203 &48\n \n7 &5 &4,57471098 &96\n \n8 &6 &5,26269019 &192\n \n9 &7 &5,95324333 &384\n \n10 &8 &6,64509097 &768\n \n11 &9 &7,33758774 &1536\n \n12 &10 &8,03040956 &3072\n \n13 &11 &8,72339402 &6144\n \n14 &12 &9,41645983 &12288\n \n15 &13 &10,1095663 &24576\n \n16 &14 &10,8026932 &49152\n \n17 &15 &11,4958302 &98304\n \n18 &16 &12,1889723 &196608\n \n19 &17 &12,8821169 &393216\n \nend{tabular}}\nend{minipage}\n\n• \n \n\n \n• Démontrer que la suite $(w_n)$ est géométrique.\n \n• En déduire que pour tout entier naturel $n, v_n = \\ln \\left(1 + 3 \\times 2^n\\right)$.\n \n• Déterminer la limite de la suite $(v_n)$.\n end{enumerate}\n\n• Justifier que l'algorithme suivant écrit en langage Python renvoie un résultat quel que soit le choix de la valeur du nombre S.\n\n\\begin{ttfamily}\n\n \nfrom math import*\n\ndef seuil(S):\n\n V=ln(4)\n\n n=0\n\n while V < S :\n\n n=n+1\n\n V=ln(2*exp(V)-1)\n\n return(n)\n \nend{tabular}\nend{ttfamily}\nend{center}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "4 points}\n\nOn considère les suites $(v_n)$ et $(w_n)$ définies pour tout entier naturel $n$\npar :\n\\[ \\left\\{\n\nv_0 &=& \\ln (4)\n\nv_{n+1} &=& \\ln \\left(- 1 +2e^{v_n}\\right)\nend{array}\\right. \\text{et} w_n = (- 1 + e^{v_n}.\\]\n\nOn admet que la suite $(v_n)$ est bien définie et strictement positive.\n\n• $\\bullet $$v_1 = \\ln \\left(- 1 + 2e^{v_0}\\right) = \\ln \\left(- 1 + 2e^{\\ln 4}\\right) = \\ln (- 1 + 2 \\times 4) = \\ln (- 1 + 8) = \\ln 7$ (valeur approchée ligne 4 colonne 3)\n\n$\\bullet $$w_0 = - 1 + e^{v_0} = - 1 + e^{\\ln 4} = - + 4 = 3$ (valeur ligne 3 colonne 4)\n\n• \n \n\n \n• Il faut saisir la formule 2.\n \n• On peut penser que la suite $(v_n)$ est croissante\n \n• Démonstration par récurrence :\n\nemph{Initialisation} : on a $v_0 = \\ln 4$ et $v_1 = \\ln 7$ : la croissance de la fonction ln assure que $v_0 < v_1$.\n\nemph{Hérédité} : on suppose que pour $n \\in \\mathbb{N}, v_n < v_{n+1}$, alors :\n\n$e^{v_n} < e^{v_{n+1}}$ par croissance de la fonction exponentielle\n\n$2e^{v_n} < 2e^{v_{n+1}}$ la multiplication par $+ 2$ respecte l'ordre\n\n$- 1 + 2e^{v_n} < - 1 + 2e^{v_{n+1}}$ l'addition respecte l'ordre\n\n$\\ln \\left(- 1 + 2e^{v_n}\\right) < \\ln \\left(- 1 + 2e^{v_{n+1}}\\right)$ par croissance de la fonction logarithme népérien (on a supposé que la suite $(v_n)$ est bien définie donc que tous les nombres de la forme $- 1 + 2e^{v_n}$ sont supérieurs à zéro) ; soit finalement \n\n$v_{n+1} < v_{n+2}$ : l'inégalité est vraie au rang $n + 1$.\n\nConclusion : l'inégalité est vraie au rang 0 et si elle est vraie au rang $n \\in \\mathbb{N}$ elle l'est aussi au rang suivant : d'après le principe de récurrence :\n\n quel que soit $n \\in \\mathbb{N}, v_n < v_{n+1}$ end{center}\n\nLa suite $(v_n)$ est croissante.\n end{enumerate}\n\n• \n \n\n \n• Quel que soit $n \\in \\mathbb{N}$, $w_n = - 1 + e^{v_n}$, donc \n \n$w_{n+1} = - 1 + e^{v_{n+1}} = - 1 + e^{\\ln \\left(- 1 + 2e^{v_n}\\right)} = - 1 - 1 + 2e^{v_n} = -2 + 2e^{v_n} = 2\\left(- 1 + e^{v_n}\\right)$ : finalement \n\nQuel que soit $n \\in \\mathbb{N}$, $w_{n+1} = 2w_n$ : cette égalité montre que la suite $w_n$ est géométrique de raison 2 avec pour premier terme $w_0 = 3$.\n \n• On sait qu'alors le terme général $w_n$ est égal à :\n \n \n $w_n = 3 \\times 2^n$ end{center}\n \nOr par définition $w_n = - 1 + e^{v_n} = 3 \\times 2^n \\iff e^{v_n} = 1 + 3 \\times 2^n$.\n\nPar croissance de la fonction logarithme népérien : $v_n = \\ln \\left( 1 + 3 \\times 2^n\\right)$ pour tout entier naturel.\n\n• On sait que $\\lim_{n \\to + \\infty} 2^n = + \\infty$, donc $\\lim_{n \\to + \\infty} 3 \\times 2^n = + \\infty$, puis $\\lim_{n \\to + \\infty} 1 + 3 \\times 2^n = + \\infty$ et enfin $\\lim_{n \\to + \\infty"
      },
      {
        "id": "generic-2025-metropole-novembre-ex3-u-python",
        "exerciseId": "generic-2025-metropole-novembre-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "end{enumerate}\n\n• Justifier que l'algorithme suivant écrit en langage Python renvoie un résultat quel que soit le choix de la valeur du nombre S.\n\n\\begin{ttfamily}\n\n \nfrom math import*\n\ndef seuil(S):\n\n V=ln(4)\n\n n=0\n\n while V < S :",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "4 points}\n\nOn considère les suites $(v_n)$ et $(w_n)$ définies pour tout entier naturel $n$\npar :\n\\[ \\left\\{\n\nv_0 &=& \\ln (4)\n\nv_{n+1} &=& \\ln \\left(- 1 +2e^{v_n}\\right)\nend{array}\\right. \\text{et} w_n = (- 1 + e^{v_n}.\\]\n\nOn admet que la suite $(v_n)$ est bien définie et strictement positive."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-novembre-ex4",
    "title": "Métropole 2025 (Novembre) — Exercice 4",
    "year": 2025,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session Novembre 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-novembre-ex4-u1",
        "exerciseId": "generic-2025-metropole-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "6 points}\n\n**Partie A : dénombrement**\n\nOn considère l'ensemble des nombres entiers relatifs **non nuls** compris entre $- 30$ et $30$ ; cet ensemble peut s'écrire ainsi : \\{$- 30 ; - 29 ; - 28 ; ... - 1 ; 1 ; ... ; 28 ; 29 ; 30$\\}. Il comporte 60 éléments.\n\nOn choisit dans cet ensemble successivement et sans remise un entier relatif $a$ puis un entier relatif $c$.\n\n• Combien de couples $(a ; c)$ différents peut-on ainsi obtenir ?\nend{enumerate}\n\nOn considère l'évènement $M$ : « l'équation $ax^2 + 2x + c = 0$ possède deux solutions réelles distinctes », où $a$ et $c$ sont les entiers relatifs précédemment choisis.\n\n• Montrer que l'évènement $M$ a lieu si et seulement si $ac < 1$.\n\n• Expliquer pourquoi l'évènement contraire $\\overline{M}$ comporte 1740 issues.\n\n• Quelle est la probabilité de l'évènement $M$ ? On arrondira le résultat à $10^{-2}$.\nend{enumerate}\n\n**Partie B : équation différentielle**\n\nOn considère l'équation différentielle \n\n$(E) : y' + 10y = \\left(30x^2 + 22x - 8\\right)e^{-5x+1}$ avec $x \\in \\mathbb{R}$end{center}\n\noù $y$ est une fonction définie et dérivable sur $\\mathbb{R}$.\n\n• Résoudre sur $\\mathbb{R}$ l'équation différentielle : $y' + 10y = 0$.\n\n• Soit la fonction $f$ définie sur $\\mathbb{R}$ par \n\n\\[f(x) = (6x^2 + 2x - 2)e^{-5x+ 1}.\\]\n\nOn admet que $f$ est dérivable sur $\\mathbb{R}$ et on note $f'$ la fonction dérivée de la fonction $f$.\n\nJustifier que $f$ est une solution particulière de $(E)$.\n\n• Donner l'expression de toutes les solutions de $(E)$.\nend{enumerate}\n\n**Partie C : étude de fonction**\n\nOn propose d'étudier dans cette partie la fonction $f$ rencontrée à la partie B question 2. \n\nOn rappelle que, pour tout réel $x , f(x) = \\left(6x^2 + 2x - 2\\right)e^{-5x+ 1}$.\n\nOn note $f'$ la fonction dérivée de la fonction $f$. On appelle $\\mathcal{C}_f$ la courbe représentative de $f$ dans un repère du plan.\n\n• On admet que $\\lim_{x \\to + \\infty} f(x) = 0$.\n\nDéterminer la limite de la fonction $f$ en $- \\infty$\n\n• En utilisant la partie A, montrer que $\\mathcal{C}_f$ coupe l'axe des abscisses en deux points (les coordonnées de ces points ne sont pas attendues).\n\n• En utilisant les parties A et B, montrer que $\\mathcal{C}_f$ possède deux tangentes horizontales.\n\n• Dresser le tableau de variation complet de la fonction $f$.\n\n• Déterminer en justifiant le nombre de solution(s) de l'équation $f(x)= 1$.\n\n• Pour tout réel $m$ strictement supé",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_denombrement",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\n**Partie A : dénombrement**\n\nOn considère l'ensemble des nombres entiers relatifs **non nuls** compris entre $- 30$ et $30$ ; cet ensemble peut s'écrire ainsi : \\{$- 30 ; - 29 ; - 28 ; ... - 1 ; 1 ; ... ; 28 ; 29 ; 30$\\}. Il comporte 60 éléments.\n\nOn choisit dans cet ensemble successivement et sans remise un entier relatif $a$ puis un entier relatif $c$.\n\n• \nOn peut choisir comme premier terme du couple entre 60 entiers ; comme il n'y a pas de remise (???) et que $(a ; b) \\ne (b ; a)$, le deuxième terme peut être choisi entre 59 entiers.\n\nOn peut donc obtenir $60 \\times 59 = 3540$ couples différents.\nend{enumerate}\n\n• \nL'équation a deux racines si le déterminant est supérieur à zéro, donc si :\n\n$\\Delta = 4 - 4ac > \\iff (4(1 - ac) > \\iff 1 - ac > 0 \\iff ac < 1$.\n\n• \nIl faut donc trouver le nombre de couples vérifiant $ac \\geqslant 1$, mais en fait $ac > 1$ puisque l'on ne peut avoir $(-1 ; -1)$ ni (1 ; 1).\n\nSi l'on choisit en premier un entier négatif (30 choix) le second terme sera choisi dans les 29 entiers négatifs restant, soit $30 \\times 29 = 870$ couples ;\n\nMême chose si les deux termes choisis sont positifs, soit 870 couples.\n\nL'évènement $\\overline{M}$ sera réalisé pour $870 + 870 = 1740$ couples.\n\n• \nD'après le résultat précédent l'évènement $M$ sera réalisé pour $3540 - 1740 = 1800$ couples.\n\nDonc $p(M) = \\frac{1800}{3540} = \\frac{30}{59} \\approx 0,5084$ soit 0,508 au millième près.\nend{enumerate}\n\n**Partie B : équation différentielle**\n\nOn considère l'équation différentielle \n\n$(E) : y' + 10y = \\left(30x^2 + 22x - 8\\right)e^{-5x+1}$ avec $x \\in \\mathbb{R}$end{center}\n\noù $y$ est une fonction définie et dérivable sur $\\mathbb{R}$.\n\n• \nL'équation différentielle est équivalente à l'équation $y' = - 10y$.\n\nOn sait que les solutions de cette équation sont les fonctions définies par \n\n$x \\longmapsto f(x) = Ce^{-10x}, \\text{avec} C \\in \\mathbb{R}$.\n\n• \n\n\\[f(x) = \\left(6x^2 + 2x - 2\\right)e^{-5x+ 1}.\\]\n\nÉtant admis que $f$ est dérivable sur $\\mathbb{R}$, on calcule :\n\n$f'(x) = (12x + 2)e^{-5x+ 1} + (- 5)\\left(6x^2 + 2x - 2\\right)e^{-5x+ 1} = e^{-5x+ 1}\\left[12x + 2 - 30x^2- 10x + 10\\right)] = e^{-5x+ 1}\\left(-30x^2 + 2x + 12\\right)$.\n\nAlors $f'(x) + f(x) = e^{-5x+ 1}\\left(-30x^2 + 2x + 12\\right) + 10\\left(6x^2 + 2x - 2\\right)e^{-5x+ 1} =$\n\n$ e^{-5x+ 1}\\left(-30x^2 + 2x + 12 + 60x^2 + 20x - 20\\right) = e^{-5x+ 1}\\left(30x^2 + 22x - 8\\right)$.\n\nOn a donc bien démontré que $f$ est une solution de l'équation différentielle $(E)$.\n\n• \nLes résultats précédents permettent d'énoncer que toutes les solutions de $(E)$ sont la somme de $f$ et des solut"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-j1-ex1",
    "title": "Amérique du Nord 2025 (J1) — Exercice 1",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J1 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-j1-ex1-u1",
        "exerciseId": "generic-2025-amerique-du-nord-j1-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 6 points}\n\nPour accéder au réseau privé d'une entreprise depuis l'extérieur, les connexions des employés transitent aléatoirement via trois serveurs distants différents, notés A, B et C. Ces serveurs ont des caractéristiques techniques différentes et les connexions se répartissent de la manière suivante :\n\n• 25 \\% des connexions transitent via le serveur A;\n\n• 15 \\% des connexions transitent via le serveur B;\n\n• le reste des connexions s'effectue via le serveur C.\nend{itemize}\n\nLes connexions à distance sont parfois instables et, lors du fonctionnement normal des serveurs, les utilisateurs peuvent subir des déconnexions pour différentes raisons (saturation des serveurs, débit internet insuffisant, attaques malveillantes, mises à jour de logiciels, etc.).\n\nOn dira qu'une connexion est stable si l'utilisateur ne subit pas de déconnexion après son identification aux serveurs. L'équipe de maintenance informatique a observé statistiquement que, dans le cadre d'un fonctionnement habituel des serveurs :\n\n• 90 \\% des connexions via le serveur A sont stables;\n\n• 80 \\% des connexions via le serveur B sont stables;\n\n• 85 \\% des connexions via le serveur C sont stables.\nend{itemize}\n\nLes parties **A** et **B** sont indépendantes l'une de l'autre et peuvent être traitées séparément.\n\n**Partie A**\n\nOn s'intéresse au hasard à l'état d'une connexion effectuée par un employé de l'entreprise. On considère les évènements suivants :\n\n• $A$ : « La connexion s'est effectuée via le serveur A »;\n\n• $B$ : « La connexion s'est effectuée via le serveur B »;\n\n• $C$ : « La connexion s'est effectuée via le serveur C »;\n\n• $S$ : « La connexion est stable ».\nend{itemize}\n\nOn note $\\overline{S}$ l'évènement contraire de l'évènement $S$.\n\n• Recopier et compléter l'arbre pondéré ci-dessous modélisant la situation de l'énoncé.\n\n \n\n \n [Figure] \nend{center}\n \n\n \n\n• Démontrer que la probabilité que la connexion soit stable et passe par le serveur B est égale à $0,12$.\n\n• Calculer la probabilité $P\\left(C \\cap \\overline{S}\\right)$ et interpréter le résultat dans le contexte de l'exercice.\n\n• Démontrer que la probabilité de l'évènement $S$ est $P(S) = 0,855$.\n\n• On suppose désormais que la connexion est stable.\n\nCalculer la probabilité que la connexion ait eu lieu depuis le serveur B.\n\nemph{On donnera la valeur arrondie au millième}.\nend{enumerate}\n\n**Partie B**\n\nD'après la **partie A**, la pro",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\n**Partie A**\n\n \n\n \n\n \n• Puisqu'on s'intéresse à une connexion au hasard, on est en situation d'équiprobabilité, et les proportions annoncées dans l'énoncé sont assimilables à des probabilités.\n\nCela donne l'arbre pondéré ci-dessous :\n\n \n \n\n \n [Figure] \nend{center}\n\n-\n\n• La probabilité que la connexion soit stable et passe par le serveur B est $P(S \\cap B)$.\n\n$P(S \\cap B) = P(B) \\times P_B(S) = 0,15 \\times 0,8 = 0,12$.\n\n• De même :\n\n$P\\left(C \\cap \\overline{S}\\right) = P(C) \\times P_C\\left(\\overline{S}\\right) = 0,6 \\times 0,15 = 0,09$.\n\nCela signifie que 9 \\% des connexions à distance de l'entreprise sont des connexions transitant via le serveur C et qui sont instables.\n\n• Les évènements $A$, $B$ et $C$ forment une partition de l'univers, donc, d'après la formule des probabilités totales, on a :\n\n$\n\nP(S) &= P(A) \\times P_A(S)+ P(B) \\times P_B(S) + P(C) \\times P_C(S)\n\n&= 0,25 \\times 0,9 + 0,15 \\times 0,8 + 0,6 \\times 0,85 \n\n&= 0,225 + 0,12 + 0,51\n\n&= 0,855\nend{aligned}$\n\nLa probabilité de l'évènement $S$ est donc bien $P(S)=0,855$.\n\n• La probabilité demandée est $P_S(B)$.\nPar définition, on a :\n\n$P_S(B) = \\frac{P(S\\cap B)}{P(S)} = \\frac{0,12}{0,855} = \\frac{8}{57}\\approx 0,1403$.\n\nLa probabilité que la connexion ait transité par le serveur B, sachant qu'elle est stable est d'environ 0,140, au millième près.\nend{enumerate}\n\n**Partie B**\n\n• \n \n\n \n• Les éléments suivants ne sont pas nécessaires, puisqu'on admet que $X$ suit une loi binomiale :\n\n• Chaque connexion est vue comme une expérience aléatoire à deux issues : le succès « la connexion est instable », de probabilité $p$\n\n$p = P\\left(\\overline{S}\\right) = 1-0,855 = 0,145$;\n\n• cette épreuve est répétée $n = 50$ fois, de façon supposée identique et indépendante, puisque la constitution de l'échantillon est réputée assimilable à un tirage avec remise;\n\n• $X$ est la variable aléatoire qui compte le nombre de succès, c'est-à-dire le nombre de connexions instables, sur ces 50 répétitions.\nend{itemize}\n\nDonc $X$ suit la loi binomiale de paramètres $n = 50$ et $p = 0,145$.\n\n \n• La probabilité qu'au plus huit connexions soient instables est $P(X \\leqslant 8)$.\n\nAvec la calculatrice, on a : $P(X \\leqslant 8) \\approx 0,7044$,\ndonc la probabilité qu'au plus huit connexions soient instables est $0,704$ arrondie au millième.\n end{enumerate}\n\n• \n \n\n \n• Puisque $X_n$ suit la loi binomiale de paramètres $n=50$ et $p = 0,145$, pour tout entier naturel $k$ inférieur ou égal à $n$, on aura :\n\n$P(X_n = k) = \\binom{n}{k} \\times 0,145^k \\times 0,855^{n-k}$.\n\nL'évènement « au moins une connexion de cet échantillo"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-j1-ex3",
    "title": "Amérique du Nord 2025 (J1) — Exercice 3",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session J1 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-j1-ex3-u1",
        "exerciseId": "generic-2025-amerique-du-nord-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 4 points}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.}\n\nL'espace est rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère la droite $(d)$ dont une représentation paramétrique est :\n\n\\[\\left\\{\n\nx&=&\\phantom{-}3 - 2 t \n\ny&=&-1 \n\nz&=&\\phantom{-}2 - 6 t\nend{array} , \\text{ où } t \\in \\mathbb{R}\\right.\\]\n\nOn considère également les points suivants :\n\n• A$(3 ; -3 ; -2)$\n\n• B$(5 ; -4 ; -1)$\n\n• C le point de la droite $(d)$ d'abscisse 2\n\n• H le projeté orthogonal du point B sur le plan $\\mathcal{P}$ d'équation $x + 3z -7 = 0$\nend{itemize}\n\n**Affirmation 1**\n\nLa droite $(d)$ et l'axe des ordonnées sont deux droites non coplanaires.\n\n**Affirmation 2**\n\nLe plan passant par $A$ et orthogonal à la droite $(d)$ a pour équation cartésienne :\n\n\\[x + 3z + 3= 0\\]\n\n**Affirmation 3**\n\nUne mesure, exprimée en radian, de l'angle géométrique $\\widehat{\\mathrm{BAC}}$ est $\\frac{\\pi}{6}$.\n\n**Affirmation 4**\n\nLa distance BH est égale à $\\frac{\\sqrt{10}}{2}$.\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 4 points}\n\n**Affirmation 1 : Vraie**\n\n$(d)$ est dirigée par le vecteur $\\vec{u}\\begin{pmatrix}-2\n0\n-6end{pmatrix}$ et l'axe des ordonnées par $\\vec{\\jmath}$ de coordonnées $\\begin{pmatrix} 0\n1\n0end{pmatrix}$.\n\nLes deux droites ont des vecteurs directeurs non colinéaires (ils sont même orthogonaux) donc les droites ne sont ni parallèles, ni confondues.\n\nL'axe des ordonnées passe par l'origine du repère, de coordonnées $(0 ; 0 ; 0)$ et est dirigé par $\\vec{\\jmath}$ donc une représentation paramétrique de l'axe des ordonnées est :\n\\[\\left\\{\n\nx&=&0 \n\ny&=&0 + s \n\nz&=&0\nend{array} , \\text{ où } s \\in \\mathbb{R}\\right.\\]\n\n$(d)$ et l'axe des ordonnées seront donc coplanaires si et seulement si ces deux droites sont sécantes, c'est-à-dire si et seulement si le système suivant a une solution :\n\n$\n\n\\left\\{\n\n3-2t&=&0 \n\n-1&=&s\n\n2-6t&=&0\nend{array}\\right.\n &\\iff\n\\left\\{\n\n2t&=&3 \n\n6t&=&2\nend{array}\\right.\n &\\iff\n\\left\\{\n\nt&=&1,5 \n\ns&=&-1\n\nt&=&\\frac{1}{3}\nend{array}\\right.\nend{aligned}$\n\nLe système n'admet pas de solution, donc les droites n'ont pas de point commun.\n\nLes droites ne sont ni parallèles, ni confondues, ni sécantes, par élimination, elles sont donc non coplanaires.\n\n**Affirmation 2 : Vraie**\n\nSoit $\\mathcal{Q}$ plan passant par A et orthogonal à la droite $(d)$.\n\n$(d)$ est dirigée par le vecteur $\\vec{u}\\begin{pmatrix}-2\n0\n-6end{pmatrix}$\n\n$\\vec{u}\\begin{pmatrix}-2\n0\n-6end{pmatrix}$ est donc un vecteur normal au plan $\\mathcal{Q}$ et donc aussi $\\vec{n} \\begin{pmatrix} 1\n0\n3 end{pmatrix}$ car $\\vec{u}$ et $\\vec{n}$ sont colinéaires et non nuls.\n\nLe plan $\\mathcal{Q}$ admet donc une équation de la forme $x+ 0y + 3z + d = 0$ avec $d \\in \\mathbb{R}$. \n\nDe plus, le point A appartient au plan $\\mathcal{Q}$ donc $x_{\\mathrm{A}}+3z_{\\mathrm{A}}+d=0$ soit $3 +3\\times (-2) +d=0$.\n\nOn a donc $d = -3 + 6 = 3$.\n\nUne équation cartésienne du plan passant par A et orthogonal à la droite $(d)$ est donc : $x+3 z+3=0$.\n\n**Affirmation 3 : Fausse**\n\nAfin de déterminer l'angle $\\widehat{\\mathrm{BAC}}$ nous allons déterminer le produit scalaire $\\vec {\\mathrm{AB}} \\cdot \\vec {\\mathrm{AC}}$\n\nDéterminons tout d'abord les coordonnées du point C :\n\nC est un point de $(d)$, il existe donc un réel $t$ tel que : $\\left\\{\n\nx_{\\mathrm{C}}=3-2t \n\ny_{\\mathrm{C}}=-1 \n\nz_{\\mathrm{C}}=2-6t\nend{array} \\right.$\n\nOr C est le point d'abscisse 2, on a donc $x_{\\mathrm{C}}=2$ d'où $\n 3-2t=2 & \\iff 1= 2t \n & \\iff t=\\frac12end{aligned}$.\n\nOn a donc $z_{\\mathrm{C}}=2- 6\\times \\frac{1}{2}= 2-3=-1$\n\nLes coordonnées du point C sont donc $(2 ; -1 ; -1)$.\n\nOn peut donc calculer les coordonnées des vect"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-secours-ex1",
    "title": "Amérique du Nord 2025 (Secours) — Exercice 1",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "Secours",
    "exerciseNumber": 1,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Secours 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session Secours 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-secours-ex1-u1",
        "exerciseId": "generic-2025-amerique-du-nord-secours-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par \n\n\\[f(x)=x e^{-x}+2 x-1.\\]\n\nOn admet que la fonction $f$ est deux fois dérivable sur $\\mathbb{R}$.\n\nOn appelle $\\mathcal{C}_{f}$ sa courbe représentative dans un repère orthogonal du plan.\n\n On note $f'$ la fonction dérivée de la fonction $f$ et $f''$ la fonction dérivée seconde de $f$, c'est-à-dire la fonction dérivée de la fonction $f'$.\n\n**Partie A: Étude de la fonction $\\boldsymbol{f}$**\n\n• Déterminer les limites de la fonction $f$ en $-\\infty$ et en $+\\infty$.\n\n• Pour tout réel $x$, calculer $f'(x)$.\n\n• Montrer que pour tout réel $x$ :\n\n\\[f''(x)= (x-2) e^{-x}\\]\n\n• Étudier la convexité de la fonction $f$.\n\n• Étudier les variations de la fonction $f'$ sur $\\mathbb{R}$, puis dresser son tableau de variations en y faisant apparaître la valeur exacte de l'extremum.\n\nLes limites de la fonction $f'$ aux bornes de l'intervalle de définition ne sont pas attendues.\n\n• En déduire le signe de la fonction $f'$ sur $\\mathbb{R}$, puis justifier que la fonction $f$ est strictement croissante sur $\\mathbb{R}$.\n\n• Justifier qu'il existe un unique réel $\\alpha$ tel que $f(\\alpha)=0$.\n\nDonner un encadrement de $\\alpha$, au centième près.\n\n• On considère la droite $\\Delta$ d'équation $y=2 x-1$.\n\nÉtudier la position relative de la courbe $\\mathcal{C}_{f}$ par rapport à la droite $\\Delta$.\nend{enumerate}\n\n**Partie B : Calcul d'aire**\n\n Soit $n$ un entier naturel non nul. On considère l'aire du domaine $D_{n}$ délimité par la courbe $\\mathcal{C}_{f}$, la droite $\\Delta$ et les droites d'équations respectives $x=1$ et $x=n$. On note\n \\[ I_{n}=\\int_{1}^{n} x e^{-x} \\mathrm{ d} x \\]\n\n \n\n \n• À l'aide d'une intégration par parties, exprimer $I_{n}$ en fonction de $n$.\n \n• \n\n \n• Justifier que l'aire du domaine $D_{n}$ est $I_{n}$.\n\n \n• Calculer la limite de l'aire du domaine $D_{n}$ quand $n$ tend vers $+\\infty$.\n end{enumerate}\n end{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_ipp",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A : Étude de la fonction $\\boldsymbol{f}$**\n\n• \n\n• Déterminons la limite quand $x$ tend vers $-\\infty$:\n\n$\\forall x \\in \\mathbb{R}$, $f(x) = x\\big(e^{-x} + 2\\big) - 1$.\n\nAvec $y = -x$, par composition, on a : $\\lim\\limits_{x \\to -\\infty} e^{-x}= \\lim\\limits_{y \\to +\\infty} e^{y} = +\\infty$.\n\nDonc, par limite de la somme : $\\lim\\limits_{x \\to -\\infty} e^{-x} + 2 = +\\infty$.\n\nPar limite du produit, il vient : $\\lim\\limits_{x \\to -\\infty} x\\big(e^{x} + 2\\big) = -\\infty$.\n\nEnfin, par limite de la somme : $\\lim\\limits_{x \\to -\\infty} f(x) = \\lim\\limits_{x \\to -\\infty} x\\big(e^{-x} + 2\\big) - 1 = -\\infty$.\n\n• Déterminons la limite quand $x$ tend vers $+\\infty$:\n\nD'après la propriété des croissances comparées : $ \\lim\\limits_{x \\to +\\infty} \\frac{e^{x}}{x} = +\\infty$.\n\nPar limite de l'inverse : $\\lim\\limits_{x \\to +\\infty} \\frac{x}{e^{x}} = 0$ donc $\\lim\\limits_{x \\to +\\infty} xe^{-x} = 0$.\n\nPar ailleurs, 2 étant positif : $\\lim\\limits_{x \\to +\\infty}2x-1 = +\\infty$.\n\nPar limite de la somme on en déduit : $\\lim\\limits_{x \\to +\\infty} f(x) = \\lim\\limits_{x \\to +\\infty} xe^{-x} + 2 x-1 = +\\infty$.\nend{itemize}\n\n• On a admis que la fonction est dérivable sur $\\mathbb{R}$. $f$ est la somme d'une fonction affine et d'un produit de deux fonctions dérivables sur $\\mathbb{R}$.\n\nPour tout réel $x$, on a :\n\n$f'(x) = 1 \\times e^{-x} + x \\times \\big(-e^{-x}\\big) + 2 = (1 - x)e^{-x} + 2$.\n\n• On a admis que $f'$ est dérivable :\n\nPour tout réel $x$, on a :\n\n$f''(x)=-1 \\times e^{-x} + (1-x) \\times \\big(- e^{-x}\\big) + 0 = \\big(-1 - (1-x)\\big)e^{-x} = (x - 2)e^{-x}$.\n\nOn arrive bien à l'expression annoncée.\n\n• La fonction exponentielle est à valeurs strictement positives sur $\\mathbb{R}$, donc $f''(x)$ est du signe de $(x - 2)$.\n\n• Sur l'intervalle $]-\\infty ; 2]$, $(x - 2) \\leqslant 0$, donc $f''$ est à valeurs négatives et donc $f$ est **concave** sur $]-\\infty ; 2]$.\n\n• Sur l'intervalle $[2 ; +\\infty[$, $(x - 2) \\geqslant 0$, donc $f''$ est à valeurs positives et donc $f$ est **convexe** sur $[2 ; +\\infty[$.\nend{itemize}\n\n• \n\n• Sur l'intervalle $]-\\infty ; 2]$, $f$ est concave, donc $f'$ est décroissante.\n\n• Sur l'intervalle $[2 ; +\\infty[$, $f$ est convexe, donc $f'$ est croissante.\nend{itemize}\n\n$f'$ atteindra donc un minimum pour $x = 2$. On a :\n\n$f'(2) = (1 - 2)e^{-2} + 2 = 2 - e^{-2}$\n\nOn peut donc établir le tableau de variations (sans limites, car non attendues ici) de $f'$.\n\n [Figure] \n\n \n• Comme on a $-2< 0$, on en déduit, par croissance de la fonction exponentielle : $e^{-2} \\leqslant e^{0}$.\n\n$\n\ne^{-2} \\leqslant e^{0}\n&\\implies e^{-2} \\leqs"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-secours-ex2",
    "title": "Amérique du Nord 2025 (Secours) — Exercice 2",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "Secours",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Secours 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session Secours 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-secours-ex2-u1",
        "exerciseId": "generic-2025-amerique-du-nord-secours-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nPour chacune des affirmations suivantes, préciser si elle est vraie ou fausse puis justifier la réponse donnée. Toute réponse non argumentée ne sera pas prise en compte.\n\n(O; \\vec{i}, \\vec{j}, \\vec{k}){} est un repère de l'espace.\n\nOn considère la droite D qui a pour représentation paramétrique $\\left\\{\nx&=&\\phantom{-}3 - \\phantom{3}t \n y&=&-2 + 3t \n z&=&\\phantom{-}1 + 4tend{array}, t \\in \\mathbb{R}\\right.$ et le plan $P$ qui a pour équation cartésienne : $2x -3y + z - 6 = 0$.\n\n• **Affirmation :** \nLa droite $\\mathrm{D}'$, qui a pour représentation paramétrique \n\n$\\left\\{\nx=2+2 t \n y=4-6 t \n z=9-8 tend{array}, t \\in \\mathbb{R}\\right.$, est parallèle à la droite D.\n\n• On admet que les points A$(-2 ; 3 ; 1)$, B$(1 ; 3 ; -4)$ et C$(6 ; 3 ; 9)$ ne sont pas alignés.\n\n**Affirmation :** La droite D est orthogonale au plan défini par les trois points A, B et C.\n\n• **Affirmation :** La droite D est sécante avec la droite $\\Delta$ qui a pour représentation paramétrique : $\\left\\{\nx&=&-4+2 t' \n y&=&\\phantom{-}1-3 t' \n z&=&\\phantom{-}2+\\phantom{2}t'end{array} t' \\in \\mathbb{R}\\right.$\n\n• **Affirmation :** Le point F$(-3 ; -3 ; 3)$ est le projeté orthogonal du point E$(-5 ; 0 ; 2)$ sur le plan $P$.\n\n• **Affirmation :** Il existe exactement une valeur du paramètre réel $a$ telle que le plan $P'$ d'équation $-3x + y - a^{2} z+3=0$ soit parallèle à la droite D.\nend{enumerate}\n\n**Note du rédacteur** « pour certaines questions, il est indispensable que le repère soit orthonormé. »\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• **Affirmation : Vraie**\n\nPar simple lecture des systèmes de représentation paramétrique, on peut dire que D est dirigée par $\\vec{u}\\begin{pmatrix}-1\n3\n4end{pmatrix}$ et D$'$ par $\\vec{u'}\\begin{pmatrix} 2\n-6\n-8 end{pmatrix}$.\n\nOn remarque que : $\\vec{u'} = -2\\vec{u}$ donc les vecteurs directeurs sont colinéaires, et donc les deux droites sont parallèles entre elles.\n\n• **Affirmation : Fausse**\n\nDe façon générale, si A, B et C définissent un plan, alors D sera orthogonale au plan (ABC) si et seulement si son vecteur directeur $\\vec{u}$ est orthogonal à deux vecteurs non colinéaires du plan, classiquement $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$.\n\nLa **méthode classique** serait donc de déterminer les coordonnées de ces vecteurs, et d'en faire le produit scalaires avec $\\vec{u}$.\n\nCela donne : $\\vec{\\mathrm{AB}} \\begin{pmatrix}1 - (-2)\n3 - 3\n-4 - 1end{pmatrix}$ donc $\\vec{\\mathrm{AB}} \\begin{pmatrix}3\n0\n-5end{pmatrix}$.\n\nOn a (avec les coordonnées de $\\vec{u}$ déterminées à la question **1.**) le produit scalaire qui se calcule au moyen des coordonnées (on suppose que le repère est orthonormé).\n\n$\\vec{\\mathrm{AB}}\\cdot\\vec{u} = 3\\times (-1) + 0 \\times 3 + (-5) \\times 4 = -23 \\neq 0$.\n\nComme ce produit scalaire n'est pas nul, pas besoin de calculer le second : on peut affirmer que D n'est pas orthogonale à (ABC), car elle n'est pas orthogonale à (AB) qui est une droite du plan (ABC).\n\nIci, on peut cependant adopter une **méthode différente** : on repère que les trois points A, B et C partagent la même ordonnée : 3, et sont réputés non alignés, donc le plan ABC est le plan d'équation $y = 3$, et un vecteur normal à (ABC) est le vecteur $\\vec{j}$. Comme $\\vec{j}$ est clairement non colinéaire à $\\vec{u}$, alors on peut en déduire que D n'est pas orthogonale à (ABC).\n\n• **Affirmation : Fausse**\n\nD est dirigée par $\\vec{u}\\begin{pmatrix}-1\n3\n4end{pmatrix}$ et $\\Delta$ est dirigée par $\\vec{u''} \\begin{pmatrix}2\n-3\n1end{pmatrix}$, qui est clairement non colinéaire à $\\vec{u}$: les droites ne sont donc pas parallèles. Elles peuvent être soit sécantes, soit non coplanaires.\n\nPour trancher, cherchons s'il existe un couple de paramètres $(t ; t')$ tel que le point de paramètre $t$ sur D serait confondu avec le point de paramètre $t'$ sur $\\Delta$, autrement dit : s'il existe un point commun aux deux droites.\n\nOn résout le système :\n\n$\n\n3-t = -4+2t'\n\n-2+3t = 1 - 3t'\n\n1+4t = 2+t'\nend{cases} &\\iff\n\n-t = -7+2t'\n\n-3+3t+3t' = 0\n\n-1+4t-t' = 0\nend{cases}\nend{aligned}$\n\n$\n\nt = 7-2t'\n\n-3+3(7-2t')+3t' = 0\n\n-1+4(7-2t')-t' = 0\nend{cases}\n &\\iff\n\nt = 7-2t'\n\n-3"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-secours-ex3",
    "title": "Amérique du Nord 2025 (Secours) — Exercice 3",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "Secours",
    "exerciseNumber": 3,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Secours 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session Secours 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-secours-ex3-u1",
        "exerciseId": "generic-2025-amerique-du-nord-secours-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nDans cet exercice, les réponses seront arrondies à $10^{-4}$ près.\n\nDurant la saison hivernale, la circulation d'un virus a entraîné la contamination de $2 \\%$ de la population d'un pays. Dans ce pays, $90 \\%$ de la population a été vaccinée contre ce virus.\n\nOn constate que $62 \\%$ des personnes contaminées avaient été vaccinées.\n\nOn interroge au hasard une personne, et on note les évènements suivants :\n\n\\begin{description}\n\n• [ ] $C$ : « la personne a été contaminée »\n\n• [ ] $V$ : « la personne a été vaccinée ».\nend{description}\n\nLes évènements contraires des évènements $C$ et $V$ sont notés respectivement $\\overline{C}$ et $\\overline{V}$.\n\n• À partir de l'énoncé, donner, sans calcul, les probabilités $P(C)$, $P(V)$ et \nla probabilité conditionnelle $P_C(V)$.\n\n• \n \n\n \n• Calculer $P(C \\cap V)$.\n \n• En déduire $P\\left(\\overline{C} \\cap V\\right)$.\n end{enumerate}\n\n• Recopier l'arbre des probabilités ci-dessous et le compléter.\n\n [Figure] \nend{center}\n\n• Calculer $P_V(C)$ et interpréter le résultat dans le contexte de l'exercice.\n\n• Déterminer si les affirmations suivantes sont vraies ou fausses en justifiant votre réponse.\n \n\n \n• « Parmi les personnes non contaminées, il y a dix fois plus de personnes vaccinées que de personnes non vaccinées. »\n\n \n• « Plus de 98 \\% de la population vaccinée n'a pas été contaminée. »\n end{enumerate}\n\n• On s'intéresse à un échantillon de $20$ personnes choisies au hasard dans la population.\n\nLa population du pays est assez importante pour qu'on puisse assimiler ce choix à des tirages successifs avec remise.\n\nOn note $X$ la variable aléatoire qui à chaque tirage associe le nombre de personnes contaminées.\n\nemph{On rappelle que, pour une personne choisie au hasard, la probabilité d'être contaminée est} $p = 0,02$.\n \n\n \n• Quelle est la loi suivie par la variable aléatoire $X$ ? Justifier et donner ses paramètres.\n \n• Calculer, en rappelant la formule, la probabilité que 4 personnes exactement soient contaminées dans ce groupe de 20 personnes.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• Ici, on interroge une personne au hasard, donc toutes les personnes qui constituent la population du pays ont la même probabilité d'être choisis : c'est une situation d'équiprobabilité et donc les proportions sont assimilables à des probabilités.\n\nOn a donc :\n\n• $P(C) = 0,02$, car 2 \\% de la population du pays a été contaminée;\n\n• $P(V) = 0,9$, car 90 \\% de la population a été vaccinée;\n\n• $P_C(V) = 0,62$, car 62 \\% des personnes contaminées ont été vaccinées.\nend{itemize}\n\n• \n \n\n \n• On a : $P(C \\cap V) = P(C) \\times P_C(V) = 0,02 \\times 0,62 = 0,0124$.\n \n• Les évènements $C$ et $\\overline{C}$ partitionnent l'univers, donc, d'après la formule des probabilités totales :\n\n$P(V) = P(C \\cap V) + P\\big( \\overline{C}\\cap V\\big) \\iff P\\big( \\overline{C} \\cap V\\big) = P(V) -\n P(C \\cap V)$\n\nOn a donc : $P\\big( \\overline{C} \\cap V\\big) = P(V) - P(C \\cap V) = 0,9 - 0,0124 = 0,8876$\n end{enumerate}\n\n• Pour compléter l'arbre de probabilité, il nous faut $P_{\\overline{C}}(V)$.\n\nPar définition : $P_{\\overline{C}}(V) = \\frac{P\\big( \\overline{C} \\cap V\\big)}{P\\big( \\overline{C} \\big)} = \\frac{0,8876}{1 - P(C)}=\\frac{0,8876}{0,98} \\approx 0,9057$ au dix-millième près.\n\nEt donc : \n \n [Figure] \n\n \n\n• Par définition : $P_V(C) = \\frac{P(V \\cap C)}{P(V)} = \\frac{0,0124}{0,9} \\approx 0,0138$.\n\nDans le contexte de l'exercice, cela signifie qu'environ 1,38 \\% des personnes vaccinées ont été contaminées par le virus.\n\n• \n \n\n \n• « Parmi les personnes non contaminées, il y a dix fois plus de personnes vaccinées que de personnes non vaccinées. ».\n\nCette affirmation est **fausse**, car un peu exagérée, parmi les personnes non contaminées, environ 90,57 \\% d'entre elles sont vaccinées, quand 9,43 \\% d'entre elles ne le sont pas, mais le décuple de 9,43 \\% est 94,3 \\%, qui est donc supérieur à 90,57 \\%.\n\nIl y a $\\frac{90,57}{9,43}\\approx 9,6$ fois plus de personnes vaccinées que non vaccinées parmi les personnes non contaminées.\n\n \n• « Plus de 98 \\% de la population vaccinée n'a pas été contaminée. »\n\nCette affirmation est **vraie**, car on a calculé qu'environ 1,38 \\% des personnes vaccinées ont été contaminées par le virus, donc, par complémentaire, cela implique qu'environ 98,62 \\% des personnes vaccinées n'ont pas été contaminées. Il est donc correct de dire que c'est plus de 98 \\%.\n end{enumerate}\n\n• \n \n\n \n• \n\n• On a une épreuve aléatoire à deux issues. On qualifie de succès l'évènement $C$, de probabilité $p = 0,02$;\n\n• Cette épreuve est répétée $n =20$ fois pour constituer l'échantillon de 20 personnes. La répétition étant assimilable à des tirages successifs ave"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-secours-ex4",
    "title": "Amérique du Nord 2025 (Secours) — Exercice 4",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "Secours",
    "exerciseNumber": 4,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Secours 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session Secours 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-secours-ex4-u1",
        "exerciseId": "generic-2025-amerique-du-nord-secours-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nL'objectif de cet exercice est d'étudier la suite $\\left(u_{n}\\right)$ définie pour tout entier naturel $n$ par :\n\\[\\left\\{\n\nu_{0}=0\n\nu_{1}=\\frac{1}{2}\n\nu_{n+2}=u_{n+1}-\\frac{1}{4}u_{n}\nend{array}\\right.\\]\n\n**Partie A : Conjecture**\n\n• Recopier et compléter le tableau ci-dessous. \nAucune justification n'est demandée.\n\nX}|} \n$n$ & 0 & 1 & 2 & 3 & 4 & 5 \n \n$u_{n}$ \\rule{0pt}{18pt}& 0 & $\\frac{1}{2}$ & $\\frac{1}{2}$ & & & \n [6pt] \nend{tabularx}\nend{center}\n\n• Conjecturer la limite de la suite $\\left(u_{n}\\right)$.\nend{enumerate}\n\n**Partie B : Étude d'une suite auxiliaire**\n\nSoit $\\left(w_{n}\\right)$ la suite définie pour tout entier naturel $n$ par:\n\n\\[w_{n}=u_{n+1}-\\frac{1}{2} u_{n}\\]\n\n• Calculer $w_{0}$.\n\n• Démontrer que la suite $\\left(w_{n}\\right)$ est géométrique de raison $\\frac{1}{2}$.\n\n• Pour tout entier naturel $n$, exprimer $w_{n}$ en fonction de $n$.\n\n• Montrer que pour tout entier naturel $n$, on a :\n\n\\[u_{n+1}=\\left(\\frac{1}{2}\\right)^{n+1}+\\frac{1}{2} u_{n}\\]\n\n• Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $ u_{n}=n\\left(\\frac{1}{2}\\right)^{n}$.\nend{enumerate}\n\n**Partie C : Étude de la suite \\boldmath$\\left(u_{n}\\right)$\\unboldmath**\n\n• Montrer que la suite $\\left(u_{n}\\right)$ est décroissante à partir du rang $n = 1$.\n\n• En déduire que la suite $\\left(u_{n}\\right)$ est convergente sans chercher à calculer la valeur de la limite.\n\n• On admet que la limite de la suite $\\left(u_{n}\\right)$ est solution de l'équation : $ell=ell-\\frac{1}{4} ell$.\n\nDéterminer la limite de la suite $\\left(u_{n}\\right)$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nL'objectif de cet exercice est d'étudier la suite $\\left(u_{n}\\right)$ définie pour tout entier naturel $n$ par :\n\n\\[\\left\\{\n\nu_{0}=0 \n\nu_{1}=\\frac{1}{2} \n\nu_{n+2}=u_{n+1}-\\frac{1}{4} u_{n}\nend{array}\\right.\\]\n\n**Partie A : Conjecture**\n\n• Voici le tableau complété (on peut calculer rapidement les termes à la main, puis vérifier à la calculatrice) :\n\nX}|} \n $n$ & 0 & 1 & 2 & 3 & 4 & 5 \n \n $u_{n}$ \\rule{0pt}{18pt}& 0 & $\\frac{1}{2}$ & $\\frac{1}{2}$ & $\\frac{3}{8}$ & $\\frac{1}{4}$ & $\\frac{5}{32}$ \n [7pt] \nend{tabularx}\nend{center}\n\n• Par exploration à la calculatrice, les termes de la suite semblent décroitrent, tout en restant strictement positifs, on a $u_{100}\\approx8\\times 10^{-29}$, et $u_{1000}\\approx9\\times 10^{-299}$.\n\nOn suppose que la suite converge vers 0.\nend{enumerate}\n\n**Partie B : Étude d'une suite auxiliaire**\n\n• On a : $w_{0} = u_1 - \\frac{1}{2}u_0 = \\frac{1}{2} - \\frac{1}{2}\\times 0 = \\frac{1}{2}$.\n\n• On va établir la relation de récurrence de $(w_n)$. Soit $n$ un entier naturel.\n\n$\n\n w_{n+1} &= u_{(n+1) + 1} - \\frac{1}{2} u_{(n+1)} \\text{en appliquant la définition de $w$ au rang }(n+1)\n\n &= u_{n+2} - \\frac{1}{2}u_{n+1}\n\n &=\\left(u_{n+1} - \\frac{1}{4}u_n\\right) - \\frac{1}{2}u_{n+1} \\text{en appliquant la relation de récurrence de }u. \n\n &=\\frac{1}{2}u_{n+1} - \\frac{1}{4}u_n\n\n &=\\frac{1}{2}\\left(u_{n+1} - \\frac{1}{2}u_n\\right) \n\n &=\\frac{1}{2}w_n \\text{en appliquant la définition de $w$ au rang }n\n\nend{aligned}$\n\nAinsi, on a : $\\forall n \\in \\mathbb{N}, w_{n+1} = \\frac{1}{2}w_n$.\n\nCette relation de récurrence établit que $(w_n)$ est une suite géométrique, de raison $q = \\frac{1}{2}$, et de premier terme $w_0 = \\frac{1}{2}$.\n\n• Puisque la suite est géométrique, on a la propriété classique :\n\n$\\forall n \\in \\mathbb{N}, w_n = w_0 \\times q^n = \\frac{1}{2} \\times \\left(\\frac{1}{2}\\right)^n = \\left(\\frac{1}{2}\\right)^{n+1}$.\n\n• Soit $n$ un entier naturel. On reprend la définition de $(w_n)$ :\n\n$\n\n w_n = u_{n+1} - \\frac{1}{2}u_n&\\iff\n \\left(\\frac{1}{2}\\right)^{n+1} = u_{n+1} - \\frac{1}{2}u_n \\text{d'après l'expression explicite de }w_n\n\n &\\iff u_{n+1}=\\left(\\frac{1}{2}\\right)^{n+1}+\\frac{1}{2} u_{n}\nend{aligned}$\n\nOn arrive bien à la relation de récurrence demandée.\n\n• Pour tout $n$ entier naturel, on pose : $P_n$ l'affirmation : « $u_n = n\\left(\\frac{1}{2}\\right)^{n}$ ».\n\n**Initialisation :** On a d'une part $u_0 = 0$ et, d'autre part : $0\\times\\left(\\frac{1}{2}\\right)^0 = 0\\times 1 = 0 $.\n\nL'affirmation est donc vraie au rang 0.\n\n**Hérédité :** Pour un entier naturel $n$ donné, on suppose que la propriété $P_n$ est vraie, c'est"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-j2-ex1",
    "title": "Amérique du Nord 2025 (J2) — Exercice 1",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J2 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-j2-ex1-u1",
        "exerciseId": "generic-2025-amerique-du-nord-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nAu basket-ball, il est possible de marquer des paniers rapportant un point, deux points ou trois points.\n\nLes parties **A** et **B** sont indépendantes.\n\n**Partie A**\n\nL'entraineur d'une équipe de basket décide d'étudier les statistiques de réussite des lancers de ses joueurs. Il constate qu'à l'entrainement, lorsque Victor tente un panier à trois points, il le réussit avec une probabilité de $0,32$.\n\nLors d'un entrainement, Victor effectue une série de $15$ lancers à trois points. On suppose que ces lancers sont indépendants.\n\nOn note $N$ la variable aléatoire qui donne le nombre de paniers marqués.\n\nemph{Les résultats des probabilités demandées seront, si nécessaire, arrondis au millième.}\n\n• On admet que la variable aléatoire $N$ suit une loi binomiale. Préciser ses paramètres.\n\n• Calculer la probabilité que Victor réussisse exactement 4 paniers lors de cette série.\n\n• Déterminer la probabilité que Victor réussisse au plus 6 paniers lors de cette série.\n\n• Déterminer l'espérance de la variable aléatoire $N$.\n\n• On note $T$ la variable aléatoire qui donne le nombre de **points** marqués après cette série de lancers.\n \n\n \n• Exprimer $T$ en fonction de $N$.\n \n• En déduire l'espérance de la variable aléatoire $T$. Donner une interprétation de cette valeur dans le contexte de l'exercice.\n \n• Calculer $P(12 \\leqslant T \\leqslant 18)$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn note $X$ la variable aléatoire donnant le nombre de points marqués par Victor lors d'un match.\n\nOn admet que l'espérance $E(X) = 22$ et la variance $V(X) = 65$.\n\nVictor joue $n$ matchs, où $n$ est un nombre entier strictement positif.\n\nOn note $X_{1}, X_{2}, \\ldots, X_{n}$ les variables aléatoires donnant le nombre de points marqués au cours des $1\\up{er}, 2e, \\ldots, n$-ième matchs. On admet que les variables aléatoires $X_{1}, X_{2}, \\ldots, X_{n}$ sont indépendantes et suivent la même loi que celle de $X$.\n\nOn pose $ M_{n}=\\frac{X_{1} + X_{2} + \\ldots + X_{n}}{n}$.\n\n• Dans cette question, on prend $n = 50$.\n\n \n\n \n• Que représente la variable aléatoire $M_{50}$ ?\n \n• Déterminer l'espérance et la variance de $M_{50}$.\n \n• Démontrer que $P\\left(\\left|M_{50}-22\\right| \\geqslant 3\\right) \\leqslant \\frac{13}{90}$.\n \n• En déduire que la probabilité de l'évènement « $19<M_{50}<25$ » est strictement supérieure à 0,85.\n end{enumerate}\n\n• Indiquer, en justifiant, si l'affirma",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_somme_tchebychev",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nLes parties **A** et **B** sont indépendantes.\n\n**Partie A**\n\nOn note $N$ la variable aléatoire qui donne le nombre de paniers marqués.\n\nemph{Les résultats des probabilités demandées seront, si nécessaire, arrondis au millième.}\n\n• \nL'épreuve est effectuée 15 fois de façon indépendante et à chaque lancer la probabilité de marquer est égale à $0,32$. $N$ suit donc la loi binomiale $\\mathcal{B}(15 ; 0,32)$.\n\n• \nLa probabilité que Victor réussisse exactement 4 paniers est :\n\n$P(N = 4) = \\binom{15}{4}\\times 0,32^4 \\times (1 - 0,32)^{15-4} \\approx 0,206$ au millième près.\n\n• \nLa probabilité que Victor réussisse au plus 6 paniers est :\n\n$P(N \\leqslant 6) = P(N=0) + P(N = 1) + \\ldots + P(N = 6) \\approx 0,828$ (calculatrice).\n\n• \nOn sait que : $E(N) = n \\times p = 15 \\times 0,32 = 4,8$.\n\nDonc en moyenne sur 150 lancers, Victor marque 48 paniers.\n\n• \n \n\n \n• \nChaque lancer étant à 3 points, on a donc $T = 3N$.\n \n• \nOn a $E(T) = E (3N) = 3E(N)$ d'après la linéarité de l'espérance, soit\n\n$E(T) = 3 \\times 4,8 = 14,4$, donc une moyenne de 144 points marqués sur 150 lancers.\n \n• \nOn a $P(12 \\leqslant T = 3N \\leqslant 18) = P(4 \\leqslant N \\leqslant 6)$.\n\nCette probabilité est égale à :\n\n$P(4 \\leqslant N \\leqslant 6) = P(N=4) + P(N=5) + P(N = 6) \\approx 0,206 + 0,213 + 0,167$, soit\n\n\\[P(12 \\leqslant T \\leqslant 18) \\approx 0,586.\\]\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\n• Dans cette question, on prend $n = 50$.\n\n \n\n \n• \n$M_{50}$ représente la moyenne empirique, sur 50 matchs, des points marqués par Victor\n \n• \n$\\bullet $Chaque variable $X_1,\\ldots, X_{50}$ suit la même loi que $X$ donc on a :\n\n{$E(M_{50}) = E (X) = 22$ ;}\n\n$\\bullet $ Comme les variables $X_1$, $X_2$,... $X_50$ sont indépendantes, on en déduit : $V(M_{50}) = \\frac{1}{50}V(X) = \\frac{1}{50} \\times 65 = \\frac{65}{50} = \\frac{130}{100} = 1,3$.\n\n \n• \nD'après l'inégalité de Bienaymé-Tchébychev, pour une variable aléatoire $X$ d’espérance $E(X)$ et de variance $V (X)$, pour tout réel $a > 0$ :\n $$P(|X - E(X)|\\geqslant a) \\leqslant \\frac{V(X)}{a^2}$$\n\ndonc ici : $P(|M_{50} - E(M_{50})| \\geqslant 3) \\leqslant \\frac{V(M_{50})}{3^2}$\n\nComme $\\frac{V(M_{50})}{3^2} = \\frac{1,3}{9} = \\frac{13}{90}$, on a bien : $P\\left(\\left|M_{50}- 22\\right| \\geqslant 3\\right) \\leqslant \\frac{13}{90}$.\n\n \n• \n L'événement « $19 <M_{50}< 25$ » revient à $\\left|M_{50} - 22 \\right| < 3$ et\n\n$P\\big(\\left|M_{50} - 22 \\right| < 3\\big) = 1 - P\\big(\\left|M_{50} - 22 \\right| \\geqslant 3\\big)$.\n\nSoit $P\\big(\\left|M_{50} - 22 \\right| \\geqslant 3\\big) \\leqslant \\frac{13}{90}$ entraîne $P\\big(19 < M_{50} < 25 \\big) \\geqslant"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-j2-ex2",
    "title": "Amérique du Nord 2025 (J2) — Exercice 2",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session J2 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-j2-ex2-u1",
        "exerciseId": "generic-2025-amerique-du-nord-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nUn des objectifs de cet exercice est de déterminer une approximation du nombre réel $\\ln(2)$, en utilisant une des méthodes du mathématicien anglais Henry Briggs au XVIe siècle.\n\nOn désigne par $\\left(u_{n}\\right)$ la suite définie par :\n\n\\[u_{0}=2 \\text{ et, pour tout entier naturel } n, u_{n+1}=\\sqrt{u_{n}}\\]\n\n**Partie A**\n\n• \n \n\n \n• Donner la valeur exacte de $u_{1}$ et de $u_{2}$.\n \n• Émettre une conjecture, à l'aide de la calculatrice, sur le sens de variation et la limite éventuelle de la suite.\n end{enumerate}\n\n• \n \n\n \n• Montrer par récurrence que pour tout entier naturel $n$, $1 \\leqslant u_{n+1} \\leqslant u_{n}$.\n \n• En déduire que la suite $\\left(u_{n}\\right)$ est convergente.\n \n• Résoudre dans l'intervalle $[0 ; +\\infty[$ l'équation $\\sqrt{x} =x$.\n \n• Déterminer, en justifiant, la limite de la suite $\\left(u_{n}\\right)$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\n On désigne par $\\left(v_{n}\\right)$ la suite définie pour tout entier naturel $n$ par $v_{n}=\\ln \\left(u_{n}\\right)$.\n\n• \n \n\n \n• Démontrer que la suite $\\left(v_{n}\\right)$ est géométrique de raison $\\frac{1}{2}$.\n \n• Exprimer $v_{n}$ en fonction de $n$, pour tout entier naturel $n$.\n \n• En déduire que, pour tout entier naturel $n$, $\\ln (2)=2^{n} \\ln \\left(u_{n}\\right)$.\n end{enumerate}\n\n• On a tracé ci-dessous dans un repère orthonormé la courbe $\\mathscr{C}$ de la fonction ln et la tangente T à la courbe $\\mathscr{C}$ au point d'abscisse 1.\n\nUne équation de la droite T est $y = x - 1$.\n\nLes points $\\mathrm{A}_{0}$, $\\mathrm{A}_{1}$, $\\mathrm{A}_{2}$ ont pour abscisses respectives $u_{0}$, $u_{1}$ et $u_{2}$ et pour ordonnée 0.\n\n\\psset{xunit=4.5cm, yunit=4.5cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nOn décide de prendre $x - 1$ comme approximation de $\\ln (x)$ lorsque $x$ appartient à l'intervalle $]0,99 ; 1,01[$.\n\n \n\n \n• Déterminer à l'aide de la calculatrice le plus petit entier naturel $k$ tel que $u_{k}$ appartienne à l'intervalle $]0,99 ; 1,01[$ et donner une valeur approchée de $u_{k}$ à $10^{-5}$ près.\n \n• En déduire une approximation de $\\ln \\left(u_{k}\\right)$.\n\n• Déduire des questions **1. c.** et **2. b.** de la **partie B** une approximation de $\\ln (2)$.\n end{enumerate}\n\n• On généralise la méthode précédente à tout réel $a$ strictement supérieur à 1.\n\nRecopier et compléter l'algorithme ci-dessous afin que l'appel \\texttt{Briggs(a)} renvoie une approximat",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nOn désigne par $\\left(u_{n}\\right)$ la suite définie par :\n\n\\[u_{0}=2 \\text{ et, pour tout entier naturel } n, u_{n+1}=\\sqrt{u_{n}}\\]\n\n**Partie A**\n\n• \n \n\n \n• \n\n$u_1=\\sqrt{u_0}=\\sqrt{2}$\n\n$u_2=\\sqrt{u_1} =\\sqrt{\\sqrt{2}}$.\n \n• À l'aide de la calculatrice, on peut conjecturer que la suite est décroissante et converge vers 1.\n end{enumerate}\n\n• \n \n\n \n• Posons, pour tout entier naturel $n$, l'affirmation $P_n$ : « $1 \\leqslant u_{n+1} \\leqslant u_{n}$ ».\n\nemph{Initialisation :} On a calculé $u_1 = \\sqrt{2} \\approx 1,414$ et $u_0=2$\n\nOn a donc bien $1 \\leqslant u_1 \\leqslant u_0$.\n\nL'affirmation $P_0$ est donc vraie.\n\nemph{Hérédité :} Soit $n$ un entier naturel non nul. On suppose que l'affirmation $P_n$ est vraie, c'est-à-dire que $1 \\leqslant u_{n+1} \\leqslant u_{n}$.\n\nMontrons que l'affirmation $P_{n+1}$ est vraie, c'est à dire que $1 \\leqslant u_{n+2} \\leqslant u_{n+1}$\n\nPar hypothèse de récurrence, on a :\n\n$ \n\n1 \\leqslant u_{n+1} \\leqslant u_n\n &\\implies \\sqrt{1} \\leqslant \\sqrt{u_{n+1}} \\leqslant \\sqrt{u_n}\n\n & \\text{car la fonction racine carrée est croissante sur } \\mathbb{R}^+ \n\n &\\implies 1 \\leqslant u_{n+2} \\leqslant u_{n+1}\nend{aligned}$\n\nSi, pour $n$ naturel, $P_n$ est vraie, alors $P_{n+1}$ est vraie également.\n\nemph{Conclusion :} L'affirmation $P_0$ est vraie, et, pour tout entier naturel non nul $n$, la véracité de l'affirmation est héréditaire : d'après le principe de récurrence, on en déduit que pour tout entier naturel non nul $n$, on a : $1 \\leqslant u_{n+1} \\leqslant u_{n}$.\n \n• D'après la question précédente, pour tout entier $n$, $1\\leqslant u_n$ donc la suite $\\left(u_n\\right)$ est minorée par 1.\n\nEt pour tout entier $n$, $u_{n+1}\\leqslant u_n$ donc la suite $\\left( u_n\\right)$ est décroissante.\n\nOr toute suite décroissante et minorée est convergente donc, la suite $\\left( u_n\\right)$ est convergente vers une limite $ell \\geqslant 1$.\n \n• Soit $x \\in [0 ; +\\infty[$ :\n\n$\n\\sqrt{x} =x &\\iff x =x^2 \\text{ car }x\\geqslant 0 \n\n &\\iff x^2-x=0\n\n & \\iff x(x-1)=0\n\n &\\iff x=0 \\text{ ou } x=1\nend{aligned}$.\n\nL'équation $\\sqrt{x}=x$ admet deux solutions sur $[0 ; +\\infty[$ : 0 et 1.\n \n• La suite $\\left(u_{n}\\right)$ est convergente vers $ell$ et est définie par récurrence par :\n\n$\\forall n \\in \\mathbb{N}, u_{n+1}=f(u_n)$ où $f$ est la fonction racine carrée qui est continue sur $[0 ; +\\infty[$.\n\nD'après le théorème du point fixe, $ell$ est solution de l'équation $f(x) = x$.\n\nNous avons résolu cette équation à la question précédente, les solutions sont 0 et 1, or d'après la question **A. 1. b.**, $ell \\geqslant 1$ donc $ell =1$.\n\ndon"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-j2-ex3",
    "title": "Amérique du Nord 2025 (J2) — Exercice 3",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session J2 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-j2-ex3-u1",
        "exerciseId": "generic-2025-amerique-du-nord-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nPour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée.\n\nUne réponse non justifiée ne rapporte aucun point.\n\n**PARTIE A**\n\nABCDEFGH est un cube d'arête de longueur 1.\n\nLes points I, J, K, L et M sont les milieux respectifs des arêtes [AB], [BF], [AE], [CD] et [DH].\n\nend{minipage}\n\n\\psset{unit=1cm}\n [Figure] \nend{minipage}\n\n**Affirmation 1 :** « $\\vec{\\text{JH}} = 2\\vec{\\text{BI}} + \\vec{\\text{DM}} - \\vec{\\text{CB}} $ »\n\n**Affirmation 2 :** « Le triplet de vecteurs $\\left(\\vec{\\text{AB}}, \\vec{\\text{AH}}, \\vec{\\text{AG}}\\right)$ est une base de l'espace. »\n\n**Affirmation 3 :** « $\\vec{\\text{IB}} \\cdot \\vec{\\text{LM}} = - \\frac 14$. »\n\n**PARTIE B**\n\nDans l'espace muni d'un repère orthonormé, on considère :\n\n• le plan $\\mathcal{P}$ d'équation cartésienne $2x - y + 3z + 6 = 0$\n\n• les points A$(2 ; 0 ; -1)$ et B$(5 ; -3 ; 7)$\nend{itemize}\n\n**Affirmation 4 :** « Le plan $\\mathcal{P}$ et la droite (AB) sont parallèles. »\n\n**Affirmation 5 :** « Le plan $\\mathcal{P}'$ parallèle à $\\mathcal{P}$ passant par B a pour équation cartésienne $-2x + y - 3z + 34 = 0$ »\n\n**Affirmation 6 :** « La distance du point A au plan $\\mathcal{P}$ est égale à $\\frac{\\sqrt{14}}{2}$. »\n\nOn note $(d)$ la droite de représentation paramétrique\n\n\\[\\left\\{\n\nx &=&-12 + 2k\n\ny &=&\\phantom{-}6\n\nz &=&\\phantom{-}3 - \\phantom{-}5k\nend{array}\\right., \\text{où} k \\in \\mathbb{R}\\]\n\n**Affirmation 7 :** « Les droites (AB) et $(d)$ ne sont pas coplanaires. »\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**PARTIE A**\n\n**Affirmation 1 : Vraie **\n\n$\n\\vec{\\text{JH}} & = \\vec{\\text{JF}} +\\vec{\\text{FE}} +\\vec{\\text{EH}}\n\n & = \\frac{1}{2}\\vec{\\text{BF}}+ \\vec{\\text{BA}}+\\vec{\\text{BC}}\n\n &= \\frac{1}{2}\\vec{\\text{DH}}+ 2\\vec{\\text{BI}}-\\vec{\\text{CB}}\n\n & =\\vec{\\text{DM}} + 2\\vec{\\text{BI}} + - \\vec{\\text{CB}}\n end{aligned}$\n\n**Affirmation 2 : Fausse **\n\n$\\vec{\\text{AG}}=\\vec{\\text{AB}}+\\vec{\\text{BG}} = \\vec{\\text{AB}}+\\vec{\\text{AH}}$\n\nOn peut exprimer $\\vec{\\mathrm{AG}}$ comme combinaison linéaire de $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AH}}$ : les trois vecteurs sont coplanaires et donc le triplet de vecteurs $\\left(\\vec{\\text{AB}} , \\vec{\\text{AH}} , \\vec{\\text{AG}}\\right)$ n'est pas une base de l'espace.\n\n**Affirmation 3 : Vraie**\n\n$\n\n \\vec{\\text{IB}} \\cdot \\vec{\\text{LM}} &= \\vec{\\text{IB}} \\cdot \\vec{\\text{IK}} \\text{car }\\vec{\\mathrm{LM}} = \\vec{\\mathrm{IK}}\n\n &= \\vec{\\text{IB}} \\cdot \\vec{\\text{IA}} \\text{ car A est le projeté orthogonal de K sur la droite (AB)}\n\n &= -{\\text{IB}} \\times {\\text{IA}} \\text{ car les vecteurs sont colinéaires de sens contraire}\n\n &= - \\frac 12 \\times \\frac 12 \\text{car l'arête est de longueur 1 et I est le milieu de l'arête [AB]}\n\n &= -\\frac 14\nend{aligned}$\n\n**PARTIE B**\n\n**Affirmation 4 : Fausse**\n\n$\\vec{\\mathrm{AB}}\\begin{pmatrix}x_\\mathrm{B} -x_\\mathrm{A} \n y_\\mathrm{B}-y_\\mathrm{A}\nz_\\mathrm{B}-z_\\mathrm{A}end{pmatrix}$ c'est-à-dire $\\vec{\\mathrm{AB}}\\begin{pmatrix}3 \n -3\n8end{pmatrix}$\n\nLe vecteur $\\vec{\\mathrm{AB}}$ est un vecteur directeur de la droite (AB).\n\n Le plan $\\mathcal{P}$ a pour équation cartésienne $2x - y + 3z + 6 = 0$, le vecteur $\\vec{n}\\begin{pmatrix}2\n-1\n3end{pmatrix}$ est donc un vecteur normal au plan $\\mathcal{P}$.\n\nOn est dans un repère orthonormé donc :\n\n$\\vec{\\mathrm{AB}} \\cdot \\vec{n}= 3 \\times 2 + (-3) \\times (-1) + 8 \\times 3 = 6+3+24 \\neq 0$\n\nLe vecteur normal au plan et le vecteur directeur de la droite ne sont pas orthogonaux donc le plan $\\mathcal{P}$ et la droite (AB) ne sont pas parallèles.\n\n**Affirmation 5 : Vraie**\n\n**Méthode 1 :**\n\nLes plans $\\mathcal{P}$ et $\\mathcal{P}'$ sont parallèles donc le vecteur $\\vec{n}\\begin{pmatrix}2\n-1\n3end{pmatrix}$ est aussi un vecteur normal au plan $\\mathcal{P}'$.\n\nUne équation cartésienne du plan $\\mathcal{P}'$ est donc de la forme : $2x - y +3z + d = 0$ avec $d\\in \\mathbb{R}$.\n\nDe plus, le point B appartient au plan $\\mathcal{P}'$ donc $2x_{\\mathrm{B}} - y_{\\mathrm{B}} +3z_{\\mathrm{B}} + d= 0$\n\nD'où $2 \\times 5 +3 +3 \\times 7 +d=0$ donc $10+3+21+d = 0$ ce qui équivaut à $d=-34 $.\n\nUne équation cartésienne du plan $\\mathcal{P}'$ e"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-amerique-du-nord-j2-ex4",
    "title": "Amérique du Nord 2025 (J2) — Exercice 4",
    "year": 2025,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session J2 2025 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2025-amerique-du-nord-j2-ex4-u1",
        "exerciseId": "generic-2025-amerique-du-nord-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nOn désigne par $f$ la fonction définie sur l'intervalle $[0 ; \\pi]$ par\n\n\\[f(x) = e^x \\sin (x).\\]\n\nOn note $\\mathcal{C}_f$ la courbe représentative de $f$ dans un repère.\n\n**PARTIE A**\n\n• \n \n\n \n• Démontrer que pour tout réel $x$ de l'intervalle $[0 ; \\pi]$, \n\n\\[f'(x) = e^x[\\sin(x) + \\cos(x)].\\]\n\n \n• Justifier que la fonction $f$ est strictement croissante sur l'intervalle \n$\\left[0 ; \\frac{\\pi}{2}\\right]$\n end{enumerate}\n\n• \n \n\n \n• Déterminer une équation de la tangente $T$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$.\n \n• Démontrer que la fonction $f$ est convexe sur l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$.\n \n• En déduire que pour tout réel $x$ de l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$, $e^x \\sin (x) \\geqslant x$.\n end{enumerate}\n\n• Justifier que le point d'abscisse $\\frac{\\pi}{2}$ de la courbe représentative de la fonction $f$ est un point d'inflexion.\nend{enumerate}\n\n**PARTIE B**\n\nOn note\n\n\\[I = \\int_0^{\\frac{\\pi}{2}} e^x \\sin (x) \\text{d}x \\text{et} J = \\int_0^{\\frac{\\pi}{2}} e^x \\cos (x) \\text{d}x.\\]\n\n• En intégrant par parties l'intégrale $I$ de deux manières différentes, établir les deux\n relations suivantes :\n\n\\[I= 1+J \\text{et} I= e^{\\frac{\\pi}{2}} - J.\\]\n\n• En déduire que $I = \\frac{1 + e^{\\frac{\\pi}{2}}}{2}$.\n\n• On note $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = x$.\n\nLes courbes représentatives des fonctions $f$ et $g$ sont tracées dans le repère orthogonal ci-dessous sur l'intervalle $[0 ; \\pi]$.\n\nCalculer la valeur exacte de l'aire du domaine hachuré situé entre les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$ et les droites d'équation $x = 0$ et $x = \\frac{\\pi}{2}$.\n\n\\psset{xunit=1.8cm,yunit=0.9cm,arrowsize=2pt 3}\n [Figure] \nend{center}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**PARTIE A**\n\n• \n \n\n \n• Pour tout réel $x$ de l'intervalle $[0 ; \\pi]$ :\n\n$f'(x) = e^x \\times \\sin(x) +e^x \\times \\cos(x) = e^x \\big( \\sin(x) +\\cos(x)\\big)$.\n \n• Par connaissance des fonctions trigonométriques, pour tout réel $x$ de l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$, $\\cos(x)\\geqslant 0$ et $\\sin(x)\\geqslant 0$\n\nOn précise que d'une part, $\\sin(x) = 0$ seulement pour $x = 0$, et $cos(0) = 1$, et d'autre part, $\\cos(x) = 0$ seulement pour $x = \\frac{\\pi}{2}$, et $\\sin\\left(\\frac{\\pi}{2}\\right) =1$, donc les fonctions sinus et cosinus ne s'annulent pas en même temps.\n\nLa somme de deux réels positifs, dont l'un au moins est strictement positif est strictement positive, donc:\n\npour tout réel $x$ de l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$, $\\cos(x)+ \\sin(x)> 0$.\n\nD'autre part, pour tout réel $x$, $e^{x} > 0$\n\ndonc pour tout réel $x$ de l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$, $f'(x)> 0$ en tant que produit de deux facteurs strictement positifs,\n\ndonc la fonction $f$ est strictement croissante sur l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$.\n end{enumerate}\n\n• \n \n\n \n• L'équation réduite de la tangente à la courbe $\\mathcal{C}_f$ au point d'abscisse 0 est : $y =f'(0)(x - 0) + f(0) = f'(0)x + f(0)$.\n\n$f(0) = e^0 \\sin (0)= 1 \\times 0= 0$ ; (donné dans l'énoncé)\n\n$f'(0)= e^0 \\left( \\sin(0) +\\cos(0)\\right) = 1 \\times(0+1)=1$ (donné dans l'énoncé)\n\nL'équation de la tangente $T$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$ est donc $y = 1x + 0$ soit $y=x$.\n\n \n• En anticipant la question **3.**, on va étudier la convexité de la fonction sur $[0 ; \\pi]$.\n\nPour tout réel $x$ de l'intervalle $\\left[0 ;\\pi\\right]$ :\n\n$\n\nf''(x) & = e^x \\left( \\sin(x) +\\cos(x)\\right) + e^x\\left( \\cos(x) -\\sin(x)\\right)\n\n & = e^x \\left( \\sin(x) +\\cos(x) +\\cos(x) -\\sin(x)\\right)\n\n &= 2 e^x \\cos(x)\nend{aligned}$.\n\nOn a le tableau de signes suivant :\n\n [Figure] \n \n\ndonc pour tout réel $x$ de l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$, $f''(x)>0$\n\nd'où la fonction $f$ est convexe sur l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$.\n \n• La courbe représentative d'une fonction convexe est au-dessus de toutes ses tangentes, en particulier ici, la courbe $\\mathcal{C}_f$ est au-dessus de la tangente à la courbe $\\mathcal{C}_f$ au point d'abscisse 0, d'équation $y = x$ (d'après la question précédente).\n\nOn a donc, pour tout réel $x$ de l'intervalle $\\left[0 ; \\frac{\\pi}{2}\\right]$, $e^x \\sin (x) \\geqslant x$.\n end{enumerate}\n\n• On a vu précédemment que la dérivée seconde de $f$ s'annule en changeant de signe en $x=\\frac{\\pi}{2}$ donc le point d'abscisse"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-j2-ex1",
    "title": "Asie 2025 (J2) — Exercice 1",
    "year": 2025,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J2 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-j2-ex1-u1",
        "exerciseId": "generic-2025-asie-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nToutes les probabilités, sauf indication contraire, seront arrondies à $10^{-3}$ dans cet exercice.\n\n« Le virus du chikungunya, transmis à l'homme par la piqûre du moustique tigre provoque chez les patients des douleurs articulaires aiguës qui peuvent être persistantes. En 2005, une importante épidémie de chikungunya a touché les îles de l'Océan Indien et notamment l'île de La Réunion, avec plusieurs centaines de milliers de cas déclarés. En 2007, la maladie a fait son apparition en Europe, puis fin 2013, aux Antilles et a atteint le continent américain en 2014 ».\n\nemph{(\\href{https://www.pasteur.fr/fr/centre-medical/fiches-maladies/chikungunya}{https://www.pasteur.fr/fr/centre-medical/fiches-maladies/chikungunya})}\n\nUn test a été mis au point pour le dépistage de ce virus.\n\nLe laboratoire fabriquant ce test fournit les caractéristiques suivantes :\n\n• la probabilité qu'un individu atteint par le virus ait un test positif est de $0,999$ ;\n\n• la probabilité qu'un individu non atteint par le virus ait un test positif est de $0,005$.\nend{itemize}\n\nOn procède à un test de dépistage systématique dans une population cible.\n\nUn individu est choisi au hasard dans cette population. On appelle :\n\n• $M$ l'évènement : « l'individu choisi est atteint du chikungunya ».\n\n• $T$ l'évènement : « le test de l'individu choisi est positif ».\nend{itemize}\n\nOn considère que le test est emph{fiable} lorsque la probabilité qu'un individu ayant un test positif soit atteint par le virus est supérieure à $0,95$.\n\n**Partie A : Étude d'un exemple**\n\n• Donner les probabilités $P_{M}(T)$ et $P_{\\overline{M}}(T)$.\nend{enumerate} \n\n« En mars 2005, l'épidémie s'est propagée rapidement dans l'ile de La Réunion, avec une flambée importante entre fin avril et début juin puis une persistance de la transmission virale durant l'hiver austral. Au total, $270000$ personnes ont été infectées pour une population totale de $750000$ individus ».\n\nemph{(\\href{https://www.pasteur.fr/fr/centre-medical/fiches-maladies/chikungunya}{https://www.pasteur.fr/fr/centre-medical/fiches-maladies/chikungunya})}\n\nFin 2005, le laboratoire a effectué un test de dépistage massif de la population de l'île de La Réunion.\n\n Dans cette partie, la population cible est donc la population de l'ile de La Réunion.\n\n• Donner la valeur exacte de $P(M)$.\n\n• Recopier et compléter l'arbre pondéré donné ci-dessous. \n\n \n [F",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n\n**Partie A : Étude d'un exemple**\n\n• D'après l'énoncé : $P_M(T) = 0,999 \\text{et} P_{\\overline{M}}(T) = 0,005$\n\n• 270000 personnes ont été infectées sur 750000 donc $ P(M) = \\frac{270000}{750000} = 0,36$\n\n• Voici l'arbre pondéré complété : \n\n [Figure] \nend{center}\n\n• $P(M \\cap T) = P(M) \\times P_M(T) = 0,36 \\times 0,999 = 0,35964$\n\ndonc la probabilité que l'individu soit atteint et que le test soit positif est $0,36$ à $10^{-3}$ près.\n\n• $M$ et $\\overline{M}$ constituent une partition de l'univers donc d'après la loi des probabilités totales :\n\n$P(T) = P(M \\cap T) + P(\\overline{M} \\cap T) = 0,36 \\times 0,999 + 0,64 \\times 0,005 = 0,35964 + 0,0032 = 0,36284$\n\ndonc la probabilité que l'individu ait un test positif est $0,363$ à $10^{-3}$ près.\n\n• $P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{0,35964}{0,36284} \\approx 0,991$\n\n• Puisque $P_T(M) \\approx 0,991 > 0,95$, le test est considéré comme fiable.\nend{enumerate}\n\n**Partie B : Dépistage sur une population cible**\n\n• Voici l'arbre pondéré complété :\n\n [Figure] \nend{center}\n\n• $M$ et $\\overline{M}$ constituent une partition de l'univers donc d'après la loi des probabilités totales :\n\n$P(T) = P(M \\cap T) + P(\\overline{M} \\cap T) = p \\times 0,999 + (1 - p) \\times 0,005 = 0,999p + 0,005 - 0,005p = 0,994p + 0,005$\n\n• $P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{p \\times 0,999}{0,994p + 0,005} = \\frac{999p}{994p + 6}$.\n\n• Le test est fiable si $P_T(M) > 0,95$ :\n\n$\\frac{999p}{994p + 5} > 0,95 \\iff 999p > 0,95(994p + 5) \\iff $\n\n$999p > 944,3p + 4,75 \\iff 54,7p > 4,75 \\iff p > \\frac{4,75}{54,7} \\approx 0,087$ donc, le test est fiable si $p > 0,087$ (soit 8,7 \\%).\n\nend{enumerate}\n\n**Partie C : Étude sur un échantillon**\n\n$X$ suit une loi binomiale de paramètres $n$ et $p=0,36$.\n\n On cherche le plus petit $n$ tel que $P(X \\geqslant 1) > 0,99$\n\n$P(X \\geqslant 1) > 0,99 \\iff 1 - P(X = 0) > 0,99 \\iff -P(X = 0) >- 0,01 \\iff P(X = 0) < 0,01$\n\nor $P(X = 0) = (1 - 0,36)^n = 0,64^n$ donc $P(X \\geqslant 1) > 0,99 \\iff 0,64^n < 0,01\\iff \\ln(0,64^n) \\leqslant \\ln(0,01)$ car la fonction $\\ln$ est croissante sur $] 0 , +\\infty[$\n\n$\\iff n \\ln(0,64) \\leqslant \\ln(0,01) \\iff n \\geqslant \\frac{\\ln(0,01)}{\\ln(0,64)} $ car $\\ln(0,64) < 0$ or $\\frac{\\ln(0,01)}{\\ln(0,64)}\\approx 10,32$,\n\ndonc Il faut interroger au moins 11 individus pour que la probabilité qu'au moins l’un d’eux soit atteint dépasse 99 \\%.\n\n{\\large ****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-j2-ex3",
    "title": "Asie 2025 (J2) — Exercice 3",
    "year": 2025,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session J2 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-j2-ex3-u1",
        "exerciseId": "generic-2025-asie-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nL'espace est rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère :\n\n• les points C$(3 ; 0 ; 0)$, D$(0 ; 2 ; 0)$, H$(-6 ; 2 ; 2)$ et J$\\left(\\frac{-54}{13} ; \\frac{62}{13} ; 0\\right)$;\n\n• le plan $P$ d'équation cartésienne $2 x+3 y+ 6 z-6 = 0$;\n\n• le plan $P'$ d'équation cartésienne $x - 2 y + 3 z - 3 = 0$;\n\n• la droite $(d)$ dont une représentation paramétrique est : $\nx=- 8+\\frac{1}{3} t \n y = -1+\\frac{1}{2} t \n z=-4+tend{cases}, enskip t \\in \\mathbb{R}$\nend{itemize}\n\nPour chacune des affirmations suivantes, préciser si elle est vraie ou fausse, puis justifier la réponse donnée. Une réponse non argumentée ne sera pas prise en compte.\n\n**Affirmation 1 : ** La droite $(d)$ est orthogonale au plan $P$ et coupe ce plan en H.\n\n**Affirmation 2 : ** La mesure en degré de l'angle $\\widehat{\\mathrm{D C H}}$, arrondie à $10^{-1}$, est $17,3^{\\circ}$.\n\n**Affirmation 3 : ** Les plans $P$ et $P'$ sont sécants et leur intersection est la droite $\\Delta$ dont une représentation paramétrique est : $\\left\\{\nx&=&3-3 t \n y&=&0 \n z&=&\\phantom{3- 3}tend{array}\\right.,enskip t \\in \\mathbb{R}$.\n\n**Affirmation 4 : ** Le point J est le projeté orthogonal du point H sur la droite (CD).\n\n**\\textsc**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n**Affirmation 1 :**\n\nD'après la représentation paramétrique donnée le vecteur $\\overrightarrow{u} \\begin{pmatrix} \\frac{1}{3} \n \\frac{1}{2} \n1 end{pmatrix}$ est un vecteur directeur de $(d)$ et d'après l'équation cartésienne de $P$ , $\\overrightarrow{n} \\begin{pmatrix}2\n 3 \n6 end{pmatrix}$ est un vecteur normal à $P$.\n\n$\\overrightarrow{n}=6 \\overrightarrow{u}$ donc les vecteurs $\\overrightarrow{n}$ et $\\overrightarrow{u}$ sont colinéaires donc $(d)$ est orthogonale à $P$.\n\n$2x_{H} + 3y_{H} + 6z_{H} - 6 = 2 \\times (-6) + 3 \\times 2 + 6 \\times 2 - 6 = 0 $ donc $H \\in P$.\n\nH$(-6 ; 2 ; 2) \\in (d) \\text{s'il existe} t \\in \\mathbb{R} \\text{tel que } \\left\\{\n\n-6&=&- 8 + \\frac13 t\n 2&=&- 1 + \\frac12 t\n-4&=&- 4 + tend{array}\\right. \\iff \\left\\{\n\n-18&=&- 24 + t\n 4&=&- 2 + t\n2&=&- 4 + t end{array}\\right.$\n\n$\\iff \\left\\{\n\n6&=& t\n 6&=& t\n6&=&t end{array}\\right.$\n\nConclusion : ** l'affirmation 1 est vraie**.\n\n**Affirmation 2 :**\n\n$\\overrightarrow{CH} \\begin{pmatrix} -9 \n 2 \n 2 end{pmatrix}$ et $\\overrightarrow{CD} \\begin{pmatrix} -3 \n2\n0 end{pmatrix}$ donc $\\overrightarrow{CH} \\cdot \\overrightarrow{CD}=- 9 \\times (- 3) + 2\\times 2 + 2 \\times 0 =31$\n\nOr par définition $\\overrightarrow{CH} \\cdot \\overrightarrow{CD} = \\| \\overrightarrow{CH} \\| \\times \\| \\overrightarrow{CD} \\| \\times \\cos \\left( \\widehat{DCH} \\right)$\n\nOn a $\\| \\overrightarrow{CH} \\| = \\sqrt{(-9)^2+2^2+2^2}=\\sqrt{89}$ et $\\| \\overrightarrow{CD} \\| = \\sqrt{(-3)^2+2^2+0^2}=\\sqrt{13}$ \n\ndonc $\\cos \\left( \\widehat{DCH} \\right) = \\frac{\\overrightarrow{CH} \\cdot \\overrightarrow{CD} }{ \\| \\overrightarrow{CH} \\| \\times \\| \\overrightarrow{CD} \\|}= \\frac{31}{\\sqrt{89} \\times \\sqrt{13}} $ \n\ndonc l'angle $\\widehat{DCH}$ mesure $\\arccos \\left( \\frac{31}{\\sqrt{89} \\times \\sqrt{13}} \\right)\\approx 24,3^\\circ$ donc **l'affirmation 2 est fausse**.\n\n**Affirmation 3 :** $\\overrightarrow{n}\\begin{pmatrix}2\n3\n6end{pmatrix}$ est un vecteur normal à $P$ ; $\\overrightarrow{n'} \\begin{pmatrix} 1\n -2\n3 end{pmatrix}$ est un vecteur normal à $P'$.\n\nLes vecteurs $\\overrightarrow{n}$ et $\\overrightarrow{n'}$ ne sont pas colinéaires donc les plan $P$ et $P'$ ne sont pas parallèles et sont donc sécants, leur intersection est une droite.\n\nA$( 3 ; 0 ; 0) \\in \\Delta$ (obtenu avec $t=0$) \n\n$2x_A + 3y_A + 6z_A - 6 = 2 \\times 3+3 \\times0 + 6 \\times 0 -6= 0 $ donc $A \\in P$ et $x_A - 2y_A + 3z_A - 3 =3 - 2\\times0 + 3\\times0 - 3=0$ donc $A \\in P'$\n\nDonc l'intersection des plans \\(P\\) et \\( P'\\) est une droite contenant A. Pour déterminer si cette droite est $\\Delta$, soit on prend un autre point, soit on montre qu'un vecteur dire"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-j2-ex4",
    "title": "Asie 2025 (J2) — Exercice 4",
    "year": 2025,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session J2 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-j2-ex4-u1",
        "exerciseId": "generic-2025-asie-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nDans un laboratoire, on étudie une réaction chimique dans un réacteur fermé, sous certaines conditions. Le traitement numérique des données expérimentales a permis de modéliser l'évolution de la température de cette réaction chimique en fonction du temps.\n\nL'objectif de cet exercice est d'étudier cette modélisation.\n\nLa température est exprimée en degré Celsius et le temps est exprimé en minute.\n\nDans tout l'exercice, on se place sur l'intervalle de temps $[0 ; 10]$.\n\nLes parties A et B peuvent être traitées de façon indépendante.\n\n**Partie A**\n\nDans un repère orthogonal du plan, on donne ci-dessous la courbe représentative de la fonction température en fonction du temps sur l'intervalle $[0 ; 10]$.\n\n• Déterminer, par lecture graphique, au bout de combien de temps la température redescend à sa valeur initiale à l'instant $t = 0$.\nend{enumerate}\n\n\\psset{xunit=1cm,yunit=0.1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nOn appelle $f$ la fonction température représentée par la courbe ci-dessus.\n\nOn précise que la fonction $f$ est définie et dérivable sur l'intervalle $[0 ; 10]$.\n\nOn admet que la fonction $f$ peut s'écrire sous la forme $f(t) = (at + b)e^{-0,5 t}$ où $a$ et $b$ sont deux constantes réelles.\n\n \n• On admet que la valeur exacte de $f(0)$ est 40. En déduire la valeur de $b$.\n \n• On admet que $f$ vérifie l'équation différentielle $(\\mathrm{E}): y'+ 0,5 y= 60 e^{-0,5 t}$. Déterminer la valeur de $a$.\nend{enumerate}\n\n \n\n**Partie B : Étude de la fonction $f$**\n\n \n\nOn admet que la fonction $f$ est définie pour tout réel $t$ de l'intervalle $[0 ; 10]$ par\n\n\\[f(t) = (60 t+ 40)e^{-0,5 t}\\]\n\n• Montrer que pour tout réel $t$ de l'intervalle $[0 ; 10]$, on a : $f'(t)=(40-30 t) e^{-0,5 t}$.\n\n• \n \n\n \n• Étudier le sens de variation de la fonction $f$ sur l'intervalle $[0 ; 10]$.\n\nDresser le tableau de variations de la fonction $f$ en y faisant figurer les images des valeurs présentes dans le tableau.\n\n \n• Montrer que l'équation $f(t) = 40$ admet une unique solution $\\alpha$ strictement positive sur l'intervalle $]0 ; 10]$.\n \n• Donner une valeur approchée de $\\alpha$ au dixième près et en donner une interprétation dans le contexte de l'exercice.\n end{enumerate}\n\n• On définit la température moyenne, exprimée en degré Celsius, de cette réaction chimique entre deux temps $t_{1}$ et $t_{2}$, exprimés en minute, par\n\n\\[\\frac{1}{t_{2}-t_{1}} \\int_{t_{1}}^{t_",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_equa_diff",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n\n**Partie A**\n\n• Par lecture graphique : La température initiale est $f(0) = 40$ et on observe que la température redescend à cette valeur pour $t \\approx 3,8$ minutes.\n\n• $f(t) = (a t + b) e^{-0{,}5t}$ donc $f(0)= (a \\times 0 +b ) \\times e^{0}=b$ or $f(0)=40$ donc $b = 40$.\n\n• $f$ est dérivable sur $[ 0 ; 10 ]$ comme produit de fonctions dérivables. \n\n$f=uv$ avec $u(t)=at+b$ et $v(t)=e^{-0{,}5t}$ donc $f'=u'v+v'u$ avec $u'(t)=a$ et $v'(t)=-0,5e^{-0{,}5t}$ \n\ndonc pour tout $t\\in [ 0 ; 10 ]$ , $ f'(t) = a e^{-0{,}5t} + (a t + 40)\\times \\left(-0{,}5e^{-0{,}5t} \\right)=\\left(-0{,}5 a t + a - 20\\right) e^{-0{,}5t}$\n\ndonc pour tout $t\\in [ 0 ; 10 ]$ , $f'(t) + 0{,}5 f(t) = \\left(-0{,}5 a t + a - 20\\right) e^{-0{,}5t} + 0{,}5 (a t + 40)e^{-0{,}5t}= a e^{-0{,}5t}$\n\n$f$ est solution de l'équation différentielle (E) donc $a e^{-0{,}5t} = 60 e^{-0{,}5t} \\mathbb{R}ightarrow a = 60$.\nend{enumerate}\n\n**Partie B**\n\n• Pour tout $t\\in [ 0 ; 10 ]$ , $ f'(t) =\\left(-0{,}5 a t + a - 20\\right) e^{-0{,}5t}$ avec $a=60$ on obtient $ f'(t) =(40 - 30 t) e^{-0{,}5 t}$\n\n• \n\n• Pour tout $t\\in [ 0 ; 10 ]$ , $e^{-0{,}5t}>0$ donc $f'(t)$ a le même signe que $40 - 30t$.\n\n$40-30t \\geqslant 0 \\iff -30t \\geqslant -40 \\iff t \\leqslant \\frac{4}{3}$ On en déduit le tableau de signes de $f'(t)$ et le tableau de variations de $f$ sur $ [ 0 ; 10 ]$ \n\n [Figure] \n\n$f\\left(\\frac{4}{3}\\right) = \\left(60 \\times \\frac{4}{3} + 40\\right) e^{-0,5 \\times \\frac{4}{3}} = 120e^{-\\frac{2}{3}}\\approx 61,6$ ; $f(0)=40$ et $f(10)= 640 e^{-5} \\approx 4,31$\n\n• Sur $\\left] 0 ; \\frac{4}{3} \\right]$, $f(f)>40$ donc l'équation $f(t) = 40$ n'a pas de solution. \n\n$\\left[ \\frac{4}{3} ; 10 \\right]$ : d'après les valeurs approchées calculées dans la question précédentes, $f(\\frac{4}{3}) > 40$ et $f(10) < 40$ donc $40 \\in \\left[ \\frac{4}{3} ; 10 \\right]$\n\nde plus $f$ est continue (car dérivable) et strictement décroissante donc d'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(t) = 40$ admet une unique solution $\\alpha$ dans $\\left[ \\frac{4}{3} ; 10 \\right]$\n\ndonc l'équation $f(t) = 40$ admet une unique solution $\\alpha$\nstrictement positive sur $[0 ; 10]$\n`\n\n• À l'aide de la calculatrice on trouve $\\alpha \\approx 3,8$\n\nInterprétation : La température revient à sa valeur initiale de 40°C après environ 3,8 minutes.\nend{enumerate}\n\n• \n \n\n \n• $ \\int_0^4 f(t) \\text{d}t = \\int_0^4 (60 t + 40) e^{-0{,}5t} \\text{d}t$.\n\nOn pose $u(t) = 60 t + 40$ et $v'(t) = e^{-0{,}5 t}$ alors $u'(t)=60$ et $v(t)= -2 e^{-0{,}5 t}$.\n\nles fonctions $u$ et $v$ sont dérivables et leurs fonctions dérivées sont"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-septembre-ex1",
    "title": "Asie 2025 (Septembre) — Exercice 1",
    "year": 2025,
    "center": "Asie",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session Septembre 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-septembre-ex1-u1",
        "exerciseId": "generic-2025-asie-septembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par\n\n\\[f(x)=x e^{-2 x}.\\]\n\nOn admet que $f$ est deux fois dérivable sur $\\mathbb{R}$ et on note $f'$ la dérivée de la fonction $f$.\n\nOn note $C_{f}$ la courbe représentative de $f$ dans un repère orthonormé du plan.\n\nemph{Pour chacune des affirmations suivantes, préciser si elle est vraie ou fausse, puis justifier la réponse donnée.\nToute réponse non argumentée ne sera pas prise en compte.}\n\n **Affirmation 1.** Pour tout réel $x$, on a $f'(x)=(-2 x+1) e^{-2 x}$.\n\n \n\n **Affirmation 2.** La fonction $f$ est une solution sur $\\mathbb{R}$ de l'équation différentielle :\n \\[y'+2 y=e^{-2 x}.\\]\n\n \n\n **Affirmation 3.** La fonction $f$ est convexe sur $]-\\infty ; 1]$.\n\n \n\n **Affirmation 4.** L'équation $f(x)=-1$ admet une unique solution sur $\\mathbb{R}$.\n\n \n\n **Affirmation 5.** L'aire du domaine délimité par la courbe $C_{f}$, l'axe des abscisses et les droites d'équation $x=0$ et $x=1$ est égale à $\\frac{1}{4}-\\frac{3 e^{-2}}{4}$.",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x)=x e^{-2 x}$.\n\nOn admet que $f$ est deux fois dérivable sur $\\mathbb{R}$ et on note $f'$ la dérivée de la fonction $f$.\n\nOn note $\\mathcal{C}_{f}$ la courbe représentative de $f$ dans un repère orthonormé du plan.\n\n**Affirmation 1.** Pour tout réel $x$, on a $f'(x)=(-2 x+1) e^{-2 x}$.\n\n$f(x)=x e^{-2x}$ donc $f'(x)=1 \\times e^{-2x} + x \\times (-2)e^{-2x} = \\left (-2x+1\\right )e^{-2x}$.\n\n **Affirmation 1 vraie**\n\n**Affirmation 2.** La fonction $f$ est une solution sur $\\mathbb{R}$ de l'équation différentielle :\n $y'+2 y=e^{-2 x}$.\n\n$f'(x)+2f(x)= \\left (-2x+1\\right )e^{-2x} +2xe^{-2x} = -2xe^{-2x} +e^{-2x}+2xe^{-2x}=e^{-2x}$\n\n **Affirmation 2 vraie**\n\n**Affirmation 3.** La fonction $f$ est convexe sur $]-\\infty ; 1]$.\n\n$f'(x)= \\left (-2x+1\\right )e^{-2x}$ donc $f''(x)=(-2)\\times e^{-2x} + \\left (-2x+1 \\right )\\times (-2)e^{-2x} = \\left (4x-4 \\right ) e^{-2x}$.\n\nOn étudie le signe de $f''(x)$ sur $\\mathbb{R}$.\n\n\\[ \\begin{tablvar}[intervalwidth=6em]{2}\n \n x & -\\infty & & 1 & & +\\infty\n\n \n4x-4 & & - & \\barre[0] & + & \n\n \n e^{-2x} & & + & \\barre & + & \n\n \nf''(x) & & - & \\barre[0] & + & \n\n \nf & & \\text{concave} & \\barre & \\text{convexe} & \n\n \n end{tablvar}\\]\n\n **Affirmation 3 fausse**\n\n \n\n **Affirmation 4.** L'équation $f(x)=-1$ admet une unique solution sur $\\mathbb{R}$.\n\nOn détermine le signe de $f'(x) = \\left (-2x+1\\right )e^{-2x}$ sur $\\mathbb{R}$.\n\n\\[ \\begin{tablvar}[intervalwidth=6em]{2}\n \n x & -\\infty & & \\frac{1}{2} & & +\\infty\n\n \n-2x+1 & & + & \\barre[0] & - & \n\n \n e^{-2x} & & + & \\barre & + & \n\n \nf'(x) & & + & \\barre[0] & - & \n\n \n end{tablvar}\\]\n\n• $\\lim_{x\\to -\\infty} x =-\\infty$ et $\\lim_{x\\to -\\infty} e^{-2x}=+\\infty$ donc $\\lim_{x\\to -\\infty} f(x)=-\\infty$.\n\n• $f\\left (\\frac{1}{2}\\right ) = \\frac{1}{2} e^{-2\\times \\frac{1}{2}} = \\frac{1}{2}e^{-1}>0$\n\n• $f(x)=xe^{-2x}= \\frac{1}{2}\\times \\frac{2x}{e^{2x}}$; par croissance comparée, on a $\\lim_{x\\to +\\infty} \\frac{2x}{e^{2x}}=0$ donc $\\lim_{x\\to +\\infty} f(x)=0$.\nend{list}\n\nOn établit le tableau des variations de $f$ sur $\\mathbb{R}$.\n\n\\[\\begin{tablvar}[6em]{2} \nx & -\\infty && \\frac{1}{2} && +\\infty \n \nf'(x) & & + & \\barre[0] & - & \n \n\\variations{\\mil{f} & \\bas{-\\infty} && \\haut{\\frac{1}{2}e^{-1}} && \\bas{0}} \nend{tablvar}\\]\n\n• Sur l'intervalle $\\left]-\\infty ; \\frac{1}{2}\\right]$, la fonction $f$ est continue et strictement croissante. De plus $\\lim\\limits_{x\\to -\\infty}f(x)=-\\infty$ et $f\\left(\\frac{1}{2}\\right)=\\frac{1}{2}e^{-1}>0$. Or $-1\\in \\left]-\\infty ; \\frac{1}{2}e^{-1}\\right]$ donc, d'après le corollaire du théorème des valeurs"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-septembre-ex2",
    "title": "Asie 2025 (Septembre) — Exercice 2",
    "year": 2025,
    "center": "Asie",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session Septembre 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-septembre-ex2-u1",
        "exerciseId": "generic-2025-asie-septembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}\n « emph{Dans un triangle non équilatéral, la droite d'Euler est la droite qui passe par les trois points suivants }:\n\n \n\n \n• emph{le centre du cercle circonscrit à ce triangle (cercle passant par les trois sommets de ce triangle).}\n \n• emph{le centre de gravité de ce triangle situé à l'intersection des médianes de ce triangle.}\n \n• emph{l'orthocentre de ce triangle situé à l'intersection des hauteurs de ce triangle »}.\n end{itemize}\n\n \n\n Le but de l'exercice est d'étudier un exemple de droite d'Euler.\n\n On considère un cube ABCDEFGH de côté une unité.\n\n L'espace est muni du repère orthonormé $\\left(\\mathrm{A} ; \\vec{AB} ; \\vec{AD} ; \\vec{AE}\\right)$.\n\n On note I le milieu du segment [AB] et J le milieu du segment [BG].\n end{minipage}\n \n\n [Figure] \n\n \n\n \n• Donner sans justification les coordonnées des points A, B, G, I et J.\n\n \n• \n\n \n• Déterminer une représentation paramétrique de la droite (AJ).\n\n \n• Montrer qu'une représentation paramétrique de la droite (IG) est : \\[\\left\\{\nx=\\frac{1}{2}+\\frac{1}{2} t \n y=\\phantom{\\frac{1}{2}+\\frac{1}{2}}t \n z=\\phantom{\\frac{1}{2}+\\frac{1}{2}}tend{array} \\right. \\text{ avec }t \\in \\mathbb{R}.\\]\n\n \n• Démontrer que les droites (AJ) et (IG) sont sécantes en un point S de coordonnées S$\\left(\\frac{2}{3} ; \\frac{1}{3} ; \\frac{1}{3}\\right)$.\n end{enumerate}\n\n \n• \n\n \n• Montrer que le vecteur $\\vec{n}(0 ; -1 ; 1)$ est normal au plan (ABG).\n\n \n• En déduire une équation cartésienne du plan (ABG).\n\n \n• On admet qu'une représentation paramétrique de la droite $(d)$ de vecteur directeur $\\vec{n}$ et passant par le point K de coordonnées $\\left(\\frac{1}{2} ; 0 ; 1\\right)$ est : \\[\\left\\{\n\nx=\\frac{1}{2} \n\n y= \\phantom{\\frac{1}{2}}- t \n\n z=1+tend{array} \\right. \\text{ avec }t \\in \\mathbb{R}.\\]\n\n Montrer que cette droite $(d)$ coupe le plan (ABG) en un point L de coordonnées L$\\left(\\frac{1}{2} ; \\frac{1}{2} ; \\frac{1}{2}\\right)$.\n\n \n• Montrer que le point L est équidistant des points A, B et G.\n end{enumerate}\n\n \n• Montrer que le triangle ABG est rectangle en B.\n\n \n• \n\n \n• Identifier le centre du cercle circonscrit, le centre de gravité et l'orthocentre du triangle ABG (aucune justification n'est attendue).\n\n \n• Vérifier par un calcul que ces trois points sont effectivement alignés.\n end{enumerate}\n end{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n \n\nLe but de l'exercice est d'étudier un exemple de droite d'Euler.\n\nOn considère un cube ABCDEFGH de côté une unité.\n\nL'espace est muni du repère orthonormé $\\left(\\mathrm{A} ; \\vec{AB} ; \\vec{AD} ; \\vec{AE}\\right)$.\n\nOn note I le milieu du segment [AB] et J le milieu du segment [BG].\nend{minipage}\n\n\\psset{unit=0.7cm, radius=0pt}\n\\def\\xmin{-2} \\def\\xmax{6.5} \\def\\ymin{-0.5} \\def\\ymax{5.5}\n [Figure] \nend{minipage}\n\n• On donne les coordonnées des points A, B, G, I et J:\n\nA $\\left (0 , 0 , 0 \\right )$; B $\\left (1 , 0 , 0 \\right )$; G $\\left ( 1 , 1 , 1 \\right )$; I $\\left ( \\frac{1}{2} , 0 , 0 \\right )$; J $\\left ( 1 , \\frac{1}{2} , \\frac{1}{2}\\right )$\n\n• \n \n\n \n• \nLa droite (AJ) est l'ensemble des points M $\\left (x , y , z\\right )$ tels que $\\vec{AM}$ et $\\vec{AJ}$ soient colinéaires, c'est-à-dire tels que $\\vec{AM} = k.\\vec{AJ}$ avec $k\\in\\mathbb{R}$.\n\n$\\vec{AM}$ a pour coordonnées \n$\\begin{pmatrix}\nx_{\\text{M}} - x_{\\text{A}} \n y_{\\text{M}} - y_{\\text{A}} \n z_{\\text{M}} - z_{\\text{A}}\nend{pmatrix}\n=\n\\begin{pmatrix}\nx\n y \n z\nend{pmatrix}$\net celles de $\\vec{AJ}$ sont\n$\\begin{pmatrix}\nx_{\\text{J}} - x_{\\text{A}} \n y_{\\text{J}} - y_{\\text{A}} \n z_{\\text{J}} - z_{\\text{A}}\nend{pmatrix}\n=\n\\begin{pmatrix}\n1\n \\frac{1}{2} \n[5pt] \\frac{1}{2}\nend{pmatrix}$\n\n$\\vec{AM} = k.\\vec{AJ}\n\\iff\n\\begin{pmatrix}\nx\n y \n z\nend{pmatrix}\n=\nk.\\begin{pmatrix}\n1\n \\frac{1}{2} \n[5pt] \\frac{1}{2}\nend{pmatrix}\n\\iff\n\\left \\{\n\n l}\nx & k\n\ny & \\frac{k}{2}\n[5pt]\nz & \\frac{k}{2}\nend{array}\n\\right .$\n\nLa droite (AJ) a donc pour représentation paramétrique\n$\\left \\{\n\n l }\nx & k \n\ny & \\frac{k}{2} \n[5pt]\nz & \\frac{k}{2}\nend{array}\n\\right. \\text{avec } k\\in \\mathbb{R}\n$\n\n• \n$\\left\\{\n\n l }\nx & \\frac{1}{2}+\\frac{1}{2} t \n[5pt]\ny & t \n\nz & tend{array}\n\\right. (t\\in\\mathbb{R})$\nest la représentation paramétrique d'une droite passant par le point de coordonnées \n$\\left( \\frac{1}{2} , 0 , 0\\right )$, c'est-à-dire le point I, et ayant le vecteur de coordonnées \n$\\begin{pmatrix}\n\\frac{1}{2} \n[5pt] 1 \n 1\nend{pmatrix}$\npour vecteur directeur.\n\n$\\vec{IG}$ a pour coordonnées \n$\\begin{pmatrix}\nx_{\\text{G}} - x_{\\text{I}} \n y_{\\text{G}} - y_{\\text{I}} \n z_{\\text{G}} - z_{\\text{I}}\nend{pmatrix}\n=\n\\begin{pmatrix}\n1-\\frac{1}{2}\n[5pt] 1-0 \n 1-0\nend{pmatrix}\n=\n\\begin{pmatrix}\n\\frac{1}{2}\n[5pt] 1 \n 1\nend{pmatrix}$\n\nDonc $\\left\\{\n\n l }\nx & \\frac{1}{2}+\\frac{1}{2} t \n[5pt]\ny & t \n\nz & t\nend{array} \n\\right. (t\\in\\mathbb{R})$\nest une représentation paramétrique de la droite (IG).\n\n \n• \nLes droites (AJ) et (IG) sont sécantes si et seulement si on peut trouver un couple de réels $\\left (k , t\\right )$ tel que"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-septembre-ex3",
    "title": "Asie 2025 (Septembre) — Exercice 3",
    "year": 2025,
    "center": "Asie",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session Septembre 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-septembre-ex3-u1",
        "exerciseId": "generic-2025-asie-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "4,75 points}\nDominique répond à un QCM comportant 10 questions.\n\nPour chaque question, il est proposé 4 réponses dont une seule est exacte.\n\nDominique répond au hasard à chacune des 10 questions en cochant, pour chaque question, exactement une case parmi les 4.\n\nPour chacune des questions, la probabilité qu'il réponde correctement est donc $\\frac{1}{4}$.\n\nOn note $X$ la variable aléatoire qui compte le nombre de bonnes réponses à ce QCM.\n\n• Déterminer la loi suivie par la variable aléatoire $X$ et donner les paramètres de cette loi.\n\n• Quelle est la probabilité que Dominique obtienne exactement 5 bonnes réponses ? Arrondir le résultat à $10^{-4}$ près.\n\n• Donner l'espérance de $X$ et interpréter ce résultat dans le contexte de l'exercice.\n\n• On suppose dans cette question qu'une bonne réponse rapporte un point et qu'une mauvaise réponse fait perdre 0,5 point. La note finale peut donc être négative.\n\nOn note $Y$ la variable aléatoire qui donne le nombre de points obtenus.\n\n \n\n \n• Calculer $P(Y=10)$, on donnera la valeur exacte du résultat.\n\n \n• À partir de combien de bonnes réponses la note finale de Dominique est-elle positive ? Justifier.\n\n \n• Calculer $P(Y \\leqslant 0)$, on donnera une valeur approchée au centième.\n\n \n• Montrer que $Y=1,5 X-5$.\n\n \n• Calculer l'espérance de la variable aléatoire $Y$.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "4,75 points}\n\nDominique répond à un QCM comportant 10 questions.\nPour chaque question, il est proposé 4 réponses dont une seule est exacte.\nDominique répond au hasard à chacune des 10 questions en cochant, pour chaque question, exactement une case parmi les 4.\nPour chacune des questions, la probabilité qu'il réponde correctement est donc $\\frac{1}{4}$.\n\nOn note $X$ la variable aléatoire qui compte le nombre de bonnes réponses à ce QCM.\n\n• \nPour chaque question, il y a deux issues possibles: Dominique donne la bonne réponse, avec une probabilité $p=\\frac{1}{4}$, ou Dominique donne une mauvaise réponse.\n\nOn effectue cette expérience élémentaire 10 fois et de façon indépendante.\n\nLa variable aléatoire $X$ qui compte le nombre de bonnes réponses à ce QCM suit donc la loi binomiale de paramètres $n=10$ et $p=\\frac{1}{4}$.\n\n• \nLa probabilité que Dominique obtienne exactement 5 bonnes réponses est :\n\n$P\\left (X=5\\right ) = \\binom{10}{5} \\times \\left (\\frac{1}{4}\\right )^5 \\times \\left (1-\\frac{1}{4}\\right )^{10-5}\\approx 0,0584$\n\n• \nL'espérance de $X$ est $E(X)=np = 10\\times \\frac{1}{4}= 2,5$.\n\nEn procédant comme Dominique, un élève aura en moyenne $2,5$ bonnes réponses.\n\n• On suppose dans cette question qu'une bonne réponse rapporte un point et qu'une mauvaise réponse fait perdre $0,5$ point. La note finale peut donc être négative.\n\nOn note $Y$ la variable aléatoire qui donne le nombre de points obtenus.\n\n \n\n \n• \nPour réaliser l'évènement $(Y=10)$, il faut que toutes les réponses soient justes donc:\n$P\\left (Y = 10\\right )=P\\left (X = 10\\right ) = \\left (\\frac{1}{4}\\right )^{10}$. \n \n \n• \n\n• On a vu que $(Y = 10)$ équivalait à $(X=10)$.\n\n• Si $X = 9$, il y a 9 bonnes réponses qui rapportent 9 points, et une mauvaise réponse qui en retire un demi; donc $Y=8,5$.\n\n• Si $X = 8$, il y a 8 bonnes réponses qui rapportent 8 points, et deux mauvaises réponses qui retirent deux demi-points; donc $Y=7$.\n\n• Etc.\nend{list}\n\nOn regroupe tous les résultats possibles dans un tableau.\n\n X|}}\n \n$X$ & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10\n\n \n$Y$ & $-5$ & $-3,5$ & $-2$ & $-0,5$ & $1$ & $2,5$ & $4$ & $5,5$ & $7$ & $8,5$ & $10$ \n\n \nend{tabularx}\nend{center}\n\nDonc la note finale de Dominique est positive à partir de 4 bonnes réponses.\n\n \n• \nD'après le tableau précédent, $P\\left (Y\\leqslant 0\\right )=P\\left (X\\leqslant 3\\right )$.\n\nDonc $P\\left (Y\\leqslant 0\\right ) \\approx 0,78$.\n\n \n• \n$X$ prend toutes les valeurs entières entre 0 et 10. \n\nPour $X$ bonnes réponses qui rapportent $X$ points, il y en a $10-X$ mauvaises qui retirent $0,5\\left (10-X\\right )$ points.\n\nDonc $Y=X-0,5\\"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-septembre-ex4",
    "title": "Asie 2025 (Septembre) — Exercice 4",
    "year": 2025,
    "center": "Asie",
    "day": "Septembre",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session Septembre 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-septembre-ex4-u1",
        "exerciseId": "generic-2025-asie-septembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5,25 points}\n\nSoit $n$ un entier naturel non nul.\n\nDans le cadre d'une expérience aléatoire, on considère une suite d'évènements $A_{n}$ et on note $p_{n}$ la probabilité de l'évènement $A_{n}$.\n\nPour les parties **A** et **B** de l'exercice, on considère que :\n\n• Si l'évènement $A_{n}$ est réalisé alors l'évènement $A_{n+1}$ est réalisé avec une probabilité 0,3.\n\n• Si l'évènement $A_{n}$ n'est pas réalisé alors l'évènement $A_{n+1}$ est réalisé avec une probabilité 0,7.\nend{itemize}\n\nOn suppose que $p_{1}=1$.\n\n\\subsection*{Partie A :}\n\n• Recopier et compléter les probabilités sur les branches de l'arbre des probabilités ci-dessous:\n\n [Figure] \nend{center}\n\n• Montrer que $p_{3}=0,58$.\n\n• Calculer la probabilité conditionnelle $P_{A_{3}}\\left(A_{2}\\right)$, arrondir le résultat à $10^{-2}$ près.\nend{enumerate}\n\n\\subsection*{Partie B :}\n\n Dans cette partie, on étudie la suite $\\big(p_{n}\\big)$ avec $n \\geqslant 1$.\n\n• Recopier et compléter les probabilités sur les branches de l'arbre des probabilités ci-dessous :\n\n [Figure] \n end{center}\n \n• \n\n \n• Montrer que, pour tout entier naturel $n$ non nul : $p_{n+1}=-0,4 p_{n}+0,7$.\n end{enumerate}\n On considère la suite $\\big(u_{n}\\big)$, définie pour tout entier naturel $n$ non nul par : \n\n$u_{n}=p_{n}-0,5$.\n\n \n\n \n• Montrer que $\\big(u_{n}\\big)$ est une suite géométrique dont on précisera la raison et le premier terme.\n\n \n• En déduire l'expression de $u_{n}$, puis de $p_{n}$ en fonction de $n$.\n\n \n• Déterminer la limite de la suite $\\big(p_{n}\\big)$.\n end{enumerate}\nend{enumerate}\n\n\\subsection*{Partie C :}\n\nSoit $x \\in ]0 ; 1[$, on suppose que $P_{\\overline{A_{n}}}\\left(A_{n+1}\\right)=P_{A_{n}}\\left(\\overline{A_{n+1}}\\right)=x$. On rappelle que $p_{1}=1$.\n\n• Montrer que pour tout entier naturel $n$ non nul : $p_{n+1}=(1 - 2x) p_{n}+x$.\n\n• Démontrer par récurrence sur $n$ que, pour tout entier naturel $n$ non nul :\n \\[p_{n}=\\frac{1}{2}(1-2 x)^{n-1}+\\frac{1}{2}\\]\n\n• Montrer que la suite $\\big(p_{n}\\big)$ est convergente et donner sa limite.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5,25 points}\n\nSoit $n$ un entier naturel non nul.\n\nDans le cadre d'une expérience aléatoire, on considère une suite d'évènements $A_{n}$ et on note $p_{n}$ la probabilité de l'évènement $A_{n}$.\n\n• Si l'évènement $A_{n}$ est réalisé alors l'évènement $A_{n+1}$ est réalisé avec une probabilité 0,3.\n\n• Si l'évènement $A_{n}$ n'est pas réalisé alors l'évènement $A_{n+1}$ est réalisé avec une probabilité 0,7.\nend{list}\n\nOn suppose que $p_{1}=1$.\n\n\\subsection*{Partie A :}\n\n• On complète l'arbre des probabilités ci-dessous:\n\n\\pstree[treemode=R,nodesep=4pt,levelsep=2.5cm,treesep=1cm]{\\TR{$A_1$}}\n{\n \\pstree{\\TR{$A_2$}\\naput{\\blue $0,3$}}\n {\n \\TR{$A_3$}\\naput{\\blue $0,3$}\n \\TR{$\\overline{A_3}$}\\nbput{\\blue $0,7$}\n }\n \\pstree{\\TR{$\\overline{A_2}$}\\nbput{$0,7$}}\n {\n \\TR{$A_3$}\\naput{\\blue $0,7$}\n \\TR{$\\overline{A_3}$}\\nbput{\\blue $0,3$}\n }\n}\n\nend{center}\n\n• \n$\\left \\{ A_2 , \\overline{A_2} \\right \\}$ forme une partition donc, d'après la formule des probabilités totales:\n\n$\\aligned\nP\\left (A_3\\right )\n& = P\\left (A_2 \\cap A_3\\right ) +P\\left (\\overline{A_2} \\cap A_3\\right )\n= P\\left (A_2\\right ) \\times P_{A_2}\\left (A_3\\right ) + P\\left (\\overline{ A_2} \\right ) \\times P_{\\overline{ A_2} }\\left (A_3\\right )\n\n& = 0,3\\times 0,3+0,7\\times 0,7 = 0,58\nendaligned$\n\n• \n$P_{A_{3}}\\left(A_{2}\\right) = \\frac{P\\left (A_2 \\cap A_3\\right )}{P\\left ( A_3\\right )}\n= \\frac{0,3\\times 0,3}{0,58}\\approx 0,16$\nend{enumerate}\n\n\\subsection*{Partie B :}\n\n Dans cette partie, on étudie la suite $\\big(p_{n}\\big)$ avec $n \\geqslant 1$.\n\n• On complète l'arbre des probabilités ci-dessous :\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=4pt,levelsep=2.5cm,treesep=1cm]{\\TR{}}\n{\n\\pstree[nodesepA=4pt]{\\TR{$A_{n}$}\\naput{$p_n$}}\n {\n \\TR{$A_{n+1}$}\\naput{\\blue $0,3$}\n \\TR{$\\overline{A_{n+1}}$}\\nbput{\\blue $0,7$}\n }\n\\pstree[nodesepA=4pt]{\\TR{$\\overline{A_{n}}$}\\nbput{\\blue $1-p_n$}}\n {\n \\TR{$A_{n+1}$}\\naput{\\blue $0,7$}\n \\TR{$\\overline{A_{n+1}}$}\\nbput{\\blue $0,3$}\n }\n}\n\nend{center}\n \n \n• \n\n \n• \n$\\left \\{ A_{n} , \\overline{A_n} \\right \\}$ forme une partition donc, d'après la formule des probabilités totales:\n\n$\\aligned\np_{n+1} = P\\left (A_{n+1}\\right )\n& = P\\left (A_n \\cap A_{n+1}\\right ) +P\\left (\\overline{A_n} \\cap A_{n+1}\\right )\n\n& = P\\left (A_n\\right ) \\times P_{A_n}\\left (A_{n+1}\\right ) + P\\left (\\overline{ A_n} \\right ) \\times P_{\\overline{ A_n} }\\left (A_{n+1}\\right )\n\n& = p_n\\times 0,3+\\left (1-p_n\\right ) \\times 0,7\n= 0,3p_n +0,7-0,7p_n = -0,4p_n + 0,7\nendaligned$\n end{enumerate}\n On considère la suite $\\left (u_{n}\\right )$, définie pour tout entier naturel $n$ non nul par : \n$u_{n}=p_{n}-0,5$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-j1-ex2",
    "title": "Asie 2025 (J1) — Exercice 2",
    "year": 2025,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session J1 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-j1-ex2-u1",
        "exerciseId": "generic-2025-asie-j1-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}\n\nUne entreprise qui fabrique des jouets doit effectuer des contrôles de conformité avant leur commercialisation. Dans cet exercice, on s'intéresse à deux tests effectués par l'entreprise de jouets : un test emph{de fabrication} et un test emph{de sécurité}.\n\nÀ la suite d'un grand nombre de vérifications, l'entreprise affirme que:\n\n• 95 \\% des jouets réussissent le test de fabrication ;\n\n• Parmi les jouets qui réussissent le test de fabrication, 98 \\% réussissent le test de sécurité ;\n\n• 1 \\% des jouets ne réussissent aucun des deux tests.\nend{itemize}\n\nOn choisit au hasard un jouet parmi les jouets produits. On note:\n\n• $F$ l'évènement : « le jouet réussit le test de fabrication » ;\n\n• $S$ l'évènement : « le jouet réussit le test de sécurité ».\nend{itemize}\n\n\\subsection*{Partie A}\n\n• À partir des données de l'énoncé, donner les probabilités $P(F)$ et $P_F(S)$.\n\n• \n \n\n \n• Construire un arbre pondéré qui illustre la situation avec les données disponibles dans l'énoncé.\n \n• Montrer que $P_{\\overline{F}}\\left(\\overline{S}\\right) = 0,2$.\nend{enumerate}\n\n• Calculer la probabilité que le jouet choisi réussisse les deux tests.\n\n• Montrer que la probabilité que le jouet réussisse le test de sécurité vaut 0,97 arrondi au centième.\n\n• Lorsque le jouet a réussi le test de sécurité, quelle est la probabilité qu'il réussisse le test de fabrication? Donner une valeur approchée du résultat au centième.\nend{enumerate}\n\n\\subsection*{Partie B}\n\nOn prélève au hasard dans la production de l'entreprise un lot de $n$ jouets, où $n$ est un entier strictement positif. On suppose que ce prélèvement se fait sur une quantité suffisamment grande de jouets pour être assimilé à une succession de $n$ tirages indépendants avec remise.\n\nOn rappelle que la probabilité qu'un jouet réussisse le test de fabrication est égale à $0,95$.\n\nSoit $S_n$ la variable aléatoire qui compte le nombre de jouets ayant réussi le test de fabrication. On\nadmet que $S_n$ suit la loi binomiale de paramètres $n$ et $p = 0,95$.\n\n• Exprimer l'espérance et la variance de la variable aléatoire $S_n$ en fonction de $n$.\n\n• Dans cette question, on pose $n = 150$.\n \n\n \n• Déterminer une valeur approchée à $10^{-3}$ près de $P\\left(S_{150} = 145\\right)$. Interpréter ce résultat dans le contexte de l'exercice.\n \n• Déterminer la probabilité qu'au moins 94 \\% des jouets de ce lot réussissent le test de\nfabrication. D",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_denombrement",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nPuisqu'on choisit un jouet au hasard dans la production, on est en situation d'équiprobabilité, et donc les proportions sont assimilables à des probabilités.\n\n**Partie A**\n\n \n• D'après l'énoncé $95 \\%$ des jouets réussissent le test de fabrication et, parmi les jouets qui réussissent le test de fabrication, $98 \\%$ réussissent le test de sécurité, donc $P(F) = 0,95$ et $P_{F}(S) = 0,98$.\n\n \n• \n \n\n \n• Un arbre pondéré qui illustre la situation avec les données disponibles dans l'énoncé (ainsi que les probabilités d'évènement contraire, triviales) est :\n\n \n \n [Figure] \n \n\n \n• D'après l'énoncé $1 \\%$ des jouets ne réussissent aucun des deux tests donc $P\\big( \\overline{F}\\cap \\overline{S}\\big)= 0,01$.\n\n$P_{\\overline{F}}\\big(\\overline{S}\\big)= \\frac{P\\big( \\overline{F}\\cap \\overline{S}\\big)}{P\\big( \\overline{F}\\big)} = \\frac{0,01}{0,05}=0,2$\n\nL'arbre complet est donc :\n\n \n \n [Figure] \n \n end{enumerate}\n\n• $P\\big( F\\cap S) = P(F) \\times P_{F}(S)=0,95 \\times 0,98 = 0,931$\n\nLa probabilité que le jouet choisi réussisse les deux tests est égale à $0,93$.\n\n \n• Les évènements $F$ et $\\overline{F}$ forment une partition de l'univers, donc, d'après la formule des probabilités totales : $P(S) = P\\big( F\\cap S\\big) + P\\big( \\overline{F}\\cap S\\big) $\n\nOn a donc : $P(S)=0,931 + 0,05\\times 0,8 = 0,971$.\n\nLa probabilité que le jouet réussisse le test de sécurité vaut, $0,97$ arrondi au centième.\n\n \n• $P_{S}(F)= \\frac{P(F\\cap S)}{P(S)} = \\frac{0,931}{0,971}\\approx 0,9588$\n\nLa probabilité qu'un jouet réussisse le test de fabrication sachant qu'il a réussi le test de sécurité vaut $0,96$, arrondi au centième.\nend{enumerate}\n\n**Partie B**\n\n \n• $S_{n}$ suit la loi binomiale de paramètres $n$ et $p = 0,95$ donc :\n\n$E\\left(S_n\\right)=n\\times p = 0,95n$ et $V(X)=np(1-p)= n \\times 0,95 \\times 0,05 = 0,0475n$.\n\n \n• Dans cette question, on pose $n = 150$.\n \n\n \n• \n $\n P\\left(S_{150}=145\\right)\n & = \\binom{150}{145}\\times 0,95^{145}\\times 0,05^{150 - 145}\n\n & = 591600030\\times 0,95^{145} \\times 0,05^{5}\n\n & \\approx 0,10884\n end{aligned}$.\n\nFinalement, avec les consignes d'arrondi : $P\\left(S_{150}= 145\\right) \\approx 0,109$\n\nDans le contexte de l'exercice, dans environ 10,9\\% des cas, 145 jouets sur les 150 du lot réussissent le test de fabrication.\n \n• $94\\%$ des jouets de ce lot correspond à 141 jouets.\n\nÀ l'aide de la calculatrice : $P\\left(S_{150} \\geqslant 141\\right) \\approx 0,78088$\n\n La probabilité qu'au moins $94\\%$ des jouets de ce lot réussissent le test de fabrication vaut $0,781$ à $10^{-3}$ près.\n end{enumerate}\n\n \n• Dans cette question, l'entier naturel non"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-asie-j1-ex4",
    "title": "Asie 2025 (J1) — Exercice 4",
    "year": 2025,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session J1 2025 (Asie).",
    "units": [
      {
        "id": "generic-2025-asie-j1-ex4-u1",
        "exerciseId": "generic-2025-asie-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5 points}\n\nOn considère la fonction $f$ définie sur l'intervalle $]0 ; + \\infty[$ par\n\n\\[f(x) = \\frac{e^{\\sqrt{x}}}{2\\sqrt{x}}\\]\n\net on appelle $\\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé.\n\n• On définit la fonction $g$ sur l'intervalle $]0 ; + \\infty[$ par $g(x) = e^{\\sqrt{x}}$.\n \n\n \n• Montrer que $g'(x) = f(x)$ pour tout $x$ de l'intervalle $]0 ; + \\infty[$.\n \n• Pour tout réel $x$ de l'intervalle $]0 ; + \\infty[$, calculer $f'(x)$ et montrer que:\n\n\\[f'(x) = \\frac{e^{\\sqrt{x}}\\left(\\sqrt x - 1\\right)}{4x\\sqrt x}.\\]\n end{enumerate}\n\n• \n \n\n \n• Déterminer la limite de la fonction $f$ en $0$.\n \n• Interpréter graphiquement ce résultat.\n end{enumerate}\n\n• \n \n\n \n• Déterminer la limite de la fonction $f$ en $+ \\infty$.\n \n• Étudier le sens de variation de la fonction $f$ sur $]0 ; + \\infty[$.\n\nDresser le tableau de variations de la fonction $f$ en y faisant figurer les limites aux bornes de l'intervalle de définition.\n \n• Montrer que l'équation $f(x) = 2$ admet une unique solution sur l'intervalle $[1 ; +\\infty[$ et donner une valeur approchée à $10^{-1}$ près de cette solution.\n end{enumerate}\n\n• On pose $I = \\int_1^2 f(x) \\text{d}x$.\n \n\n \n• Calculer $I$.\n \n• Interpréter graphiquement le résultat.\n end{enumerate}\n\n• On admet que la fonction $f$ est deux fois dérivable sur l'intervalle $]0 ; + \\infty[$ et que:\n\n\\[f\"(x) = \\frac{e^{\\sqrt{x}}\\left(x - 3\\sqrt x + 3\\right)}{8x^2\\sqrt x}.\\]\n\n \n\n \n• En posant $X = \\sqrt x$, montrer que $x - 3\\sqrt x + 3 > 0$ pour tout réel $x$ de l'intervalle $]0 ; + \\infty[$.\n \n• Étudier la convexité de la fonction $f$ sur l'intervalle $]0 ; + \\infty[$.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nOn considère $f$ la fonction définie sur l'intervalle $]0; +\\infty[$ par $f(x) = \\frac{e^{\\sqrt{x}}}{2 \\sqrt{x}}$ et on appelle $C_f$ sa courbe représentative dans un repère orthonormé.\n\n• On définit la fonction $g$ sur l'intervalle $]0 ; +\\infty[$ par $g(x) = e^{\\sqrt{x}}$\n \n\n \n• La fonction $g$ est continue et dérivable sur $]0 ; +\\infty[$, donc $\\forall x \\in ]0 ; +\\infty[$,\n\n$g'(x) = \\frac{1}{2\\sqrt{x}}\\times e^{\\sqrt{x}}= \\frac{e^{\\sqrt{x}}}{2\\sqrt{x}} = f(x)$.\n \n• La fonction $f$ est continue et dérivable sur $]0 ; +\\infty[$, donc $\\forall x \\in ]0 ; +\\infty[$,\n \n$f'(x) = \\frac{\\frac{1}{2\\sqrt{x}}e^{\\sqrt{x}}\\times2\\sqrt{x}-e^{\\sqrt{x}}\\times 2\\frac{1}{2\\sqrt{x}}}{(2\\sqrt{x})^2} = \\frac{e^{\\sqrt{x}}-\\frac{e^{\\sqrt{x}}}{\\sqrt{x}}}{4x}=\\frac{\\frac{\\sqrt{x}e^{\\sqrt{x}}-e^{\\sqrt{x}}}{\\sqrt{x}}}{4x}= \\frac{e^{\\sqrt{x}} (\\sqrt{x} - 1)}{4 x \\sqrt{x}}$.\n end{enumerate}\n \n• \n \n\n \n• $ \\lim\\limits_{x \\to 0} e^{\\sqrt{x}}=1$ et $ \\lim\\limits_{x \\to 0} 2\\sqrt{x}=0$ avec $\\frac{e^{\\sqrt{x}}}{2 \\sqrt{x}} > 0$ donc $ \\lim\\limits_{x \\to 0}f(x)=+\\infty$.\n \n• Donc $C_f$ admet une asymptote verticale d'équation $x=0$.\n end{enumerate}\n \n• \n \n\n \n• D'après les croissances comparées, $ \\lim\\limits_{u \\to +\\infty} \\frac{e^u}{u}=+\\infty$ donc par composition de limites (en posant $u(x)=\\sqrt{x}$) $\\lim\\limits_{x \\to +\\infty} f(x)=+\\infty$.\n \n• $\\forall x \\in ]0 ; +\\infty[$, $e^{\\sqrt{x}}>0$ et $4 x \\sqrt{x}>0$ donc $f'(x)$ a le même signe que $\\sqrt{x}-1$.\n\n$\\sqrt{x}-1\\geqslant 0 \\iff \\sqrt{x}\\geqslant1 \\iff x\\geqslant1$\n\n [Figure] \nend{center}\n \n• La fonction $f$ est continue et strictement croissante sur l'intervalle $[1 ; +\\infty[$ à valeurs dans $\\left[\\frac{e}{2} ; +\\infty\\right[$. Or $2\\in \\left[\\frac{e}{2} ; +\\infty\\right[$ (car $\\frac{e}{2}<2$) donc d'après le corollaire du TVI, l'équation $f(x) = 2$ admet une unique solution notée $\\alpha$ dans $[1;+\\infty[$.\n\nÀ la calculatrice : $\\alpha\\approx 4,6$.\n end{enumerate}\n \n• $I = \\int_1^2 f(x) \\text{d}x$.\n \n\n \n• $\\forall x \\in [1 ; 2]$, $f(x)=\\frac{e^{\\sqrt{x}}}{2 \\sqrt{x}}=\\frac{1}{2\\sqrt{x}} \\times {e^{\\sqrt{x}}}$.\nEn remarquant que la dérivée de la fonction $g$ est la fonction $f$, donc $g$ est une primitive de $f$.\n\nDonc $I = \\int_1^2 f(x) dx=\\left[g(x)\\right]_1^2=\\left[e^{\\sqrt{x}}\\right]_1^2= e^{\\sqrt{2}}- e$\n \n• L'aire du domaine $\n 1\\leqslant x \\leqslant 2 \n 0\\leqslant y \\leqslant f(x)end{cases}$ est égale à $e^{\\sqrt{2}}- e$.\n \n$I$ est donc l’aire du domaine compris entre $\\mathcal{C}_f$ , l’axe des abscisses et les droites d’équation $x =1$ et $x =2$.\n end{enumerate}\n \n• $\\forall x \\in ]0 ; +\\inf"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-nouvelle-caledonie-novembre-ex1",
    "title": "Nouvelle-Calédonie 2025 (Novembre) — Exercice 1",
    "year": 2025,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session Novembre 2025 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2025-nouvelle-caledonie-novembre-ex1-u1",
        "exerciseId": "generic-2025-nouvelle-caledonie-novembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\nOn dispose d’un sac et de deux urnes A et B.\n\n• Le sac contient 4 boules : 1 boule avec la lettre A et 3 boules avec la lettre B.\n\n• L’urne A contient 5 billets : 3 billets de $50$ euros et 2 billets de $10$ euros.\n\n• L’urne B contient 4 billets : 1 billet de $50$ euros et 3 billets de $10$ euros.\nend{itemize}\n\nn°indent\nUn joueur prend au hasard une boule dans le sac :\n\n• si c’est une boule avec la lettre A, il prend au hasard un billet dans l’urne A.\n\n• si c’est une boule avec la lettre B, il prend au hasard un billet dans l’urne B.\nend{itemize}\n\nn°indent\n\nOn note les évènements suivants :\n\n• $A$ : le joueur obtient une boule avec la lettre A.\n\n• $C$ : le joueur obtient un billet de 50 euros.\nend{itemize}\n\n• Recopier et compléter l'arbre ci-contre représentant la situation.\n\n• Quelle est la probabilité de l'évènement « emph{le joueur obtient une boule avec la lettre {\\rm A} et un billet de $50$ }€ ?\n\n• Démontrer que la probabilité $P(C)$ est égale à 0,3375.\nend{enumerate}\nend{minipage}\n\n\\pstree[treemode=R,levelsep=2cm]{\\TR{}}\n{\\pstree{\\TR{$ A $}\\taput{\\ldots}}\n {\\TR{ $C$} \\taput{\\ldots}\n \\TR{ $\\overline{C}$} \\tbput{\\ldots}\n }\n\\pstree{\\TR{ $\\overline{A} $}\\tbput{\\ldots}}\n {\\TR{ $C$} \\taput{\\ldots}\n \\TR{ $\\overline{C}$} \\tbput{\\ldots}\n }\n}\nend{center}\nend{minipage}\n\n• Le joueur a obtenu un billet de 10 euros.\n\nL'affirmation « emph{Il y a plus de $80 \\%$ de chances qu'il ait au préalable obtenu une boule avec la lettre} B » est-elle vraie ? Justifier.\n\n• On note $X_1$ la variable aléatoire qui donne la somme, en euros, obtenue par le joueur.\n\nExemple : si le joueur obtient un billet de $50$ €, on a $X_1 = 50$.\n\nMontrer que l'espérance $E(X_1)$ est égale à $23,50$ et que la variance $V(X_1)$ est égale à $357,75$.\n\n• Après avoir remis la boule dans le sac et le billet dans l'urne où il a été pris, le joueur joue une deuxième partie. On note $X_2 $ la variable aléatoire qui donne la somme obtenue par le joueur lors de cette deuxième partie.\n\nOn note $Y$ la variable aléatoire ainsi définie : $Y = X_1 + X_2$.\n \n\n \n• Montrer que $E(Y) = 47$.\n \n• Expliquer pourquoi on a $V(Y) = V(X_1) + V(X_2)$\n end{enumerate}\n\n• Le joueur joue de même une troisième, une quatrième,\\ldots, une centième partie.\n\nOn définit donc de la même façon les variables aléatoires $X_3, X_4, \\ldots, X_{100}$.\n\nOn note $Z$ la variable aléatoire définie par $Z = X_1 + X_2 + \\ldots + X_{10",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n \n• \n \n\n \n• Coordonnées du milieu I de [AB] :\n \\[\\mathrm{I}\\ :\\ \\left(\\frac{-3+2}{2} ; \\frac{0+2}{2} ; \\frac{-1+0}{2}\\right) = \\boxed{\\left(-\\frac{1}{2} ; 1 ; -\\frac{1}{2}\\right)}\\]\n \n• $\\mathcal{P}$ est orthogonal à (AB) donc $\\vec{AB}$ est un vecteur normal à $\\mathcal{P}$.\n \\[\\vec{AB} = (2-(-3) ; 2-0 ; 0-(-1)) = (5 ; 2 ; 1)\\]\n Puisque $\\vec{AB}$ est un vecteur normal à $\\mathcal{P}$, une équation cartésienne de $\\mathcal{P}$ est de la forme :\n \n\\[5x + 2y + z + d = 0\\]\n\nPuisque I est un point de $\\mathcal{P}$, on a :\n \n\\[d = -\\left[5 \\times \\left(-\\frac{1}{2}\\right) + 2 \\times 1 - \\frac{1}{2}\\right] = -\\left(-\\frac{5}{2} + 2 - \\frac{1}{2}\\right) = 1\\]\n \nDonc une équation cartésienne de $\\mathcal{P}$ est :\n \n\\[\\boxed{5x + 2y + z + 1 = 0}\\]\n \n• Si C et D sont des points de $\\mathcal{P}$, alors leurs coordonnées respectives vérifient l'équation de $\\mathcal{P}$ :\n \\[5 \\times (-1) + 2 \\times \\frac{1}{2} + 3 + 1 = -5 + 1 + 4 = 0\\]\n Donc C est bien un point de $\\mathcal{P}$.\n \\[5 \\times (-6) + 2 \\times 0 - 1 + 1 = -30\\]\n Donc D n'est pas un point de $\\mathcal{P}$.\n end{enumerate}\n \n• \n \n\n \n• Puisque $\\Delta$ est orthogonale au plan $\\mathcal{P}$, un vecteur normal à $\\mathcal{P}$ est un vecteur directeur de $\\Delta$. Donc d'après la question **1. b.** {} $\\vec{\\mathrm{AB}}$ est un vecteur directeur de $\\Delta$.\n \nLa droite $\\Delta$ est la droite de vecteur directeur $\\vec{AB}(5 ; 2 ; 1)$ et passant par $\\mathrm{D} \\left(-6 ; 0 ; -1\\right)$, donc une représentation paramétrique de $\\Delta$ est :\n\n\\[\\boxed{\\left\\{\nx &=& -6 + 5k \n y &=& 2k \n z &=& -1 + k end{array} \\right. k \\in \\mathbb{R}}.\\]\n \n• Le projeté orthogonal H de D sur le plan $\\mathcal{P}$ est le point d'intersection de $\\Delta$ et de $\\mathcal{P}$ car $\\Delta$ est la droite orthogonale à $\\mathcal{P}$ passant par D.\n \nLes coordonnées de H vérifient l'équation de $\\Delta$ et celle de $\\mathcal{P}$ donc du système :\n\n\\[\\left\\{\nx &=& -6 + 5k \n y &=& 2k \n z &=& -1 + k \n 5x + 2y + z + 1 &=& 0end{array} \\right. \\]\n\nCe qui entraine :\n\n\\[5 \\times (-6 + 5k) + 2 \\times 2k - 1 + k + 1 = 0 \\iff -30 + 25 k + 4k + k = 0 \\iff 30 k = 30 \\iff \\boxed{k = 1}\\]\n\nOn a alors :\n\n\\[\\left\\{\nx_{\\mathrm{H}} &=& -6 + 5 \\times 1 \n y_{\\mathrm{H}} &=& 2 \\times 1 \n z_{\\mathrm{H}} &=& -1 + 1end{array} \\right. \\iff \\left\\{\nx_{\\mathrm{H}} &=& -1 \n y_{\\mathrm{H}} &=& 2 \n z_{\\mathrm{H}} &=& 0 end{array} \\right.\\]\n Les coordonnées du point H sont donc $\\boxed{\\mathrm{H}(-1 ; 2 ; 0)}$.\n \n• La distance du point D au plan $\\mathcal{P}$ est la longueur DH :\n \\[\\mathrm{DH} = \\sqrt{\\big[-1-(-6)\\big]^2 + (0-2)^2 + (-1-0)^2} = \\sqrt"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-nouvelle-caledonie-novembre-ex2",
    "title": "Nouvelle-Calédonie 2025 (Novembre) — Exercice 2",
    "year": 2025,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session Novembre 2025 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2025-nouvelle-caledonie-novembre-ex2-u1",
        "exerciseId": "generic-2025-nouvelle-caledonie-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "4 points}\n\nDans l'espace rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}), on considère les points :\n\nA$(4 ; -4 ; 4)$, B$(5 ; -3 ; 2)$, C$(6 ; - 2; ; 3)$, D(5 ; 1 ; 1)\nend{center}\n\n• Démontrer que le triangle ABC est rectangle en $B$.\n\n• Justifier qu’une équation cartésienne du plan (ABC) est :\n\n\\[\nx - y - 8 = 0.\n\\]\n\n• On note $d$ la droite passant par le point $D$ et orthogonale au plan (ABC).\n\n \n\n \n• Déterminer une représentation paramétrique de la droite $d$.\n \n• On note H le projeté orthogonal du point $D$ sur le plan $(ABC)$.\n \nDéterminer les coordonnées du point H.\n \n• Montrer que DH $= 2\\sqrt 2$.\n end{enumerate}\n\n• \n \n\n \n• Montrer que le volume de la pyramide ABCD est égal à $2$.\n\nOn rappelle que le volume V d'une pyramide se calcule à l'aide de la formule :\n\\[V = \\frac13 \\times \\mathcal{B} \\times h\\]\noù $\\mathcal{B}$ est l'aire d'une base de la pyramide et $h$ la hauteur correspondante.\n \n• On admet que l'aire du triangle BCD est égale à $\\frac{\\sqrt{42}}{2}$.\n\nEn déduire la valeur exacte de la distance du point A au plan (BCD).\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\nLes trois parties peuvent être traitées de façon indépendante.\nend{center}\n\nUn village organise une fête.\n\n**Partie A**\n\n \n• Choisir 3 personnes parmi les 15 revient à faire une combinaison de 3 parmi 15 (il n'y a ni remise ni ordre) :\n\n \\[\\binom{15}{3} = \\frac{15 !}{3 ! \\times 12 !} = \\boxed{455}.\\]\n \nIl y a donc **455** façons de choisir les 3 personnes.\n \n• On choisit 1 homme parmi les 5 et 2 femmes parmi les 10. On a donc :\n \\[\\binom{5}{1} \\times\\binom{10}{2} = 5 \\times 45 = \\boxed{225}.\\]\n \nIl y a donc **225** façons de choisir les 3 personnes en respectant le souhait des organisateurs.\nend{enumerate}\n\n**Partie B**\n\n• D'après l'énoncé $P(V) = 0,2$ donc $P\\left(\\overline{V}\\right) =1 - 0,2 = 0,87$, $P_{V}(B) = 0,75$, donc $P_{V}\\left(\\overline{B}\\right) = 1 - 0,75 = 0,25$.\n \n\n{\\psset{treemode=R, treesep=0.75cm, nodesep=3pt, levelsep=2.5cm, nrot=:U}\n\\pstree{\\Tp}\n{\n \\pstree{\\TR{$V$}\\naput{$0,2$}}{\n \\TR{$B$}\\naput{$0,75$}\n \\TR{$\\overline{B}$}\\nbput{$0,25$}}\n \\pstree{\\TR{$\\overline{V}$}\\nbput{$0,8$}}{\n \\TR{$B$}\n \\TR{$\\overline{B}$}}}\n}\n end{center}\n \n• On calcule $P\\left(V \\cap B\\right)$ :\n\n\\[P\\left(V \\cap B\\right) = 0,2 \\times 0,75 = \\boxed{0,15}.\\]\n \nLa probabilité que le participant habite le village et consomme une boisson est donc \\boldmath $0,15$ \\unboldmath.\n \n• Les évènements $V$ et $\\overline{V}$ forment une partition de l'univers. D'après la formule des probabilités totales :\n\\begin{align*}\nP(B) = P\\left(V \\cap B\\right) + P\\left(\\overline{V} \\cap B\\right) = 0,15 + 0,8 \\times P_{\\overline{V}}(B) &\\iff 0,8 P_{\\overline{V}}(B) = P(B) - 0,15\n\n &\\iff P_{\\overline{V}}(B) = \\frac{P(B)-0,15}{0,8}\nend{align*}\n La moitié des participants a consommé une boisson donc $P(B) = 0,5$.\n \n\\[P_{\\overline{V}}(B) = \\frac{0,5 - 0,15}{0,8} = \\frac{0,35}{0,8} = \\boxed{\\frac{7}{16}}\\]\nend{enumerate}\n\n**Partie C**\n\n• \n \n\n \n• L'expérience consiste à répéter **5** fois de manière identique et indépendante une même épreuve de Bernoulli dont le succès « le lancer est réussi » a pour probabilité \\boldmath $p = 0,2$ \\unboldmath. On a donc un schéma de Bernoulli.\n \n La variable aléatoire $N$ compte le nombre de succès dans ce schéma de Bernoulli, elle suit donc la loi binomiale de paramètres $n = 5$ et $p = 0,2$.\n \n\\boldmath \\[\\boxed{N \\text{suit } \\mathcal{B}(5 ; 0,2)}\\] \\unboldmath\n \n• \\[P(N=3) = \\binom{5}{3}\\times 0,2^{3} \\times 0,8^{2} = 10 \\times 0,008 \\times 0,64 = \\boxed{0,0512}\\]\n \n• On a $X = 10N$, donc par linéarité de l'espérance $E(X) = E(10N) = 10E(N)$ et par propriété de la variance $V(X) = V(10N) = 10^{2}V(N)$. or :\n \\[E(N) = n \\times p = 5 \\times 0,2"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-nouvelle-caledonie-novembre-ex3",
    "title": "Nouvelle-Calédonie 2025 (Novembre) — Exercice 3",
    "year": 2025,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session Novembre 2025 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2025-nouvelle-caledonie-novembre-ex3-u1",
        "exerciseId": "generic-2025-nouvelle-caledonie-novembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "6 points}\n\nOn considère $n$ un entier naturel non nul.\n\nOn considère la fonction $f_n$ définie sur l’intervalle $[0 ; 1]$ par :\n\n\\[f_n(x) = x^n e^{1 - x}.\\]\n\nOn admet que la fonction $f_n$ est dérivable sur $[0 ; 1]$ et on note $f'_n$ sa fonction dérivée.\n\n\\subsection*{Partie A}\n\nDans cette partie on étudie le cas où $n = 1$.\n\nOn étudie donc la fonction $f_1$ définie sur $[0 ; 1]$ par :\n\n\\[f_1(x) = xe^{1 - x}.\\]\n\n• Montrer que $f'_1(x)$ est strictement positive pour tout réel $x$ de $[0 ; 1[$.\n\n• En déduire le tableau de variations de la fonction $f_1$ sur l'intervalle $[0 ; 1]$\n\n• En déduire que l'équation $f_1(x)= 0,1$ admet une unique solution dans l'intervalle $[0 ; 1]$\nend{enumerate}\n\n\\subsection*{Partie B}\n\nOn considère la suite $(u_n)$ définie pour tout entier naturel $n$ non nul par \n\n$u_n = \\int_0^1 f_n(x) \\text{d}x$ c'est-à-dire $u_n = \\int_0^1 x^n e^{1-x} \\text{d}x$.end{center}\n\nOn admet que $u_1 = e - 2$.\n\n• \n \n\n \n• Justifier que pour tout $x \\in [0 ; 1]$ et pour tout entier naturel $n$ non nul,\n \n \\[0 \\leqslant x^{n+1} \\leqslant x^n\\].\n \n• En déduire que pour tout entier naturel $n$ non nul,\n \n \\[0 \\leqslant u_{n+1} \\leqslant u_n.\\]\n \n \n• Montrer que la suite $(u_n)$ est convergente.\n end{enumerate}\n\n• \n \n\n \n• À l’aide d’une intégration par parties, démontrer que pour tout entier naturel $n$ non nul on a :\n\n\\[u_{n+1} = (n + 1)u_n - 1.\\]\n\n• On considère le script Python ci-dessous définissant la fonction \\texttt{suite()} :\n\n\\begin{ttfamily}\n\n \nfrom math import exp\n\n \n\ndef suite():\n\n u = \\ldots\n\n for n in range (1, \\ldots):\n\n u = \\ldots\n\n return\n \nend{tabular}\nend{ttfamily}\nend{center}\n\nRecopier et compléter le script Python ci-dessus pour que la fonction \\texttt{suite()} renvoie la valeur de $\\int_0^1 x^8 e^{1-x} \\text{d}x$.\n end{enumerate}\n\n• \n \n\n \n• Démontrer que pour tout entier naturel $n$ non nul on a :\n\n\\[u_{n} \\leqslant \\frac{e}{n+1}.\\]\n\n \n• En déduire la limite de la suite $(u_n)$.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_suites_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "4 points}\n\n• Les solutions de l'équation différentielle $y' - y = 0$ sont :\n \n\\[y(x) = Ke{x}\\]\n\nSoit $f$ définie sur \\mathbb{R}{} par $f(x) = Ke{x}$ la solution particulière qui vérifie $f(1) = 1$ :\n\n\\[f(1) = 1 \\iff Ke{1} = 1 \\iff K = \\frac{1}{\\text{e}} = \\boxed{e{-1}}\\]\n \nOn a donc :\n\n\\[f(x) = e{-1}e{x} = \\boxed{e{x-1}}.\\]\n On a alors :\n\n\\[f(0) = e{0-1} = \\boxed{e{-1}}.\\]\n\n L'affirmation est**VRAIE**.\n\n• On a :\n\n \\[S_n = \\sum_{k=0}^{n}\\left(\\frac{1}{2}\\right)^{k} = \\frac{1 - \\left(\\frac{1}{2}\\right)^{n+1}}{1 - \\frac{1}{2}} = \\frac{1 - \\frac{1}{2^{n+1}}}{\\frac{1}{2}} = 2\\left(1 - \\frac{1}{2^{n+1}}\\right) = 2 - \\frac{1}{2^{n}} = 2 - \\left(\\frac{1}{2}\\right)^{n}\\]\n \nPuisque $0 < \\frac{1}{2} < 1$, on a :\n\n\\[\\lim_{n \\to +\\infty}\\left(\\frac{1}{2}\\right)^{n} = 0 \\implies \\lim_{n \\to +\\infty}\\left[2 - \\left(\\frac{1}{2}\\right)^{n}\\right] = 2.\\]\n\nOn a donc :\n\n\\[\\boxed{\\lim_{n \\to +\\infty}S_{n} = 2}.\\]\n\nLa suite $\\left(S_{n}\\right)$ est donc convergente.\n\n \nL'affirmation est **FAUSSE**.\n\n• On sait que, pour tout entier naturel $n$ on a $-1 \\leqslant \\cos n \\leqslant 1$. Donc :\n\n\\[-1 \\leqslant \\cos n \\leqslant 1 \\iff n-1 \\leqslant n + \\cos n \\leqslant n+1 \\iff \\frac{n-1}{n+1} \\leqslant \\frac{n+\\cos n}{n+1} \\leqslant \\frac{n+1}{n+1} \\iff \\frac{n-1}{n+1}\\leqslant u_{n} \\leqslant 1.\\]\n \nDe plus on a :\n\n\\[\\lim_{n \\to +\\infty}\\frac{n - 1}{n + 1} = \\lim_{n \\to +\\infty}\\frac{n\\left(1 - \\frac{1}{n}\\right)}{n\\left(1 + \\frac{1}{n}\\right)} = \\lim_{n \\to +\\infty}\\frac{1 - \\frac{1}{n}}{1 + \\frac{1}{n}}.\\]\n \nOr $\\lim\\limits_{n \\to +\\infty} \\frac{1}{n} = 0$. Donc :\n \n\\[\\lim_{n \\to +\\infty}\\frac{1 - \\frac{1}{n}}{1 + \\frac{1}{n}} = 1\\]\n On a donc, d'après le théorème des gendarmes :\n \n\\[\\boxed{\\lim_{n \\to +\\infty}u_n = 1}.\\]\n L'affirmation est **VRAIE**.\n \n• On considère la suite $\\left(v_{n}\\right)$ définie pour tout entier naturel $n$ par $v_{n} = 2 + 4^{n+1}$. Alors on a :\n \n\\[\\left\\{\\renewcommand{\\arraystretch}{1.5}\n \n\n v_{n+1} = 2 + 4^{n+1+1} = 2 + 4^{n+1} \\times 4 = 8 - 6 + 4^{n+1} \\times 4 = 4\\left(2 + 4^{n+1}\\right) - 6 = \\boxed{4v_{n} - 6}\n\n v_{0} = 2 + 4^{0+1} 2 + 4 = \\boxed{6}\n end{array}\\right..\\]\n L'affirmation est **VRAIE**.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-nouvelle-caledonie-novembre-ex4",
    "title": "Nouvelle-Calédonie 2025 (Novembre) — Exercice 4",
    "year": 2025,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session Novembre 2025 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2025-nouvelle-caledonie-novembre-ex4-u1",
        "exerciseId": "generic-2025-nouvelle-caledonie-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5 points}\n\nemph{Pour chacune des cinq affirmations suivantes, indiquer si elle est **vraie** ou **fausse**, en justifiant la réponse.\n\nUne réponse non justifiée n’est pas prise en compte.\n\nUne absence de réponse n’est pas pénalisée.}\n\n• On considère la fonction $f$ définie sur l’intervalle $]0 ; +\\infty[$ par :\n\n\\[f(x) = \\ln (x) - x^2.\\]\n\n**Affirmation 1 :** $ \\lim_{x \\to +\\infty} f(x) = -\\infty$.\n\n• On considère l’équation différentielle \n\n\\[(E) : - 2y' + 3y = \\sin x + 8\\cos x.\\]\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n\n\\[f(x) = 2\\cos x - \\sin x.\\]\n\n**Affirmation 2 :** La fonction $f$ est solution de l’équation différentielle $(E)$.\n\n• On considère la fonction $g$ définie sur l’intervalle $]0 ; +\\infty[$ par :\n\n\\[g(x) = \\ln (3x + 1) + 8.\\]\n\nOn considère la suite $(u_n)$ définie par $u_0 = 25$ et pour tout entier naturel $n$ :\n\n\\[u_{n+1} = g(u_n).\\]\n\nOn admet que la suite $(u_n)$ est strictement positive.\n\n**Affirmation 3 :** La suite $(u_n)$ est décroissante.\n\n• On considère une fonction affine $h$ définie sur $\\mathbb{R}$.\n\nOn note $k$ la fonction définie sur $\\mathbb{R}$ par $k(x) = x^4 + x^2 + h(x)$.\n\n**Affirmation 4 :** La fonction $k$ est convexe sur $\\mathbb{R}$.\n\n• Une anagramme d'un mot est le résultat d'une permutation des lettres de ce mot.\n\nExemple : le mot BAC est possède 6 anagrammes : BAC, BCA, ABC, ACB, CAB, CBA.\n\n**Affirmation 5 :** Le mot EULER possède 120 anagrammes.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(6 points)}\n\nOn considère la fonction $f$ définie sur l'intervalle $]0 ; +\\infty[$ par\n\n\\[f(x)=1+\\frac{\\ln(x)}{x}.\\]\n\nOn admet que la fonction $f$ est deux fois dérivable sur l'intervalle $]0 ; +\\infty[$.\n\nOn note $f'$ sa fonction dérivée et $f''$ sa fonction dérivée seconde.\n\nOn note $\\mathcal{C}_f$ la courbe de la fonction $f$ dans un repère orthonormé.\n\n**Partie A**\n\n \n• \n \n\n \n• \n\\[f(1) = 1 + \\frac{\\ln(1)}{1} = 1 + \\frac{0}{1} = \\boxed{1} ; f(\\text{e}) = 1 + \\frac{\\ln(\\text{e})}{\\text{e}} = 1 + \\frac{1}{\\text{e}} = \\boxed{1 + e^{-1}}\\]\n \n• \n\\[\\left.\n\\renewcommand{\\arraystretch}{1.5}\n\n\\lim\\limits_{\\substack{x \\to 0\nx>0}}\\ln(x) = -\\infty\n\n\\lim\\limits_{\\substack{x \\to 0\nx>0}}x = 0^{+}\nend{array}\\right\\}\\overset{\\substack{\\text{par}\n\\text{quotient}}}{\\implies}\\lim_{\\substack{x \\to 0\nx>0}}\\frac{\\ln(x)}{x} = -\\infty \\implies \\lim_{\\substack{x \\to 0\nx>0}}\\left(1 + \\frac{\\ln(x)}{x}\\right) = -\\infty\\]\n \n\\[\\boxed{\\lim_{\\substack{x \\to 0\nx>0}}f(x) = -\\infty}\\]\n \n• Par croissance comparée on a $\\lim\\limits_{x \\to +\\infty}\\frac{\\ln(x)}{x} = 0$, donc :\n\n\\[\\lim_{x \\to +\\infty}\\left(1+\\frac{\\ln(x)}{x}\\right) = 1.\\]\n \n \\[\\boxed{\\lim_{x\\to +\\infty}f(x) = 1}\\]\nPuisque $\\lim\\limits_{x\\to +\\infty}f(x) = 1$, la droite d'équation $y = 1$ est **asymptote horizontale** à la courbe $\\mathcal{C}_f$.\n end{enumerate}\n\n• \n \n\n \n• \n\\[f'(x) = 0 + \\frac{\\frac{1}{x}\\times x - \\ln(x) \\times 1}{x^2} = \\boxed{\\frac{1-\\ln(x)}{x^2}}\\]\n \n• On a, pour tout $x \\in ]0 ; +\\infty[$, $x^2 > 0$. Donc $f'(x)$ est du signe de $1 - \\ln(x)$ :\n \\[1 - \\ln(x) \\geqslant 0 \\iff -\\ln(x) \\geqslant -1 \\iff \\ln(x) \\leqslant 1 \\iff x \\leqslant \\text{e} (\\text{car}\\ exp\\ \\text{est croissante}).\\]\n \n\n [Figure] \nend{center}\n\n end{enumerate}\n\n• \n \n\n \n• \n\\begin{align*}\nf''(x) &= \\frac{\\left(0 - \\frac{1}{x}\\right)\\times x^{2} - \\left[1-\\ln(x)\\right] \\times 2x}{\\left(x^2\\right)^{2}}\n\n &= \\frac{-x - 2x\\left[1-\\ln(x)\\right]}{x^{4}}\n\n &= \\frac{\\cancel{x}\\left[-1-2\\left[1-\\ln(x)\\right]\\right]}{x^{\\substack{3\n\\cancel{4}}}}\n\n &= \\frac{-1 - 2 + 2\\ln(x)}{x^{3}}\n\n &= \\boxed{\\frac{2\\ln(x)-3}{x^3}}\nend{align*}\n\nOn a, pour tout $x \\in ]0 ; + \\infty[$, $x^3 > 0$. Donc $f''(x)$ est du signe de $2\\ln(x) - 3$ :\n\n\\[2\\ln(x) - 3 \\geqslant 0 \\iff 2\\ln(x) \\geqslant 3 \\iff \\ln(x) \\geqslant \\frac{3}{2}\\iff x \\geqslant e^{\\frac{3}{2}} (\\text{car}\\ exp\\ \\text{est croissante}).\\]\n\nOr, pour tout réel $x$, on a $e^{x} \\geqslant x + 1$ par convexité de la fonction exponentielle. Donc :\n \n \\[e^{\\frac{3}{2}} \\geqslant \\frac{3}{2} + 1 = \\frac{5}{2} \\geqslant 2\\]\n \n Donc sur l'intervalle ]0 ; 2] on a $f''(x) < 0$, donc la fonction $f$ est concave sur"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-centres-etrangers-j1-ex3-v2",
    "title": "Centres étrangers 2025 (J1) — Exercice 3",
    "year": 2025,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session J1 2025 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2025-centres-etrangers-j1-ex3-v2-u1",
        "exerciseId": "generic-2025-centres-etrangers-j1-ex3-v2",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "6 points}\n\n\\subsection*{Partie A}\n\nOn considère la fonction $f$ définie sur l'intervalle $] - 1 ; +\\infty[$ par \n\n\\[f(x) = 4\\ln(x + 1) - \\frac{x^2}{25}\\]\n\nOn admet que la fonction $f$ est dérivable sur l'intervalle $] - 1 ; +\\infty[$.\n\n• Déterminer la limite de la fonction $f$ en $-1$.\n\n• Montrer que, pour tout $x$ appartenant à l'intervalle $]- 1 ; +\\infty[$ , on a :\n \\[f'(x) = \\frac{100- 2x - 2x^2}{25(x+1)}\\]\n\n• Étudier les variations de la fonction $f$ sur l'intervalle $] - 1 ; +\\infty[$ puis en déduire que la fonction $f$ est strictement croissante sur l'intervalle [2 ; 6,5].\n\n• On considère $h$ la fonction définie sur l'intervalle [2 ; 6,5] par $h(x) = f(x) - x$.\n\nOn donne ci-dessous le tableau de variations de la fonction $h$ :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\nMontrer que l’équation $h(x) = 0$ admet une unique solution $\\alpha \\in [2 ; 6,5]$.\n\n• On considère le script suivant, écrit en langage Python:\n\n \n **from** math **import ***\n\n \n\n **def** f(x):\n\n **return** 4*log(1+x)-(x**2)/25\n\n \n\n **def** bornes(n):\n\n p = 1/10**n\n\n x = 6\n\n **while** f(x)-x > 0:\n\n x = x + p\n\n **return** (x-p, x)\n \nend{tabular}\nend{center}\n\nOn rappelle qu'en langage Python:\n\n• la commande $\\text{log} (x)$ renvoie la valeur $\\ln x$ ; \n\n• la commande c$**$d renvoie la valeur de $\\text{c}^{\\text{d}}$.\nend{itemize}\n\n \n\n \n• Donner les valeurs renvoyées par la commande bornes(2).\n \nOn donnera les valeurs arrondies au centième.\n \n• Interpréter ces valeurs dans le contexte de l'exercice.\n end{enumerate}\nend{enumerate}\n\n\\subsection*{Partie B}\n\nemph{Dans cette partie, on pourra utiliser les résultats obtenus dans la partie A.}\n\nOn considère la suite $(u_n)$ définie par $u_0 = 2$, et, pour tout entier naturel $n, u_{n+1} = f\\left(u_n\\right)$\n\n• Montrer par récurrence que pour tout $n$ entier naturel,\n\n\\[2 \\leqslant u_n \\leqslant u_{n+1} < 6,5.\\]\n\n• En déduire que la suite $(u_n)$ converge vers une limite $ell$.\n\n• On rappelle que le réel $\\alpha$, défini dans la partie A, est la solution de l'équation $h(x) = 0$ sur l'intervalle [2 ; 6,5].\n\nJustifier que $ell = \\alpha$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_comparaison_gendarmes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\n**Partie A : **\n\n• D'une part : $\n\n\\lim\\limits_{x \\to -1^+} x+1 = 0^+ \n\n\\lim\\limits_{X \\to 0} \\ln X = -\\infty\nend{cases}$ donc par composition $\\lim\\limits_{x \\to -1} 4\\ln (x+1) =-\\infty$ \n\nD'autre part, $\\lim\\limits_{x \\to -1}\\frac{-x^2}{25}= -\\frac{1}{25}$ \n\ndonc par somme $\\lim\\limits_{x \\to -1}f(x) = -\\infty$\n\n• $f$ est dérivable sur $]-1 ; +\\infty[$.\n\n$f$ est de la forme $4\\ln(u) - v$ avec $u(x) = x + 1$ et $v(x) = \\frac {x^2}{25}$.\n\nOn a $u'(x) =1$ et $v'(x)= \\frac{2x}{25}$\n\nOr $f'= 4 \\frac{u'}{u}-v'$ donc :\n\nPour tout $x$ appartenant à l'intervalle $]-1 ;+\\infty[$, on a :\n\n$f'(x) = 4 \\frac{1}{x+1}- \\frac{2x}{25}= \\frac{4 \\times 25 -(x+1)2x}{25(x+1)}= \\frac{100-2 x-2 x^{2}}{25(x+1)}\n$\n\n• Pour tout $x$ appartenant à l'intervalle $]-1 ;+\\infty[$, on a :\n\n$f'(x) = \\frac{100-2 x-2 x^{2}}{25(x+1)}$ \n\n$25(x+1)>0$ donc $f'(x)$ est du signe de $100 - 2x - 2x^2$, fonction polynôme du second degré donc le coefficient dominant ($-2$) est négatif.\n\n$\\Delta = (-2)^2-4 \\times 100 \\times (-2)= 804 > 0$\n\n$100-2x-2x^2=0$ admet donc deux racines :\n\n$x_1 = \\frac{2-\\sqrt{804}}{2(-2)}= \\frac{-1+\\sqrt{201}}{2} \\approx 6,6$\n\net $x_2 = \\frac{2+\\sqrt{804}}{2(-2)}= \\frac{-1-\\sqrt{201}}{2} \\approx -7,6 <-1$\n\nOn obtient donc le tableau de variations suivant :\n\n [Figure] \n \n\n$[2 ; 6,5] \\subset ]-1 ; x_1[$ donc $f$ est strictement croissante sur $[2 ; 6,5]$.\n\n• $h(2) =f(2) - 2 = 4 \\ln (2+1)-\\frac{2^{2}}{25}-2 \\approx 2,23$.\n\nSur l'intervalle $[2 ; m]$ la fonction $h$ est strictement croissante, or $h(2)>0$ donc sur $[2 ; m]$, $h(x)>0$ et l'équation $h(x)=0$ n'admet pas de solution sur cet intervalle.\n\nSur l'intervalle $[m ; 6,5]$, la fonction $h$ est strictement décroissante et continue.\n\n$h(m) = M \\approx 2,265 > 0$\n\net $h(6,5)=4 \\ln (6,5+1)-\\frac{6,5^{2}}{25} -6,5 \\approx -0,13 <0$\n\n0 est donc une valeur intermédiaire entre $h(m)$ et $h(6,5)$, \nd'après le théorème des valeurs intermédiaires appliqué aux fonctions strictement monotone, l'équation $h(x)=0$ admet une unique solution $\\alpha$ sur l'intervalle $[m ; 6,5]$.\n\nFinalement, l'équation $h(x)=0$ admet une unique solution $\\alpha$ sur l'intervalle $[2 ; 6,5]$.\n\n• \n \n\n \n• Avec la calculatrice on trouve que les valeurs renvoyées par la commande bornes (2) sont : (6.36, 6.37)\n \n• Dans le contexte de l'exercice, un encadrement de $\\alpha$ est $6,36 < \\alpha < 6,37$.\n end{enumerate}\nend{enumerate}\n\n**Partie B :**\n\n• Pour tout entier naturel $n$, on pose $P_n$, l'affirmation : « $2 \\leqslant u_{n} \\leqslant u_{n+1} \\leqslant 6,5$. ».\n\n**Initialisation :** On a, d'une part : $u_0 =2 $,\n\nEt, d'autre part : $u_1=f(u"
      },
      {
        "id": "generic-2025-centres-etrangers-j1-ex3-v2-u-python",
        "exerciseId": "generic-2025-centres-etrangers-j1-ex3-v2",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "Montrer que l’équation $h(x) = 0$ admet une unique solution $\\alpha \\in [2 ; 6,5]$.\n\n• On considère le script suivant, écrit en langage Python:\n\n \n **from** math **import ***\n\n \n\n **def** f(x):\n\n **return** 4*log(1+x)-(x**2)/25\n\n \n\n **def** bornes(n):",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} \n 6 points}\n\n**Partie A : **\n\n• D'une part : $\n\n\\lim\\limits_{x \\to -1^+} x+1 = 0^+ \n\n\\lim\\limits_{X \\to 0} \\ln X = -\\infty\nend{cases}$ donc par composition $\\lim\\limits_{x \\to -1} 4\\ln (x+1) =-\\infty$"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-centres-etrangers-j2-ex1",
    "title": "Centres étrangers 2025 (J2) — Exercice 1",
    "year": 2025,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J2 2025 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2025-centres-etrangers-j2-ex1-u1",
        "exerciseId": "generic-2025-centres-etrangers-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "6 points}\n\nOn se propose de comparer l'évolution d'une population animale dans deux milieux distincts A et B.\n\nAu 1\\up{er} janvier 2025, on introduit 6000 individus dans chacun des milieux A et B.\n\n**Partie A**\n\nDans cette partie, on étudie l'évolution de la population dans le milieu A.\n\nOn suppose que dans ce milieu, l'évolution de la population est modélisée par une suite géométrique $(u_n)$ de premier terme $u_0 = 6$ et de raison $0,93$.\n\nPour tout entier naturel $n, u_n$ représente la population au 1\\up{er} janvier de l'année $2025+n$, exprimée en millier d'individus.\n\n• Donner, selon ce modèle, la population au 1\\up{er} janvier 2026.\n\n• Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.\n\n• Déterminer la limite de la suite $(u_n)$.\n\nInterpréter ce résultat dans le contexte de l'exercice.\nend{enumerate}\n\n**Partie B**\n\nDans cette partie, on étudie l'évolution de la population dans le milieu B.\n\nOn suppose que dans ce milieu, l'évolution de la population est modélisée par la suite $(v_n)$ définie par \n\n$v_0 = 6$ et pour tout entier naturel $n, v_{n+1} = -0,05v_n^2 +1,1v_n$.end{center}\n\nPour tout entier naturel $n, v_n$ représente la population au 1\\up{er} janvier de l'année $2025 + n$, exprimée en millier d'individus.\n\n• Donner, selon ce modèle, la population au 1\\up{er} janvier 2026.\nend{enumerate}\n\nSoit $f$ la fonction définie sur l'intervalle $[0 ; +\\infty[$ par \n\n\\[f(x) = -0,05x^2 + 1,1x.\\]\n\n• Démontrer que la fonction $f$ est croissante sur l'intervalle [0 ; 11].\n\n• Démontrer par récurrence que pour tout entier naturel $n$, on a \n\n\\[2 \\leqslant v_{n+1} \\leqslant v_n \\leqslant 6.\\]\n\n• En déduire que la suite $(v_n)$ est convergente vers une limite $ell$.\n\n• \n \n\n \n• Justifier que la limite $ell$ vérifie $f(ell) = ell$ puis en déduire la valeur de $ell$.\n \n• Interpréter ce résultat dans le contexte de l'exercice.\n end{enumerate}\nend{enumerate}\n\n**Partie C**\n\nCette partie a pour but de comparer l'évolution de la population dans les deux milieux.\n\n• En résolvant une inéquation, déterminer l'année à partir de laquelle la population du milieu A sera strictement inférieure à 3000 individus.\n\n• À l'aide de la calculatrice, déterminer l'année à partir de laquelle la population du milieu B sera strictement inférieure à 3000 individus.\nend{enumerate}\n\n• Justifier qu'à partir d'une certaine année, la population du milieu B dépassera la population du m",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\n**Partie A**\n\n \n• $u_1= u_0\\times 0,93= 6 \\times 0,93 = 5,58$.\n \n• $(u_n)$ est une suite géométrique de premier terme $u_0 = 6$ et de raison $q=0,93$ donc pour tout entier naturel $n$, $u_n = u_0\\times q^n=6\\times 0,93^n$.\n \n• La raison $q$ vérifiant $q \\in ]-1 ; 1[$, on sait que $ \\lim\\limits_{n \\to +\\infty} 0,93^n = 0$ donc $ \\lim\\limits_{n \\to +\\infty} u_n = 0$.\n\nInterprétation : ceci signifie qu'au bout d'un grand nombre d'années la population animale dans le milieu A va aller à l'extinction.\nend{enumerate}\n\n**Partie B**\n\n• Pour tout entier naturel $n$, $v_{n+1} = -0,05v_n^2+1,1v_n$.\n\nEn particulier $v_1= - 0,05\\times 6^2+ 1,1\\times 6 = - 1,8 + 6,6 = 4,8$.\n\nIl y aura donc 4800 individus au 1\\up{er} janvier 2026.\nend{enumerate}\n\nSoit $f$ la fonction définie sur l'intervalle $[0 ; +\\infty[$ par$f(x) = -0,05x^2 + 1,1x$.\n\n \n• La fonction $f$ est dérivable donc continue sur $[0 ; +\\infty[$.\n \n$\\forall x \\in [0 ; +\\infty[$, $f'(x) = -0,1x + 1,1$.\n \n$f'(x)\\geqslant 0 \\iff -0,1x + 1,1\\geqslant 0 \\iff x\\leqslant \\frac{1,1}{0,1} \\iff x \\leqslant 11$.\n \nDonc la fonction $f$ est croissante sur l'intervalle $[0 ; 11]$.\n \n• Nous savons que pour tout entier naturel $n$, $v_{n+1}=f(v_n)$. Montrons par récurrence que : $2 \\leqslant v_{n+1} \\leqslant v_n \\leqslant 6$.\n \n\n \n• **Initialisation :** $v_0 = 6$ et $v_1 = 4,8$ donc $2 \\leqslant v_{1} \\leqslant v_0 \\leqslant 6$. La proposition est vraie au rang $0$.\n \n• **Hérédité :** on suppose que pour $n \\in \\mathbb{N}$, $2 \\leqslant v_{n+1} \\leqslant v_n \\leqslant 6$.\n\nComme $v_{n}\\in [0 ; 11]$, $v_{n+1}\\in [0 ; 11]$, et que $f$ est croissante sur $[0 ; 11]$ d'après le résultat précédent, les images des quatre nombres de l'encadrement sont rangées dans le même ordre croissant, soit \n\n$f(2) \\leqslant f[v_{n+1}] \\leqslant f[v_{n}] \\leqslant f(6) \\iff 2 \\leqslant v_{n+2} \\leqslant v_{n_1} \\leqslant 4,8$ (car $f(2) = -0,05 \\times 2^2 + 2,2 = - 0,2 + 2,2 = 2$).\n\nOn a donc $2 \\leqslant v_{n+2} \\leqslant v_{n+1} \\leqslant 6$. La proposition est vraie au rang $n + 1$.\n \n• **Conclusion :** La proposition est vraie au rang $n = 0$ et si elle est vraie au rang $n \\in \\mathbb{N}$, elle l'est aussi au rang $n + 1$. D'après l'axiome de récurrence, pour tout entier naturel $n$,\n \n\\[2 \\leqslant v_{n+1} \\leqslant v_n \\leqslant 6.\\]\n end{itemize}\n\n• Le résultat précédent montre deux résultats : pour tout entier naturel $n$,\n\n \n• $v_{n+1} \\leqslant v_n$ donc la suite $(v_n)$ est décroissante ;\n \n• $2 \\leqslant v_{n}$ donc la suite $(v_n)$ est minorée par 2.\n end{itemize}\n \nD'après le théorème de la convergence monotone, la suite"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-centres-etrangers-j2-ex2",
    "title": "Centres étrangers 2025 (J2) — Exercice 2",
    "year": 2025,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session J2 2025 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2025-centres-etrangers-j2-ex2-u1",
        "exerciseId": "generic-2025-centres-etrangers-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "6 points}\n\n**Partie A**\n\nOn considère la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par :\n\n\\[f(x) = \\frac{1}{a+ e^{-bx}}\\]\n\noù $a$ et $b$ sont deux constantes réelles strictement positives.\n\nOn admet que la fonction $f$ est dérivable sur l'intervalle $[0 ; +\\infty[$.\n\nLa fonction $f$ admet pour représentation graphique la courbe $\\mathcal{C}_f$ ci-dessous :\n\n\\psset{xunit=0.25cm,yunit=5cm,arrowsize=2pt 3,comma,algebraic}\n [Figure] \nend{center}\n\nOn considère les points A(0 ; 0,5) et B(10 ; 1).\n\nOn admet que la droite (AB) est tangente à la courbe $\\mathcal{C}_f$ au point A.\n\n• Par lecture graphique, donner une valeur approchée de $f(10)$.\n\n• On admet que $\\lim_{x \\to + \\infty} f(x) = 1$.\n\nDonner une interprétation graphique de ce résultat.\n\n• Justifier que $a = 1$.\n\n• Déterminer le coefficient directeur de la droite (AB).\n\n• \n \n\n \n• Déterminer l'expression de $f'(x)$ en fonction de $x$ et de la constante $b$.\n \n• En déduire la valeur de $b$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn admet, dans la suite de l'exercice, que la fonction $f$ est définie sur l'intervalle $[0 ; +\\infty[$ par :\n\n\\[f(x) = \\frac{1}{1 + e^{-0,2x}}\\]\n\n• Déterminer $\\lim_{x \\to + \\infty} f(x)$.\n\n• Étudier les variations de la fonction $f$ sur l'intervalle $[0 ; +\\infty[$.\n\n• Montrer qu'il existe un unique réel $\\alpha$ positif tel que $f(\\alpha) = 0,97$.\n\n• À l'aide de la calculatrice, donner un encadrement du réel $\\alpha$ par deux nombres entiers\nconsécutifs.\n\nInterpréter ce résultat dans le contexte de l'énoncé.\nend{enumerate}\n\n**Partie C**\n\n• Montrer que, pour tout $x$ appartenant à l'intervalle $[0 ; +\\infty[$, $f(x) = \\frac{e^{0,2x}}{1 + e^{0,2x}}$.\n\n• En déduire une primitive de la fonction $f$ sur l'intervalle $[0 ; +\\infty[$.\n\n• Calculer la valeur moyenne de la fonction $f$ sur l'intervalle [0 ; 40], c'est-à-dire:\n\n\\[I = \\frac{1}{40}\\int_0^{40} \\frac{1}{1 + e^{-0,2x}} \\text{d}x.\\]\n\nemph{On donnera la valeur exacte et une valeur approchée au millième.}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\n**Partie A**\n\n• 1970 - 1960 = 10. Donc on lit $f(10)$.\n\n\\psset{xunit=0.25cm,yunit=5cm,arrowsize=2pt 3,comma,algebraic}\n [Figure] \nend{center}\n\nDans la limite de précision du graphique, $f(10) \\approx 0,9$.\n\n• Si $\\lim_{t \\to + \\infty} f(t) = 1$ alors $\\mathcal{C}_f$ admet une asymptote horizontale d'équation $y=1$ au voisinage de $+\\infty$.\n\n• $f(0)=\\frac{1}{2}$ donc $\\frac{1}{a+1}=\\frac{1}{2} \\iff a + 1 = 2 \\iff a = 1$.\n\n• Soit $m$ ce coefficient directeur. $m =\\frac{y_B-y_A}{x_B-x_A} = \\frac{0,5}{10}= 0,05$.\n\n• \n \n\n \n• La fonction $f$ est continue et dérivable sur $[0 ; +\\infty[$. $f(t)$ est de la forme $\\frac{1}{u(t)}$, de dérivée $-\\frac{u'(t)}{u^2(t)}$ Donc en posant $u(t)=a+ e^{-bt}$, $u'(t)=-be^{-bt}$\n\nDonc $\\forall t \\in [0 ; +\\infty[$, $f'(t)=-\\frac{-be^{-bt}}{\\left(1+ e^{-bt}\\right)^2}=\\frac{be^{-bt}}{\\left(1+ e^{-bt}\\right)^2}$.\n \n• Le nombre dérivée de $f$ en 0 est égale à la pente de la droite $(AB)$, tangente à $\\mathcal{C}_f$ au point d'abscisse 0. Donc $f'(0)= 0,05$ donc $\\frac{b}{2^2}=0,05$ donc $b = 4 \\times 0,05 = 0,2$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn admet, dans la suite de l'exercice, que le taux d'équipement en réfrigérateurs est représenté par la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par : $f(t) = \\frac{1}{1+ e^{-0,2t}}$.\n\n \n• $\\lim_{t \\to + \\infty} e^{-0,2t} = 0$ (par composition). Donc $\\lim_{t \\to + \\infty} f(t)=1$.\n \n• La fonction $f$ est continue et dérivable sur $[0 ; +\\infty[$, de la forme $\\frac{1}{u(t)}$, de dérivée $-\\frac{u'(t)}{u^2(t)}$.\n\nDonc en posant $u(t)=1+ e^{-0,2t}$, $u'(t)=-0,2e^{-0,2t}$, $\\forall t \\in [0 ; +\\infty[$, $f'(t)=-\\frac{-0,2e^{-0,2t}}{\\left(1+ e^{-0,2t}\\right)^2}$ soit\n$f'(t)=\\frac{0,2e^{-0,2t}}{\\left(1+ e^{-0,2t}\\right)^2}$.\n\n$\\forall t \\in [0 ; +\\infty[$, $0,2e^{-0,2t}>0$ et $\\left(1+ e^{-0,2t}\\right)^2>0$ donc $f'(t) > 0$ donc $f$ est croissante sur $[0 ; +\\infty[$.\n \n• On a $f(0)= \\frac{1}{2}$ et $\\lim_{t \\to + \\infty} f(t)=1$.\n\nLa fonction $f$ est continue strictement croissante sur $[0 ; +\\infty[$ à valeurs dans $\\left[\\frac{1}{2} ; 1\\right[$. Or $0,97 \\in \\left[\\frac{1}{2} ; 1\\right[$, donc d'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x) = 0,97$ admet une unique solution $\\alpha$ dans l'intervalle $[0 ; +\\infty[$.\n \n• Avec la calculatrice $\\alpha \\approx 17,4$ donc $\\alpha \\in ]17 ; 18[$.\nend{enumerate}\n\n**Partie C**\n\n \n• $\\forall t \\in [0 ; +\\infty[$, $f(t) = \\frac{1}{1+ e^{-0,2t}}$. En multipliant numérateur et dénominateur par $e^{0,2t}$, on obtient : $f(t)=\\frac{e^{0,2t}}{e^{0,2t}(1+ e^{-0,2t})}= \\frac{e^{0,2t}}{e^"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-j1-ex1",
    "title": "Métropole 2025 (J1) — Exercice 1",
    "year": 2025,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J1 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-j1-ex1-u1",
        "exerciseId": "generic-2025-metropole-j1-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nOn compte quatre groupes sanguins dans l'espèce humaine: A, B, AB et O.\n\nChaque groupe sanguin peut présenter un facteur rhésus. Lorsqu'il est présent, on dit que le rhésus est positif, sinon on dit qu'il est négatif.\n\nAu sein de la population française, on sait que:\n\n• 45 \\% des individus appartiennent au groupe A, et parmi eux 85 \\% sont de rhésus positif;\n\n• 10 \\% des individus appartiennent au groupe B, et parmi eux 84 \\% sont de rhésus positif;\n\n• 3 \\% des individus appartiennent au groupe AB, et parmi eux 82 \\% sont de rhésus positif.\nend{itemize}\n\nOn choisit au hasard une personne dans la population française. \n\nOn désigne par:\n\n• $A$ l'évènement « La personne choisie est de groupe sanguin A » ;\n\n• $B$ l'évènement « La personne choisie est de groupe sanguin B » ;\n\n• $AB$ l'évènement « La personne choisie est de groupe sanguin AB » ; \n\n• $O$ l'évènement « La personne choisie est de groupe sanguin O » ;\n\n• $R$ l'évènement « La personne choisie a un facteur rhésus positif ».\nend{itemize}\n\nPour un évènement quelconque $E$, on note $\\overline{E}$ l'évènement contraire de $E$ et $p(E)$ la probabilité de $E$.\n\n• Recopier l'arbre ci-contre en complétant les dix pointillés.\n\n• Montrer que $p(B \\cap R) = 0,084$. Interpréter ce résultat dans le contexte de l'exercice.\n\n• On précise que $p(R) = 0,8397$.\n\nMontrer que $p_O(R) = 0,83$.\n\n• On dit qu'un individu est « donneur universel » lorsque son sang peut être transfusé à toute personne sans risque d'incompatibilité.\n\nLe groupe O de rhésus négatif est le seul vérifiant cette caractéristique.\n\nMontrer que la probabilité qu'un individu choisi au hasard dans la population française soit donneur universel est de 0,0714.\nend{enumerate}\nend{minipage}\n\n\\pstree[treemode=R,levelsep=3cm]{\\TR{}}\n{\\pstree{\\TR{$A $}\\taput{\\ldots}}\n {\\TR{$R$} \\taput{\\ldots}\n \\TR{$\\overline{R}$} \\tbput{\\ldots}\n }\n\\pstree{\\TR{$B $}\\taput{\\ldots}}\n {\\TR{$R$} \\taput{\\ldots}\n \\TR{$\\overline{R}$} \\tbput{\\ldots}\n }\n\\pstree{\\TR{$AB $}\\tbput{\\ldots}}\n {\\TR{$R$} \\taput{\\ldots}\n \\TR{$\\overline{R}$} \\tbput{\\ldots}\n }\n \\pstree{\\TR{$O $}\\tbput{\\ldots}}\n {\\TR{$R$} \\taput{}\n \\TR{$\\overline{R}$} \\tbput{}\n }\n}\nend{center}\nend{minipage}\n\n• Lors d'une collecte de sang, on choisit un échantillon de $100$ personnes dans la population d'une ville française. Cette population est suffisamment grande pour assimiler ce choix à un tirage avec remise.\nOn not",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nPuisque l'on choisit une personne au hasard dans la population française, on est en situation d'équiprobabilité, et donc la loi uniforme permet d'assimiler les proportions à des probabilités.\n\n \n• L'arbre représentant la situation est :\n\n \n \n \n \n [Figure] \n \n \n\nemph{Remarque :} les deux probabilités en rouge n'étaient pas attendues ici. On peut compléter ces deux branches après avoir répondu à la question **3.**\n\n• $P(B \\cap R)=P(B) \\times P_B(R)= 0,10 \\times 0,84=0,084$.\n\nDans le contexte de l'exercice, $8,4\\%$ de la population est de groupe sanguin B et de rhésus positif.\n\n• Les évènements $A$, $B$, $AB$ et $O$ forment une partition de l'univers, donc, d'après la formule des probabilités totales :\n\n $P(R) = P\\big( A\\cap R\\big) + P\\big( B\\cap R\\big) + P\\big( AB\\cap R\\big) +P\\big( O\\cap R\\big) $\n\nD'où : \n$\n P\\big( O\\cap R\\big)& = P(R) -P\\big( A\\cap R\\big) - P\\big( B\\cap R\\big) - P\\big( AB\\cap R\\big) \n\n &= 0,8397 - 0,45\\times 0,85 - 0,084 - 0,03 \\times 0,82\n\n & = 0,3486\nend{aligned}$\n\nOr $P_O(R)=\\frac{P(O\\cap R) }{P(O)}= \\frac{0,3486}{0,42}= 0,83$\n\nCe qui est le résultat donné.\n\n• Trouver la probabilité qu'un individu choisi au hasard dans la population française soit donneur universel revient à calculer la probabilité $P\\left( O\\cap \\overline{R} \\right)$.\n\n$\n P\\left( O\\cap \\overline{R} \\right)& = P(O)\\times P_{O}\\left(\\overline{R}\\right)\n\n &= P(O)\\times \\left(1- P_{O}(R)\\right)\n\n &= 0,42 \\times (1 - 0,83)\n\n &= 0,0714\nend{aligned}$\n\nLa probabilité d'être un donneur universel est bien de $0,0714$.\n\n• \n \n\n \n• On répète 100 fois de manière identique et indépendante une expérience aléatoire à deux issues dont le succès « la personne est un donneur universel » a une probabilité $p=0,0714$.\n\nLa variable aléatoire $X$ compte le nombre de succès.\n\nDonc $X$ suit une loi binomiale de paramètres $n=100$ et $p=0,0714$.\n \n• $P(X \\leq 7 ) \\approx 0,57714$.\n\nÀ $10^{-3}$ près, la probabilité qu'il y ait au plus 7 donneurs universels dans cet échantillon vaut $0,577$.\n \n• $X$ suit une loi binomiale de paramètres $n=100$ et $p=0,0714$ donc :\n\n$\n E(X)& =n \\times p \n&= 100 \\times 0,0714\n&=7,14end{aligned}$\n \n \n$\n V(X)& = n \\times p \\times (1-p)\n& = 100 \\times 0,0714 \\times (1- 0,714) \n& = 6,630204\n\n & \\approx 6,63 \\text{ à }10^{-2} \\text{ près.}\nend{aligned}$\n\n \n end{enumerate}\n\n• \n \n \n \n \n \n \n\n \n• La variable aléatoire $M_{N}$ dans le contexte de l'exercice représente le nombre moyen de donneurs universels sur les $N$ collectes de sang organisées.\n\n \n• $M_N$ est la moyenne empirique de la variable aléatoire $X$ donc :\n \n$E\\left(M_{N}\\right)=E(X) =7,14$.\n \n• \n\n$V\\"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-j1-ex3",
    "title": "Métropole 2025 (J1) — Exercice 3",
    "year": 2025,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session J1 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-j1-ex3-u1",
        "exerciseId": "generic-2025-metropole-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 4 points}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Justifier chaque réponse. Une réponse non justifiée ne rapporte aucun point.}\n\nOn munit l'espace d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\n• On considère les points A$(-1 ; 0 ; 5)$ et B$(3 ; 2 ; -1)$.\n\n**Affirmation 1 :** Une représentation paramétrique de la droite (AB) est \n\\[\\left\\{\n\nx &=& \\phantom{-}3 - 2t\n\ny &=&\\phantom{-}2- \\phantom{2}t\n\nz&=&- 1 + 3t\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}.\\]\n\n**Affirmation 2 :** Le vecteur $\\vec{n}\\begin{pmatrix}5\n -2\n1end{pmatrix}$ est normal au plan (OAB).\n\n• On considère :\n\n• la droite $d$ de représentation paramétrique $\\left\\{\nx &=&15+ \\phantom{-}k\ny &=& \\phantom{1}8 - \\phantom{-}k\nz &=& - 6 + 2k end{array}\\right.$ avec $k\\in \\mathbb{R}$ ;\n\n• la droite $d'$ de représentation paramétrique $\\left\\{\nx&=&1 + 4s\n y &=& 2 + 4s\nz&=&1- 6s end{array}\\right.$ avec $s \\in \\mathbb{R}$.\nend{itemize}\n\n**Affirmation 3 :** Les droites $d$ et $d'$ ne sont pas coplanaires.\n\n• On considère le plan $\\mathcal{P}$ d'équation $x- y + z + 1 = 0$.\n\n**Affirmation 4 :** La distance du point C$(2 ; -1 ; 2)$ au plan $\\mathcal{P}$ est égale à $2\\sqrt 3$.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "4 points}\n\n \n• **Affirmation 1 : Vraie.**\n\n La lecture de la représentation paramétrique donnée indique que la droite représentée :\n \n\n \n• passe (pour le paramètre $t=0$) par le point de coordonnées $(3 ; 2 ; -1)$, autrement dit par B;\n \n• et qu'elle est dirigée par le vecteur $\\vec{u} \\begin{pmatrix}-2 \n-1 \n 3end{pmatrix}$.\n\n Comme on a : $\\vec{\\mathrm{AB}} \\begin{pmatrix} 3 - (-1) \n 2 - 0 \n -1 - 5end{pmatrix}$, soit $\\vec{\\mathrm{AB}} \\begin{pmatrix} 4 \n 2 \n -6end{pmatrix}$, on remarque que $\\vec{\\mathrm{AB}} = -2\\vec{u}$, donc la droite dont on a la représentation paramétrique est dirigée par un vecteur colinéaire à $\\vec{\\mathrm{AB}}$.\n end{itemize}\n\n Ainsi, la représentation paramétrique donnée est celle d'une droite passant par B et dirigée par $\\vec{\\mathrm{AB}}$ : c'est bien la droite (AB).\n\n \n\n **Affirmation 2 : Fausse.**\n\n Comme O est l'origine du repère, on a $\\vec{\\mathrm{OA}}\\begin{pmatrix} -1 \n 0 \n 5 end{pmatrix}$ et $\\vec{\\mathrm{OB}}\\begin{pmatrix} 3 \n 2 \n -1 end{pmatrix}$.\n\n Ces vecteurs sont clairement non colinéaires, et donc O, A et B définissent bien un plan. Le repère est orthonormal, donc on peut calculer des produits scalaires à l'aide des coordonnées :\n\n On a bien : $\\vec{n} \\cdot \\vec{\\mathrm{OA}} = 5 \\times (-1) + (-2) \\times 0 + 1 \\times 5 = -5 + 0 + 5 = 0$ et $\\vec{n}$ est donc bien orthogonal à $\\vec{\\mathrm{OA}}$,\n\npar contre, on a : $\\vec{n} \\cdot \\vec{\\mathrm{OB}} = 5 \\times 3 + (-2) \\times 2 + 1 \\times (-1) = 15 - 4 - 1 = 10 \\neq 0$ et $\\vec{n}$ n'est donc pas orthogonal à $\\vec{\\mathrm{OB}}$.\n\nAinsi, $\\vec{n}$ n'est pas orthogonal au plan (OAB), car il n'est pas orthogonal à deux vecteurs définissant une base de ce plan.\n\n \n• **Affirmation 3 : Fausse.**\n\nPar lecture des représentations paramétriques, les deux droites $d$ et $d'$ sont dirigées respectivement par $\\vec{v} \\begin{pmatrix} 1 \n-1\n2end{pmatrix}$ et $\\vec{v'} \\begin{pmatrix} 4 \n4\n-6end{pmatrix}$.\n\nCes vecteurs sont clairement non colinéaires, donc les droites ne sont pas parallèles (ni confondues, ni strictement parallèles). Elles peuvent donc être soit sécantes, soit non coplanaires.\n\nCherchons s'il existe un coupe $(k ; s)$ tel que le point de paramètre $k$ sur $d$ soit confondu avec le point de paramètre $s$ sur $d'$, pour cela, résolvons :\n\n \\[\n \n\n \n\n 15+k=1+4 s \n\n 8-k=2+4 s \n\n -6+2 k=1-6 s\n end{cases}\n &\\iff \n\n k=-14 + 4 s \n\n 8-(-14 + 4 s)=2+4 s \n\n -6+2(- 14 + 4 s)=1-6 s\n end{cases}\n\n &\\iff \n\n k=-14+4 s \n\n 8+14-4 s=2+4 s \n\n -6-28+8 s=1-6 s\n end{cases}\n\n &\\iff \n\n k=-14+4 s \n\n 8 s=20 \n\n 14 s=35\n end{cases}\n\n &\\iff \n\n k=-14+4 s \n\n s=\\frac{20}{8}=\\frac{5}{2}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-j1-ex4",
    "title": "Métropole 2025 (J1) — Exercice 4",
    "year": 2025,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session J1 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-j1-ex4-u1",
        "exerciseId": "generic-2025-metropole-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nUne équipe de biologistes étudie l'évolution de la superficie recouverte par une algue marine appelée posidonie, sur le fond de la baie de l'Alycastre, près de l'île de Porquerolles.\n\nLa zone étudiée est d'une superficie totale de 20 hectares (ha), et au premier juillet 2024, la posidonie recouvrait 1 ha de cette zone.\n\n**Partie A :** étude d'un modèle discretend{center}\n\nPour tout entier naturel $n$, on note $u_n$ la superficie de la zone, en hectare, recouverte\npar la posidonie au premier juillet de l'année $2024 + n$. Ainsi, $u_0 = 1$.\n\nUne étude conduite sur cette superficie a permis d'établir que pour tout entier\nnaturel $n$ :\n\n\\[u_{n+1} = - 0,02u_n^2 + 1,3u_n.\\]\n\n• Calculer la superficie que devrait recouvrir la posidonie au premier juillet 2025 d'après ce modèle.\n\n• On note $h$ la fonction définie sur [0 ; 20] par \n\n\\[h(x) = - 0,02x^2 + 1,3x.\\]\n\nOn admet que $h$ est croissante sur [0 ; 20].\n \n\n \n• Démontrer que pour tout entier naturel $n, 1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 20$.\n \n• En déduire que la suite $\\left(u_n\\right)$ converge. On note $L$ sa limite.\n \n• Justifier que $L = 15$.\n end{enumerate}\nend{enumerate}\n\n• Les biologistes souhaitent savoir au bout de combien de temps la surface recouverte par la\nposidonie dépassera les 14 hectares.\n \n\n \n• Sans aucun calcul, justifier que, d'après ce modèle, cela se produira.\n \n• Recopier et compléter l'algorithme suivant pour qu'en fin d'exécution, il affiche la réponse à la question des biologistes.\n end{enumerate}\nend{enumerate}\nend{minipage}\n\n\\begin{Verbatim}[frame=single]\ndef seuil():\n n=0\n u= 1\n while ...... :\n n=......\n u=......\n return n\nend{Verbatim}\nend{minipage}\n\n **Partie B :** étude d'un modèle continuend{center}\n\nOn souhaite décrire la superficie de la zone étudiée recouverte par la posidonie au cours du temps avec un modèle continu.\n\nDans ce modèle, pour une durée $t$, en année, écoulée à partir du premier juillet 2024, la superficie de la zone étudiée recouverte par la posidonie est donnée par\n$f(t)$, où $f$ est une fonction définie sur $[0 ; +\\infty[$ vérifiant :\n\n• $f(0) = 1$ ;\n\n• $f$ ne s'annule pas sur $[0 ; +\\infty[$ ;\n\n• $f$ est dérivable sur $[0 ; +\\infty[$ ;\n\n• $f$ est solution sur $[0 ; +\\infty[$ de l'équation différentielle \n\n\\[(E_1) : y' =0,02y(15 - y).\\]\n\nend{itemize}\n\nOn admet qu'une telle fonction $f$ existe; le but de cette partie est d'en déterminer un",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_conv_monotone",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "points}\n\n\\subsection*{Partie A : étude d'un modèle discret}\n\n• Le premier juillet 2025 étant le premier juillet $2024 + 1$, on demande ici de calculer :\n$u_1 = u_{0 + 1} = -0,02u_0^2 + 1,3u_0 = -0,02\\times 1^2 + 1,3 \\times 1 = 1,3-0,02 = 1,28$.\n\nD'après ce modèle, au premier juillet 2025, la posidonie recouvrera une superficie de \\np[ha]{1,28}.\n\n• On remarque que la fonction $h$ introduite dans la question est la fonction de récurrence de la suite, c'est-à-dire que pour tout entier naturel $n$, on a : $h(u_n)= u_{n+1}$.\n\nPour tout entier naturel $n$, on pose l'affirmation $P_n$ : « $1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 20$. »\n\n**Initialisation : ** pour $n = 0$, on a, d'après la définition de la suite $u_0 = 1$ et d'après la question précédente $u_1 = 1,28$.\n\nOn constate donc que l'affirmation $P_0$ est vraie.\n\n**Hérédité :** On suppose que, pour un entier naturel $n$, l'affirmation $P_n$ est vraie.\n\nPar hypothèse, on a donc :\n\n$\n 1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 20\n &\\implies h(1) \\leqslant h(u_n) \\leqslant h(u_{n+1}) \\leqslant h(20)\n\n & \\text{car $h$ est supposée croissante sur }[0 ; 20]\n\n &\\implies 1,28 \\leqslant u_{n+1} \\leqslant u_{n+2} \\leqslant 18 \\text{car } h(1) = 1,28 \\text{ et } h(20) = 18.\n\n &\\implies 1 \\leqslant u_{n+1} \\leqslant u_{n+2} \\leqslant 20 \\text{car } 1 \\leqslant 1,28 \\text{ et } 18 \\leqslant 20.\n\n end{aligned}$\n\nSi $P_n$ est vraie, alors $P_{n+1}$ est donc vraie aussi.\n\n**Conclusion : ** On a établi que la propriété était vraie au rang 0, et que, pour $n$ naturel $n$, $P_n$ est vraie alors $P_{n+1}$ l'est aussi, donc d'après le principe de récurrence, on en déduit :\n \n $\\forall n \\in \\mathbb{N}, 1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 20.$\n\n• D'après la question précédente, on a :\n\n• $\\forall n \\in \\mathbb{N}, 1\\leqslant u_n \\leqslant 20$ : la suite est bornée par 1 et 20;\n\n• $\\forall n \\in \\mathbb{N}, u_n \\leqslant u_{n+1}$: la suite est croissante;\nend{itemize}\n La suite est donc croissante et majorée, elle est donc convergente, vers une limite $L$.\n\n Comme la suite est bornée par 1 et 20, on en déduit que la limite $L$ est donc un réel de l'intervalle $[1 ; 20]$.\n\n \n• La suite $u$ est définie par récurrence, sa fonction de récurrence étant continue (la fonction $h$ est un polynôme de degré 2, donc continue sur son ensemble de définition); la suite est également convergente. D'après le théorème du point fixe, on en déduit que la limite de la suite $(u_n)$ doit être une solution à l'équation $h(x) = x$.\n\n Résolvons cette équation : \n $\n\n h(x) = x\n &\\iff -0,02x^2 +1,3x = x\n\n &\\iff -0,02x^2 + 0,3 x = 0\n\n &\\if"
      },
      {
        "id": "generic-2025-metropole-j1-ex4-u-python",
        "exerciseId": "generic-2025-metropole-j1-ex4",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "\\begin{Verbatim}[frame=single]\ndef seuil():\n n=0\n u= 1\n while ...... :\n n=......\n u=......\n return n\nend{Verbatim}\nend{minipage}\n\n **Partie B :** étude d'un modèle continuend{center}\n\nOn souhaite décrire la superficie de la zone étudiée recouverte par la posidonie au cours du temps avec un modèle continu.",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "points}\n\n\\subsection*{Partie A : étude d'un modèle discret}\n\n• Le premier juillet 2025 étant le premier juillet $2024 + 1$, on demande ici de calculer :\n$u_1 = u_{0 + 1} = -0,02u_0^2 + 1,3u_0 = -0,02\\times 1^2 + 1,3 \\times 1 = 1,3-0,02 = 1,28$.\n\nD'après ce modèle, au premier juillet 2025, la posidonie recouvrera une superficie de \\np[ha]{1,28}.\n\n• On remarque que la fonction $h$ introduite dans la question est la fonction de récurrence de la suite, c'est-à-dire que pour tout entier naturel $n$, on a : $h(u_n)= u_{n+1}$.\n\nPour tout entier naturel $n$, on pose l'affirmation $P_n$ : « $1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 20$. »"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-septembre-ex3",
    "title": "Métropole 2025 (Septembre) — Exercice 3",
    "year": 2025,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session Septembre 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-septembre-ex3-u1",
        "exerciseId": "generic-2025-metropole-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "6 points}\n\nLe but de cet exercice est d'étudier les convergences de deux suites vers une même limite.\n\n**Partie A**\n\nOn considère la fonction $f$ définie sur $[2 ; +\\infty[$ par \n\n\\[f(x) = \\sqrt{3x - 2}.\\]\n\n• Justifier les éléments du tableau de variations ci-dessous :\n\n\\[\\begin{tablvar}[stretch=1.2,intervalwidth=8em]{1}\n \nx & 2 && +\\infty\n\n \n\\variations{\\mil{f(x)} & \\bas{2} && \\haut{+\\infty}}\n \nend{tablvar}\\]\n\nOn admet que la suite $\\left(u_n\\right)$ vérifiant $u_0 = 6$ et, pour tout $n$ entier naturel, $u_{n+1} = f\\left(u_n\\right)$ est bien définie.\n\n• \n \n\n \n• Démontrer par récurrence que, pour tout $n$ entier naturel : $2 \\leqslant u_{n+1} \\leqslant u_n \\leqslant 6$.\n \n• En déduire que la suite $\\left(u_n\\right)$ converge.\n end{enumerate}\n\n• On appelle $ell$ la limite de $\\left(u_n\\right)$.\n\nOn admet qu'elle est solution de l'équation $f(x) = x$. Déterminer la valeur de $ell$.\n\n• On considère la fonction \\texttt{rang} écrite ci-dessous en langage Python.\n\nOn rappelle que sqrt($x$) renvoie la racine carrée du nombre $x$.\n\n\\begin{ttfamily}\n\n}c l}\n1&from math import *\n\n2&\n\n3&def rang(a) :\n\n4& u = 6\n\n5& n=0\n\n6& while u > = a :\n\n7& u = sqrt(3*u - 2)\n\n8& n = n+1\n\n9& return n\n\nend{tabular}\nend{ttfamily}\nend{center}\n\n \n\n \n• Pourquoi peut-on affirmer que \\texttt{rang}(2.000001) renvoie une valeur ?\n \n• Pour quelles valeurs du paramètre $a$ l'instruction \\texttt{rang}($a$) renvoie-t-elle un résultat ?\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn admet que la suite $\\left(v_n\\right)$ vérifiant $v_0 = 6$ et, pour tout $n$, entier naturel, $v_{n+1} = 3 - \\frac{2}{v_n}$ est bien définie.\n\n• Calculer $v_1$.\n\n• Pour tout $n$ entier naturel, on admet que $v_n \\ne 2$ et on pose :\n\n\\[w_n = \\frac{v_n - 1}{v_n - 2}\\]\n\n \n\n \n• Démontrer que la suite $\\left(w_n\\right)$ est géométrique de raison 2 et préciser son premier terme $w_0$.\n \n• On admet que, pour tout $n$ entier naturel,\n\n\\[w_n - 1 = \\frac{1}{v_n - 2}.\\]\n\nEn déduire que, pour tout $n$ entier naturel,\n\n\\[v_n = 2 + \\frac{1}{1,25 \\times 2^n - 1}\\]\n\n \n• Calculer la limite de $\\left(v_n\\right)$.\n end{enumerate}\n\n• Déterminer le plus petit entier naturel $n$ pour lequel $v_n < 2,01$ en résolvant\nl'inéquation.\nend{enumerate}\n\n**Partie C**\n\nÀ l'aide des parties précédentes, déterminer le plus petit entier $N$ tel que pour tout $n \\geqslant N$, les termes $v_n$ et $u_n$ appartiennent à l'intervalle ]1,99 ; 2,01[.",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\n \n\n**Partie A**\n\n• Pour $x \\geqslant 2$ : donc $3x \\geqslant 6$, puis $3x - 2 \\geqslant 4 > 0$ donc $f$ est bien définie et dérivable.\n\n$\\forall x \\in [2 ; +\\infty [, f'(x) = \\frac{3}{2\\sqrt{3x-2}} > 0$ comme quotient de nombres positifs non nuls.\n\n$f'$ est à valeurs strictement positives sur $[2 ; +\\infty[$, donc $f$ est strictement croissante sur cet intervalle.\n\nOn a : $f(2) = \\sqrt{3\\times 2 - 2} = \\sqrt{4} = 2$\n\nEt : $\\lim\\limits_{x \\to +\\infty} 3x - 2 = +\\infty$,\n\ndonc, par composition (avec $y = 3x - 2$) : $\\lim\\limits_{x \\to +\\infty} f(x) = \\lim\\limits_{x \\to +\\infty} \\sqrt{3x - 2} = \\lim\\limits_{y \\to +\\infty} \\sqrt{y} = +\\infty$.\n\n• \n \n\n \n• emph{Initialisation :} Pour $n = 0$, $u_0 = 6 \\geqslant 2$.\n\nde plus : $u_1 = f(6) = \\sqrt{3\\times 6 - 2} = \\sqrt{16} = 4 \\geqslant 2$.\n\nDonc on a bien : $2 \\leqslant u_1 \\leqslant u_0 \\leqslant 6$ : l'inégalité est vraie pour $n =0$.\n\nemph{Hérédité :} Supposons que, pour un entier $n$ naturel donné, l'inégalité est vraie, c'est-à-dire : $2 \\leqslant u_{n+1} \\leqslant u_n \\leqslant 6$.\n\nMontrons que l'inégalité suivante est vraie, c'est-à-dire : $2 \\leqslant u_{n+2} \\leqslant u_{n+1}\\leqslant 6$.\n\nPar hypothèse de récurrence : $2 \\leqslant u_{n+1} \\leqslant u_n \\leqslant 6$.\n\nComme $f$ est croissante sur $[2 ; + \\infty[$ : $f(2) \\leqslant f(u_{n+1}) \\leqslant f(u_n)\\leqslant f(6)$\n\nD'après la relation de récurrence de $(u_n)$ : $\\sqrt{3\\times 2 - 2} \\leqslant u_{n+2} \\leqslant u_{n+1}\\leqslant \\sqrt{3\\times 6 - 2}$.\n\n En effectuant les calculs : $2 \\leqslant u_{n+2} \\leqslant u_{n+1}\\leqslant 4$.\n\n Enfin, comme $4 \\leqslant 6$, ce qui précède implique : $2 \\leqslant u_{n+2} \\leqslant u_{n+1}\\leqslant 6$.\n\n Si l'inégalité est vraie pour un entier naturel $n$ donné, alors on prouve qu'elle est aussi vraie pour l'indice suivant, $n+1$.\n\n emph{Conclusion :} L'inégalité est vraie pour l'indice $n=0$, et pour tout $n$ entier naturel, elle est héréditaire. Par application du principe de récurrence, on peut affirmer que, pour tout $n$ entier naturel, on a : $2 \\leqslant u_{n+1} \\leqslant u_{n}\\leqslant 6$.\n\n \n• De la question précédente on tire :\n \n\n \n• $\\forall n \\in \\mathbb{N}, u_{n+1} \\leqslant u_n$: la suite $(u_n)$ est décroissante;\n \n• $\\forall n \\in \\mathbb{N}, 2 \\leqslant u_n$: la suite $(u_n)$ est minorée par 2;\n end{itemize}\n $(u_n)$ est décroissante et minorée par 2, donc elle converge vers une limite $ell$ qui vérifie : $2 \\leqslant ell$.\n end{enumerate}\n\n \n• Soit $x$ un réel supérieur à 2 :\n\n $\n\n f(x) = x &\\iff \\sqrt{3x-2} = x \n\n &\\iff 3x - 2 = x^2 \\text{car $x \\geqslant 2$ donc } 3x - 2 \\geq"
      },
      {
        "id": "generic-2025-metropole-septembre-ex3-u-python",
        "exerciseId": "generic-2025-metropole-septembre-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "On admet qu'elle est solution de l'équation $f(x) = x$. Déterminer la valeur de $ell$.\n\n• On considère la fonction \\texttt{rang} écrite ci-dessous en langage Python.\n\nOn rappelle que sqrt($x$) renvoie la racine carrée du nombre $x$.\n\n\\begin{ttfamily}\n\n}c l}\n1&from math import *\n\n2&\n\n3&def rang(a) :\n\n4& u = 6",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "6 points}\n\n \n\n**Partie A**\n\n• Pour $x \\geqslant 2$ : donc $3x \\geqslant 6$, puis $3x - 2 \\geqslant 4 > 0$ donc $f$ est bien définie et dérivable.\n\n$\\forall x \\in [2 ; +\\infty [, f'(x) = \\frac{3}{2\\sqrt{3x-2}} > 0$ comme quotient de nombres positifs non nuls.\n\n$f'$ est à valeurs strictement positives sur $[2 ; +\\infty[$, donc $f$ est strictement croissante sur cet intervalle."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-metropole-j2-ex4",
    "title": "Métropole 2025 (J2) — Exercice 4",
    "year": 2025,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session J2 2025 (Métropole).",
    "units": [
      {
        "id": "generic-2025-metropole-j2-ex4-u1",
        "exerciseId": "generic-2025-metropole-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 6 points}\n\nL'objet de cet exercice est l'étude de l'arrêt d'un chariot sur un manège, à partir du\nmoment où il entre dans la zone de freinage en fin de parcours.\n\nOn note $t$ le temps écoulé, exprimé en seconde, à partir du moment où le chariot arrive sur la zone de freinage.\n\nOn modélise la distance parcourue par le chariot dans la zone de freinage, exprimée en mètre, en fonction de $t$, à l'aide d'une fonction notée $d$ définie sur $[0 ; +\\infty[$.\n\nOn a ainsi $d(0) = 0$.\n\nPar ailleurs, on admet que cette fonction $d$ est dérivable sur son ensemble de\ndéfinition. On note $d'$ sa fonction dérivée.\n\n**Partie A** end{center}\n\nSur la figure (Fig. 2) ci-dessous, on a tracé dans un repère orthonormé :\n\n• la courbe représentative $\\mathcal{C}_d$ de la fonction $d$ ;\n\n• la tangente $T$ à la courbe $\\mathcal{C}_d$ au point A d'abscisse 4,7 ;\n\n• l'asymptote $\\Delta$ à $\\mathcal{C}_d$ en $+\\infty$.\nend{itemize}\n\n\\psset{unit=0.4cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nemph{Dans cette partie, aucune justification n'est attendue.}\n\nAvec la précision que permet le graphique, répondre aux questions ci-dessous.\n\nD'après ce modèle :\n\n• Au bout de combien de temps le chariot aura-t-il parcouru $15$ m dans la zone de freinage ?\n\n• Quelle longueur minimale doit-être prévue pour la zone de freinage ?\n\n• Que vaut $d'(4,7)$ ? Interpréter ce résultat dans le contexte de l'exercice.\nend{enumerate}\n\n**Partie B** end{center}\n\nOn rappelle que $t$ désigne le temps écoulé, en seconde, à partir du moment où le chariot arrive sur la zone de freinage.\n\nOn modélise la vitesse instantanée du chariot, en mètre par seconde $\\left(\\text{m}.\\text{s}^{-1}\\right)$, en fonction de $t$, par une fonction $v$ définie sur $[0 ; +\\infty[$.\n\nOn admet que :\n\n• la fonction $v$ est dérivable sur son ensemble de définition, et on note $v'$ sa\nfonction dérivée ;\n\n• la fonction $v$ est une solution de l'équation différentielle \n\\[(E) : y' + 0,6y = e^{-0,6t},\\]\n\noù $y$ est une fonction inconnue et où $y'$ est la fonction dérivée de $y$.\n\nOn précise de plus que, lors de son arrivée sur la zone de freinage, la vitesse du chariot est égale à $12$ m.s$^{-1}$, c'est-à-dire $v(0) = 12$.\n\nend{itemize}\n\n• \n \n\n \n• On considère l'équation différentielle \n \\[(E') : y' + 0,6y = 0.\\]\n \nDéterminer les solutions de l'équation différentielle $(E')$ sur $[0 ; +\\infty[$.\n \n• Soit $g$ la fonction définie sur $[0 ; +\\infty[",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A** end{center}\n\n• \nGraphiquement on lit que $f(2) = 15$ : le chariot a parcouru 15 m en 2 secondes.\n\n• \nL'équation d $\\Delta$ a une équation $y = k$, avec $k < 23$.\n\nUne zone de 23 m de longueur semble suffisante.\n\n• \nLa tangente en A contient les points de coordonnées (0 ; 16,5) et (4,7 ; 21). Son coefficient directeur est donc égal à : $\\frac{21 - 16,5}{4,7 - 0} = \\frac{4,5}{4,7} \\approx 0,96$.\nend{enumerate}\n\n**Partie B** end{center}\n\n• \n \n\n \n• On considère l'équation différentielle \n \\[(E') : y' + 0,6y = 0.\\]\n\nOn sait que les solutions de cette équation (homogène) sont les fonctions définies sur $[0 ; + \\infty[$ par :\n\n\\[t \\longmapsto f(t) = Ke^{-0,6t}, \\text{avec} K \\in \\mathbb{R}.\\]\n \n• Si $g$ la fonction définie sur $[0 ; +\\infty[$ par $g(t) = te^{-0,6t}$, alors \n\n$g'(t) = e^{-0,6t} - 0,6te^{-0,6t} = e^{-0,6t}(1 - 0,6t)$.\n\nCalculons $g'(t) + 0,6g(t) = e^{-0,6t}(1 - 0,6t) + 0,6 \\times te^{-0,6t} = e^{-0,6t}(1 - 0,6t + 0,6t) = e^{-0,6t} \\times 1 = e^{-0,6t}$.\n\nComme $g'(t) + 0,6g(t) = e^{-0,6t}$, $g$ est bien une solution particulière de l'équation $(E)$.\n\n \n• On sait qu'alors les solutions de l'équation $(E)$ sont les fonctions $f$ définies sur $[0 ; + \\infty[$ par :\n \n\\[t \\longmapsto f(t) = te^{-0,6t} + Ke^{-0,6t} = e^{-0,6t}(t + K), \\text{avec} K \\in \\mathbb{R}.\\]\n\n• En particulier la fonction $v$, est de cette forme :\n\n$v(t) = e^{-0,6t}(t + K)$ et vérifie $v(0) = 12$.\n\nOr $v(0) = e^{-0,6\\times 0}(0 + K) = 12 \\iff 0 + K = 12 \\iff K = 12$.\n\nConclusion : $v(t) = (12 + t)e^{-0,6t}$.\n end{enumerate}\n\n• \n \n\n \n• Puisque $v$ est une solution de $(E)$, elle vérifie donc $v'(t) + 0,6v(t) = e^{-0,6t}\\iff v'(t) = e^{-0,6t} - 0,6v(t) \\iff v'(t) = e^{-0,6t} - 0,6(12 + t)e^{-0,6t} \\iff$\n\n$ v'(t) = e^{-0,6t}(1 - 7,2 - 0,6t) = e^{-0,6t}(- 6,2 - 0,6t)$.\n \n• Avec l'écriture $v(t) = 12e^{-0,6t} + \\frac{1}{0,6} \\times \\frac{0,6t}{e^{0,6t}}$, on a :\n\n$\\bullet \\lim_{t \\to + \\infty} e^{-0,6t} = 0$ et $\\lim_{t \\to + \\infty} 12e^{-0,6t} = 0$ ;\n\n$\\bullet \\lim_{t \\to + \\infty} \\frac{0,6t}{e^{0,6t}} = 0$ (puissances comparées au voisinage de plus l'infini) et ensuite $\\lim_{t \\to + \\infty} \\frac{1}{0,6}\\frac{0,6t}{e^{0,6t}} = 0$.\n\nFinalement par somme de limites : $\\lim_{t \\to + \\infty} v(t) = 0$ (ce qui est rassurant : le chariot va s'arrêter).\n \n• Puisque $v'(t) = e^{-0,6t}(- 6,2 - 0,6t)$\n et comme $e^{-0,6t} > 0$ quel que soit $t \\in \\mathbb{R}$, le signe de $v'(t)$ est celui de $(- 6,2 - 0,6t)$.\n\n$\\bullet - 6,2 - 0,6t > 0 \\iff - 6,2 > 0,6t \\iff -62 > 6t \\iff - \\frac{62}{6} > t \\iff t < \\frac{62}{6}$ soit enfin $t < \\frac{31}{3}$ ; $v$ est donc c"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-septembre-ex1",
    "title": "Polynésie 2025 (Septembre) — Exercice 1",
    "year": 2025,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session Septembre 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-septembre-ex1-u1",
        "exerciseId": "generic-2025-polynesie-septembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\n En France il y a deux formules pour obtenir le permis de conduire :\n\n \n\n \n• Suivre à partir de 15 ans une formation de conduite accompagnée pendant 2 ans ;\n \n• Suivre la formation classique (sans conduite accompagnée) à partir de 17 ans.\n end{itemize}\n\n \n\n En France actuellement, parmi les jeunes qui suivent une formation au permis de con-duire, 16 \\% choisissent la formation de conduite accompagnée, et parmi eux, 74,7 \\% réussissent l'examen de conduite dès leur première tentative.\n\n En suivant la formation classique, le taux de réussite dès la première tentative est seulement de 56,8 \\%.\n\n \n\n On choisit au hasard un jeune français qui a déjà passé l'examen de conduite et on considère les évènements $A$ et $R$ suivants :\n\n \n\n \n• $A$ : « le jeune a suivi la formation de conduite accompagnée »;\n \n• $R$ : « le jeune a eu le permis dès sa première tentative ».\n end{itemize}\n\n \n\n **On arrondira les résultats à $\\mathbf{10}^{\\mathbf{-3}}$ près, si nécessaire.**\n\n \n\n \\subsection*{Partie A}\n \n\n \n• Dresser un arbre de probabilités modélisant cette situation.\n \n• \n\n \n• Démontrer que $P(R)= 0,59664$.\n end{enumerate}\n\n Dans la suite, on gardera la valeur 0,597 arrondie à $10^{-3}$ près.\n\n \n\n \n• Donner ce résultat en pourcentage et l'interpréter dans le contexte de l'exercice.\n end{enumerate}\n\n \n• On choisit un jeune ayant eu son permis dès sa première tentative. Quelle est la probabilité qu'il ait suivi la formation de conduite accompagnée ?\n\n \n• Quelle devrait être la proportion de jeunes suivant la formation de conduite accompagnée si on voulait que le taux de réussite global (quelle que soit la formation choisie) dès la première tentative à l'examen de conduite dépasse $70 \\%$ ?\n end{enumerate}\n\n \\subsection*{Partie B}\n Une auto-école présente pour la première fois à l'examen de conduite 10 candidats qui ont suivi la formation de conduite accompagnée. On modélise le fait de passer les examens de conduite par des épreuves aléatoires indépendantes.\n\n \n\n On note $X$ la variable aléatoire donnant le nombre de ces 10 candidats qui auront leur permis dès la première tentative.\n\n \n\n \n\n \n• Justifier que $X$ suit une loi binomiale de paramètres $n=10$ et $p=0,747$.\n\n \n• Calculer $P(X \\geqslant 6)$. Interpréter ce résultat.\n\n \n• Déterminer $E(X)$ et $V(X)$.\n\n \n• Il y a aussi 40 candidats qui n'ont pas suivi la formation de conduite accompagnée et qui se présentent",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n \n\n \n• Suivre à partir de 15 ans une formation de conduite accompagnée pendant 2 ans ;\n \n• Suivre la formation classique (sans conduite accompagnée) à partir de 17 ans.\n end{list}\n\n \n\n En France actuellement, parmi les jeunes qui suivent une formation au permis de con-duire, 16 \\% choisissent la formation de conduite accompagnée, et parmi eux, 74,7 \\% réussissent l'examen de conduite dès leur première tentative.\n En suivant la formation classique, le taux de réussite dès la première tentative est seulement de 56,8 \\%.\n On choisit au hasard un jeune français qui a déjà passé l'examen de conduite et on considère les évènements $A$ et $R$ suivants :\n\n \n\n \n• $A$ : « le jeune a suivi la formation de conduite accompagnée »;\n \n• $R$ : « le jeune a eu le permis dès sa première tentative ».\n end{list}\n\n \\subsection*{Partie A}\n\n \n\n \n• On dresse un arbre de probabilités modélisant cette situation.\n \n\n\\psset{nodesepB=4pt,levelsep=35mm,treesep=10mm}\n\\pstree[treemode=R,nrot=:U]{\\TR{}}\n{\\pstree[nodesepA=4pt]{\\TR{$A$}\\naput{\\small $0,16$}}\n {\\TR{$R$}\\naput{\\small $0,747$}\n \\TR{$\\overline{R}$}\\nbput{\\small $1-0,747=0,253$}\n }\n\\pstree[nodesepA=4pt]{\\TR{$\\overline{A}$}\\nbput{\\small $1-0,16=0,84$}}\n {\\TR{$R$}\\naput{\\small $0,568$}\n \\TR{$\\overline{R}$}\\nbput{\\small $1-0,568 = 0,432$}\n }\n }\n \n\nend{center} \n \n \n• \n\n \n• \nD'après la loi des probabilités totales:\n\n$\\aligned\nP(R)\n& = P(A \\cap R) + P\\left(\\overline{ A} \\cap R\\right) \n= P(A) \\times P_A(R) + P\\left(\\overline{A}\\right) \\times P_{\\overline{A}}(R)\n\n& = 0,16 \\times 0,747 + 0,84 \\times 0,568 = 0,11952 + 0,47712\n\n& = 0,59664\nendaligned$\n \n end{enumerate}\n\nDans la suite, on gardera la valeur $0,597$ arrondie à $10^{-3}$ près.\n\n \n\n \n• \nUne probabilité de $0,597$ correspond à un pourcentage de $59,7 \\%$.\n\nLe pourcentage de réussite lors du premier passage du permis est de $59,7 \\%$, quel que soit le mode d'apprentissage. \n end{enumerate}\n\n \n• On choisit un jeune ayant eu son permis dès sa première tentative. \n\nLa probabilité qu'il ait suivi la formation de conduite accompagnée est:\n\n$P_{R}(A)= \\frac{P\\left (A\\cap R\\right )}{P\\left (R\\right )} \\approx \\frac{0,16\\times 0,747}{0,597} \\approx 0,200$\n\n \n• On cherche la proportion $x$ de jeunes suivant la formation de conduite accompagnée pour que le taux de réussite global (quelle que soit la formation choisie) dès la première tentative à l'examen de conduite dépasse $70 \\%$.\n \n L'arbre précédent devient:\n \n\n\\psset{nodesepB=4pt,levelsep=35mm,treesep=10mm}\n\\pstree[treemode=R]{\\TR{}}\n{\\pstree[nodesepA=4pt,nrot=:U]{\\TR{$A$}\\naput{\\small $x$}}\n {\\TR{$R$}\\naput{\\small $0,747"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-septembre-ex2",
    "title": "Polynésie 2025 (Septembre) — Exercice 2",
    "year": 2025,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session Septembre 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-septembre-ex2-u1",
        "exerciseId": "generic-2025-polynesie-septembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "(5 points)}\n\nOn étudie l'évolution de la population d'une espèce animale au sein d'une réserve naturelle.\n\nLes effectifs de cette population ont été recensés à différentes années. Les données collectées sont présentées dans le tableau suivant :\n\n \nX|}} \n Année & 2000 & 2005 & 2010 & 2015 \n \n Nombre d'individus & 50 & 64 & 80 & 100 \n \n end{tabularx}\nend{center}\n\nPour anticiper l'évolution de cette population, la direction de la réserve a choisi de modéliser le nombre d'individus en fonction du temps.\n\nPour cela, elle utilise une fonction, définie sur l'intervalle $[0 ; +\\infty [$, dont la variable $x$ représente le temps écoulé, en année, à partir de l'année 2000.\n\nDans son modèle, l'image de 0 par cette fonction vaut 50, ce qui correspond au nombre d'individus en l'an 2000.\n\n \\subsection*{Partie A. Modèle 1}\n\n Dans cette partie, la direction de la réserve fait l'hypothèse que la fonction cherchée satisfait l'équation différentielle suivante :\n $$\n y'=0,05 y-0,5 \\left(E_{1}\\right)\n $$\n\n \n\n \n• Résoudre l'équation différentielle $\\left(E_{1}\\right)$ avec la condition initiale $y(0)=50$.\n\n \n• Comparer les résultats du tableau avec ceux que l'on obtiendrait avec ce modèle.\n end{enumerate}\n\n \\subsection*{Partie B. Modèle 2}\n\n Dans cette partie, la direction de la réserve fait l'hypothèse que la fonction cherchée satisfait l'équation différentielle suivante :\n $$\n y'=0,05 y(1-0,00125 y)\n $$\n\n On note $f$ la fonction définie sur $[0 ; +\\infty[$ par :\n $$\n f(x)=\\frac{800}{1+15 e^{-0,05 x}}\n $$\n\n et $C$ sa courbe représentative dans un repère orthonormé.\n\n \n\n À l'aide d'un logiciel de calcul formel, on a obtenu les résultats suivants.\n\n **Pour toute la suite de l'exercice, on pourra utiliser ces résultats sans les démontrer, sauf pour la question 5.**\n\n \n\n \\renewcommand{\\arraystretch}{2.5}\n\nX|} \n \n & Instruction & Résultat \n \n \n1 & $f(x):=\\frac{800}{1+15 e^{-0,05 x}}$ & $f(x)=\\frac{800}{1+15 e^{-0,05 x}}$ \n \n \n2 & $f'(x):=$ Dérivée $(f(x))$ & $f'(x)=\\frac{600 e^{-0,05 x}}{\\left(1+15 e^{-0,05 x}\\right)^{2}}$ \n \n \n3 & $f''(x):=$ Dérivée ( $f'(x)$ ) & $f''(x)=\\frac{30 e^{-0,05 x}}{\\left(1+15 e^{-0,05 x}\\right)^{3}}\\left(15 e^{-0,05 x}-1\\right)$ \n \n \n4 & Résoudre ( $15 e^{-0,05 x}-1 \\geqslant 0$ ) & $x \\leqslant 20 \\ln (15)$ \n \n \nend{tabularx}\n\\renewcommand{\\arraystretch}{1}\n\n end{center}\n\n \n\n \n• Démontrer que la fonction $f$ vérifie $f(0)=50$ et que pour tout $x \\in \\mat",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(5 points)}\n\nOn étudie l'évolution de la population d'une espèce animale au sein d'une réserve naturelle.\nLes effectifs de cette population ont été recensés à différentes années. Les données collectées sont présentées dans le tableau suivant :\n\n \nX|}} \n Année & 2000 & 2005 & 2010 & 2015 \n \n Nombre d'individus & 50 & 64 & 80 & 100 \n \n end{tabularx}\nend{center}\n\nPour anticiper l'évolution de cette population, la direction de la réserve a choisi de modéliser le nombre d'individus en fonction du temps.\nPour cela, elle utilise une fonction, définie sur l'intervalle $[0 ; +\\infty [$, dont la variable $x$ représente le temps écoulé, en année, à partir de l'année 2000.\nDans son modèle, l'image de 0 par cette fonction vaut 50, ce qui correspond au nombre d'individus en l'an 2000.\n\n \\subsection*{Partie A. Modèle 1}\n\n Dans cette partie, la direction de la réserve fait l'hypothèse que la fonction cherchée satisfait l'équation différentielle suivante :\n$y'=0,05 y-0,5 \\left(E_{1}\\right)$\n\n \n\n \n• \n\n\\right)$ avec la condition initiale $y(0)=50$.}\n\n• L'équation différentielle $y=ay$ a pour solutions les fonctions $y$ vérifiant\n $y(x)=Ce^{ax}$ où $C$ est un réel quelconque.\n\nDonc l'équation différentielle $y=0,05 y$ a pour solutions les fonctions $y$ vérifiant $y(x)=Ce^{0,05 x}$ où $C$ est un réel quelconque.\n\n• On cherche une solution particulière constante $k$ à l'équation $\\left (E_1\\right )$.\n\nOn a donc $0=0,05k-0,5$ donc $k=10$.\n\n• Les solutions de l'équation $\\left (E_1\\right )$ sont donc les fonctions $y$ définies par\n $y(x)=Ce^{-0,05x}+10$ où $C\\in\\mathbb{R}$.\n\n• On cherche la solution vérifiant la condition initiale $y(0)=50$.\n\nOn a donc $Ce^{0}+10=50$ donc $C=40$.\nend{list}\n\nLa solution de l'équation différentielle $\\left (E_1\\right )$ vérifiant $y(0)=50$ est la fonction $y$ définie par $y(x)=40e^{0,05x}+10$.\n\n \n• On compare les résultats du tableau avec ceux que l'on obtiendrait avec ce modèle.\n \n\n \nX|}} \n Année & 2000 & 2005 & 2010 & 2015 \n \n Nombre d'individus & 50 & 64 & 80 & 100 \n \n $x$ & 0 & 5 & 10 & 15 \n \n $y(x)$ & $50$ & $61,36$ & $75,95$ & $94,68$ \n \n end{tabularx}\nend{center} \n \n end{enumerate}\n\n \\subsection*{Partie B. Modèle 2}\n\n Dans cette partie, la direction de la réserve fait l'hypothèse que la fonction cherchée satisfait l'équation différentielle suivante :\n$y'=0,05 y \\left (1-0,00125 y\\right ) (E_2)$.\n\nOn note $f$ la fonction définie sur $[0 ; +\\infty[$ par :\n$f(x)=\\frac{800}{1+15 e^{-0,05 x}}$,\n\n et $\\mathcal{C}$ sa courbe représentative dans un repère orthonormé.\n\n \n\n À l'aide d'un logiciel de calcul formel, on a obtenu les résultats suivants."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-septembre-ex3",
    "title": "Polynésie 2025 (Septembre) — Exercice 3",
    "year": 2025,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session Septembre 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-septembre-ex3-u1",
        "exerciseId": "generic-2025-polynesie-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "(5 points)}\n\n On considère la suite $(u_{n})$ définie par $u_{0}=5$ et, pour tout entier naturel $n$ :\n $$\n u_{n+1}=2+\\ln \\left(u_{n}^{2}-3\\right).\n $$\n\n On admet que cette suite est bien définie.\n\n \\subsection*{Partie A : Exploitation de programmes Python}\n\n \n\n \n• Recopier et compléter le script Python ci-dessous pour que \\texttt{suite(k)} qui prend en paramètre un entier naturel \\texttt{k}, renvoie la liste des $k$ premières valeurs de la suite $(u_{n})$.\n\n \n\n **Remarque :** On précise que, pour tout réel strictement positif \\texttt{a}, \\texttt{log(a)} renvoie la valeur du logarithme népérien de \\texttt{a}.\n\n \n\n \\begin{ttfamily}\n \n \n def suite(k):\n\n L = []\n\n u = 5\n\n for i in range(......):\n\n L.append(u)\n\n u=............\n\n return(......)\n \n end{tabularx}\n end{ttfamily}\n end{center}\n \n \n• On a exécuté \\texttt{suite(9)} ci-dessous. Émettre deux conjectures : l'une sur le sens de variation de la suite $(u_{n})$ et l'autre sur son éventuelle convergence.\n\n\\begin{ttfamily}\n \n\n \n>{}>{}>{} suite(9) \n\n$\\left[\\right.$ 5, 5.091042453358316, 5.131953749864703,\n\n5.150037910978289, 5.157974010229213, 5.1614456706362954,\n\n5.162962248594583, 5.163624356938671, 5.163913344065642$\\left.\\right]$\n \n\nend{tabularx}\nend{ttfamily}\nend{center}\n\n \n• On a ensuite créé la fonction \\texttt{mystere(n)} donnée ci-dessous et exécuté \\linebreak \\texttt{mystere(10000)}, ce qui a renvoyé \\texttt{1}.\n\n Cet affichage contredit-il la conjecture émise sur le sens de variation de la suite $(u_{n})$ ? Justifier.\n\n \\begin{ttfamily}\n\n \n def mystere(n):\n\n L = suite(n)\n\n c = 1\n\n for i in range(n - 1):\n\n if L[i] $>$ L[i + 1]:\n\n c = 0\n\n return c\n \n\nend{tabularx}\n end{ttfamily}\n end{center}\n\n \n\n \\begin{ttfamily}\n\n \n >{}>{}>{} mystere(10000)\n\n 1\n \nend{tabularx}\n\n end{ttfamily}\n end{center}\n end{enumerate}\n\n\\subsection*{Partie B : Étude de la convergence de la suite ( $\\boldsymbol{u}_{\\boldsymbol{n}}$ )}\n\nOn considère la fonction $g$ définie sur $[2 ; +\\infty [$ par :\n\n\\[g(x)=2+\\ln \\left(x^{2}-3\\right)\\]\n\n On admet que $g$ est dérivable sur $\\left[2 ; +\\infty\\left[\\right.\\right.$ et on note $g'$ sa fonction dérivée.\n\n \n• Démontrer que la fonction $g$ est croissante sur $[2 ; +\\infty[$.\n\n \n• \n \n\n \n• Démontrer par récurrence que, pour tout entier naturel $n$ :\n\n\\[4 \\leqslant u_{n} \\leqslant u_{n+1} \\leqslant 6.\\]\n\n \n• En déduire que la suite $\\left(u_{n}\\right)$ converge.\n end{enumerate}\n end{enumerate}\n\n\\s",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(5 points)}\n\n On considère la suite $(u_{n})$ définie par $u_{0}=5$ et, pour tout $n$ :\n$u_{n+1}=2+\\ln \\left(u_{n}^{2}-3\\right)$\n\n \\subsection*{Partie A : Exploitation de programmes Python}\n\n \n\n \n• On complète le script Python ci-dessous pour que \\texttt{suite(k)} renvoie la liste des $k$ premières valeurs de la suite $(u_{n})$.\n\n \n\n \\begin{ttfamily}\n \n \n def suite(k):\n\n L = []\n\n u = 5\n\n for i in range({\\blue k}):\n\n L.append(u)\n\n u = \\blue 2 + log( u**2 - 3\n\n return({\\blue L})\n \n end{tabularx}\n end{ttfamily}\n end{center}\n \n \n• On a exécuté \\texttt{suite(9)} ci-dessous. \n \n\n\\begin{ttfamily}\n \n\n \n>{}>{}>{} suite(9) \n\n$\\left[\\right.$ 5, 5.091042453358316, 5.131953749864703,\n\n5.150037910978289, 5.157974010229213, 5.1614456706362954,\n\n5.162962248594583, 5.163624356938671, 5.163913344065642$\\left.\\right]$\n \n\nend{tabularx}\nend{ttfamily}\nend{center}\n\nLa suite $(u_n)$ semble croissante, mais on ne peut pas se prononcer sur sa limite.\n\n \n• On a ensuite créé la fonction \\texttt{mystere(n)} donnée ci-dessous et exécuté \\linebreak \\texttt{mystere(10000)}, ce qui a renvoyé \\texttt{1}.\n\n \\begin{ttfamily}\n\n \n def mystere(n):\n\n L = suite(n)\n\n c = 1\n\n for i in range(n - 1):\n\n if L[i] $>$ L[i + 1]:\n\n c = 0\n\n return c\n \n\nend{tabularx}\n end{ttfamily}\n end{center}\n\nLa fonction \\texttt{mystere} renvoie 0 s'il existe un indice $i$ pour lequel \\texttt{L[i] > L[i+1]}, c'est-à-dire $u_{n}>u_{n+1}$. Comme \\texttt{mystere(10000)} renvoie 1, cela veut dire que pour tout $i\\leqslant 9999$, on a: $u_{i} \\leqslant u_{i+1}$.\n\nCela ne contredit pas la conjecture faite sur la croissance de la suite $(u_n)$.\n\n end{enumerate}\n\n\\subsection*{Partie B : Étude de la convergence de la suite ( $\\boldsymbol{u}_{\\boldsymbol{n}}$ )}\n\nOn considère la fonction $g$ définie sur $[2 ; +\\infty [$ par :\n$g(x)=2+\\ln \\left(x^{2}-3\\right)$.\n\n \n• \n$g'(x)= 0+ \\frac{2x}{x^2-3} = \\frac{2x}{x^2-3}$\n\nSur $[2 ; +\\infty[$, $2x>0$ et $x^2>4$ donc $x^2-3>1>0$;\ndonc $g'(x)>$ sur $[2 ; +\\infty[$, ce qui prouve que la fonction $g$ est croissante sur $[2 ; +\\infty[$.\n \n \n• \n \n\n \n• On démontre par récurrence que la propriété $4 \\leqslant u_{n} \\leqslant u_{n+1} \\leqslant 6$ est vraie pour tout entier naturel $n$.\n\n• **Initialisation**\n\n$u_0=5$ et $u_1=2+\\ln\\left (5^2-3\\right ) = 2+\\ln(22) \\approx 5,09$\n\nDonc $4 \\leqslant u_{0} \\leqslant u_{1} \\leqslant 6$; la propriété est vraie au rang 0.\n\n• **Hérédité**\n\nOn suppose la propriété vraie au rang $n$, c'est-à-dire $4 \\leqslant u_{n} \\leqslant u_{n+1} \\leqslant 6$.\n\nD'après la définition de la fonction $g$, on a $u_{n+1}=g(u_n)$ pour tout $n$.\n\nOn sait que la fonction $g$ est cr"
      },
      {
        "id": "generic-2025-polynesie-septembre-ex3-u-python",
        "exerciseId": "generic-2025-polynesie-septembre-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "On admet que cette suite est bien définie.\n\n \\subsection*{Partie A : Exploitation de programmes Python}\n\n \n\n \n• Recopier et compléter le script Python ci-dessous pour que \\texttt{suite(k)} qui prend en paramètre un entier naturel \\texttt{k}, renvoie la liste des $k$ premières valeurs de la suite $(u_{n})$.\n\n \n\n **Remarque :** On précise que, pour tout réel strictement positif \\texttt{a}, \\texttt{log(a)} renvoie la valeur du logarithme népérien de \\texttt{a}.\n\n \n\n \\begin{ttfamily}",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "\\subsection*{Partie A : Exploitation de programmes Python}\n\n \n\n \n• On complète le script Python ci-dessous pour que \\texttt{suite(k)} renvoie la liste des $k$ premières valeurs de la suite $(u_{n})$.\n\n \n\n \\begin{ttfamily}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-septembre-ex4",
    "title": "Polynésie 2025 (Septembre) — Exercice 4",
    "year": 2025,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 4 officiel de la session Septembre 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-septembre-ex4-u1",
        "exerciseId": "generic-2025-polynesie-septembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "(5 points)}\n emph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.}\n\n \n\n emph{Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.}\n\n \n\n \n\n \n• On considère la fonction $f$ définie sur $]0 ; +\\infty [$ par : $f(x)=x \\ln(x)$.\n\n **Affirmation 1 :**\n\n\\[\\int_{1}^{e} f(x) \\mathrm{d} x=\\frac{e^{2}+1}{4}\\]\n\n• Soient $n$ et $k$ deux entiers naturels non nuls tels que $k \\leqslant n$.\n\n**Affirmation 2 :**\n\n\\[n \\times\\binom{ n-1}{k-1}=k \\times\\binom{ n}{k}\\]\n\n \n• Pour les trois affirmations suivantes, on considère que l'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nSoit $d$ la droite de représentation paramétrique : $\\left\\{\n\nx&=&\\phantom{2}t+1 \n\ny&=&2 t+1 \n\nz&=&-t\nend{array}, t \\in \\mathbb{R}\\right.$.\n\n Soit $d'$ la droite de représentation paramétrique : $\\left\\{\n\nx&=&2t'-1 \n\ny&=&-t'+2 \n\nz&=&\\phantom{-}t'+1\nend{array}, t' \\in \\mathbb{R}\\right.$.\n\nSoit $P$ le plan d'équation cartésienne : $2 x+y-2 z+18=0$.\n\nSoit A le point de coordonnées $(-1 ; -3 ; 2)$ et B le point de coordonnées $(-5 ; -5 ; 6)$.\n\nOn appelle plan médiateur du segment [AB] le plan passant par le milieu du segment [AB] et orthogonal à la droite (AB).\n\n**Affirmation 3 :** Le point A appartient à la droite $d$.\n\n**Affirmation 4 :** Les droites $d$ et $d'$ sont sécantes.\n\n **Affirmation 5 :** Le plan $P$ est le plan médiateur du segment [AB].\n end{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_droite_intersection",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(5 points)}\n\n \n\n \n• On considère la fonction $f$ définie sur $]0 ; +\\infty [$ par : $f(x)=x \\ln(x)$.\n\n **Affirmation 1 :**\n$\\int_{1}^{e} f(x) \\mathrm{d} x=\\frac{e^{2}+1}{4}$\n\nOn calcule $\\int_{1}^{e} f(x) \\d x = \\int_{1}^{e} x \\ln(x) \\d x$ en faisant une intégration par parties:\n\n$\\int_{a}^{b} u'(x) v(x) \\d x = \\left [u(x) v(x)\\strut \\right ]_{a}^{b}- \\int_{a}^{b} u(x) v'(x) \\d x$.\n\n$\\left \\{\n\n l !{\\implies} r !{=} l}\nu'(x) & x & u(x) & \\frac{x^2}{2}\n[8pt]\nv(x) & \\ln(x) & v'(x) & \\frac{1}{x}\nend{array}\n\\right .$\n\n$\\aligned\n \\int_{1}^{e} x \\ln(x) \\d x \n& = \\left [\\frac{x^2}{2}\\times \\ln(x) \\right ]_{1}^{e}- \\int_{1}^{e} \\frac{x^2}{2}\\times \\frac{1}{x} \\d x\n= \\left [\\frac{x^2}{2}\\times \\ln(x) \\right ]_{1}^{e}- \\int_{1}^{e} \\frac{x}{2} \\d x\n\n& = \\left [\\frac{x^2}{2}\\times \\ln(x) \\right ]_{1}^{e}- \\left [ \\frac{x^2}{4} \\right ]_{1}^{e}\n= \\left [\\frac{e^2}{2}\\times \\ln(e) - \\frac{1^2}{2}\\times \\ln(1) \\right ]- \\left [ \\frac{e^2}{4} - \\frac{1^2}{4} \\right ]\n\n& = \\frac{e^2}{2} - 0 - \\frac{e^2}{4} + \\frac{1}{4}\n= \\frac{e^2}{4}+\\frac{1}{4}\n= \\frac{e^2+1}{4}\nendaligned$\n\n**Affirmation 1 vraie**\n\n• Soient $n$ et $k$ deux entiers naturels non nuls tels que $k \\leqslant n$.\n\n**Affirmation 2 :**\n$ n \\times\\binom{n-1}{k-1}=k \\times\\binom{ n}{k}$\n\nOn va utiliser les propriétés: $\\frac{k}{k !} = \\frac{1}{(k-1) !}$ et $n ! = n\\times (n-1) !$.\n\n• \n$\\binom{n}{k}= \\frac{n !}{k ! \\times (n-k) !}$ donc\n\n$ k\\times \\binom{n}{k}= k\\times \\frac{n !}{k ! \\times (n-k) !}\n= \\frac{k\\times n !}{k ! \\times (n-k) !}\n= \\frac{n !}{(k-1) ! \\times (n-k) !}$\n\n• \n$\\aligned[t]\n\\binom{n-1}{k-1}\n& = \\frac{(n-1) !}{(k-1) ! \\times \\left ((n-1)-(k-1)\\right ) !}\n = \\frac{(n-1) !}{(k-1) ! \\times (n-1-k+1) !}\n\n&= \\frac{(n-1) !}{(k-1) ! \\times (n-k) !} \\text{ donc}\nendaligned$ \n\n$ n\\times \\binom{n-1}{k-1}\n= n\\times \\frac{(n-1) !}{(k-1) ! \\times (n-k) !}\n= \\frac{n\\times (n-1) !}{(k-1) ! \\times (n-k) !}\n== \\frac{n !}{(k-1) ! \\times (n-k) !}$\nend{list}\n\n**Affirmation 2 vraie**\n\n \n• Pour les trois affirmations suivantes, on considère que l'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nSoit $d$ la droite de représentation paramétrique : \n$\\left\\{\n\nx&=&\\phantom{2}t+1 \n\ny&=&2 t+1 \n\nz&=&-t\nend{array}, t \\in \\mathbb{R}\\right.$.\n\n Soit $d'$ la droite de représentation paramétrique : $\\left\\{\n\nx&=&2t'-1 \n\ny&=&-t'+2 \n\nz&=&\\phantom{-}t'+1\nend{array}, t' \\in \\mathbb{R}\\right.$.\n\nSoit $P$ le plan d'équation cartésienne : $2 x+y-2 z+18=0$.\n\nSoit A le point de coordonnées $(-1 ; -3 ; 2)$ et B le point de coordonnées $(-5 ; -5 ; 6)$.\n\nOn appelle plan médiateur du segment [AB] le plan passant par"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-j1-ex1",
    "title": "Polynésie 2025 (J1) — Exercice 1",
    "year": 2025,
    "center": "Polynésie",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J1 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-j1-ex1-u1",
        "exerciseId": "generic-2025-polynesie-j1-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\nUne équipe américaine a cartographié pour la première fois les allergies alimentaires chez l'enfant aux États-Unis en 2020. L'étude, publiée dans la revue emph{Clinical Pediatries}, révèle une différence nette entre les zones rurales et les zones urbaines.\n\nOn sait qu'en 2020, 17 \\% de la population des États-Unis habite en zone rurale et 83 \\% en zone urbaine.\n\nL'étude menée montre que parmi les enfants des États-Unis vivant en zone rurale, il y en a 6,2 \\% qui sont atteints d'allergie alimentaire.\n\nL'étude révèle aussi que 9 \\% des enfants des États-Unis sont atteints d'allergie alimentaire. \n\nPour un évènement $E$ quelconque, on note $P(E)$ sa probabilité et $\\overline{E}$ son évènement contraire.\n\n**Sauf mention contraire, les probabilités seront données sous forme exacte.**\n\n**Partie A**\n\nOn interroge au hasard un enfant dans la population des États-Unis et on note :\n\n• $R$ L'évènement: « l'enfant interrogé habite en zone rurale » ;\n\n• $A$ L'évènement: « l'enfant interrogé est atteint d'allergie alimentaire ».\nend{itemize}\n\n• Traduire cette situation à l'aide d'un arbre de probabilité. Cet arbre pourra être complété par la suite.\n\n• \n \n\n \n• Calculer la probabilité que l'enfant interrogé habite en zone rurale et soit atteint d'allergie alimentaire,\n \n• En déduire la probabilité que l'enfant interrogé habite en zone urbaine et soit atteint d'allergie alimentaire.\n \n• L'enfant interrogé habite en zone urbaine. Quelle est la probabilité qu'il soit atteint d'allergie alimentaire ? Arrondir le résultat à $10^{-4}$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn réalise une étude en interrogeant au hasard $100$ enfants des États-Unis.\n\nOn admet que ce choix se ramène à des tirages successifs indépendants avec remise.\n\nOn note $X$ la variable aléatoire donnant le nombre d'enfants atteints d'allergie alimentaire dans l'échantillon considéré.\n\n• Justifier que la variable aléatoire $X$ suit une loi binomiale dont on précisera les paramètres.\n\n• Quelle est la probabilité qu'au moins 10 enfants parmi les $100$ interrogés soient atteints d'allergie alimentaire ? Arrondir le résultat à $10^{-4}$.\nend{enumerate}\n\n**Partie C**\n\nOn s'intéresse à un échantillon de 20 enfants atteints d'allergie alimentaire choisis au\nhasard.\n\nL'âge d'apparition des premiers symptômes allergiques de ces 20 enfants est modélisé par les variables aléatoires $A_1, A_2,\\ldots, ,A_",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_somme_tchebychev",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n**Partie A.**\n\n \n• Un arbre de probabilité représentant la situation est :\n\n \n \n [Figure] \n \n\n• \n \n\n \n• $P(R\\cap A) = P(R)\\times P_R(A)= 0,17\\times 0,062= 0,01054$\n\nLa probabilité que l'enfant interrogé habite en zone rurale et soit atteint d'allergie alimentaire vaut $ 0,01054$.\n\n \n• Les évènements $R$ et $\\overline{R}$ forment une partition de l'univers, donc, d'après la formule des probabilités totales : $P(A) = P\\big( R\\cap A\\big) + P\\big( \\overline{R}\\cap A\\big) $\n\nOn a donc : $0,09 = 0,01054 +P\\big( \\overline{R}\\cap A\\big) $\n\nD'où $P\\big( \\overline{R}\\cap A\\big) = 0,09-0,01054=0,07946$\n\nLa probabilité que l'enfant interrogé habite en zone urbaine et soit atteint d'allergie alimentaire vaut $0,07946$.\n\n \n• $P_{\\overline{R}}(A)=\\frac{P\\big( \\overline{R}\\cap A\\big)}{P\\left(\\overline{R}\\right)}= \\frac{0,07946}{0,83}= \\frac{3973}{41500}\\approx 0,09573$.\n\nLa probabilité qu'un enfant soit atteint d'allergie alimentaire sachant qu'il habite en zone urbaine vaut $0,0957$ arrondi à $10^{-4}$.\n end{enumerate}\nend{enumerate}\n\n**Partie B.**\n\n• On répète 100 fois de manière identique et indépendante une expérience aléatoire à deux issues dont le succès « L'enfant est atteint d'une allergie alimentaire » a une probabilité $p = 0,09$.\n\nLa variable aléatoire $X$ compte le nombre de succès.\n\nDonc $X$ suit une loi binomiale de paramètres $n=100$ et $p = 0,09$.\n\n• À l'aide de la calculatrice : $P(X \\geqslant 10)\\approx 0,41249$\n\nLa probabilité qu'au moins 10 enfants parmi les 100 interrogés soient atteints d'allergie alimentaire vaut $0,4125$ arrondi à $10^{-4}$.\nend{enumerate}\n\n**Partie C.**\n\n \n• Dans le contexte de l'exercice, la variable aléatoire $M_{20}$ représente l'âge moyen d'apparition des premiers symptômes pour les 20 enfants.\n \n• $M_{20}$ est la moyenne d'un échantillon de taille $n$ d'une variable aléatoire $A$ telle que $E(A)=4$ et $V(A)=2,25$ d'où :\n\n$E\\left(M_{20}\\right) = E(A)= 4$\n\n$V\\left(M_{20}\\right) = \\frac{V(A)}{20}=\\frac{2,25}{20} = 0,1125$\n\n \n• L'évènement « $2<M_{20}< 6$ » revient à \n \n$\\big|M_{20} - 4 \\big| < 2$ et $P\\Big(\\big|M_{20} - 4 \\big| < 2\\Big) = 1 - P\\Big(\\big|M_{20} - 4 \\big| \\geqslant 2\\Big)$.\n\nOr, d'après l'inégalité de concentration, pour tout réel $t > 0$ : \n\n$P\\Big(\\big|M_n - E(A)\\big| \\geqslant t \\Big) \\leqslant \\frac{V(A)}{nt^2}$.\n\nSoit ici, avec $n=20$ et $t =2$ : $P\\Big(\\big|M_{20} - 4 \\big| \\geqslant 2\\Big) \\leqslant \\frac{2,25}{20 \\times 2^2}$,\n\nd'où \n$\n \nP\\Big(\\big|M_{20} - 4 \\big|\nP\\Big(\\big|M_{20} - 4 \\big| < 2\\Big) &\\geqslant 1 - \\frac{2,25}{80}\nP\\Big(\\big|M_{20} - 4 \\big| < 2\\Big) &\\geqslant \\frac{311}{320"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-j1-ex2-v2",
    "title": "Polynésie 2025 (J1) — Exercice 2",
    "year": 2025,
    "center": "Polynésie",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J1 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session J1 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-j1-ex2-v2-u1",
        "exerciseId": "generic-2025-polynesie-j1-ex2-v2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}\n\nDeux avions sont en approche d'un aéroport.\n\nOn munit l'espace d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){} dont l'origine O est le pied de la\ntour de contrôle, et le sol est le plan $P_0$ d'équation $z = 0$.\n\nL'unité des axes correspond à 1 km.\n\nOn modélise les avions par des points.\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nL'avion Alpha transmet à la tour sa position en A$(-7 ; 1 ; 7)$ et sa trajectoire est dirigée par le vecteur $\\vec{u}\\begin{pmatrix}2\n-1\n-3end{pmatrix}$.\n\nL'avion Bêta transmet une trajectoire définie par la droite $d_{\\text{B}}$ passant par le point B dont une représentation paramétrique est :\n\n\\[\\left\\{\n\nx &=&-11 + 5t\n\ny &=&-5 + \\phantom{5}t\n\nz &=&11 - 4t end{array}\\right. \\text{où} t \\text{décrit} \\mathbb{R}\\]\n\n• S'il ne dévie pas de sa trajectoire, déterminer les coordonnées du point S en lequel l'avion Bêta touchera le sol.\n\n• \n \n\n \n• Déterminer une représentation paramétrique de la droite $d_{\\text{A}}$ caractérisant la trajectoire de l'avion Alpha.\n \n• Les deux avions peuvent-ils entrer en collision ?\n end{enumerate}\n\n• \n \n\n \n• Démontrer que l'avion Alpha passe par la position E$(-3 ; -1 ; 1)$.\n \n• Justifier qu'une équation cartésienne du plan $P_{\\text{E}}$ passant par E et perpendiculaire à la droite $d_{\\text{A}}$ est:\n\n\\[2x - y - 3z + 8 = 0.\\]\n \n• Vérifier que le point F$(-1 ; -3 ; 3)$ est le point d'intersection du plan $P_{\\text{E}}$ et de la droite $d_{\\text{B}}$.\n \n• Calculer la valeur exacte de la distance EF, puis vérifier que cela correspond à une distance de 3464 m, à 1 m près.\n end{enumerate}\n\n• La réglementation aérienne stipule que deux avions en approche doivent être à tout instant à au moins 3 milles nautiques l'un de l'autre (1 mille nautique vaut 1852 m).\n\nSi les avions Alpha et Bêta sont respectivement en E et F au même instant, leur distance de sécurité est-elle respectée ?\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n• Le sol est le plan $P_{0}$ d'équation $z=0$ donc l'avion touchera le sol lorsque $z=0$, c'est à dire $11-4t=0$ soit $t=\\frac{11}{4}$.\n\nLes coordonnées du point S sont donc : $\n x = -11 + 5\\times\\frac{11}{4} = \\frac{11}{4} \n y = -5 + \\frac{11}{4} =-\\frac{9}{4}\n z = 0 end{cases}$\n\nS'il ne dévie pas de sa trajectoire, les coordonnées du point S en lequel l'avion Bêta touchera le sol sont : $\\left(\\frac{11}{4};-\\frac{9}{4};0\\right)$.\n\n• \n \n\n \n• L'avion Alpha transmet à la tour sa position en A$(-7; 1; 7)$ et sa trajectoire est dirigée par le vecteur $\\vec{u}\\begin{pmatrix}2\n-1\n-3end{pmatrix}$.\n\nUne représentation paramétrique de la droite $d_{\\mathrm{A}}$ caractérisant la trajectoire de l'avion Alpha est donc :\n$\n x = -7 + 2s \n y = 1 -s \n z = 7 - 3s end{cases} \\text{ où } s \\text{ décrit } \\mathbb{R}.$\n\n \n• Les deux avions entreront en collision si leur deux trajectoires se coupent, c'est à dire si les droites $d_{\\mathrm{A}}$ et $d_{\\mathrm{B}}$ sont sécantes.\n\nCherchons s'il existe un couple $(t ; s)$ tel que le point de paramètre $t$ sur $d_{\\mathrm{B}}$ soit confondu avec le point de paramètre $s$ sur $d_{\\mathrm{A}}$, pour cela, résolvons :\n\n\\[\n\n \n\n -11+5t=-7+2s \n\n -5+t=1-s \n\n 11-4t=7-3 s\n end{cases}\n &\n \\iff \n\n -11+5 (6-s)=-7+2s \n\n t=6-s \n\n 11-4(6-s)=7-3 s\n end{cases}\n\n &\n \\iff \n\n -11+30-5s=-7+2s \n\n t=6-s \n\n 11-24+4s=7-3 s\n end{cases}\n\n &\n \\iff \n\n 26=7s \n\n t=6-s \n\n 7s=20\n end{cases}\n\n &\n \\iff \n\n s=\\frac{26}{7}\n\n t=6-s \n\n s=\\frac{20}{7}\n end{cases}\n end{aligned}\n \\]\n\nLe système n'a pas de solution, donc les deux avions ne peuvent pas rentrer en collision.\n end{enumerate}\n\n• \n \n\n \n• L'avion Alpha passe par la position E$(-3 ; -1 ; 1)$ s'il existe un réel $s$ tel que le point de paramètre $s$ sur $d_{\\mathrm{A}}$ ait pour coordonnées $(-3 ; -1 ; 1)$, pour cela, résolvons :\n\n\\[\n\n-3=-7+2s \n\n-1=1-s \n\n1=7-3 s\nend{cases}\n \\iff \n\n4=2s \n\n-2=-s \n\n-6=-3 s\nend{cases}\n \\iff \n\ns=2\n\ns=2 \n\ns=2\n end{cases}\n\n\\]\n\nLe point E$(-3 ; -1 ; 1)$ correspond au point de paramètre $s = 2$ donc l'avion Alpha passe par le point E.\n \n• Le plan $P_{\\mathrm{E}}$ est perpendiculaire à la droite $d_{\\mathrm{A}}$ dirigée par le vecteur $\\vec{u}\\begin{pmatrix}2\n- 1\n- 3end{pmatrix}$, donc $\\vec{u}$ est un vecteur normal au plan $P_{\\mathrm{E}}$.\n\nUne équation cartésienne du plan $P_{\\mathrm{E}}$ est donc de la forme : $2x - y - 3z + d = 0$ avec $d\\in \\mathbb{R}$.\n\nDe plus, le point E appartient au plan $P_{\\mathrm{E}}$ donc les coordonnées du point E vérifient l'équation du plan $P_{\\mathrm{E}}$,\n d'où : $2 x_{\\text{E}}-y_{\\text{E}}-3z_{\\text{E}}+ d = 0$ soit $2\\times (-3)-(-1)-"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-j2-ex1",
    "title": "Polynésie 2025 (J2) — Exercice 1",
    "year": 2025,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 1 officiel de la session J2 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-j2-ex1-u1",
        "exerciseId": "generic-2025-polynesie-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\nDans tout l'exercice, les probabilités seront, si nécessaire, arrondies à $10^{-3}$ près.\n\nUne donnée binaire est une donnée qui ne peut prendre que deux valeurs: 0 ou 1.\n\nUne donnée de ce type est transmise successivement d'une machine à une autre.\n\nChaque machine transmet la donnée reçue soit de manière fidèle, c'est-à-dire en\ntransmettant l'information telle qu'elle l'a reçue (1 devient 1 et 0 devient 0), soit de façon\ncontraire (1 devient 0 et 0 et devient 1).\n\nLa transmission est fidèle dans 90 \\% des cas, et donc contraire dans 10 \\% des cas.\n\nDans tout l'exercice, la première machine reçoit toujours la valeur 1.\n\n**Partie A**\n\nPour tout entier naturel $n \\geqslant 1$, on note :\n\n• $V_n$ l'évènement : « la $n$-ième machine détient la valeur 1 »;\n\n• $\\overline{V_n}$ l'évènement : « la $n$-ième machine détient la valeur 0 ».\nend{itemize}\n\n• \n \n\n \n• Recopier et compléter l'arbre de probabilité ci-dessous.\n\n\\pstree[treemode=R,levelsep=3cm]{\\TR{$V_1$ }}\n{\\pstree{\\TR{$V_2 $}\\taput{\\ldots}}\n {\\TR{$V_3$} \\taput{\\ldots}\n \\TR{$\\overline{V_3}$} \\tbput{\\ldots}\n }\n\\pstree{\\TR{$\\overline{V_2} $}\\tbput{\\ldots}}\n {\\TR{$V_3$} \\taput{\\ldots}\n \\TR{$\\overline{V_3}$} \\tbput{\\ldots}\n }\n}\nend{center}\n\n \n• Démontrer que $P(V_3) = 0,82$ et interpréter ce résultat dans le contexte de l'exercice.\n \n• Sachant que la troisième machine a reçu la valeur 1, calculer la probabilité que la deuxième machine ait aussi reçu la valeur 1.\n end{enumerate}\n\n• Pour tout entier naturel $n \\geqslant 1$, on note $p_n = P(V_n)$.\n\nLa première machine a reçu la valeur 1, on a donc $p_1 = 1$.\n \n\n \n• Démontrer que pour tout entier naturel $n \\geqslant 1$ :\n \n\\[p_{n+1} = 0,8p_n + 0,1.\\]\n\n \n• Démontrer par récurrence que pour tout entier naturel $n \\geqslant 1$,\n\n\\[p_n = 0,5 \\times 0,8^{n-1} + 0,5.\\]\n\n \n• Calculer la limite de $p_n$ lorsque $n$ tend vers l'infini. Interpréter ce résultat dans le contexte de l'exercice.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nPour modéliser en langage Python la transmission de la donnée binaire décrite en début d'exercice, on considère la fonction \\texttt{simulation} qui prend en paramètre un entier naturel $n$ qui représente le nombre de transmissions réalisées d'une machine à une autre, et qui renvoie la liste des valeurs successives de la donnée binaire.\n\nOn donne ci-dessous le script incomplet de cette fonction.\n\nOn rappelle que l'instruction \\texttt",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nL'énoncé annonce des proportions, on va modéliser la situation de probabilité en assimilant les proportions à des probabilités.\n\n\\subsection*{Partie A}\n\n \n• \n\n \n• D'après l'énoncé, on a donc :\n $P(V_1) = 1$ et, pour tout $n$ naturel supérieur ou égal à 2 : $P_{V_{n-1}}(V_n) = 0,9$ et aussi $P_{\\overline{V_{n-1}}}\\left(\\overline{V_n}\\right) = 0,9$. (une transmission fidèle, c'est quand les machines $n-1$ et $n$ détiennent la même valeur).\n\n On obtient l'arbre ci-contre :\n \n\n [Figure] \n \n \n\n \n• Les évènements $V_2$ et $\\overline{V_2}$ partitionnent l'univers, donc, d'après la loi des probabilités totales :\n\n$P(V_3) = P\\big(V_3 \\cap V_2\\big) + P\\left(V_3 \\cap \\overline{V_2}\\right) = 0,9 \\times 0,9 + 0,1 \\times 0,1 = 0,81 + 0,01 = 0,82$.\n\n On arrive bien à $P(V_3) = 0,82$.\n\n \n• On demande de calculer : $P_{V_3}(V_2)$.\n\n D'après la définition, on a : $P_{V_3}(V_2) = \\frac{P(V_3 \\cap V_2)}{P(V_3)} = \\frac{0,9 \\times 0,9}{0,82} = \\frac{81}{82} \\approx 0,988$.\n\n À $10^{-3}$ près, la probabilité que la machine 2 détienne 1, sachant que la machine 3 détient 1 est d'environ 0,988.\n end{enumerate}\n\n \n• \n\n \n• Soit $n$ un entier naturel non nul.\n\n Les évènements $V_n$ et $\\overline{V_n}$ forment une partition de l'univers, donc, d'après la loi des probabilités totales :\n\n $\n\n p_{n+1} &= P(V_{n+1}) \n\n &= P\\big(V_{n+1} \\cap V_n\\big) + P\\big(V_{n+1} \\cap \\overline{V_n}\\big)\n\n &= P_{V_n}\\big(V_{n+1}\\big)\\times P\\big(V_n\\big) + P_{\\overline{V_n}}\\big(V_{n+1}\\big)\\times P\\big(\\overline{V_n}\\big)\n\n &= 0,9\\times P\\big(V_n\\big) + 0,1 \\times P\\big(\\overline{V_n}\\big)\n\n &= 0,9\\times p_n + 0,1 \\times (1 - p_n)\n\n &= 0,9p_n + 0,1 - 0,1 p_n\n\n &= 0,8 p_n + 0,1\n end{aligned}$\n\n On arrive donc bien à la relation de récurrence annoncée pour la suite $(p_n)$.\n\n \n• Pour tout entier naturel non nul $n$, on pose :\n\n$P_n$ est l'affirmation : « $p_n = 0,5\\times 0,8^{n-1} + 0,5$ ».\n\n**Initialisation :** on a, d'après l'énoncé : $p_1 = 1$,\n\net, par ailleurs, on a : $0,5 \\times 0,8^{1 - 1} + 0,5 = 0,5 + 0,5 = 1$.\n\nOn constate donc que l'affirmation $P_1$ est vraie.\n\n**Hérédité :** soit $n$ naturel non nul tel que l'affirmation $P_n$ est vraie, soit :\n\n$\n\np_n = 0,5 \\times 0,8^{n-1} + 0,5\n &\\implies 0,8p_n = 0,8\\left(0,5 \\times 0,8^{n-1} + 0,5\\right) \n\n &\\implies 0,8p_n = 0,5 \\times 0,8^{n-1} \\times 0,8 + 0,4 \n\n &\\implies 0,8p_n = 0,5 \\times 0,8^{n} + 0,4 \n\n &\\implies 0,8p_n + 0,1 = 0,5 \\times 0,8^{n} + 0,4 + 0,1\n\n &\\implies 0,8p_n + 0,1 = 0,5 \\times 0,8^{n} + 0,5\n\n &\\implies p_{n+1} = 0,5 \\times 0,8^{n} + 0,5 \\text{c'est }P_{n+1}\n\nend{aligned}$\n\n**Conclusion :** on a prouvé que l'affir"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-j2-ex2",
    "title": "Polynésie 2025 (J2) — Exercice 2",
    "year": 2025,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 2 officiel de la session J2 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-j2-ex2-u1",
        "exerciseId": "generic-2025-polynesie-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}\n\nOn considère la fonction $f$ définie sur l'intervalle $]2 ; +\\infty[$ par \n\n\\[f(x) = x \\ln (x - 2).\\]\n\nUne partie de la courbe représentative $\\mathcal{C}_f$ de la fonction $f$ est donnée ci-dessous.\n\n\\psset{xunit=1cm,yunit=0.2cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Conjecturer, à l'aide du graphique, le sens de variation de $f$ ses limites aux bornes\nde son ensemble de définition ainsi que les éventuelles asymptotes.\n\n• Résoudre l'équation $f(x) = 0$ sur $]2 ; +\\infty[$.\n\n• Calculer $\\lim_{\\substack{x \\to 2\nx > 2}} f(x)$.\n\nCe résultat confirme-t-il l'une des conjectures faites à la question 1. ?\n\n• Démontrer que pour tout $x$ appartenant à $]2 ; +\\infty[$ :\n\n\\[f'(x) = \\ln (x - 2) + \\frac{x}{x - 2}.\\]\n\n• On considère la fonction $g$ définie sur l'intervalle $]2 ; +\\infty[$ par $g(x) = f'(x)$.\n \n\n \n• Démontrer que pour tout $x$ appartenant à $]2 ; +\\infty[$, on a:\n\n\\[g'(x) = \\frac{x - 4}{(x - 2)^2}.\\]\n\n \n• On admet que $\\lim_{\\substack{x \\to 2\nx>2}} g(x) = + \\infty$ et que $\\lim_{x \\to + \\infty} g(x) = +\\infty$.\n\nEn déduire le tableau des variations de la fonction $g$ sur $]2 ; +\\infty[$. On fera apparaître la valeur exacte de l'extremum de la fonction $g$.\n \n• En déduire que, pour tout $x$ appartenant à $]2 ; +\\infty[$, $g(x) > 0$.\n \n• En déduire le sens de variation de la fonction $f$ sur $]2 ; +\\infty[$.\n end{enumerate}\n\n• Étudier la convexité de la fonction $f$ sur $]2 ; +\\infty[$ et préciser les coordonnées d'un éventuel point d'inflexion de la courbe représentative de la fonction $f$.\n\n• Combien de valeurs de $x$ existe-t-il pour lesquelles la courbe représentative de $f$\nadmet une tangente de coefficient directeur égal à $3$ ?\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n \n• Par lecture graphique, il semble que :\n \n\n \n• la fonction $f$ est strictement croissante sur son ensemble de définition ;\n \n• $\\lim\\limits_{x \\to 2} f(x) = -\\infty$, $\\mathcal{C}_f$ semblant présenter une asymptote d'équation $x = 2$;\n \n• $\\lim\\limits_{x \\to +\\infty} f(x) = +\\infty$.\n end{itemize}\n\n \n• Résolvons l'équation sur $]2 ; +\\infty[$ :\n\n$\n\n f(x) = 0&\\iff x\\ln(x- 2) = 0\n\n & \\iff x = 0 \\text{ ou bien } \\ln(x-2) = 0 \\text{d'après la règle du produit nul}\n\n & \\iff \\ln(x-2) = 0 \\text{car } x > 2\\text{ donc } x\\neq 0\n\n & \\iff exp\\big(\\ln(x-2)\\big) = exp(0) \\text{car exp est strictement croissante sur }\\mathbb{R}\n\n & \\iff x-2 = 1\n\n &\\iff x = 3\nend{aligned}$\n\n L'équation a une unique solution : $x = 3$.\n\n \n• On a : $\\lim\\limits_{\\substack{x \\to 2\nx > 2}} x - 2 = 0^{+}$ et donc, en posant $y = x - 2$, par composition, on en déduit :\n $\\lim\\limits_{\\substack{x \\to 2\nx > 2}} \\ln(x - 2) = \\lim\\limits_{\\substack{y \\to 0\ny > 0}} \\ln(y) = -\\infty$.\n\nPar ailleurs, $\\lim\\limits_{\\substack{x \\to 2\nx > 2}} x = 2$, donc, par limite du produit : $\\lim\\limits_{\\substack{x \\to 2\nx > 2}}[ x\\times \\ln(x-2)] = -\\infty $.\n\nCela confirme à la fois la conjecture sur la limite en 2 (en effet, comme $f$ n'est définie que sur $]2 ; +\\infty]$, la limite en 2 est la limite à droite en 2), et cela confirme aussi la conjecture sur l'asymptote d'équation $x = 2$, qui est l'interprétation graphique de cette limite.\n\n \n• Si $u : x \\longmapsto x - 2$ alors $u' : x \\longmapsto 1$.\n\nAinsi $x \\longmapsto \\ln(x-2)$ est la composée $\\ln \\circ u$ et donc se dérive en :\n\n$x \\longmapsto \\frac{u'(x)}{u(x)} = \\frac{1}{x-2}$.\n\nOn dérive un produit de fonctions dérivables sur $]2 ; +\\infty[$.\n\nPour tout réel strictement supérieur à 2, on a :\n\n$f'(x) = 1 \\times \\ln(x - 2) + x \\times \\frac{1}{x - 2} = \\ln(x-2) + \\frac{x}{x - 2}$.\n\nOn arrive bien à l'expression annoncée pour $f'(x)$.\n\n \n• \n\n \n• On a : $\n\n g'(x) &= f''(x) = \\frac{1}{x - 2} + \\frac{1 \\times (x-2) - x \\times 1}{(x-2)^2}\n\n &= \\frac{1}{(x-2)} + \\frac{-2}{(x-2)^2} = \\frac{x-2}{(x-2)^2} + \\frac{-2}{(x-2)^2}\n\n & = \\frac{x - 4}{(x-2)^2}\n end{aligned}$\n\nOn arrive bien à la forme demandée.\n\n \n• $g'(x)$ est le quotient de $(x-4)$ par $(x-2)^2$.\n\nLe dénominateur étant le carré d'un réel non nul, il est strictement positif, donc $g'(x)$ a le signe de $(x - 4)$. On peut donc établir le tableau de variations suivant :\n\n [Figure] \n \n\nOn a : $g(4) = f'(4) = \\ln(4 - 2) + \\frac{4}{4 - 2} = \\ln(2) + \\frac{4}{2} = 2 + \\ln (2)$.\n\n \n• En observant le tableau de variations précédent, on a :\n\n$2 > 1 \\implies \\ln(2) > 0$ donc on a $g(4) \\geqsla"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2025-polynesie-j2-ex3",
    "title": "Polynésie 2025 (J2) — Exercice 3",
    "year": 2025,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2025)",
    "genericUrl": "https://www.apmep.fr/-Annee-2025-",
    "context": "Exercice 3 officiel de la session J2 2025 (Polynésie).",
    "units": [
      {
        "id": "generic-2025-polynesie-j2-ex3-u1",
        "exerciseId": "generic-2025-polynesie-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "5 points}\n\nL'espace est rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère les points suivants:\n\nA(1 ; 3 ; 0), B$(-1 ; 4 ; 5)$, C(0 ; 1 ; 0) et D$(- 2 ; 2 ; 1)$.end{center}\n\n• Montrer que les points A, B et C déterminent un plan.\n\n• Montrer que le triangle ABC est rectangle en A.\n\n• Soit $\\Delta$ la droite passant par le point D et de vecteur directeur $\\vec{u}\\begin{pmatrix}2\n-1\n1end{pmatrix}$.\n \n\n \n• Démontrer que la droite $\\Delta$ est orthogonale au plan (ABC).\n \n• Justifier que le plan (ABC) admet pour équation cartésienne:\n\n\\[2x - y + z + 1 = 0.\\]\n\n \n• Déterminer une représentation paramétrique de la droite $\\Delta$.\n end{enumerate}\n\n• On appelle H le point de coordonnées $\\left(-\\frac 23 \\frac 43 ; \\frac 53\\right)$.\n\nVérifier que H est le projeté orthogonal du point D sur le plan (ABC).\n\n• On rappelle que le volume d'un tétraèdre est donné par$ V = \\frac 13 B \\times h$, où $B$ est l'aire\n d'une base du tétraèdre et $h$ est sa hauteur relative à cette base.\n \n\n \n• Montrer que DH $=\\frac{2\\sqrt 6}{3}$.\n \n• En déduire le volume du tétraèdre ABCD.\n end{enumerate}\n\n• On considère la droite $d$ de représentation paramétrique :\n\n\\[\\left\\{\n\nx&=&1 - 2k\n\ny&=& - 3k\n\nz&=&1 + \\phantom{3}kend{array}\\right. \\text{où} k \\ \\text{décrit} \\mathbb{R}.\\]\n\nLa droite $d$ et le plan (ABC) sont-ils sécants ou parallèles ?\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n• On détermine les coordonnées des vecteurs $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$ : $\\vec{\\mathrm{AB}}\\begin{pmatrix}-2\n1\n5 end{pmatrix}$\n et $\\vec{\\mathrm{AC}}\\begin{pmatrix}-1\n-2\n0 end{pmatrix}$.\n\nCes vecteurs ont des coordonnées qui sont clairement non proportionnelles, donc les vecteurs ne sont pas colinéaires, et donc les trois points A, B et C ne sont pas alignés : ils déterminent bien un plan.\n\n• Comme le repère est orthonormal, en utilisant les coordonnées des vecteurs précédents, qui sont non nuls, on va calculer le produit scalaire des vecteurs $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$ :\n\n$\\vec{\\mathrm{AB}}\\cdot\\vec{\\mathrm{AC}} = -2 \\times (-1) + 1 \\times (-2) + 5 \\times 0 = 2 + -2 + 0 = 0$.\n\nLes vecteurs $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$ sont non nuls, mais leur produit scalaire l'est, donc les droites (AB) et (AC) sont orthogonales, et donc le triangle ABC est bien rectangle en A.\n\n \n• \n \n\n \n• Calculons le produit scalaire de $\\vec{u}$ avec $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$, ces deux vecteurs formant une base du plan (ABC).\n\n• $\\vec{u}\\cdot \\vec{\\mathrm{AB}} = 2 \\times (-2) + (-1) \\times 1 + 1 \\times 5 = -4 - 1 + 5 = 0$;\n\n• $\\vec{u}\\cdot \\vec{\\mathrm{AC}} = 2 \\times (-1) + (-1) \\times (-2) + 1 \\times 0 = -2 + 2 + 0 = 0$;\nend{itemize}\n\n$\\vec{u}$ est donc orthogonal à deux vecteurs formant une base de (ABC), il est donc orthogonal à (ABC).\n\nToute droite dirigée par $\\vec{u}$, et donc $\\Delta$, est donc orthogonale à (ABC).\n\n• $\\vec{u}$ est donc un vecteur normal au plan (ABC), d'après la question précédente.\n\nPar propriété, on en déduit qu'une équation de (ABC) est de la forme :\n\n$2x - y + z + d = 0$ où $d$ est un réel.\n\n $\n\n \\mathrm{A} \\in (\\mathrm{ABC})\n &\\iff 2x_{\\mathrm{A}} - y_{\\mathrm{A}} + z_{\\mathrm{A}} + d = 0\n\n &\\iff 2\\times 1 - 3 + 0 + d = 0\n\n &\\iff -1 + d = 0\n\n &\\iff d = 1\nend{aligned}$\n\nUne équation de (ABC) est donc bien $2x - y + z + 1 = 0$.\n\n \n• $\\Delta$ contient $\\mathrm{D}(-2 ; 2 ; 1)$ et est dirigée par $\\vec{u}$, donc, par propriété, une représentation paramétrique de $\\Delta$ est : $\n\n x=-2 + 2t\n\n y= 2 - t\n\n z= 1 + t\n\n end{cases}$ avec $t \\in \\mathbb{R}$\n end{enumerate}\n \n• Considérons $M_t$, le point de paramètre $t$ sur la droite $\\Delta$.\n\n $\n\n M_t \\in (\\mathrm{ABC})\n &\\iff 2x_{M_t} - y_{M_t} + z_{M_t} + 1 = 0\n\n &\\iff 2(-2+2t) - (2 - t) + (1 + t) + 1 = 0\n\n &\\iff -4 + 4t - 2 + t + 1 + t + 1 = 0\n\n &\\iff 6t - 4 = 0\n\n &\\iff t = \\frac{4}{6} = \\frac{2}{3}\n end{aligned}$\n\n$\\Delta$ n'a qu'un seul point sur (ABC) (c'est normal, comme elle est orthogonale au plan, elle est sécante au plan), c'es"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j1-ex1-v2",
    "title": "Centres étrangers 2024 (J1) — Exercice 1",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session J1 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j1-ex1-v2-u1",
        "exerciseId": "generic-2024-centres-etrangers-j1-ex1-v2",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\n**Partie A**\n\nOn définit la fonction $f$ sur l'intervalle [0 ; 1] par :\n\\[f(x) = \\frac{0,96x}{0,93x + 0,03}.\\]\n\n• Démontrer que, pour tout $x$ appartenant à l'intervalle [0 ; 1], \n\\[f'(x) = \\frac{0,0288}{(0,93x + 0,03)^2}.\\]\n\n• Déterminer le sens de variation de la fonction $f$ sur l'intervalle [0 ; 1].\nend{enumerate}\n\n**Partie B**\n\nLa lutte contre le dopage passe notamment par la réalisation de contrôles antidopage qui visent à déterminer si un sportif a fait usage de substances interdites.\n\nLors d'une compétition rassemblant 1000 sportifs, une équipe médicale teste tous les concurrents. On propose d'étudier la fiabilité de ce test.\n\nOn appelle $x$ le réel compris entre 0 et 1 qui désigne la proportion de sportifs dopés.\n\nLors de l'élaboration de ce test, on a pu déterminer que :\n\n• la probabilité qu'un sportif soit déclaré positif sachant qu'il est dopé est égale\nà 0,96 ;\n\n• la probabilité qu'un sportif soit déclaré positif sachant qu'il n'est pas dopé est égale à 0,03.\nend{itemize}\n\nOn note :\n\n• $D$ l'évènement : « le sportif est dopé ».\n\n• $T$ l'évènement : « le test est positif ».\nend{itemize}\n\n• Recopier et compléter l'arbre de probabilité ci-dessous :\n\n\\pstree[treemode=R,levelsep=3cm]{\\TR{}}\n{\\pstree{\\TR{$D $}\\taput{$x$}}\n {\\TR{$T$} \\taput{\\ldots}\n \\TR{$\\overline{T}$} \\tbput{\\ldots}\n }\n\\pstree{\\TR{$\\overline{D} $}\\tbput{$1 - x$}}\n {\\TR{$T$} \\taput{\\ldots}\n \\TR{$\\overline{T}$} \\tbput{\\ldots}\n }\n}\nend{center}\n\n• Déterminer, en fonction de $x$, la probabilité qu'un sportif soit dopé et ait un test positif.\n\n• Démontrer que la probabilité de l'évènement $T$ est égale à $0,93x + 0,03$.\n\n• Pour cette question uniquement, on suppose qu'il y a $50$ sportifs dopés parmi les 1000 testés.\n\nLa fonction $f$ désigne la fonction définie à la partie A.\n\nDémontrer que la probabilité qu'un sportif soit dopé sachant que son test est positif est égale à $f(0,05)$. emph{En donner une valeur arrondie au centième}.\nend{enumerate}\n\n• On appelle valeur prédictive positive d'un test la probabilité que le sportif soit réellement dopé lorsque le résultat du test est positif.\n \n\n \n• Déterminer à partir de quelle valeur de $x$ la valeur prédictive positive du test étudié sera supérieure ou égale à $0,9$. Arrondir le résultat au centième.\n \n• Un responsable de la compétition décide de ne plus tester l'ensemble des sportifs, mais de cibler les sportifs les plus perfor",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 4 points}\n\n• On sait que $x e^{-x} = \\frac{x}{e^x}$ et que $\\lim_{x \\to + \\infty} \\frac{x}{e^x} = 0$, donc $\\lim_{x \\to + \\infty} f(x) = 0$ : géométriquement l'axe des abscisses est asymptote horizontale à la représentation graphique de $f$ au voisinage de plus l'infini. L'affirmation 1 est vraie.\n\nOn a $f'(x) = 5e^{-x} - 5xe^{-x} = e^{-x}(5 - 5x) = 5e^{-x}(1 - x)$.\n\n$f'(x) + f(x) = 5e^{-x}(1 - x) + 5xe^{-x} = 5e^{-x}$, donc $f$ vérifie l'équation différentielle $(E)$ : l'affirmation 2 est vraie.\n\n• La suite $\\left(v_n\\right)$ est minorée et majorée mais on ne sait rien de sa monotonie, rien sur sa convergence : l'affirmation 3 est fausse.\n\nemph{Exemple} : $u_n = - 1 - \\frac 1n, v_n = (-1)^n$ et $w_n = 1 + \\frac 1n$ : on ne peut rien dire de la suite $\\left(v_n\\right)$.\n\nSi $\\left(u_n\\right)$ est croissante et $\\left(w_n\\right)$ décroissante, on a donc \n\n$u_0 \\leqslant u_1 \\leqslant \\ldots u_n \\leqslant v_n \\leqslant w_n \\leqslant w_{n - 1} \\leqslant \\ldots \\leqslant w_1 \\leqslant w_0$ : on a bien l'encadrement considéré : l'affirmation 4 est vraie.\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j1-ex2",
    "title": "Centres étrangers 2024 (J1) — Exercice 2",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session J1 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j1-ex2-u1",
        "exerciseId": "generic-2024-centres-etrangers-j1-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nOn considère la fonction $f$ définie sur l'intervalle [0 ; 1] par \n\\[f(x) = 2xe^{-x}.\\]\n\nOn admet que la fonction $f$ est dérivable sur l'intervalle [0 ; 1]. \n\n• \n \n\n \n• Résoudre sur l'intervalle [0 ; 1] l'équation $f(x) = x$.\n \n• Démontrer que, pour tout $x$ appartenant à l'intervalle [0 ; 1], \n \\[f'(x) = 2(1 - x)e^{-x}.\\]\n \n \n• Donner le tableau de variations de la fonction $f$ sur l'intervalle [0 ; 1].\n \nOn considère la suite $\\left(u_n\\right)$ définie par $u_0 = 0,1$ et pour tout entier naturel $n$,\n\\[u_{n+1} = f\\left(u_n\\right).\\]\n end{enumerate}\n\n• \n \n\n \n• Démontrer par récurrence que, pour tout $n$ entier naturel,\n \\[0 \\leqslant u_n < u_{n+1} \\leqslant 1.\\]\n \n \n• En déduire que la suite $\\left(u_n\\right)$ est convergente.\n end{enumerate}\n\n• Démontrer que la limite de la suite $\\left(u_n\\right)$ est $\\ln (2)$.\n\n• \n \n\n \n• Justifier que pour tout entier naturel $n, \\ln (2) - u_n$ est positif.\n \n• On souhaite écrire un script Python qui renvoie une valeur approchée de $\\ln(2)$ par défaut à $10^{-4}$ près, ainsi que le nombre d'étapes pour y parvenir.\n \nRecopier et compléter le script ci-dessous afin qu'il réponde au problème posé.\n\n \n**def** seuil() :\n\n n = 0\n\n u = 0.1\n\n **while** ln (2) $-$ u \\ldots 0.0001 :\n\n n=n+1\n\n u= \\ldots\n\n **return** (u, n)\n \nend{tabular}\nend{center}\n\n \n• Donner la valeur de la variable $n$ renvoyée par la fonction seuil ().\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_somme_tchebychev",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• Voici l'arbre pondéré :\n\n\\pstree[treemode=R,levelsep=3.25cm]{\\TR{}}\n{\\pstree{\\TR{$I $} \\taput{0,6}}\n {\\TR{$S$}\\taput{0,75}\n \\TR{$\\overline{S}$}\\tbput{0,25} \n }\n\\pstree{\\TR{$M $} \\taput{0,3}}\n {\\TR{$S$}\\taput{0,9}\n \\TR{$\\overline{S}$}\\tbput{0,1} \n }\n \\pstree{\\TR{$G $} \\tbput{0,1}}\n {\\TR{$S$}\\taput{0,8}\n \\TR{$\\overline{S}$}\\tbput{0,2} \n } \n}\nend{center}\n\n• La probabilité cherchée est $p(I \\cap S) = p(I) \\times p_{I}(S) = 0,6 \\times 0,75 = 0,45$.\n\n• On a de même $p(M \\cap S) = p(M) \\times p_{M}(S) = 0,3 \\times 0,9 = 0,27$.\n\n$p(G \\cap S) = p(G) \\times p_{G}(S) = 0,1 \\times 0,8 = 0,08$.\n\nD'après la loi des probabilités totales :\n\n$p(S) = p(I \\cap S) + p(M \\cap S) + p(G \\cap S) = 0,45 + 0,27 + 0,08 = 0,45 + 0,35 = 0,8$.\n\n• on a $p_S(I) = \\frac{p(S \\cap I)}{p(S)} = \\frac{p(I \\cap S)}{p(S)} = \\frac{0,45}{0,8} = \\frac{45}{80} = \\frac{9}{16} = 0,5625$, soit 0,563 au millième près.\n\n• \n \n\n \n• Les conditions de l'étude sont telles que la variable aléatoire $X$ suit une loi binomiale de paramètres $n = 30$ et $p = 0,8$.\n \n• D'après la calculatrice $p(X \\geqslant 25) = 1 - p(X \\leqslant 24)\\approx 1 - 0,5725$ soit environ 0,4275, donc 0,428 au millième près.\n end{enumerate}\n\n• Soit $Y$ la variable aléatoire prenant comme valeurs le nombre de clients satisfaits : elle suit une loi binomiale de paramètres $n \\in \\mathbb{N}$ et $p = 0,8$.\n\nIl faut trouver le plus petit naturel $n$ tel que\n\n$p(Y \\leqslant n - 1) \\geqslant 0,99 $, donc tel que $1 - P(Y = n) \\geqslant 0,99 \\iff P(Y = n) \\leqslant 0,01 \\iff $\n\n$0,8^n \\leqslant 0,01 \\iff n\\ln 0,8 < \\ln 0,01 $ (par croissance de la fonction logarithme népérien) \n\n$\\iff n > \\frac{\\ln 0,01}{\\ln 0,8}$ car $\\ln (0,8) < 0$\n\nOr $\\frac{\\ln 0,1}{\\ln 0,8} \\approx 20,6$.\n\nIl faut donc interroger au moins 21 personnes.\n\n• \n \n\n \n• \n\n$\\bullet E(T) = E(T_1) + E(T_2) = 4 + 3 = 7$ et $T_1$ et $T_2$ sont deux variables indépendantes, donc \n\n$\\bullet V(T) = V(T_1) + V(T_2) = 2 + 1 = 3$.\n \n• Il faut trouver :\n \n$p(5\\leqslant T \\leqslant 9)$ ou encore $p(4 < T < 10) = p(4 - E(T ) < T - E(T) < 10 - E(T)) = $\n\n$p(- 3 < T - E(T) < 3)$ soit $p(|T - E(T)| < 3)$ ou encore $1 - p(|T - E(T)| \\geqslant 3 )$ et finalement d'après l'inégalité de Bienaymé-Tchebychev :\n\n$p(5\\leqslant T \\leqslant 9) \\geqslant 1 - \\frac{V(T)}{3^2}$, soit \n\n$p(5\\leqslant T \\leqslant 9) \\geqslant 1 - \\frac39$ et finalement :\n\n$p(5\\leqslant T \\leqslant 9) \\geqslant \\frac23$.\n end{enumerate}\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j1-ex3",
    "title": "Centres étrangers 2024 (J1) — Exercice 3",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session J1 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j1-ex3-u1",
        "exerciseId": "generic-2024-centres-etrangers-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nOn considère l'équation différentielle \n\\[\\left(E_0\\right) : y' = y\\]\noù $y$ est une fonction dérivable de la variable réelle $x$.\n\n• Démontrer que l'unique fonction constante solution de l'équation différentielle \n$\\left(E_0\\right)$ est la fonction nulle.\n\n• Déterminer toutes les solutions de l'équation différentielle $\\left(E_0\\right)$.\n\nOn considère l'équation différentielle \n\\[(E) : y' = y - \\cos (x) - 3\\sin (x)\\]\noù $y$ est une fonction dérivable de la variable réelle $x$.\n\n• La fonction $h$ est définie sur $\\mathbb{R}$ par $h(x) = 2 \\cos (x) + \\sin (x)$.\n\nOn admet qu'elle est dérivable sur $\\mathbb{R}$.\n\nDémontrer que la fonction $h$ est solution de l'équation différentielle $(E)$.\n\n• On considère une fonction $f$ définie et dérivable sur $\\mathbb{R}$.\n\nDémontrer que : « $f$ est solution de $(E)$ » est équivalent à « $f - h$ est solution de $\\left(E_0\\right)$ ».\n\n• En déduire toutes les solutions de l'équation différentielle $(E)$.\n\n• Déterminer l'unique solution $g$ de l'équation différentielle $(E)$ telle que $g(0) = 0$.\n\n• Calculer:\n\\[\\int_0^{\\frac{\\pi}{2}} \\left[-2e^x + \\sin (x) + 2\\cos (x)\\right] \\text{d}x.\\]\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• \n \n\n \n• On a $\\vec{\\text{CA}}\\begin{pmatrix}5\n5\n-10end{pmatrix}$ et $\\vec{\\text{DC}}\\begin{pmatrix}0\n0\n\\frac{25}{2}end{pmatrix}$.\n \nOr ces deux vecteurs ne sont pas colinéaires et :\n\n$\\vec{n_1} \\cdot \\vec{\\text{CA}} = 5 - 5 + 0 = 0$ et \n\n$\\vec{n_1} \\cdot \\vec{\\text{DC}} = 0 + 0 + 0 = 0$.\n\nConclusion : le vecteur $\\vec{n_1}$ est orthogonal à deux vecteurs non colinéaires du plan (CAD) : il est donc normal à ce plan.\n \n• On sait qu'alors :\n \n$M(x ; y ; z) \\in (\\text{CAD}) \\iff 1x - 1y + 0z + d = 0 \\iff x - y + d = 0$, avec $ d \\in \\mathbb{R}$.\n\nCeci est vrai pour exemple pour C :\n\n$C(0 ; 0 ; 10) \\in (\\text{CAD}) \\iff 0 - 1y + 0 + d = 0$ avec $d \\in \\mathbb{R}$, soit $d = 0$.\n\nDonc $M(x ; y ; z) \\in (\\text{CAD}) \\iff x - y = 0$.\n end{enumerate}\n\n• \n \n\n \n• Si la droite $(D)$ est sécante au plan (CAD) en un point H les coordonnées de ce point vérifient les équations paramétriques de ($D$) et celle du plan soit :\n\nH$(x ; y ; z) \\in D \\cap (\\text{CAD})\\iff \\left\\{\n\nx&=&\\phantom{5 -} + \\frac52 t\n\ny &=&5 - \\frac52 t\n\nz&=&\\phantom{5 -}0t\n\nx - y = 0\nend{array}\\right. (t \\in \\mathbb{R}) \\mathbb{R}ightarrow \\frac52t - \\left(5 - \\frac52 t \\right) = 0 \\iff 5t - 5 = 0 \\iff t = 1$.\n\nDonc H$\\left(\\frac52 ; \\frac52 ; 0\\right)$.\n \n• On a $M(x ; y ; z) \\in D \\iff \\left\\{\n\nx&=&0 + \\frac52 t\n\ny &=&5 - \\frac52 t\n\nz&=&0 + 0t\nend{array}\\right.$\n\nOn reconnait dans les coefficients de $t$ les coordonnées du vecteur $\\begin{pmatrix}\\frac52\n- \\frac52\n0end{pmatrix}$, soit $\\frac52\\vec{n_1}$ et (0 ; 5 ; 0) sont les coordonnées de B.\n\nDonc $D$ est la droite contenant B et de vecteur directeur $\\vec{n_1}$.\n\nOr on a vu que le vecteur $\\vec{n_1}$ est normal au plan (CAD), donc la droite $D$ est perpendiculaire à (CAD) au point H.\n end{enumerate}\n\n• \n \n\n \n• On a vu que (BH) = $D$ donc a pour vecteur directeur $\\vec{n_1}$.\n \n$\\vec{\\text{HA}}\\begin{pmatrix}\\frac52\n\\frac52\n0end{pmatrix}$ et $\\vec{n_1} \\cdot \\vec{\\text{HA}} = \\frac52 - \\frac52 + 0 = 0$.\n \nLes vecteurs $\\vec{\\text{BH}}$ et $\\vec{\\text{HA}}$ sont orthogonaux donc les droites (BH) et (HA) sont perpendiculaires, le triangle ABH est rectangle en H.\n \n• On a $\\left\\|\\vec{\\text{BH}}\\right\\|^2 = \\frac{25}{4} + \\frac{25}{4} + 0 = \\frac{50}{4}$, d'où $\\left\\|\\vec{\\text{BH}}\\right\\| = \\text{BH} = \\sqrt{\\frac{50}{4}} = \\frac{5\\sqrt 2}{2}$ et \n \n$\\left|\\vec{\\text{HA}}\\right\\|^2 = \\frac{25}{4} + \\frac{25}{4} + 0 = \\frac{50}{4}$, d'où $\\left\\|\\vec{\\text{HA}}\\right\\| = \\text{HA} = \\sqrt{\\frac{50}{4}} = \\frac{5\\sqrt 2}{2}$.\n\nDonc $\\mathcal{A}(\\text{ABH}) = \\frac{\\text{BH} \\times \\text{HA}}{2} = \\frac12 \\times \\frac{5\\sqrt 2}{2}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j1-ex4",
    "title": "Centres étrangers 2024 (J1) — Exercice 4",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session J1 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j1-ex4-u1",
        "exerciseId": "generic-2024-centres-etrangers-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère :\n\n• les points A$(-2 ; 0 ; 2)$, B$(-1 ; 3 ; 0)$, C$(1 ; -1 ; 2)$ et D(0 ; 0 ; 3).\n\n• la droite $\\mathcal{D}_1$ dont une représentation paramétrique est $\\left\\{\n\nx&=&t\n\ny &=& 3t\n\nz &=& 3 + 5t\nend{array}\\right.$ avec $t \\in \\mathbb{R}$.\n\n• la droite $\\mathcal{D}_2$ dont une représentation paramétrique est $\\left\\{\n\nx&=&1 + 3s\n y &=& -1 - 5s\nz &=& 2 - 6s\nend{array}\\right.$ avec $s \\in \\mathbb{R}$.\nend{itemize}\n\n• Démontrer que les points A, B et C ne sont pas alignés.\n\n• \n \n\n \n• Démontrer que le vecteur $\\vec{n}\\begin{pmatrix}1\n3\n5end{pmatrix}$ est orthogonal au plan (ABC).\n \n• Justifier qu'une équation cartésienne du plan (ABC) est :\n\\[x + 3y + 5z - 8 = 0.\\]\n\n \n• En déduire que les points A, B, C et D ne sont pas coplanaires.\n end{enumerate}\n\n• \n \n\n \n• Justifier que la droite $\\mathcal{D}_1$ est la hauteur du tétraèdre ABCD issue de D.\n\nOn admet que la droite $\\mathcal{D}_2$ est la hauteur du tétraèdre ABCD issue de C.\n \n• Démontrer que les droites $\\mathcal{D}_1$ et $\\mathcal{D}_2$ sont sécantes et déterminer les coordonnées de leur point d'intersection.\n end{enumerate}\n\n• \n \n\n \n• Déterminer les coordonnées du projeté orthogonal H du point D sur le plan (ABC). \n \n• Calculer la distance du point D au plan (ABC). \n\nemph{Arrondir le résultat au centième}.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\n**Partie A : étude de la fonction** \\boldmath $f$\\unboldmath.\n\n\\[f(x) = x - 2 + \\frac12 \\ln x, \\text{sur} ]0 ; + \\infty[\\]\n\n• \n \n\n \n• \n \n$\\bullet $Limite en 0 : On sait que $\\lim_{x \\to 0^+} x - 2 = - 2$ et que $\\lim_{x \\to 0^+} \\ln x = - \\infty$, donc par somme de limites $\\lim_{x \\to 0^+} f(x) = - \\infty$.\n\n$\\bullet $Limite en plus l'infini : \n\nOn a $\\lim_{x \\to + \\infty} x = \\lim_{x \\to + \\infty} \\ln x = + \\infty$, d'où par somme de limites : $\\lim_{x \\to + \\infty} f(x) = + \\infty$.\n \n• Sur l'intervalle de définition $f$ est une somme de fonctions dérivables et sur cet intervalle : \n \n$f'(x) = 1 + \\frac12 \\times \\frac 1x = 1 + \\frac {1}{2x} = \\frac{2x + 1}{2x}$.\n \n• On a successivement : $0 < x \\mathbb{R}ightarrow 0 < 2x < 2x + 1$ et \n \n $2x + 1 > 2x > 0 \\mathbb{R}ightarrow \\frac{2x + 1}{2x} > 1 > 0 $: donc $f'(x) > 1 > 0$ : $f'(x) > 0$ donc $f$ est croissante sur $]0 ; + \\infty[$ de moins l'infini à plus l'infini.\n \n• $f'$ est elle-même dérivable sur $]0 ; + \\infty[$ et sur cet intervalle, en dérivant la somme $1 + \\frac{1}{2x}$ on obtient :\n \n$f''(x) = 0 + \\frac12 \\times \\left(- \\frac{1}{x^2}\\right) = - \\frac{1}{2x^2}$.\n \nOr $x > 0 \\mathbb{R}ightarrow x^2 > 0 \\mathbb{R}ightarrow 2x^2 > 0 \\mathbb{R}ightarrow \\frac{1}{2x^2} > 0$ et enfin $f''(x) < 0$.\n \nConclusion : la fonction $f$ est concave sur $]0 ; + \\infty[$\n end{enumerate}\n\n• \n \n\n \n• Sur l'intervalle $]0 ; + \\infty[$, la fonction $f$ est continue car dérivable sur cet intervalle et strictement croissante de moins à plus l'infini : d'après le théorème des valeurs intermédiaires, il existe un réel unique $\\alpha \\in]0 ; + \\infty[$ tel que $f(\\alpha) = 0$.\n \nComme $f(1) = 1 - 2 + 0,5\\times \\ln 1 = -1$ et \n\n\\phantom{Comme}$f(2) = 2 - 2 + \\frac{\\ln 2}{2} = \\frac{\\ln 2}{2} > 0$, le même théorème appliqué à l'intervalle [1 ; 2] montre que $\\alpha \\in [1 ; 2]$.\n \n• On a donc :\n \n$\\bullet f(x) < 0$ sur $]0 ; \\alpha[$ ; \n \n$\\bullet f(x) > 0$ sur $]\\alpha ; + \\infty[$ ;\n\n$\\bullet f(\\alpha) = 0$.\n \n• Le dernier résultat s'écrit :\n \n$\\alpha - 2 +\\frac12 \\ln \\alpha = 0 \\iff \\frac12 \\ln \\alpha = 2 - \\alpha \\iff \\ln \\alpha = 2(2 - \\alpha)$\n end{enumerate}\nend{enumerate}\n\n**Partie B étude de la fonction**{} \\boldmath $g$\\unboldmath \n\nSur ]0 ; 1], $g(x) = - \\frac78 x^2 + x - \\frac14 x^2\\ln x$.\n\n• $g$ est une somme de produits de fonctions dérivable sur ]0 ; 1], elle est donc dérivable sur cet intervalle et \n\n$g'(x) = - 2 \\times \\frac78 x + 1 - \\frac14\\left(2x \\ln x + x^2 \\times \\frac 1x \\right) = \n- \\frac74 x + 1 - \\frac12 x \\ln x - x\\frac14 = - \\frac84 x + 1 - \\frac 1 2 x \\ln x =$\n\n$ 1 - 2x - \\fr"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j2-ex1",
    "title": "Centres étrangers 2024 (J2) — Exercice 1",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session J2 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j2-ex1-u1",
        "exerciseId": "generic-2024-centres-etrangers-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nUn sac opaque contient huit jetons numérotés de 1 à 8, indiscernables au toucher.\n\nÀ trois reprises, un joueur pioche un jeton dans ce sac, note son numéro, puis le remet dans le sac.\n\nDans ce contexte, on appelle « tirage » la liste ordonnée des trois numéros obtenus.\n\nPar exemple, si le joueur pioche le jeton numéro 4, puis le jeton numéro 5, puis le jeton numéro 1, alors le tirage correspondant est (4 ; 5 ; 1).\n\n• Déterminer le nombre de tirages possibles.\n\n• \n \n\n \n• Déterminer le nombre de tirages sans répétition de numéro.\n \n• En déduire le nombre de tirages contenant au moins une répétition de numéro.\n end{enumerate}\nend{enumerate}\n \nOn note $X_1$ la variable aléatoire égale au numéro du premier jeton pioché, $X_2$ celle égale au numéro du deuxième jeton pioché et $X_3$ celle égale au numéro du troisième jeton pioché.\n\nPuisqu'il s'agit d'un tirage avec remise, les variables aléatoires $X_1, X_2$, et $X_3$ sont indépendantes et suivent la même loi de probabilité.\n\n• Établir la loi de probabilité de la variable aléatoire $X_1$\n\n• Déterminer l'espérance de la variable aléatoire $X_1$\nend{enumerate}\n\nOn note $S = X_1 + X_2 + X_3$ la variable aléatoire égale à la somme des numéros des trois jetons piochés.\n\n• Déterminer l'espérance de la variable aléatoire $S$.\n\n• Déterminer $P(S = 24)$.\n\n• Si un joueur obtient une somme supérieure ou égale à $22$, alors il gagne un lot.\n \n\n \n• Justifier qu'il existe exactement $10$ tirages permettant de gagner un lot.\n \n• En déduire la probabilité de gagner un lot.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• Un tirage est donc un triplet (c'est-à-dire une 3-liste ou un 3-uplet) ordonné d'éléments choisis dans un ensemble $E$ de cardinal $\\mathrm{Card}(E) =8$ (il y a 8 jetons), qui ne s'amenuise pas (car on remet le jeton avant de tirer le suivant, et donc les répétitions sont possibles.)\n\nLe nombre de tirages possibles est donc de : $\\mathrm{Card}(E)^3 = 8^3 = 512$.\n\nIl y a 512 tirages possibles.\n\n• \n\n \n• Si on souhaite un tirage sans répétition de numéro, alors, c'est comme si on avait fait un tirage sans remise (un numéro déjà choisi ne peut pas être choisi à nouveau), et donc un triplet ordonné d'éléments choisis dans un ensemble qui s'amenuise.\n\n Il y a donc $\\frac{8!}{(8-3)!} = 8 \\times 7 \\times 6 = 336$ tirages possibles sans numéro répété.\n\n emph{Remarque :} On peut parler d'arrangement, même si ce mot n'est pas explicitement à connaître en terminale.\n\n On peut aussi voir cette valeur comme étant : 8 choix possibles pour le premier numéro du triplet, puis 7 choix possibles pour le deuxième numéro, sachant qu'il doit être différent du premier et enfin 6 choix possibles pour le dernier numéro, qui doit être différent des deux précédents.\n\n \n• Le nombre de tirages avec au moins une répétition de numéro est donc la différence des deux résultats précédents : $512 - 336 = 176$.\n\n En effet, l'ensemble des tirages possibles est la réunion de deux ensembles disjoints : les tirages sans aucune répétition de numéro et les tirages avec au moins une répétition de numéro.\n\n emph{Remarque :} On pouvait aussi compter le nombre de tirages avec deux numéros identiques : $8 \\times \\binom{3}{2} \\times 7= 168$ (huit choix pour le numéro répété, multiplié par $ \\binom{3}{2}$ façons de placer ces deux numéros identiques dans le triplet, multiplié par sept choix pour le numéro différent des deux premiers) et l'ajouter au nombre de tirages avec trois numéros identiques : $8$ (huit choix possibles pour le numéro qui sera répété trois fois), mais dans ce cas, on obtient 176 sans le déduire des questions précédentes.\nend{enumerate}\n\n• Le sac étant opaque et les jetons indiscernables au toucher, chaque sélection d'un jeton dans le sac est une situation d'équiprobabilité, et donc on a une loi équirépartie.\n\nOn peut donc présenter la loi de probabilité de la variable aléatoire $X_1$ sous la forme du tableau suivant :\n\n\\renewcommand\\arraystretch{2}\n\nX|}} \n $x_i$ & 1&2&3&4&5&6&7&8\n \n $P(X_1 = x_i)$&$ \\frac{1}{8} $&$ \\frac{1}{8} $&$ \\frac{1}{8} $&$ \\frac{1}{8} $&$ \\frac{1}{8} $&$ \\frac{1}{8} $&$ \\frac{1}{8} $&$ \\frac{1}{8} $\n \nend{tabularx}\n\\renewcommand\\arraystretch{"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j2-ex2-v2",
    "title": "Centres étrangers 2024 (J2) — Exercice 2",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session J2 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j2-ex2-v2-u1",
        "exerciseId": "generic-2024-centres-etrangers-j2-ex2-v2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 6 points}\n\nOn considère la fonction $f$ définie sur l'intervalle $]-\\infty ; 1[$ par \n\n\\[f(x) = \\frac{e^x}{x - 1}.\\]\n\nOn admet que la fonction $f$ est dérivable sur l'intervalle $]-\\infty ; 1[$ .\n\nOn appelle $\\mathcal{C}$ sa courbe représentative dans un repère.\n\n• \n \n\n \n• Déterminer la limite de la fonction $f$ en 1.\n \n• En déduire une interprétation graphique.\n end{enumerate}\n\n• Déterminer la limite de la fonction $f$ en $-\\infty$.\n\n• \n \n\n \n• Montrer que pour tout réel $x$ de l'intervalle $]-\\infty ; 1[$ , on a \n \\[f'(x) = \\frac{(x - 2)e^x}{(x - 1)^2}.\\]\n \n \n• Dresser, en justifiant, le tableau de variations de la fonction $f$ sur l'intervalle $]-\\infty ; 1[$.\n\n end{enumerate}\n\n• On admet que pour tout réel $x$ de l'intervalle ]$]-\\infty ; 1[$, on a \n\n\\[f''(x) = \\frac{\\left(x^2 -4x + 5\\right)e^x}{(x - 1)^3}.\\]\n\n \n\n \n• Étudier la convexité de la fonction $f$ sur l'intervalle $]-\\infty ; 1[$.\n \n• Déterminer l'équation réduite de la tangente $T$ à la courbe $\\mathcal{C}$ au point d'abscisse 0.\n \n• En déduire que, pour tout réel $x$ de l'intervalle $]-\\infty ; 1[$, on a :\n \n\\[e^x \\geqslant (-2x - 1)(x-1).\\]\n\n end{enumerate}\n\n• \n \n\n \n• Justifier que l'équation $f(x) = -2$ admet une unique solution $\\alpha$ sur l'intervalle $]-\\infty ; 1[$.\n \n• À l'aide de la calculatrice, déterminer un encadrement de $\\alpha$ d'amplitude $10^{-2}$.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\n• \n\n \n• La fonction exponentielle est continue sur $\\mathbb{R}$ donc : $\\lim\\limits_{x \\to 1} e^{x} = e^1 = e >0$.\n\n Par limite de la somme, on a : $\\lim\\limits_{x \\to 1} x - 1 = 0$, et comme on travaille sur $]-\\infty ; 1[ $, on a $x - 1 < 0$. (on peut noter $\\lim\\limits_{x \\to 1} x - 1 = 0^-$ ).\n\n Par limite du quotient, on a : $\\lim\\limits_{x \\to 1} f(x) = -\\infty$.\n\n \n• On en déduit que la courbe $ \\mathcal{C} $ admet une asymptote verticale, d'équation $x = 1$.\n\n end{enumerate}\n \n• On a : $\\lim\\limits_{x \\to -\\infty} e^x = 0$;\n\n Par limite de la somme, on a : $\\lim\\limits_{x \\to -\\infty} x - 1 =-\\infty$,\n\n Par limite du quotient, on en déduit : $\\lim\\limits_{x \\to -\\infty} f(x) = 0$.\n\n On en déduit que $ \\mathcal{C} $ admet également une asymptote, d'équation $y = 0$, au voisinage de $ -\\infty $.\n\n• \n\n \n• $f$ est dérivable sur $ ]-\\infty ; 1[ $, en tant que quotient de fonctions définies et dérivables sur cet intervalle, avec la fonction au dénominatuer ne s'annulant pas sur l'intervalle.\n\n $\\aligned[t] \\forall x \\in ]-\\infty ; 1[ , f'(x) & = \\frac{e^x \\times (x - 1) - e^x \\times 1}{(x-1)^2 }\n\n &= \\frac{e^x \\times (x - 1 - 1)}{(x-1)^2}\n\n &= \\frac{(x - 2)e^x}{(x - 1)^2}\n endaligned$\n\n \n• La fonction exponentielle est à valeurs strictement positives sur $\\mathbb{R}$, et pour tout $x$ dans $ ]-\\infty ; 1[ $, $(x - 1)^2$ est strictement positif, donc le signe de $f'(x)$ est le même que le signe de $(x - 2)$.\n\n$x - 2 \\geqslant 0 \\iff x \\geqslant 2$, donc sur $ ]-\\infty ; 1[ $, $(x-2)$ est strictement négatif, donc $f'(x)$ également.\n\nFinalement, on peut donc en déduire que $f$ est strictement décroissante sur $]-\\infty ; 1[$, et donc, on a le tableau de variations suivant (avec les limites justifiées aux questions **1. a.** et **2.**):\n\n [Figure] \nend{center}\n end{enumerate}\n\n• \n\n \n• Pour étudier la convexité de la fonction $f$ sur l'intervalle $]-\\infty ; 1[$, on va étudier le signe de $f''(x)$.\n\n Comme, pour tout $x$ dans $ ]-\\infty ; 1[ $, on a $(x - 1) < 0$ et donc $(x - 1)^3 < 0$ et $e^{x} > 0$, on en déduit que le signe de $f''(x)$ est l'opposé du signe du trinôme : $x^2 - 4x + 5$.\n\nOr, ce trinôme a un discriminant $\\Delta = (-4)^2 - 4 \\times 1 \\times 5 = -4 $ qui est strictement négatif, donc n'admet pas de racine, et donne des images strictement positives (car le coefficient dominant est positif) pour tout réel $x$.\n\nemph{Rem.} On peut écrire :\n\n$x^2 - 4x + 5 = (x - 2)^2 - 4 + 5 = (x - 2)^2 + 1 \\geqslant 1 > 0$ : le trinôme est positif quel que soit $x \\in \\mathbb{R}$.\n\nFinalement, la dérivée seconde $f''$ est à valeurs strictement"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j2-ex3",
    "title": "Centres étrangers 2024 (J2) — Exercice 3",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session J2 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j2-ex3-u1",
        "exerciseId": "generic-2024-centres-etrangers-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nLe cube ABCDEFGH a pour arête 1 cm.\n\nLe point I est le milieu du segment [AB] et le point J est le milieu du segment [CG].\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nOn se place dans le repère orthonormé $\\left(\\text{A} ; \\vec{\\text{AB}}, \\vec{\\text{AD}}, \\vec{\\text{AE}}\\right)$.\n\n• Donner les coordonnées des points I et J.\n\n• Montrer que le vecteur $\\vec{\\text{EJ}}$ est normal au plan (FHI).\n\n• Montrer qu'une équation cartésienne du plan (FHI) est $- 2x - 2y + z + 1 = 0$.\n\n• Déterminer une représentation paramétrique de la droite (EJ).\n\n• \n \n\n \n• On note K le projeté orthogonal du point E sur le plan (FHI). Calculer ses coordonnées.\n \n• Montrer que le volume de la pyramide EFHI est $\\frac16$ cm$^3$.\n \nemph{On pourra utiliser le point {\\rm L}, milieu du segment {\\rm [EF]}. On admet que ce point est le projeté orthogonal du point {\\rm I} sur le plan} (EFH).\n \n• Déduire des deux questions précédentes l'aire du triangle FHI.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n \n• \n\n On a : I$\\left(\\frac{1}{2} ; 0 ; 0 \\right)$ et J$\\left(1 ; 1 ; \\frac{1}{2} \\right)$ .\n\n \n• \n\n On en déduit :\n\n $\\vec{\\text{EJ}} \\begin{pmatrix}1-0 \n 1- 0 \n \\frac{1}{2}-1 end{pmatrix} = \\begin{pmatrix}1 \n 1 \n -\\frac{1}{2}end{pmatrix}$;\n \n $\\vec{\\text{FH}} \\begin{pmatrix}0-1 \n 1-0 \n 1- 1 end{pmatrix} = \\begin{pmatrix}-1 \n 1 \n 0end{pmatrix}$;\n et $\\vec{\\text{FI}} \\begin{pmatrix}\\frac{1}{2}-1 \n 0-0 \n 0-1 end{pmatrix} = \\begin{pmatrix}-\\frac{1}{2} \n 0 \n -1 end{pmatrix}$.\n\n donc :\n\n $\\vec{\\text{EJ}} \\cdot \\vec{\\text{FH}}= 1 \\times (-1) + 1\\times 1 -\\frac{1}{2} \\times 0 = 0$\n\n $\\vec{\\text{EJ}} \\cdot \\vec{\\text{FI}}= -\\frac{1}{2} \\times 1 + 1\\times 0 -\\frac{1}{2} \\times (-1) = 0$\n\n Le vecteur $\\vec{\\text{EJ}}$ est donc orthogonal à deux vecteurs non colinéaires du plan (FHI) donc $\\vec{\\text{EJ}}$ est normal au plan (FHI).\n\n \n• Le vecteur $\\vec{\\text{EJ}}\\begin{pmatrix}1 \n 1 \n -\\frac{1}{2} end{pmatrix}$ est normal au plan (FHI) donc le vecteur $\\vec{n}= -2\\vec{\\text{EJ}}\\begin{pmatrix}-2 \n -2 \n 1 end{pmatrix}$ est aussi un vecteur normal au plan (FHI).\n\nUne équation cartésienne du plan (FHI) est donc de la forme : $-2x-2y+z+d=0$ avec $d \\in \\mathbb{R}$.\n\nDe plus, le point F appartient au plan (FHI) donc ses coordonnées verifient l'équation du plan. On a donc :\n\n$\\aligned[t] \\mathrm{F} \\in (\\mathrm{FHI}) &\\iff -2\\times x_\\mathrm{F} -2 \\times y_\\mathrm{F} + z_\\mathrm{F} +d=0 \n\n &\\iff -2\\times 1 -2 \\times 0 + 1 +d=0 \n\n &\\iff -2+1+d=0 \n\n &\\iff d=1endaligned$\n\nUne équation cartésienne du plan (FHI) est donc $-2x-2y+ z+1=0$.\n \n• Le vecteur $\\vec{\\text{EJ}} $ est un vecteur directeur de la droite (EJ) et E est un point de la droite (EJ). Une représentation paramétrique de la droite (EJ) est donc :\n\n$\n x= 0 + 1\\times t \n y=0 + 1 \\times t \n z=1 - \\frac{1}{2} \\times t end{cases} $ avec $t \\in \\mathbb{R}$ c'est à dire : $\n x= t \n y=t \n z=1 - \\frac{1}{2} t end{cases} $ avec $t \\in \\mathbb{R}$\n\n \n• \n \n\n \n• Soit K est le projeté orthogonal du point E sur le plan (FHI).\n\nK est donc l'intersection du plan (FHI) et de la droite orthogonale au plan (FHI) passant par E, c'est à dire la droite (EJ).\n\nPour cela, on va considérer le point $M_t$ de paramètre $t$ sur la droite $(\\mathrm{EJ})$.\n\n$\\aligned M_t \\in (\\mathrm{FHI}) &\\iff -2x_{M_t} -2y_{M_t}+z_{M_t} +1 = 0\n\n&\\iff -2\\times t -2 \\times t + \\left( 1- \\frac{1}{2}t\\right) +1=0 \n\n&\\iff -2t-2t+1-\\frac{1}{2}t+1=0 \n\n&\\iff -\\frac{9}{2}t = -2 \n\n&\\iff t= \\frac{4}{9} endaligned$\n\nLe seul point de la droite étant aussi sur le plan est donc K, c'est le point de paramètre $\\frac{4}{9}$ dans l'équation paramétrique de $"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-centres-etrangers-j2-ex4",
    "title": "Centres étrangers 2024 (J2) — Exercice 4",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session J2 2024 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2024-centres-etrangers-j2-ex4-u1",
        "exerciseId": "generic-2024-centres-etrangers-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 4 points}\n\n**Partie A**\n\nOn considère la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par \n\\[f(x) = \\sqrt{x + 1}.\\]\n\nOn admet que cette fonction est dérivable sur ce même intervalle.\n\n• Démontrer que la fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\n• Démontrer que pour tout nombre réel $x$ appartenant à l'intervalle $[0 ; +\\infty[$ :\n\n\\[f(x) - x = \\frac{-x^2 + x + 1}{\\sqrt{x + 1} + x}.\\]\n\n• En déduire que sur l'intervalle $[0 ; +\\infty[$ l'équation $f(x) = x$ admet pour unique solution :\n\n\\[ell = \\frac{1 +\\sqrt 5}{2}.\\]\n\nend{enumerate}\n\n**Partie B**\n\nOn considère la suite $\\left(u_n\\right)$ définie par $u_0 = 5$ et pour tout entier naturel $n$, par \n\n$u_{n+1} = f\\left(u_n\\right)$ où $f$ est la fonction étudiée dans la **partie A**.\n\nOn admet que la suite de terme général $u_n$ est bien définie pour tout entier naturel $n$.\n\n• Démontrer par récurrence que pour tout entier naturel $n$, on a \n\n\\[1 \\leqslant u_{n+1} \\leqslant u_n.\\]\n\n• En déduire que la suite $\\left(u_n\\right)$ converge.\n\n• Démontrer que la suite $\\left(u_n\\right)$ converge vers $ell = \\frac{1 +\\sqrt 5}{2}$.\n\n• On considère le script Python ci-dessous :\n\nl >{\\ttfamily}l|} \n1 &**from** math **import** *\n\n2 &**def** seuil(n):\n\n3 & u=5\n\n4 & i=$0$\n\n5 & $ell$ =(1 + **sqrt**(5))/2\n\n6 & **while abs**(u-$ell$)>=10**(-n):\n\n7 & u=**sqrt**(u+1)\n\n8 & i=i+1\n\n9 & **return**(i)\n \nend{tabular}\nend{center}\n\nemph{On rappelle que la commande} **abs(x)** emph{renvoie la valeur absolue de $x$}.\n\n \n\n \n• Donner la valeur renvoyée par {\\ttfamily seuil} (2).\n \n• La valeur renvoyée par {\\ttfamily seuil} (4) est 9.\n \nInterpréter cette valeur dans le contexte de l'exercice.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 4 points}\n\n**Partie A**\n\n \n• $f$ est de la forme $\\sqrt{u}$ avec, pour tout $x$ réel positif : $u(x)= x+1$ et $u'(x)=1$.\n\n Donc $f'= \\frac{u'}{2\\sqrt{u}}$ donc pour tout $x \\in [0 ; +\\infty[$, $f'(x) = \\frac{1}{2\\sqrt{x+1}}$.\n\n La fonction racine carrée étant à valeurs positives, pour tout $x \\in [0 ; +\\infty[$, $f'(x) \\geqslant 0$ donc la fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$.\n\n \n• Soit $x$ un réel appartenant à l'intervalle $[0 ; +\\infty[$ :\n\n $f(x) - x = \\sqrt{x+1} -x = \\frac { \\left( \\sqrt{x+1} -x \\right) \\times \\left( \\sqrt{x+1} +x \\right) } { \\sqrt{x+1} +x } = \\frac { \\left( \\sqrt{x+1} \\right) ^2- x^2 } { \\sqrt{x+1} +x } = \\frac{-x^2 + x + 1}{\\sqrt{x + 1} + x}$.\n\n \n• $\\aligned[t] f(x) = x &\\iff \\frac{-x^2 + x + 1}{\\sqrt{x + 1} + x} = 0 \n\n &\\iff -x^2+x+1=0endaligned$\n\n Car sur $[0 ; +\\infty[$, le dénominateur $\\sqrt{x+1} + x$ est strictement positif, en tant que somme d'une expression strictement positive ($\\sqrt{x+1}$) et d'une autre positive ($x$), donc ce dénominateur est non nul.\n\n On a un polynome du second degré. Calculons le discriminant.\n\n $\\Delta = 1^2-4 \\times (-1) \\times 1= 5$\n\n On a donc deux racines réelles distinctes :\n\n $x_1 = \\frac{-1-\\sqrt{5}}{-2}= \\frac{1 +\\sqrt 5}{2}\\geqslant 0$\n\n $x_2= \\frac{-1+\\sqrt{5}}{-2}<0$ donc n'est pas solution de l'équation sur $[0 ; +\\infty[$\n\n L'équation $f(x)=x$ admet donc une unique solution sur l'intervalle $[0 ; +\\infty[$ :\n\n $ell = \\frac{1 +\\sqrt 5}{2}$.\n\n emph{Remarque :} ce nombre est connu sous l'appellation « nombre d'or ».\n\nend{enumerate}\n\n**Partie B**\n\n \n• \n\n \n• emph{Initialisation :} pour $n= 0$, on a $u_0 = 5$.\n\n$u_0 \\in [0 ; +\\infty[$, donc $f(u_0)$ est définie et $u_1 = f(u_0) = f(5) = \\sqrt{5+1} = \\sqrt{6} \\approx 2,45$.\n\nL'inéquation $ 1 \\leqslant u_{0+1} \\leqslant u_0$ est bien vérifiée.\n\n \n• emph{Hérédité :} Pour un naturel $n$, on suppose que l'inégalité est vraie au rang $n$, c'est-à-dire : $1 \\leqslant u_{n+1} \\leqslant u_n$.\n\nEn appliquant la fonction $f$ aux trois membres de cette inégalité, la croissance de $f$ sur $[0 ; +\\infty[$ donne :\n\n$\\aligned f(1 ) \\leqslant f(u_{n+1})\\leqslant f(u_n) &\\implies \\sqrt{2} \\leqslant u_{n+2} \\leqslant u_{n+1}\n\n&\\implies 1 \\leqslant u_{n+2} \\leqslant u_{n+1}, emph{car } \\sqrt{2} \\approx 1,4 \\geqslant 1endaligned$\n\nCette conclusion est l'inégalité, au rang suivant.\n\n \n• emph{Conclusion :} l'inégalité est vraie au rang 0, et sa véracité est héréditaire, pour tout entier naturel, donc, en vertu du principe de récurrence, pour tout entier naturel $n$, l'inégalité est vraie, soit : $1 \\leqslant u_{n+1} \\leqslant u_{n}$."
      },
      {
        "id": "generic-2024-centres-etrangers-j2-ex4-u-python",
        "exerciseId": "generic-2024-centres-etrangers-j2-ex4",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• Démontrer que la suite $\\left(u_n\\right)$ converge vers $ell = \\frac{1 +\\sqrt 5}{2}$.\n\n• On considère le script Python ci-dessous :\n\nl >{\\ttfamily}l|} \n1 &**from** math **import** *\n\n2 &**def** seuil(n):\n\n3 & u=5\n\n4 & i=$0$\n\n5 & $ell$ =(1 + **sqrt**(5))/2\n\n6 & **while abs**(u-$ell$)>=10**(-n):",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} \n 4 points}\n\n**Partie A**\n\n \n• $f$ est de la forme $\\sqrt{u}$ avec, pour tout $x$ réel positif : $u(x)= x+1$ et $u'(x)=1$.\n\n Donc $f'= \\frac{u'}{2\\sqrt{u}}$ donc pour tout $x \\in [0 ; +\\infty[$, $f'(x) = \\frac{1}{2\\sqrt{x+1}}$.\n\n La fonction racine carrée étant à valeurs positives, pour tout $x \\in [0 ; +\\infty[$, $f'(x) \\geqslant 0$ donc la fonction $f$ est croissante sur l'intervalle $[0 ; +\\infty[$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex1",
    "title": "Métropole 2024 (Juin) — Exercice 1",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex1-u1",
        "exerciseId": "generic-2024-metropole-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "}\n\nL'exercice est constitué de deux parties indépendantes.\n\n\\subsection*{Partie I}\n\nOn considère l'équation différentielle :\n\\[(E): y' + y = e^{-x}\\]\n\n• Soit $u$ la fonction définie sur $\\mathbb{R}$ par $u(x) = x e^{-x}$.\n\nVérifier que la fonction $u$ est une solution de l'équation différentielle $(E)$.\n\n• On considère l'équation différentielle $\\left(E'\\right): y' + y = 0$.\n\nRésoudre l'équation différentielle $\\left(E'\\right)$ sur $\\mathbb{R}$.\n\n• En déduire toutes les solutions de l'équation différentielle $(E)$ sur $\\mathbb{R}$.\n\n• Déterminer l'unique solution $g$ de l'équation différentielle $(E)$ telle que $g(0) = 2$.\nend{enumerate}\n\n\\subsection*{Partie II}\n\nDans cette partie, $k$ est un nombre réel fixé que l'on cherche à déterminer.\n\nOn considère la fonction $f_{k}$ définie sur $\\mathbb{R}$ par :\n\\[f_{k}(x) = (x + k) e^{-x}.\\]\n\nSoit $h$ la fonction définie sur $\\mathbb{R}$ par\n\\[h(x) = e^{-x}.\\]\n\nOn note $C_{k}$ la courbe représentative de la fonction $f_{k}$ dans un repère orthogonal et $C$ la courbe représentative de la fonction $h$.\n\nOn a représenté sur le graphique en annexe les courbes $C_{k}$ et $C$ sans indiquer les unités sur les axes ni le nom des courbes.\n\n \n\n \n• Sur le graphique en annexe à rendre avec la copie, l'une des courbes est en traits pointillés, l'autre est en trait plein. Laquelle est la courbe $C$ ?\n\n \n• En expliquant la démarche utilisée, déterminer la valeur du nombre réel $k$ et placer sur l'annexe à rendre avec la copie l'unité sur chacun des axes du graphique.\n end{enumerate}\n\n\\bf{}Annexe\n\n [Figure]",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_equa_diff",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\n\\subsection*{Partie I}\n\nOn considère l'équation différentielle : $(E): y' + y = e^{-x}$.\n\n• Soit $u$ la fonction définie sur $\\mathbb{R}$ par $u(x) = x e^{-x}$.\n\n$u'(x)+u(x)=\\left (e^{-x}+x\\times (-1)e^{-x}\\right )+xe^{-x}\n=e^{-x}-xe^{-x} + xe^{-x} = e^{-x}$\n\nDonc la fonction $u$ est une solution de l'équation différentielle $(E)$.\n\n• On considère l'équation différentielle $\\left(E'\\right): y' + y = 0$ soit $\\left(E'\\right) \\iff y'=-y$.\n\nL'équation différentielle $y'=ay$ a pour solutions les fonctions $x \\longmapsto ke^{ax}$ avec \\mbox{$k\\in\\mathbb{R}$}, donc l'équation différentielle $\\left(E'\\right)$ a pour solutions les fonctions $x \\longmapsto ke^{-x}$ avec $k\\in\\mathbb{R}$.\n\n• \nLa solution générale de l'équation $(E)$ est la somme de la solution générale de l'équation sans second membre associée $(E')$, et d'une solution particulière de $(E)$.\n\nOn en déduit que les solutions de l'équation différentielle $(E)$ sont les fonctions $x \\longmapsto ke^{-x} + xe^{-x}$ avec $k\\in\\mathbb{R}$.\n\n• On cherche l'unique solution $g$ de l'équation différentielle $(E)$ telle que $g(0) = 2$.\n\n$g(0)=2 \\iff ke^{0}+0=2 \\iff k=2$; donc $g(x)=(x+2)e^{-x}$.\nend{enumerate}\n\n\\subsection*{Partie II}\n\nDans cette partie, $k$ est un nombre réel fixé que l'on cherche à déterminer.\n\nOn considère la fonction $f_{k}$ définie sur $\\mathbb{R}$ par : $f_{k}(x) = (x + k) e^{-x}.$\n\nSoit $h$ la fonction définie sur $\\mathbb{R}$ par $h(x) = e^{-x}.$\n\nOn note $\\mathcal{C}_{k}$ la courbe représentative de la fonction $f_{k}$ dans un repère orthogonal et $\\mathcal{C}$ la courbe représentative de la fonction $h$.\n\nOn a représenté sur le graphique en annexe les courbes $\\mathcal{C}_{k}$ et $\\mathcal{C}$ sans indiquer les unités sur les axes ni le nom des courbes.\n\n \n\n \n• \nLa fonction $h$ est définie par $h(x)=e^{-x}$. Sa dérivée $h'$ est définie par $h'(x)=-e^{-x}$. Donc $h'(x)<0$ sur $\\mathbb{R}$ donc la fonction $h$ est décroissante. C'est donc la courbe en trait plein qui représente la fonction $h$. \n \n \n• \n\n• La courbe $\\mathcal{C}_h$ coupe l'axe des ordonnées au point A. Le point A a donc pour coordonnées $(0 ; h(0))$.\nOr $h(0)=e^{0}=1$, donc le point A a pour ordonnée 1.\n\n• La courbe $\\mathcal{C}_{f_{k}}$ coupe l'axe des ordonnées au point qui semble avoir pour ordonnée 2. Donc $f_k(0)=2$, c'est-à-dire $(0+k)e^{0}=2$ donc $k=2$. Donc la courbe en pointillés représente la fonction $f_2$ définie par $f_2(x)=(x+2)e^{-x}$.\n\n• Les deux courbes se coupent au point C dont l'abscisse est solution de l'équation $f_2(x)=h(x)$.\n\n$f_2(x)=h(x)\n\\iff (x+2)e^{-x}=e^{-x} \\left (\\text{ car } e^{-x}\\neq"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex2",
    "title": "Métropole 2024 (Juin) — Exercice 2",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex2-u1",
        "exerciseId": "generic-2024-metropole-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "}\n\nL'exercice est constitué de deux parties indépendantes.\n\n\\subsection*{Partie I}\n\nPour tout entier $n$ supérieur ou égal à 1, on désigne par $f_{n}$ la fonction définie sur $[0 ; 1]$ par :\n\\[f_{n}(x) = x^{n} e^{x}\\]\n\nOn note $C_{n}$ la courbe représentative de la fonction $f_{n}$ dans un repère (O; \\vec{i}, \\vec{j}){} du plan.\n\nOn désigne par $\\left(I_{n}\\right)$ la suite définie pour tout entier $n$ supérieur ou égal à 1 par :\n\\[I_{n} = \\int_{0}^{1} x^{n} e^{x} \\mathrm{ d} x.\\]\n\n• \n \n\n \n• On désigne par $F_{1}$ la fonction définie sur $[0 ; 1]$ par :\n\\[F_{1}(x) = (x-1) e^{x}.\\]\n\nVérifier que $F_{1}$ est une primitive de la fonction $f_{1}$.\n\n \n• Calculer $I_{1}$.\n end{enumerate}\n\n• À l'aide d'une intégration par parties, établir la relation pour tout $n$ supérieur ou égal à 1 ,\n\\[I_{n + 1} = e-(n + 1) I_{n}.\\]\n\n• Calculer $I_{2}$.\n\n• On considère la fonction \\texttt{mystere} écrite dans le langage Python :\n\n \\renewcommand\\arraystretch{1}\n \\texttt{\n\n from math import e \\# la constante d'Euler e \n\n \n\n def mystere(n):\n\n a = 1\n\n L = [a]\n\n for i in range(1,n):\n\n a = e - (i + 1)*a\n\n L.append(a)\n\n return L\n\n end{tabular}}\n \\renewcommand\\arraystretch{1.4}\nend{center}\n\nÀ l'aide des questions précédentes, expliquer ce que renvoie l'appel \\texttt{mystere(5)}.\nend{enumerate}\n\n\\subsection*{Partie II}\n\n \n• Sur le graphique ci-dessous, on a représenté les courbes $C_{1}, C_{2}, C_{3}, C_{10}, C_{20}$ et $C_{30}$.\n\n\\hspace*{-1.5cm} [Figure] \n\n \n\n \n• Donner une interprétation graphique de $I_{n}$.\n\n \n• Quelle conjecture peut-on émettre sur la limite de la suite $\\left(I_{n}\\right)$ ?\n end{enumerate}\n\n• Montrer que pour tout $n$ supérieur ou égal à 1,\n\\[0 \\leqslant I_{n} \\leqslant e \\int_{0}^{1} x^{n} \\mathrm{ d} x.\\]\n \n• En déduire $\\lim\\limits_{n \\to + \\infty} I_{n}$.\n end{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_ipp",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\n\\subsection*{Partie I}\n\nPour tout entier $n\\geqslant 1$, on désigne par $f_{n}$ la fonction définie sur $[0 ; 1]$ par :\n$f_{n}(x) = x^{n} e^{x}$.\n\nOn note $\\mathcal{C}_{n}$ la courbe représentative de la fonction $f_{n}$ dans un repère (O; \\vec{i}, \\vec{j}){} du plan.\n\nOn désigne par $\\left(I_{n}\\right)$ la suite définie pour tout entier $n\\geqslant 1$ par :\n$I_{n} = \\int_{0}^{1} x^{n} e^{x} \\mathrm{ d} x.$\n\n• \n \n\n \n• On désigne par $F_{1}$ la fonction définie sur $[0 ; 1]$ par : $F_{1}(x) = (x-1) e^{x}.$\n\n$F'_1(x)=1\\times e^{x} + (x-1)\\times e^{x} = xe^{x}$\n\nDonc $F_{1}$ est une primitive de la fonction $f_{1}$.\n\n \n• $I_{1} = \\int_{0}^{1} x e^{x} \\d x = \\left [ F_1(x)\\strut\\right ]_{0}^{1}= F_1(1)-F_1(0) = 0- \\left (-1e^{0}\\right )=1$\n \n end{enumerate}\n \n\n• \n$I_{n+1}=\\int_{0}^{1} x^{n+1}e^{x}\\d x$\n\nOn pose $u(x)=x^{n+1}$ et $v'(x)=e^{x}$; donc $u'(x)=(n+1)x^n$ et $v(x)=e^{x}$.\n\nD'après la formule d'intégration par parties:\n\n$\\int_{0}^{1} u(x)v'(x) \\d x = \\left [ u(x)v(x)\\strut \\right ]_{0}^{1} - \\int_{0}^{1} u'(x)v(x)\\d x$\n\nOn en déduit que:\n\n$I_{n+1}=\\int_{0}^{1} x^{n+1}e^{x} \\d x = \\left [ x^{n+1}e^{x}\\strut \\right ]_{0}^{1} - \\int_{0}^{1} (n+1)x^n e^{x}\\d x\n= (e - 0) - (n+1) \\int_{0}^{1} x^n e^{x} \\d x\n\n\\phantom{I_{n+1}}\n= e -(n+1) I_{n}$\n\n• Pour $n=1$: $I_{2} = e - 2I_1= e-2$.\n\n• On considère la fonction \\texttt{mystere} écrite dans le langage Python :\n\n \\texttt{\n\n def mystere(n):\n\n a = 1\n\n L = [a]\n\n for i in range(1,n):\n\n a = e - (i + 1)*a\n\n L.append(a)\n\n return L\n\n end{tabular}}\n\nend{center}\n\nL'appel \\texttt{ mystere(5)} va donner la liste $\\left [I_1 ; I_2 ; I_3 ; I_4 ; I_5\\strut\\right ]$ ($I_1$ est mise au départ dans L et la boucle tournant de 1 à 4 va donner les quatre autres intégrales)\n\nend{enumerate}\n\n\\subsection*{Partie II}\n\n \n• Sur le graphique ci-dessous, on a représenté les courbes $\\mathcal{C}_{1}, \\mathcal{C}_{2}, \\mathcal{C}_{3}, \\mathcal{C}_{10}, \\mathcal{C}_{20}$ et $\\mathcal{C}_{30}$.\n\n\\psset{xunit=10cm,yunit=2cm,comma,algebraic}\n\\def\\xmin{-0.1} \\def\\xmax{1.1} \\def\\ymin{-0.5} \\def\\ymax{3}\n [Figure] \nend{center}\n \n \n\n \n• \nSur $\\left [0 ; 1\\strut\\right]$, $x^ne^{x}\\geqslant 0$ donc l'intégrale $I_n$ représente l'aire de la portion de plan comprise entre la courbe $\\mathcal{C}_n$, l'axe des abscisses, et les droites d'équations $x = 0$ et $x=1$.\n \n• D'après l'allure des courbes tracées, on peut conjecturer que la suite $\\left(I_{n}\\right)$ tend vers 0.\n end{enumerate}\n \n\n• \n\n• $x^ne^{x} \\geqslant 0$ sur $\\left [0 ; 1\\strut\\right ]$, donc $\\int_{0}^{1}x^ne^{x}\\d x \\geqslant0$ donc $I_n\\geqslant 0$.\n\n• La fonction exponentielle est"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex3",
    "title": "Métropole 2024 (Juin) — Exercice 3",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex3-u1",
        "exerciseId": "generic-2024-metropole-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "}\n\nDans un examen, une épreuve notée sur dix points est constituée de deux exercices : le premier est noté sur deux points, le deuxième sur huit points.\n\n\\subsection*{Partie I}\n\nLe premier exercice est constitué de deux questions Q1 et Q2.\n\nChaque question est notée sur un point. Une réponse correcte rapporte un point; une réponse incorrecte, incomplète ou une absence de réponse rapporte zéro point.\n\nOn considère que :\n\n• Un candidat pris au hasard a une probabilité 0,8 de répondre correctement à la question Q1.\n\n• Si le candidat répond correctement à Q1, il a une probabilité 0,6 de répondre correctement à Q2; s'il ne répond pas correctement à Q1, il a une probabilité 0,1 de répondre correctement à Q2.\nend{itemize}\n\nOn prend un candidat au hasard et on note :\n\n \n\n \n• $A$ l'évènement : « {}le candidat répond correctement à la question Q1 » ;\n \n• $B$ l'évènement : « {}le candidat répond correctement à la question Q2 ».\n end{itemize}\n\nOn note $\\overline{A}$ et $\\overline{B}$ les évènements contraires de $A$ et de $B$.\n\n \n\n \n• Recopier et compléter les pointillés de l'arbre pondéré ci-dessous.\n\n [Figure] \nend{center}\n\n \n• Calculer la probabilité que le candidat réponde correctement aux deux questions Q1 et Q2.\n \n• Calculer la probabilité que le candidat réponde correctement à la question Q2.\n end{enumerate}\n\nOn note :\n\n \n• $X_{1}$ la variable aléatoire qui, à un candidat, associe sa note à la question Q1 ;\n \n• $X_{2}$ la variable aléatoire qui, à un candidat, associe sa note à la question Q2 ;\n \n• $X$ la variable aléatoire qui, à un candidat, associe sa note à l'exercice, c'est-à-dire $X = X_{1} + X_{2}$.\nend{itemize}\n\n\\setcounter{enumi}{3}\n\n• Déterminer l'espérance de $X_{1}$ et de $X_{2}$. En déduire l'espérance de $X$. Donner une interprétation de l'espérance de $X$ dans le contexte de l'exercice.\n\n• On souhaite déterminer la variance de $X$.\n\n \n\n \n• Déterminer $P(X = 0)$ et $P(X = 2)$. En déduire $P(X = 1)$.\n\n \n• Montrer que la variance de $X$ vaut 0,57.\n\n \n• A-t-on $V(X) = V\\left(X_{1}\\right) + V\\left(X_{2}\\right)$ ? Est-ce surprenant?\n end{enumerate}\nend{enumerate}\n\n\\subsection*{Partie II}\n\nLe deuxième exercice est constitué de huit questions indépendantes.\n\nChaque question est notée sur un point. Une réponse correcte rapporte un point ; une réponse incorrecte et une absence de réponse rapporte zéro point.\n\nLes huit questions sont de même difficulté : pour",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\nDans un examen, une épreuve notée sur dix points est constituée de deux exercices : le premier est noté sur deux points, le deuxième sur huit points.\n\n\\subsection*{Partie I}\n\nLe premier exercice est constitué de deux questions Q1 et Q2.\n\nChaque question est notée sur un point. Une réponse correcte rapporte un point; une réponse incorrecte, incomplète ou une absence de réponse rapporte zéro point.\n\n• Un candidat pris au hasard a une probabilité $0,8$ de répondre correctement à la question Q1.\n\n• Si le candidat répond correctement à Q1, il a une probabilité $0,6$ de répondre correctement à Q2; s'il ne répond pas correctement à Q1, il a une probabilité $0,1$ de répondre correctement à Q2.\nend{list}\n\nOn prend un candidat au hasard et on note :\n\n \n• $A$ l'évènement : « {}le candidat répond correctement à la question Q1 » ;\n \n• $B$ l'évènement : « {}le candidat répond correctement à la question Q2 ».\n end{list}\n\nOn note $\\overline{A}$ et $\\overline{B}$ les évènements contraires de $A$ et de $B$.\n\n \n\n \n• On complète l'arbre pondéré ci-dessous.\n\n{\n\n\\psset{levelsep=3cm,nodesepB=4pt, treesep=1cm}\n\\pstree[treemode=R,nodesepA=0pt]\n{\\TR{}}\n{\n\\pstree[nodesepA=4pt]{\\TR{$A$}\\naput{\\blue $0,8$}}\n{\n \\TR{$B$}\\naput{\\blue $0,6$}\n \\TR{$\\overline{B}$}\\nbput{\\blue $0,4$}\n }\n\\pstree[nodesepA=4pt]{\\TR{$\\overline{A}$}\\nbput{\\blue $0,2$}}\n {\n \\TR{$B$}\\naput{\\blue $0,1$}\n \\TR{$\\overline{B}$}\\nbput{\\blue $0,9$}\n }\n}\n}\n\nend{center}\n \n• La probabilité que le candidat réponde correctement aux deux questions Q1 et Q2 est: $P(A\\cap B) = P(A)\\times P_{A}(B)= 0,8\\times 0,6 = 0,48$\n \n• La probabilité que le candidat réponde correctement à la question Q2 est $p(B)$. D'après la formule des probabilités totales:\n\n$P(B) = P(A\\cap B) + P \\left (\\overline{A}\\cap B\\right )=0,48+0,2\\times 0,1=0,5$ \n\n end{enumerate}\n\n \n• $X_{1}$ la variable aléatoire qui, à un candidat, associe sa note à la question Q1 ;\n \n• $X_{2}$ la variable aléatoire qui, à un candidat, associe sa note à la question Q2 ;\n \n• $X$ la variable aléatoire qui, à un candidat, associe sa note à l'exercice, c'est-à-dire $X = X_{1} + X_{2}$.\nend{list}\n\n\\setcounter{enumi}{3}\n\n• La loi de probabilité de $X_1$ est:\\hspace{2cm}\n$\n\n \nx_i & 0 & 1\n\n \nP(X_1=x_i) & 0,2 & 0,8\n\n \nend{array}$\n\nDonc $E(X_1)= 0\\times 0,2 + 1\\times 0,8=0,8$.\n\nLa loi de probabilité de $X_2$ est:\\hspace{2cm}\n$\n\n \nx_i & 0 & 1\n\n \nP(X_2=x_i) & 0,5 & 0,5\n\n \nend{array}$\n\nDonc $E(X_2)= 0\\times 0,5 + 1\\times 0,5 =0,5$.\n\n$E(X)=E(X_1+X_2)=E(X_1)+E(X_2)$ d'après la linéarité de l'espérance mathématique.\nDonc $E(X)=0,8+0,5=1,3$. Un élève obtient, en moyenne, la note de $1,3$ à l"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex4",
    "title": "Métropole 2024 (Juin) — Exercice 4",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex4-u1",
        "exerciseId": "generic-2024-metropole-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "}\n\nemph{Cet exercice est un questionnaire à choix multiples.\n\nPour chaque question, une seule des quatre propositions est exacte. Indiquer sur la copie le numéro de la question et la lettre de la proposition choisie.\n\nAucune justification n'est demandée.\n\nPour chaque question, une réponse exacte rapporte un point. Une réponse fausse, une réponse multiple ou l'absence de réponse ne rapporte ni n'enlève de point.\n\nLes questions sont indépendantes.}\n\nOn considère le prisme droit ABFEDCGH tel que $\\mathrm{AB} = \\mathrm{AD}$.\n\nSa base ABFE est un trapèze rectangle en A, vérifiant $\\vec{\\mathrm{BF}} = \\frac{1}{2} \\vec{\\mathrm{AE}}$.\n\nOn note I le milieu du segment [EF].\n\nOn note J le milieu du segment [AE].\n\nOn associe à ce prisme le repère orthonormé $\\left(\\text{A} ; \\vec{\\imath}, \\vec{\\jmath}, \\vec{k}\\right)$ tel que :\n\n$\\vec{\\imath} = \\vec{\\mathrm{AB}} ; \\vec{\\jmath} = \\vec{\\mathrm{AD}} ; \\vec{k} = \\vec{\\mathrm{AJ}}$\n\n [Figure] \nend{center}\n\n• On donne les coordonnées de quatre vecteurs dans la base $\\left(\\vec{\\imath}, \\vec{\\jmath}, \\vec{k}\\right)$. Lequel est un vecteur normal au plan (ABG)?\n\n \np{5mm}@{}X}}\n a.&$\\vec{n} \\begin{pmatrix}1 \n 1 \n 1end{pmatrix}$&\n b.&$\\vec{n} \\begin{pmatrix}-1 \n 1 \n 1end{pmatrix}$&\n c.&$\\vec{n} \\begin{pmatrix}0 \n -1 \n 1end{pmatrix}$&\n d.&$\\vec{n} \\begin{pmatrix}0 \n 0 \n 1end{pmatrix}$\n\n end{tabularx}\n\n \n• Parmi les droites suivantes, laquelle est parallèle à la droite (IJ) ?\n\n \np{5mm}@{}X}}\n a.&(DG)&\n b.&(BD)&\n c.&(AG)&\n d.&(FG)\n\n end{tabularx}\n\n \n• Quels vecteurs forment une base de l'espace ?\n\n \np{5mm}@{}X}}\n a.& $\\left(\\vec{\\mathrm{AB}} ; \\vec{\\mathrm{CG}}\\right)$&\n b.& $\\left(\\vec{\\mathrm{AB}} ; \\vec{\\mathrm{AC}} ; \\vec{\\mathrm{AD}}\\right)$ &\n c.& $\\left(\\vec{\\mathrm{DA}} ; \\vec{\\mathrm{DC}} ; \\vec{\\mathrm{DG}}\\right)$&\n d.& $\\left(\\vec{\\mathrm{CA}} ; \\vec{\\mathrm{CG}} ; \\vec{\\mathrm{CE}}\\right)$\n\n end{tabularx}\n\n \n• Une décomposition du vecteur $\\vec{\\mathrm{AG}}$ comme somme de plusieurs vecteurs **deux à deux orthogonaux** est :\n\n \np{5mm}@{}X}}\n a.& $\\vec{\\mathrm{AG}} = \\vec{\\mathrm{AB}} + \\vec{\\mathrm{HG}}$ &\n b.& $\\vec{\\mathrm{AG}} = \\vec{\\mathrm{AB}} + \\vec{\\mathrm{AD}} + \\vec{\\mathrm{AJ}}$\n\n c.& $\\vec{\\mathrm{AG}} = \\vec{\\mathrm{AB}} + \\vec{\\mathrm{BJ}} + \\vec{\\mathrm{JG}}$&\n d.& $\\vec{\\mathrm{AG}} = \\vec{\\mathrm{AD}} + \\vec{\\mathrm{DH}} + \\vec{\\mathrm{HG}}$\n\n end{tabularx}\n\n \n• Le volume du prisme droit ABFEDCGH, est é",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\n \n\nOn considère le prisme droit ABFEDCGH tel que $\\mathrm{AB} = \\mathrm{AD}$.\n\nSa base ABFE est un trapèze rectangle en A, vérifiant $\\vec{\\mathrm{BF}} = \\frac{1}{2} \\vec{\\mathrm{AE}}$.\n\nOn note I le milieu du segment [EF].\n\nOn note J le milieu du segment [AE].\n\nOn associe à ce prisme le repère orthonormé $\\left(\\text{A} ; \\vec{\\imath\\vphantom{k}}, \\vec{\\jmath\\vphantom{k}}, \\vec{k}\\right)$ tel que :\n\n$\\vec{\\imath} = \\vec{\\mathrm{AB}} ; \\vec{\\jmath} = \\vec{\\mathrm{AD}} ; \\vec{k} = \\vec{\\mathrm{AJ}}$\n\n\\null\n\n\\scalebox{0.7}{\n\\psset{unit=1cm,radius=2pt}\n\\def\\xmin{-1} \\def\\xmax{8} \\def\\ymin{-1} \\def\\ymax{10.5}\n [Figure] \n}\nend{multicols}\n\n• On donne les coordonnées de quatre vecteurs dans la base $\\left(\\vec{\\imath\\vphantom{k}}, \\vec{\\jmath\\vphantom{k}}, \\vec{k}\\right)$. \n\nLequel est un vecteur normal au plan (ABG)?\n\n \np{5mm}@{}X}}\n a.&$\\vec{n} \\begin{pmatrix}1 \n 1 \n 1end{pmatrix}$&\n b.&$\\vec{n} \\begin{pmatrix}-1 \n 1 \n 1end{pmatrix}$&\n c.&$\\vec{n} \\begin{pmatrix}0 \n -1 \n 1end{pmatrix}$&\n d.&$\\vec{n} \\begin{pmatrix}0 \n 0 \n 1end{pmatrix}$\n\n end{tabularx}\n\nLe plan (ABG) a pour vecteurs directeurs $\\vec{AB}$ et $\\vec{BG}$.\n\n$\\vec{AB}$ a pour coordonnées $\\begin{pmatrix}1 \n 0 \n 0end{pmatrix}$ et\n\n$\\vec{BG} = \\vec{BC}+\\vec{CG} = \\vec{AD}+\\vec{AJ}$ donc $\\vec{BG}$ a pour coordonnées $ \\begin{pmatrix} 0 \n 1 \n 1 end{pmatrix}$.\n\nOn cherche donc, parmi les trois vecteurs proposés, celui qui est orthogonal à la fois à $\\vec{AB}$ et à $\\vec{BG}$.\nPour $\\vec{n} \\begin{pmatrix}0 \n -1 \n 1end{pmatrix}$, on a:\n\n$\\vec{n}\\cdot\\vec{AB}= 0\\times 1+(-1)\\times 0+1\\times 0=0$ donc $\\vec{n}\\perp \\vec{AB}$;\n\n$\\vec{n}\\cdot\\vec{BG}= 0\\times 0+(-1)\\times 1+1\\times 1=0$ donc $\\vec{n}\\perp \\vec{BG}$\n\n**Réponse c.**\n\n \n• Parmi les droites suivantes, laquelle est parallèle à la droite (IJ) ?\n\n \np{5mm}@{}X}}\n a.&(DG)&\n b.&(BD)&\n c.&(AG)&\n d.&(FG)\n\n end{tabularx}\n\nLa droite (IJ) est parallèle à la droite (AF) (droite des milieux dans le triangle AEF).\n\nLes vecteurs $\\vec{AF}$ et $\\vec{DG}$ sont égaux donc les droites (AF) et (DG) sont parallèles.\n\nOn en déduit que les droites (IJ) et (DG) sont parallèles.\n\n**Réponse a.**\n\n \n• Quels vecteurs forment une base de l'espace ?\n\n \np{5mm}@{}X}}\n a.& $\\left(\\vec{\\mathrm{AB}} ; \\vec{\\mathrm{CG}}\\right)$&\n b.& $\\left(\\vec{\\mathrm{AB}} ; \\vec{\\mathrm{AC}} ; \\vec{\\mathrm{AD}}\\right)$ &\n c.& $\\left(\\vec{\\mathrm{DA}} ; \\vec{\\mathrm{DC}} ; \\vec{\\mathrm{DG}}\\right)$&\n d.& $\\left(\\vec{\\mathrm{CA}} ; \\vec{\\mathrm{CG}} ; \\vec{\\mathrm{CE}}\\right)$\n\n end{tabularx}\n\nIl faut trouver trois vecteurs non coplanaires.\n\nOn peut éliminer la proposition **a** car il n'y a"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex5",
    "title": "Métropole 2024 (Juin) — Exercice 5",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 5 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex5-u1",
        "exerciseId": "generic-2024-metropole-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "}\n\nemph{Cet exercice est un questionnaire à choix multiples.\n\nPour chaque question, une seule des quatre propositions est exacte. Indiquer sur la copie le numéro de la question et la lettre de la proposition choisie.\n\nAucune justification n'est demandée.\n\nPour chaque question, une réponse exacte rapporte un point. Une réponse fausse, une réponse multiple ou l'absence de réponse ne rapporte ni n'enlève de point.\n\nLes questions sont indépendantes.}\n\n \n• Sur l'intervalle $[0 ; 2 \\pi]$, l'équation \n\\[\\sin (x) = 0,1\\]\nadmet :\n\n \np{5mm}@{}X}}\n a.& zéro solution&\n b.& une solution\n\n c.& deux solutions&\n d.& quatre solutions\n\n end{tabularx}\n\n \n• On considère la fonction $f$ définie sur l'intervalle $[0 ; \\pi]$ par \n \\[f(x) = x + \\sin (x).\\]\nOn admet que $f$ est deux fois dérivable.\n\n \np{5mm}@{}X}}\n a.& La fonction $f$ est convexe sur l'intervalle $[0 ; \\pi]$\n\n b.& La fonction $f$ est concave sur l'intervalle $[0 ; \\pi]$\n\n c.& La fonction $f$ admet sur l'intervalle $[0 ; \\pi]$ un unique point d'inflexion\n\n d.& La fonction $f$ admet sur l'intervalle $[0 ; \\pi]$ exactement deux points d'inflexion\n\n end{tabularx}\n\n \n• Une urne contient cinquante boules numérotées de 1 à 50. On tire successivement trois boules dans cette urne, **sans remise**. On appelle « {} tirage » la liste non ordonnée des numéros des trois boules tirées.\n \nQuel est le nombre de tirages possibles, **sans tenir compte de l'ordre des numéros**?\n\n \np{5mm}@{}X}}\n a.& $50^{3}$&\n b.& $1 \\times 2 \\times 3$&\n c.& $50 \\times 49 \\times 48$&\n d.& $\\frac{50 \\times 49 \\times 48}{1 \\times 2 \\times 3}$\n\n end{tabularx}\n\n \n• On effectue dix lancers d'une pièce de monnaie. Le résultat d'un lancer est « {}pile » ou « {}face ». On note la liste ordonnée des dix résultats.\n\nQuel est le nombre de listes ordonnées possibles?\n\n \np{5mm}@{}X}}\n a.& $2 \\times 10$&\n b.& $2^{10}$\n\n c.& $1 \\times 2 \\times 3 \\times \\cdots \\times 10$&\n d.& $\\frac{1 \\times 2 \\times 3 \\times \\cdots \\times 10}{1 \\times 2}$\n\n end{tabularx}\n\n \n• On effectue $n$ lancers d'une pièce de monnaie équilibrée. Le résultat d'un lancer est « {}pile » ou « {}face ». On considère la liste ordonnée des $n$ résultats.\n\nQuelle est la probabilité d'obtenir au plus deux fois « {} pile » dans cette liste ?\n\n \np{5mm}@{}X}}\n a.& $\\frac{n(n-1)}{2}$&\n b.& $\\frac{n(n-1)}{2} \\times\\left(\\frac{1}{2}\\right)^{n}$\n\n c.& $1 + n + \\frac{n(n-1)}{2}$&\n d.& $\\left(1 + n + \\frac{n(n-1)",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\n \n• Sur l'intervalle $\\left [0 ; 2 \\pi\\strut \\right ]$, l'équation $\\sin (x) = 0,1$ admet :\n\n \np{5mm}@{}X}}\n a.& zéro solution&\n b.& une solution\n\n c.& deux solutions&\n d.& quatre solutions\n\n end{tabularx}\n\nOn peut par exemple dire que la courbe représentant la fonction sinus et la droite d'équation $y=0,1$ ont deux points d'intersection sur l'intervalle $\\left [ 0 ; 2\\pi\\strut \\right ]$.\n\n\\psset{xunit=1cm,yunit=1cm}\n [Figure] \nend{center}\n\n**Réponse c.**\n\n \n• On considère la fonction $f$ définie sur l'intervalle $\\left [0 ; \\pi\\strut\\right ]$ par $f(x) = x + \\sin (x).$\n\n \np{5mm}@{}X}}\n a.& La fonction $f$ est convexe sur l'intervalle $[0 ; \\pi]$\n\n b.& La fonction $f$ est concave sur l'intervalle $[0 ; \\pi]$\n\n c.& La fonction $f$ admet sur l'intervalle $[0 ; \\pi]$ un unique point d'inflexion\n\n d.& La fonction $f$ admet sur l'intervalle $[0 ; \\pi]$ exactement deux points d'inflexion\n\n end{tabularx}\n\n$f'(x)=1+\\cos(x)$ et $f''(x)=-\\sin(x)\\leqslant 0$ sur $\\left [0 ; \\pi\\strut\\right ]$, donc la fonction $f$ est concave sur cet intervalle.\n\n**Réponse b.**\n\n \n• Une urne contient cinquante boules numérotées de 1 à 50. On tire successivement trois boules dans cette urne, **sans remise**. On appelle « {} tirage » la liste non ordonnée des numéros des trois boules tirées.\nQuel est le nombre de tirages possibles, **sans tenir compte de l'ordre des numéros**?\n\n \np{5mm}@{}X}}\n a.& $50^{3}$&\n b.& $1 \\times 2 \\times 3$&\n c.& $50 \\times 49 \\times 48$&\n d.& $\\frac{50 \\times 49 \\times 48}{1 \\times 2 \\times 3}$\n\n end{tabularx}\n\n$\\binom{50}{3}=\\frac{50\\times 49 \\times 48}{1 \\times 2 \\times 3}$\n\n**Réponse d.**\n\n \n• On effectue dix lancers d'une pièce de monnaie. Le résultat d'un lancer est « {}pile » ou « {}face ». On note la liste ordonnée des dix résultats.\n\nQuel est le nombre de listes ordonnées possibles?\n\n \np{5mm}@{}X}}\n a.& $2 \\times 10$&\n b.& $2^{10}$\n\n c.& $1 \\times 2 \\times 3 \\times \\cdots \\times 10$&\n d.& $\\frac{1 \\times 2 \\times 3 \\times \\cdots \\times 10}{1 \\times 2}$\n\n end{tabularx}\n\nIl y a 2 résultats possibles si on effectue 1 lancer, $2^2$ résultats possibles si on effectue 2 lancers, etc., $2^{10}$ résultats possibles si on effectue 10 lancers.\n\n**Réponse b.**\n\n \n• On effectue $n$ lancers d'une pièce de monnaie équilibrée. Le résultat d'un lancer est « {}pile » ou « {}face ». On considère la liste ordonnée des $n$ résultats.\n\nQuelle est la probabilité d'obtenir au plus deux fois « {} pile » dans cette liste ?\n\n \np{5mm}@{}X}}\n a.& $\\frac{n(n-1)}{2}$&\n b.& $\\frac{n(n-1)}{2} \\times\\left(\\frac{1}{2}\\right)^{n}$\n\n c.& $1 + n + \\frac{n(n-1)}{2}$&\n d.& $\\left(1 +"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex6",
    "title": "Métropole 2024 (Juin) — Exercice 6",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 6,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 6 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex6-u1",
        "exerciseId": "generic-2024-metropole-juin-ex6",
        "orderIndex": 0,
        "label": "Exercice 6 complet",
        "prompt": "}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.\n\nChaque réponse doit être justifiée.\n\nUne réponse non justifiée ne rapporte aucun point.}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par :\n\\[\\left\\{\n\nu_{0} &=& 1\n\nu_{n + 1} &=& \\frac{u_{n}}{1 + 2 u_{n}} \\text{ pour tout entier naturel } n \n end{array}\\right.\\]\n\n• **Affirmation 1 :** « {} $u_{4} = \\frac{1}{9}$. »\n\n• **Affirmation 2 :** « {}Pour tout entier naturel $n, u_{n} = \\frac{1}{2 n + 1}$. »\n\n• **Affirmation 3 :** « {}La suite numérique $\\left(u_{n}\\right)$ est minorée par $10^{-10}$. »\nend{itemize}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_rec_type1",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par :\n\\[\\left\\{\n l}\nu_{n + 1} & \\frac{u_{n}}{1 + 2 u_{n}} \\text{ pour tout entier naturel } n \n\n u_{0} & 1\nend{array}\\right.\\]\n\n• **Affirmation 1 :** « {} $u_{4} = \\frac{1}{9}$. »\n\n$u_0=1$; \n$u_1=\\frac{u_0}{1+2u_0} = \\frac{1}{1+2\\times 1}=\\frac{1}{3}$;\n$u_2=\\frac{u_1}{1+2u_1} = \\frac{\\frac{1}{3}}{1+2\\times \\frac{1}{3}}\n= \\frac{\\frac{1}{3}}{\\frac{5}{3}} = \\frac{1}{5}$;\n\n$u_3=\\frac{u_2}{1+2u_2} = \\frac{\\frac{1}{5}}{1+2\\times \\frac{1}{5}}\n= \\frac{\\frac{1}{5}}{\\frac{7}{5}} = \\frac{1}{7}$;\n$u_4=\\frac{u_3}{1+2u_3} = \\frac{\\frac{1}{7}}{1+2\\times \\frac{1}{7}}\n= \\frac{\\frac{1}{7}}{\\frac{9}{7}} = \\frac{1}{9}$\n\n**Affirmation 1 vraie**\n\n• **Affirmation 2 :** « {}Pour tout entier naturel $n$, $u_{n} = \\frac{1}{2 n + 1}$. »\n\nD'après la question précédente, la propriété « $u_{n} = \\frac{1}{2 n + 1}$ » est vérifiée pour $n$ entre 0 et 4. On va démontrer par récurrence qu'elle est vraie pour tout $n$.\n\n• **Initialisation**\n\nPour $n=0$, on a: $u_0=1$ et $\\frac{1}{2\\times 0 +1}=1$; donc la propriété est vérifiée.\n\n• On suppose la propriété vraie à un rang $n\\geqslant 0$, c'est-à-dire que $u_n=\\frac{1}{2n+1}$. C'est l'hypothèse de récurrence.\n\n$u_{n+1}= \\frac{u_n}{1+2u_n}\n= \\frac{\\frac{1}{2n+1}}{1+2\\frac{1}{2n+1}}\n= \\frac{\\frac{1}{2n+1}}{\\frac{2n+1+2}{2n+1}}\n= \\frac{1}{2n+1}\\times \\frac{2n+1}{2n+3}\n=\\frac{1}{2(n+1)+1}$\n\nDonc la propriété est vraie au rang $n+1$.\n\n• **Conclusion**\n\nLa propriété est vraie au rang $0$, et elle est héréditaire pour tout $n\\geqslant 0$, donc, d'après le principe de récurrence, elle est vraie pour tout $n$.\nend{list}\n\n**Affirmation 2 vraie**\n\n• **Affirmation 3 :** « {}La suite numérique $\\left(u_{n}\\right)$ est minorée par $10^{-10}$. »\n\n$\\lim_{n\\to +\\infty} 2n+1=+\\infty$ donc $\\lim_{n\\to +\\infty} \\frac{1}{2n+1}=0$ et donc $\\lim_{n\\to +\\infty} u_n=0$.\n\nSi la suite $(u_n)$ est minorée par $10^{-10}$ qui est un nombre strictement positif, elle ne peut pas avoir pour limite le nombre 0.\n\n**Affirmation 3 fausse**\n\nend{list}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex7",
    "title": "Métropole 2024 (Juin) — Exercice 7",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 7,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 7 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex7-u1",
        "exerciseId": "generic-2024-metropole-juin-ex7",
        "orderIndex": 0,
        "label": "Exercice 7 complet",
        "prompt": "}\n\nOn considère les fonctions $f_{k}$ définies sur $\\mathbb{R}$ par \n\\[f_{k}(x) = x + k e^{-x},\\]\n où $k$ est un réel strictement positif.\n\n \n\n \n• On s'intéresse dans cette question au cas $k = 0,5$, donc à la fonction $f_{0,5}$ définie sur $\\mathbb{R}$ par :\n\\[f_{0,5}(x) = x + 0,5 e^{-x}.\\]\n\n \n\n \n• Montrer que la dérivée de $f_{0,5}$, notée $f'{ }_{0,5}$ vérifie $f'{ }_{0,5}(x) = 1-0,5 e^{-x}$.\n\n \n• Montrer que la fonction $f_{0,5}$ admet un minimum en $\\ln (0,5)$.\n end{enumerate}\nend{enumerate}\n\n Soit $k$ un réel strictement positif. On donne le tableau de variations de la fonction $f_{k}$.\n \n\n \n\n \n [Figure] \n \n\n \n\n \\setcounter{enumi}{1}\n \n• Montrer que pour tout réel positif $k, f_{k}(\\ln k) = \\ln k + 1$.\n end{enumerate}\n\nOn note $\\mathcal{C}_{k}$ la courbe représentative de la fonction $f_{k}$ dans un plan muni d'un repère orthonormé.\n\nOn note $\\mathrm{A}_{k}$ le point de la courbe $\\mathcal{C}_{k}$ d'abscisse $\\ln k$.\n\nOn a représenté ci-dessous quelques courbes $\\mathcal{C}_{k}$ pour différentes valeurs de $k$.\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n \\setcounter{enumi}{2}\n \n• Indiquer si l'affirmation suivante est vraie ou fausse. Justifier la réponse. Une réponse non justifiée ne rapporte aucun point.\n\n \n\n \n• **Affirmation :** « {}Pour tout réel $k$ strictement positif, les points $A_{0,5}, A_{1}$ et $A_{k}$ sont alignés. »\n end{itemize}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\nOn considère les fonctions $f_{k}$ définies sur $\\mathbb{R}$ par \n$f_{k}(x) = x + k e^{-x},$\n où $k$ est un réel strictement positif.\n\n \n\n \n• On s'intéresse dans cette question au cas $k = 0,5$, donc à la fonction $f_{0,5}$ définie sur $\\mathbb{R}$ par : $f_{0,5}(x) = x + 0,5 e^{-x}.$\n\n \n\n \n• \n$f'_{0,5}(x)=1+0,5\\times(-1)e^{-x}=1-0,5e^{-x}$ \n \n \n• \n$f'_{0,5}(x) >0\n\\iff\n1-0,5e^{-x} >0\n\\iff\n1>0,5e^{-x}\n\\iff\n\\frac{1}{0,5}>e^{-x}\n\n\\phantom{f'_{0,5}(x) >0}\n\\iff\n2>e^{-x}\n\\iff\n\\ln(2)>-x\n\\iff\n-\\ln(2)<x\n\\iff\nx>\\ln\\left (\\frac{1}{2}\\right )\n\n\\phantom{f'_{0,5}(x) >0}\n\\iff\nx>\\ln(0,5)$\n\nDe même: $f'_{0,5}(x)=0 \\iff x=\\ln(0,5)$, et $f'_{0,5}(x)<0 \\iff x<\\ln(0,5)$.\n\nOn en déduit que la fonction $f_{0,5}$ admet un minimum en $\\ln(0,5)$.\n end{enumerate}\nend{enumerate}\n\nSoit $k$ un réel strictement positif. On donne le tableau de variations de la fonction $f_{k}$.\n\n{\\renewcommand{\\arraystretch}{1.3}\n\\psset{nodesep=3pt,arrowsize=2pt 3} \n\\defesp{\\hspace*{1.5cm}}\n\\def\\hauteur{0pt}\n$\n c|}\n \n \\text{Valeurs de } x & -\\infty & esp & \\ln(k) & esp & +\\infty \n\n \n & \\mathbb{R}node{max1}{+\\infty} & & & & \\mathbb{R}node{max2}{+\\infty} \n\n\\text{Variations de } f_k & & & & & \\rule{0pt}{\\hauteur} \n\n & & & \\mathbb{R}node{min}{f_k(\\ln k)} & & \\rule{0pt}{\\hauteur}\n\\ncline{->}{max1}{min} \\ncline{->}{min}{max2}\n\n \nend{array}$\n\\renewcommand{\\arraystretch}{1}}\nend{center}\n\n \n\n \\setcounter{enumi}{1}\n \n• \n$f_k(\\ln k) = \\ln(k)+ ke^{-\\ln(k)} = \\ln(k) + \\frac{k}{e^{\\ln(k)}} = \\ln(k) + \\frac{k}{k} = \\ln(k) + 1$\n\n end{enumerate}\n\nOn note $\\mathcal{C}_{k}$ la courbe représentative de la fonction $f_{k}$ dans un plan muni d'un repère orthonormé.\n\nOn note $\\mathrm{A}_{k}$ le point de la courbe $\\mathcal{C}_{k}$ d'abscisse $\\ln k$.\n\nOn a représenté ci-dessous quelques courbes $\\mathcal{C}_{k}$ pour différentes valeurs de $k$.\n\n\\psset{unit=1cm,algebraic}\n\\def\\xmin{-4.2} \\def\\xmax{9} \\def\\ymin{-1} \\def\\ymax{9}\n [Figure] \nend{center}\n\n \\setcounter{enumi}{2}\n \n• \nLe point A$_k$ a pour coordonnées $(\\ln(k) ; f_k(\\ln(k)))$ soit $(\\ln(k) ; \\ln(k)+1)$. Donc tous les points A$_k$ sont situés sur la droite d'équation $y=x+1$.\n\nL'affirmation : « {}Pour tout réel $k$ strictement positif, les points A$_{0,5}$, A$_{1}$ et A$_{k}$ sont alignés. » est donc vraie.\n\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-juin-ex8",
    "title": "Métropole 2024 (Juin) — Exercice 8",
    "year": 2024,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 8,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 8 officiel de la session Juin 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-juin-ex8-u1",
        "exerciseId": "generic-2024-metropole-juin-ex8",
        "orderIndex": 0,
        "label": "Exercice 8 complet",
        "prompt": "}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.\n\nChaque réponse doit être justifiée.\n\nUne réponse non justifiée ne rapporte aucun point.}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par \n\\[\\left\\{\n\nu_{0} &= &0 \\text{et}\n\nu_{n + 1} &=& 3 u_{n} + 1 \\text{pour tout entier naturel } n.\nend{array}\\right.\\]\n\n \n• On considère la fonction \\texttt{calcul} écrite dans le langage Python qui renvoie la valeur de $u_{n}$.\n\n\\renewcommand\\arraystretch{1}\n\\texttt{\n\ndef calcul(n):\n\n u = 0\n\n for i in range(n):\n\n u = 3 * u + 1\n\n return u\n\nend{tabular}}\nend{center}\n\nOn considère par ailleurs la fonction \\texttt{liste} écrite dans le langage Python :\n\n\\renewcommand\\arraystretch{1}\n\\texttt{\n \n\n def liste(n):\n\n l = [ ]\n\n for i in range(n):\n\n l.append( calcul(i) )\n\n return l\n\n end{tabular}}\nend{center}\n \\renewcommand\\arraystretch{1.4}\n\n **Affirmation 1 :** « {}l'appel \\texttt{liste(6)} renvoie la liste \\texttt{[0, 1, 4, 13, 42, 121]}. »\n\n \n• **Affirmation 2 :** « {} pour tout entier naturel $n, u_{n} = \\frac{1}{2} \\times 3^{n}-\\frac{1}{2}$. »\n\n \n• **Affirmation 3 :** « {} pour tout entier naturel $n$, $u_{n + 1}-u_{n}$ est une puissance de 3. »\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par $u_{0} = 0$ et $u_{n + 1} = 3 u_{n} + 1$ pour tout entier naturel $n$.\n\n \n• \n\\setlength{\\columnsep}{1cm} \n\\setlength{\\columnseprule}{0.5pt} \n\n \n On considère la fonction \\texttt{calcul} écrite dans le langage Python qui renvoie la valeur de $u_{n}$.\n \n\n\\renewcommand\\arraystretch{1}\n\\texttt{\n\ndef calcul(n):\n\n u = 0\n\n for i in range(n):\n\n u = 3 * u + 1\n\n return u\n\nend{tabular}}\nend{center}\n\nOn considère par ailleurs la fonction \\texttt{liste} écrite dans le langage Python :\n\n\\renewcommand\\arraystretch{1}\n\\texttt{\n \n\n def liste(n):\n\n l = []\n\n for i in range(n):\n\n l.append(calcul(i))\n\n return l\n\n end{tabular}}\nend{center}\n\nend{multicols}\n\n **Affirmation 1 :** « {}l'appel \\texttt{liste(6)} renvoie la liste \\texttt{[0, 1, 4, 13, 42, 121]}. »\n \n$u_0=0$, $u_1=3\\times u_0+1=1$, $u_2=3\\times u_1+1=4$, $u_3=3\\times u_2+1=13$ et\n\n $u_4=3\\times u_3+1=40\\neq 42$.\n\n **Affirmation 1 fausse**\n \n \n• **Affirmation 2 :** « {} pour tout entier naturel $n$, $u_{n} = \\frac{1}{2} \\times 3^{n}-\\frac{1}{2}$. »\n\nPour $n=0$, on a $u_0=0$ et $\\frac{1}{2} \\times 3^{0}-\\frac{1}{2} = \\frac{1}{2}-\\frac{1}{2}=0$.\n\nPour $n=1$, on a $u_1=1$ et $\\frac{1}{2} \\times 3^{1}-\\frac{1}{2} = \\frac{3}{2}-\\frac{1}{2}=1$.\n\nPour $n=2$, on a $u_2=4$ et $\\frac{1}{2} \\times 3^{2}-\\frac{1}{2} = \\frac{9}{2}-\\frac{1}{2}=4$.\n\nOn conjecture que la propriété « {} $u_{n} = \\frac{1}{2} \\times 3^{n}-\\frac{1}{2}$ » est vraie pour tout $n$, et on va démontrer cette conjecture en utilisant un raisonnement par récurrence.\n\n• **Initialisation**\n\nPour $n=0$, on a $u_0=0$ et $\\frac{1}{2} \\times 3^{0}-\\frac{1}{2} = \\frac{1}{2}-\\frac{1}{2}=0$; la propriété est vraie.\n\n• **Hérédité**\n\nOn suppose la propriété vraie au rang $n$, c'est-à-dire $u_{n} = \\frac{1}{2} \\times 3^{n}-\\frac{1}{2}$.\n\n$u_{n+1}=3u_n+1 = 3\\left (\\frac{1}{2} \\times 3^{n}-\\frac{1}{2}\\right )+1\n= \\frac{1}{2}\\times 3^{n+1} -\\frac{3}{2}+1\n= \\frac{1}{2}\\times 3^{n+1} -\\frac{1}{2}$\n\nLa propriété est donc vraie au rang $n+1$.\n\n• **Conclusion**\n\nLa propriété est vraie au rang $0$, et elle est héréditaire pour tout $n\\geqslant 0$, donc, d'après le principe de récurrence, elle est vraie pour tout $n$.\nend{list}\n\n **Affirmation 2 vraie**\n\n• **Affirmation 3 :** « {} pour tout entier naturel $n$, $u_{n + 1}-u_{n}$ est une puissance de 3. »\n\n$u_{n+1}-u_n = \\left (\\frac{1}{2}\\times 3^{n+1} -\\frac{1}{2}\\right ) - \\left ( \\frac{1}{2}\\times 3^{n} -\\frac{1}{2}\\right )\n= \\frac{1}{2}\\times 3^{n+1} -\\frac{1}{2} - \\frac{1}{2}\\times 3^{n} +\\frac{1}{2}\n\n\\phantom{u_{n+1}-u_n}\n= \\frac{1}{2}\\times 3^{n+1} - \\frac{1}{2}\\times 3^"
      },
      {
        "id": "generic-2024-metropole-juin-ex8-u-python",
        "exerciseId": "generic-2024-metropole-juin-ex8",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• On considère la fonction \\texttt{calcul} écrite dans le langage Python qui renvoie la valeur de $u_{n}$.\n\n\\renewcommand\\arraystretch{1}\n\\texttt{\n\ndef calcul(n):\n\n u = 0\n\n for i in range(n):\n\n u = 3 * u + 1\n\n return u",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "On considère la fonction \\texttt{calcul} écrite dans le langage Python qui renvoie la valeur de $u_{n}$.\n \n\n\\renewcommand\\arraystretch{1}\n\\texttt{\n\ndef calcul(n):\n\n u = 0\n\n for i in range(n):"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j2-ex1-v2",
    "title": "Métropole 2024 (J2) — Exercice 1",
    "year": 2024,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session J2 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j2-ex1-v2-u1",
        "exerciseId": "generic-2024-metropole-j2-ex1-v2",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nLa directrice d'une école souhaite réaliser une étude auprès des étudiants qui ont passé l'examen de fin d'étude, pour analyser la façon dont ils pensent avoir réussi cet examen.\n\nPour cette étude, on demande aux étudiants à l'issue de l'examen de répondre individuellement à la question : « Pensez-vous avoir réussi l'examen ? ».\n\nSeules les réponses « oui » ou « non » sont possibles, et on observe que $91,7 \\%$ des étudiants interrogés ont répondu « oui ».\n\nSuite à la publication des résultats à l'examen, on découvre que :\n\n \n• $65 \\%$ des étudiants ayant échoué ont répondu « non » ;\n \n• $98 \\%$ des étudiants ayant réussi ont répondu « oui ».\nend{itemize}\n\nOn interroge au hasard un étudiant qui a passé l'examen.\n\nOn note $R$ l'évènement « l'étudiant a réussi l'examen » et $Q$ l'évènement « l'étudiant a répondu « oui » à la question ».\n\nPour un évènement $A$ quelconque, on note $P(A)$ sa probabilité et $\\overline{A}$ son évènement contraire.\n\n**Dans tout l'exercice, les probabilités sont, si besoin, arrondies à \\boldmath$10^{-3}$\\unboldmath{} près.**\n\n \n• Préciser les valeurs des probabilités $P(Q)$ et $P_{\\overline{R}}\\left(\\overline{Q}\\right)$.\n\n \n• On note $x$ la probabilité que l'étudiant interrogé ait réussi l'examen.\n \n\n \n• Recopier et compléter l'arbre pondéré ci-dessous.\n\n \n\n [Figure] \n end{center}\n\n \n• Montrer que $x=0,9$.\n end{enumerate}\n\n \n• L'étudiant interrogé a répondu « oui » à la question.\n \nQuelle est la probabilité qu'il ait réussi l'examen?\n\n \n• La note obtenue par un étudiant interrogé au hasard est un nombre entier entre 0 et 20 . On suppose qu'elle est modélisée par une variable aléatoire $N$ qui suit la loi binomiale de paramètres $(20 ; 0,615)$.\n \n La directrice souhaite attribuer une récompense aux étudiants ayant\nobtenu les meilleurs résultats.\n\nÀ partir de quelle note doit-elle attribuer les récompenses pour que $65 \\%$ des étudiants soient récompensés?\n\n \n• On interroge au hasard dix étudiants.\n \nLes variables aléatoires $N_{1}, N_{2}, \\ldots, N_{10}$ modélisent la note sur 20 obtenue à l'examen par chacun d'entre eux. On admet que ces variables sont indépendantes et suivent la même loi binomiale de paramètres $(20 ; 0,615)$.\n\n Soit $S$ la variable définie par $S=N_{1}+N_{2}+\\cdots+N_{10}$.\n\n Calculer l'espérance $E(S)$ et la variance $V(S)$ de la variable aléatoire $S$.\n\n \n• On considère la variable aléatoire $M=\\fr",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nPuisque l'on interroge un étudiant au hasard, on est en situation d'équiprobabilité, et les proportions sont assimilables à des probabilités.\n\n \n• Comme 91,7 \\% des étudiants ont répondu oui, on a donc $P(Q) = 0,917$.\n\n Et $P_{\\overline{R}}\\big( \\overline{Q}\\big) = 0,65$, cela correspond à la probabilité que le candidat interrogé ait répondu « non », sachant qu'il a échoué à l'examen.\n\n \n• \n\n \n• L'arbre pondéré complété est :\n\n \n\n [Figure] \n end{center}\n\n \n• On sait que $P(Q)=0,917$, or, comme $R$ et $\\overline{R}$ partitionnent l'univers, en vertu de la loi des probabilités totales, on a également :\n\n $\\aligned P(Q) &= P\\big(Q \\cap R\\big) + P\\left(Q \\cap \\overline{R}\\right)\n\n &= x\\times 0,98 + (1 -x) \\times 0,35\n\n &= 0,98x + 0,35 - 0,35x\n\n &= 0,63x + 0,35 endaligned$\n\n Puisque la probabilité de $Q$ est unique, on peut donc écrire, puis résoudre l'équation :\n \n $\\aligned[t] 0,63x + 0,35 = 0,917 &\\iff 0,63x = 0,567\n\n &\\iff x = \\frac{0,567}{0,63}\n\n &\\iff x = 0,9endaligned$\n\nLa solution de l'équation est donc 0,9 : la probabilité que l'étudiant ait réussi son examen est donc de 0,9 (ou bien : 90 \\% des étudiants ont réussi leur examen).\n end{enumerate}\n\n \n• Pour cette question, on doit calculer $P_Q(R)$.\n\n On a : $P_Q(R) = \\frac{P(Q \\cap R)}{P(Q)} = \\frac{0,9 \\times 0,98}{0,917}=\\frac{0,882}{0,917}=\\frac{126}{131}\\approx 0,962$\n\nSi l'étudiant interrogé a répondu « oui » à la question, la probabilité qu'il ait réussi l'examen est d'environ 0,962 (à $10^{-3}$ près).\n\nC'est-à-dire qu'environ 96,2 \\% des étudiants ayant répondu « oui » ont effectivement réussi l'examen.\n\n \n• Par exploration à la calculatrice, avec une loi binomiale de paramètres $(20 ; 0,615)$, on a : \n $P(N\\geqslant 11)\\approx 0,797$, et $P(N \\geqslant 12) \\approx 0,649$.\n\nEn choisissant de récompenser les candidats dont la note est supérieure ou égale à 11, la directrice récompensera environ 80 \\% d'eux.\n\n \n• Comme les dix variables aléatoires suivent la même loi binomiale de paramètres 20 et 0,615, chacune de ces variables aléatoires a\n\n \n\n \n• pour espérance : $E(N_i) = n \\times p = 20 \\times 0,615 = 12,3$;\n \n• et pour variance : $V(N_i) = n \\times p \\times (1-p) = 20 \\times 0,615 \\times 0,385 = 4,7355$.\n end{itemize}\n\n$S$ étant la somme de ces dix variables aléatoires, on a :\n\n \n\n \n• $E(S) = E(N_1) + E(N_2) + \\dots + E(N_{10}) = 12,3 + 12,3 + ... + 12,3 = 123$;\n \n• comme les variables aléatoires sont indépendantes,\n\n $V(S) = V(N_1) + V(N_2) + \\dots + V(N_{10}) = 10 \\times 4,7355 = 47,355$.\nend{itemize}\n\n \n• \n \n\n \n• La variable aléatoire $M$ donne la moyenne des notes obtenues"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j2-ex2",
    "title": "Métropole 2024 (J2) — Exercice 2",
    "year": 2024,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session J2 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j2-ex2-u1",
        "exerciseId": "generic-2024-metropole-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nemph{Les parties {\\rm A} et {\\rm B} sont indépendantes}\n\nAlain possède une piscine qui contient $50 \\mathrm{ m}^{3}$ d'eau. On rappelle que $1 \\mathrm{ m}^{3}=1000 \\mathrm{ L}$.\n\nPour désinfecter l'eau, il doit ajouter du chlore.\n\nLe taux de chlore dans l'eau, exprimé en $\\mathrm{mg}\\cdot \\mathrm{L}^{-1}$, est défini comme la masse de chlore par unité de volume d'eau. Les piscinistes préconisent un taux de chlore compris entre $1$ et $3 \\mathrm{mg \\cdot L}^{-1}$.\n\nSous l'action du milieu ambiant, notamment des ultraviolets, le chlore se décompose et disparaît peu à peu.\n\nAlain réalise certains jours, à heure fixe, des mesures avec un appareil qui permet une précision à $0,01 \\mathrm{mg \\cdot L}^{-1}$. Le mercredi 19 juin, il mesure un taux de chlore de $0,70 \\mathrm{mg \\cdot L}^{-1}$.\n\n**Partie A : étude d'un modèle discret.**\n\nPour maintenir le taux de chlore dans sa piscine, Alain décide, à partir du jeudi 20 juin, d'ajouter chaque jour une quantité de $15 \\mathrm{ g}$ de chlore. On admet que ce chlore se mélange uniformément dans l'eau de la piscine.\n\n \n• Justifier que cet ajout de chlore fait augmenter le taux de $0,3 \\mathrm{mg \\cdot L}^{-1}$.\n\n \n• Pour tout entier naturel $n$, on note $v_{n}$ le taux de chlore, en $\\mathrm{mg \\cdot L}^{-1}$, obtenu avec ce nouveau protocole $n$ jours après le mercredi 19 juin. Ainsi $v_{0}=0,7$.\n\n On admet que pour tout entier naturel $n$, \n \n \\[v_{n+1}=0,92 v_{n}+ 0,3.\\]\n \n\n \n• Montrer par récurrence que pour tout entier naturel $n, v_{n} \\leqslant v_{n+1} \\leqslant 4$.\n \n• Montrer que la suite $\\left(v_{n}\\right)$ est convergente et calculer sa limite.\n end{enumerate}\n\n \n• À long terme, le taux de chlore sera-t-il conforme à la préconisation des piscinistes ? Justifier la réponse.\n\n \n• Reproduire et compléter l'algorithme ci-après écrit en langage Python pour que la fonction {\\begin{verb} | alerte_chlore|end{verb}} renvoie, lorsqu'il existe, le plus petit entier $n$ tel que $v_{n}> s$.\n\n \n\n \n \n **def** alerte\\_chlore(s) :\n\n n = 0\n\n u = 0.7\n\n **while** \\ldots :\n\n n = \\ldots \n\n u = \\ldots\n\n **return** n\n \n end{tabular}\nend{center}\n\n \n• Quelle valeur obtient-on en saisissant l'instruction {\\begin{verb} | alerte_chlore(3)|end{verb}} ? Interpréter ce résultat dans le contexte de l'exercice.\nend{enumerate}\n\n**Partie B : étude d'un modèle continu.**\n\nAlain décide de faire appel à un bureau d'études spécialisé",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_conv_monotone",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A : étude d'un modèle discret.**\n\n \n• Ajouter 15 g, soit \\np[mg]{15000}, de chlore, dans une piscine de \\np[m^3]{50}, soit \\np[L]{50000}, c'est donc faire augmenter la concentration de : $\\frac{15000}{50000} =\\frac{15}{50}= \\frac{3}{10} = \\np[mg\\cdot L^{-1}]{0,3}$.\n\n \n• emph{Remarque :} la relation de récurrence peut s'interpréter, en disant que sous l'action du milieu ambiant, 8 \\% du chlore présent dans la piscine disparaît chaque jour (et donc 92 \\% du chlore présent une journée est encore présent le jour suivant).\n \n\n \n• emph{Initialisation :} on a $v_0 = 0,7$\n\nd'après la relation de récurrence : $v_1 = 0,92v_0 + 0,3 = 0,944$.\n\nOn a donc bien : $v_0 \\leqslant v_1 \\leqslant 4$.\n\nL'inégalité souhaitée est donc vérifiée au rang 0.\n\nemph{Hérédité :} soit $n$ naturel donné, tel que l'inégalité est vraie au rang $n$, c'est-à-dire que : $v_n \\leqslant v_{n+1}\\leqslant 4$.\n\nPar hypothèse de récurrence, on a :\n\n$\\aligned[t] v_n \\leqslant v_{n+1}\\leqslant 4 &\\implies 0,92 v_n \\leqslant 0,92v_{n+1} \\leqslant 0,92 \\times 4 \\text{car } 0,92 >0\n\n &\\implies 0,92 v_n + 0,3 \\leqslant 0,92v_{n+1}+ 0,3 \\leqslant 3,68 + 0,3 \n\n &\\implies v_{n+1} \\leqslant v_{n+2} \\leqslant 3,98 \n\n &\\implies v_{n+1} \\leqslant v_{n+2} \\leqslant 4\n\nendaligned$\n\nLa véracité de l'inégalité est donc héréditaire.\n\nemph{Conclusion :} L'encadrement est vrai au rang 0 et s'il est vrai au rang $n \\in \\mathbb{N}$, il l'est encore au rang $n + 1$, donc en vertu du principe de récurrence, pour tout entier $n$ naturel, on a : $v_n \\leqslant v_{n+1} \\leqslant 4$.\n\n \n• De la question précédente, on retient :\n \n\n \n• $\\forall n \\in \\mathbb{N}, v_n \\leqslant v_{n+1}$ donc la suite $\\left(v_n\\right)$ est croissante;\n \n• $\\forall n \\in \\mathbb{N}, v_n \\leqslant 4$ donc la suite $\\left(v_n\\right)$ est majorée par 4.\n end{itemize}\nD'après le théorème de croissance monotone la suite $\\left(v_n\\right)$ est donc convergente, vers une limite $ell$ inférieure ou égale à 4.\n\n De plus, la suite $\\left(v_n\\right)$ est définie par récurrence, et la fonction de récurrence : $x\\longmapsto 0,92x + 0,3$ est continue sur $\\mathbb{R}$, puisque c'est une fonction affine, donc la suite ne peut converger que vers un point fixe de la fonction de récurrence\n\n$ell$ est donc une solution de l'équation : $\\aligned[t] x = 0,92x + 0,3 &\\iff 0,08x = 0,3\n&\\iff x = \\frac{0,3}{0,08}\n&\\iff x = 3,75endaligned$\n\nL'équation n'a qu'une solution, donc la suite $\\left(v_n\\right)$ converge vers $3,75$.\n end{enumerate}\n\n• À long terme, le taux de chlore ne sera pas conforme à la préconisation des piscinistes, car si la limit"
      },
      {
        "id": "generic-2024-metropole-j2-ex2-u-python",
        "exerciseId": "generic-2024-metropole-j2-ex2",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• Reproduire et compléter l'algorithme ci-après écrit en langage Python pour que la fonction {\\begin{verb} | alerte_chlore|end{verb}} renvoie, lorsqu'il existe, le plus petit entier $n$ tel que $v_{n}> s$.\n\n \n\n \n \n **def** alerte\\_chlore(s) :\n\n n = 0\n\n u = 0.7\n\n **while** \\ldots :",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A : étude d'un modèle discret.**\n\n \n• Ajouter 15 g, soit \\np[mg]{15000}, de chlore, dans une piscine de \\np[m^3]{50}, soit \\np[L]{50000}, c'est donc faire augmenter la concentration de : $\\frac{15000}{50000} =\\frac{15}{50}= \\frac{3}{10} = \\np[mg\\cdot L^{-1}]{0,3}$.\n\n \n• emph{Remarque :} la relation de récurrence peut s'interpréter, en disant que sous l'action du milieu ambiant, 8 \\% du chlore présent dans la piscine disparaît chaque jour (et donc 92 \\% du chlore présent une journée est encore présent le jour suivant)."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j2-ex3",
    "title": "Métropole 2024 (J2) — Exercice 3",
    "year": 2024,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session J2 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j2-ex3-u1",
        "exerciseId": "generic-2024-metropole-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 6 points}\n\nOn considère une fonction $f$ définie et deux fois dérivable sur $]-2 ; +\\infty[$. On note $\\mathcal{C}_{f}$ sa courbe représentative dans un repère orthogonal du plan, $f'$ sa dérivée et $f''$ sa dérivée seconde.\n\nOn a tracé ci-dessous la courbe $\\mathcal{C}_{f}$ et sa tangente $T$ au point B d'abscisse $-1$.\n\nOn précise que la droite $T$ passe par le point A$(0 ; -1)$.\n\n [Figure] \nend{center}\n\n**Partie A : exploitation du graphique.**\n\nÀ l'aide du graphique, répondre aux questions ci-dessous.\n\n \n• Préciser $f(-1)$ et $f'(-1)$.\n\n \n• La fonction $f$ est-elle convexe sur son ensemble de définition ? Justifier. \n\n \n• Conjecturer le nombre de solutions de l'équation $f(x) = 0$ et donner une valeur arrondie à $10^{-1}$ près d'une solution.\n\nend{enumerate}\n\n**Partie B : étude de la fonction **\\boldmath $f$ \\unboldmath\n\nOn considère que la fonction $f$ est définie sur $]-2 ; +\\infty[$ par :\n\n\\[f(x) = x^{2}+ 2x - 1 + \\ln (x + 2),\\]\n où ln désigne la fonction logarithme népérien.\n\n• Déterminer par le calcul la limite de la fonction $f$ en $-2$. Interpréter graphiquement ce résultat.\n\nOn admet que $\\lim\\limits_{x \\to +\\infty} f(x)=+\\infty$.\n\n• Montrer que pour tout $x>-2, f'(x)=\\frac{2 x^{2}+6 x+5}{x+2}$.\n\n• Étudier les variations de la fonction $f$ sur $]-2 ; +\\infty[$ puis dresser son tableau de variations complet.\n\n• Montrer que l'équation $f(x)=0$ admet une unique solution $\\alpha$ sur $]-2 ; +\\infty[$ et donner une valeur arrondie de $\\alpha$ à $10^{-2}$ près.\n\n• En déduire le signe de $f(x)$ sur $]-2 ; +\\infty[$.\n\n• Montrer que $\\mathcal{C}_{f}$ admet un unique point d'inflexion et déterminer son abscisse.\n\nend{enumerate}\n\n**Partie C : une distance minimale.**\n\nSoit $g$ la fonction définie sur $]-2 ; +\\infty[$ par $g(x)=\\ln (x+2)$.\n\nOn note $\\mathcal{C}_{g}$ sa courbe représentative dans un repère orthonormé $(\\mathrm{0} ; \\mathrm{I} , \\mathrm{J})$, représentée ci-après.\n\nSoit $M$ un point de $\\mathcal{C}_{g}$ d'abscisse $x$.\n\nLe but de cette partie est de déterminer pour quelle valeur de $x$ la distance $\\mathrm{J}M$ est minimale.\n\nOn considère la fonction $h$ définie sur $]-2 ; +\\infty[$ par $h(x)=\\mathrm{J}M^{2}$.\n\n [Figure] \nend{center}\n\n• Justifier que pour tout $x>-2$, on a : $h(x)=x^{2}+[\\ln (x+2)-1]^{2}$.\n\n• On admet que la fonction $h$ est dérivable sur $]-2 ; +\\infty[$ et on note $h'$ sa fonction dérivée.\n\nOn admet également que pour to",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\n**Partie A : exploitation du graphique.**\n\n \n• On lit que B a pour coordonnées $(-1 ; -2)$, or la courbe $\\mathcal{C}_f$ passe par B, donc $f(-1) = f(x_\\mathrm{B}) = y_\\mathrm{B} = -2$.\n\n On nous dit que la tangente $T$, tangente à $\\mathcal{C}_f$ en B, d'abscisse $-1$, est aussi la droite (AB), dont le coefficient directeur est 1, donc $f'(-1) = 1$.\n\n \n• La fonction $f$ n'est manifestement pas convexe sur son ensemble de définition, car la courbe $\\mathcal{C}_f$ passe en dessous de sa tangente $T$ pour les valeurs $x$ inférieures à $- 1,7$, environ. Si la fonction était convexe sur tout son ensemble de définition, elle serait au-dessus de n'importe quelle tangente, sur tout son ensemble de définition.\n\nIci, on a l'impression que la fonction est d'abord concave, puis convexe, avec un point d'inflexion dont l'abscisse est aux alentours de $-1,4$.\n\n \n• De ce que l'on peut voir de $\\mathcal{C}_f$, on ne voit qu'une seule solution à l'équation, qui est environ 0,1 (à $10^{-1}$ près).\nend{enumerate}\n\n**Partie B : étude de la fonction $f$.**\n\n• On a : $\\lim\\limits_{x \\to -2} x^2 + 2x - 1 = (-2)^2 + 2\\times (-2) - 1 = -1$, car $x\\longmapsto x^2 + 2x - 1$ est une fonction polynôme, continue sur $\\mathbb{R}$ et donc notamment continue en $-2$.\n\nde plus : $\\lim\\limits_{x \\to -2} (x + 2) = 0$\n\net donc, par composition : $\\lim\\limits_{x \\to -2}\\ln(x+2) = \\lim\\limits_{y \\to 0} \\ln(y) = -\\infty$\n\nfinalement, par limite de la somme : $\\lim\\limits_{x \\to -2}f(x) = -\\infty$.\n\nGraphiquement, cela signifie que la courbe $\\mathcal{C}_f$ admet une asymptote verticale, d'équation $x = -2$.\n\n• emph{Remarque :} la justification de la dérivabilité de $f$, donnée ci-après, n'est généralement pas attendue.\n\nLa fonction $x \\longmapsto \\ln(x+2)$ est dérivable sur $]-2 ; +\\infty[$, en tant que composée de $x \\longmapsto x+2$ définie et dérivable sur $]-2 ; +\\infty[$ et à valeurs dans $\\mathbb{R}^{*+}$, où la fonction ln est définie et dérivable.\n\n$f$ est dérivable sur $]-2 ; +\\infty[$, en tant que somme de deux fonctions dérivables sur cet intervalle (une fonction polynôme et une fonction composée).\n\n$\\aligned \\forall x \\in ]-2 ; +\\infty[, f'(x)&=2x + 2 + 0 + \\frac{1}{x+2}\n\n&=\\frac{(2x + 2)(x+2) + 1}{x+2}\n\n&=\\frac{2x^2 + 4x + 2x + 4 + 1}{x+2}\n\n&=\\frac{2 x^{2} + 6x + 5}{x + 2}.endaligned$\n\nOn arrive bien à l'expression attendue pour la fonction dérivée $f'$.\n\n• Pour tout $x$ réel strictement supérieur à $-2$, $x + 2$ est strictement positif, donc le signe de $f'(x)$ est le signe de son numérateur. Ledit numérateur étant une expression polynomiale de degré 2 ayant un coe"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j2-ex4-v2",
    "title": "Métropole 2024 (J2) — Exercice 4",
    "year": 2024,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session J2 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j2-ex4-v2-u1",
        "exerciseId": "generic-2024-metropole-j2-ex4-v2",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 4 points}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.}\n\nDans l'espace muni d'un repère orthonormé, on considère les points suivants :\n\n A$(2 ; 0 ; 0)$, B$(0 ; 4 ; 3)$, C$(4 ; 4 ; 1)$, D$(0 ; 0 ; 4)$ et H$(-1 ; 1 ; 2)$\nend{center}\n\n**Affirmation 1 :** les points A, C et D définissent un plan $\\mathcal{P}$ d'équation $8 x- 5 y+ 4z - 16 = 0$.\n\n**Affirmation 2 :** les points A, B, C et D sont coplanaires.\n\n**Affirmation 3 :** les droites (AC) et (BH) sont sécantes.\n\nOn admet que le plan (ABC) a pour équation cartésienne $x - y + 2z - 2 = 0$.\n\n**Affirmation 4 :** le point H est le projeté orthogonal du point D sur le plan (ABC).",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 4 points}\n\n**Affirmation 1 : Vraie**\n\nIci, il y a deux éléments à justifier : d'une part A, C et D définissent un plan et d'autre part, ce plan a bien l'équation annoncée.\n\n \n• On a : $\\vec{\\mathrm{AC}}\\begin{pmatrix} 4 - 2\n4 - 0\n1-0 end{pmatrix} = \\begin{pmatrix} 2\n4\n1 end{pmatrix}$ et $\\vec{\\mathrm{AD}}\\begin{pmatrix} -2\n0\n4end{pmatrix}$.\n\n Avec $x_{\\vec{\\mathrm{AD}}} = -x_{\\vec{\\mathrm{AC}}}$ mais $y_{\\vec{\\mathrm{AD}} }\\neq -y_{\\vec{\\mathrm{AC}}}$, il est évident que les vecteurs $\\vec{\\mathrm{AC}}$ et $\\vec{\\mathrm{AD}}$ ne sont pas colinéaires, donc que les points A, C et D ne sont pas alignés, et donc :\n\n A, C et D définissent un plan;\n\n \n• le plan d'équation $8x-5y+4z-16=0$ admet pour vecteur normal $\\vec{n_1}$, de coordonnées $\\begin{pmatrix}8\n-5\n4end{pmatrix}$.\n\n On a : $\\vec{n_1}\\cdot\\vec{\\mathrm{AC}} = 8\\times 2 - 5 \\times 4 + 4 \\times 1 = 16 - 20 + 4 = 0$\n\n et $\\vec{n_1}\\cdot\\vec{\\mathrm{AD}} = 8\\times (-2) - 5 \\times 0 + 4 \\times 4 = -16 - 0 + 16 = 0$\n\n $\\vec{n_1}$ est donc bien orthogonal à deux vecteurs non colinéaires du plan (ACD), donc $\\vec{n_1}$ est orthogonal au plan (ACD).\n\n Le plan dont on a l'équation partage un vecteur normal avec (ACD) : ces deux plans sont parallèles.\n\n Comme, de plus, $8x_\\mathrm{A}-5y_\\mathrm{A}+4z_\\mathrm{A}-16 = 8\\times 2 - 5 \\times 0 +4\\times 0 - 16 = 16 - 16 = 0$\n\n on en déduit que les coordonnées de A vérifient l'équation donnée, et donc que A est dans le plan dont on a l'équation, ce plan est donc confondu avec (ACD).\nend{itemize}\n\nFinalement, on a bien confirmé que les points A, C et D définissent un plan $\\mathcal{P}$ d'équation $8 x - 5y + 4z - 16 = 0$.\n\nemph{Remarque :} pour le deuxième point de cette question, on pouvait aussi vérifier que A, C et D avaient des coordonnées vérifiant l'équation donnée, cela revenait au même.\n\n**Affirmation 2 : Fausse**\n\nPuisque l'on sait que A, C et D définissent le plan $\\mathcal{P}$ d'équation $8x-5y+4z-16 = 0$, alors on a :\nles points A, B, C et D sont coplanaires $\\aligned[t] &\\iff \\mathrm{B} \\in \\mathcal{P}\n\n&\\iff 8x_\\mathrm{B}-5y_\\mathrm{B}+4z_\\mathrm{B}-16 =0\n\n&\\iff 8\\times 0 - 5\\times 4 + 4\\times 3 - 16 = 0\n\n&\\iff 0 - 20 + 12 - 16 = 0\n\n&\\iff -24 = 0endaligned$\n\nComme $-24\\neq 0$, on en déduit que B n'appartient pas à $\\mathcal{P}$, et donc que les points A, B, C et D ne sont pas coplanaires.\n\n**Affirmation 3 : Vraie**\n\nles droites (AC) et (BH) sont dirigées par $\\vec{\\mathrm{AC}} \\begin{pmatrix} 2\n4\n1 end{pmatrix}$ et $\\vec{\\mathrm{BH}} \\begin{pmatrix} -1\n-3\n-1 end{pmatrix}$ respectivement. Comme ces vecteurs sont visiblement non colinéaires, les droite"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j1-ex1-v2",
    "title": "Métropole 2024 (J1) — Exercice 1",
    "year": 2024,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session J1 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j1-ex1-v2-u1",
        "exerciseId": "generic-2024-metropole-j1-ex1-v2",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 4 points}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.\n}\n\n \n• On considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x)=5 x e^{-x}$.\n\n On note $C_{f}$ la courbe représentative de $f$ dans un repère orthonormé.\n\n \n\n **Affirmation 1 :**\n\n L'axe des abscisses est une asymptote horizontale à la courbe $C_{f}$.\n\n \n\n **Affirmation 2 :**\n\n La fonction $f$ est solution sur $\\mathbb{R}$ de l'équation différentielle $(E)$ : $y'+y=5 e^{-x}$.\n \n\n \n• On considère les suites $\\left(u_{n}\\right)$, $\\left(v_{n}\\right)$ et $\\left(w_{n}\\right)$, telles que, pour tout entier naturel $n$ :\n $$\n u_{n} \\leqslant v_{n} \\leqslant w_{n}.\n $$\n De plus, la suite $\\left(u_{n}\\right)$ converge vers $-1$ et la suite $\\left(w_{n}\\right)$ converge vers 1 .\n\n \n\n **Affirmation 3 :**\n\n La suite $\\left(v_{n}\\right)$ converge vers un nombre réel $ell$ appartenant à l'intervalle $[-1 ; 1]$.\n\n \n\n On suppose de plus que la suite $\\left(u_{n}\\right)$ est croissante et que la suite $\\left(w_{n}\\right)$ est décroissante.\n\n **Affirmation 4 :**\n\n Pour tout entier naturel $n$, on a alors : $u_{0} \\leqslant v_{n} \\leqslant w_{0}$.\n\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_droite_intersection",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n\\vspace{0pt}\nOn considère un repère orthonormé $\\left(\\text{A} ; \\vec{\\imath}, \\vec{\\jmath}, \\vec{k}\\right)$ de l'espace dans lequel on place les points\n\nB(4 ; 0 ; 0), D(0 ; 4 ; 0), E(0 ; 0 ; 4),\n\net les points C, F{}, G et H de sorte que le solide ABCDEFGH soit un cube.\nend{minipage}\n\n\\vspace{0pt}\n\\scalebox{0.8}{\n\\psset{unit=0.8cm}\n [Figure] \n}\nend{minipage}\n\n• \nDe $\\vec{\\text{AC}} = \\vec{\\text{AB}} + \\vec{\\text{AD}} = 4\\vec{\\imath} + 4\\vec{\\jmath}$, on déduit que C(4 ; 4 ; 0) ;\n\nDe $\\vec{\\text{AF}} = \\vec{\\text{AB}} + \\vec{\\text{AE }} = 4\\vec{\\imath} + 4\\vec{k}$, on déduit que F(4 ; 0 ; 4) ;\n\nDe $\\vec{\\text{AG}} = \\vec{\\text{AB}} + \\vec{\\text{AD}} + \\vec{\\text{AE }} = 4\\vec{\\imath}+ 4\\vec{\\jmath} + 4\\vec{k}$, on déduit que G(4 ; 4 ; 4) ;\n\nDe $\\vec{\\text{AH}} = \\vec{\\text{AD}} + \\vec{\\text{AE}} = 4\\vec{\\jmath}+ 4\\vec{k}$, on déduit que H(0 ; 4 ; 4).\n\n• \n\nLe point I, milieu de [EF], a pour coordonnées $\\left(\\frac{0 + 4}{2} ; \\frac{0 + 0}{2} ; \\frac{4 + 4}{2} \\right) = (2 ; 0 ; 4)$.\n\nOn sait que $M(x ; y ; z) \\in (\\text{IC}) \\iff \\vec{\\text{I}M} = t \\vec{\\text{IC}}$, avec $t \\in \\mathbb{R}$.\n\nAvec $\\vec{\\text{IC}}\\begin{pmatrix}2\n4\n-4end{pmatrix}$, on a donc :\n\n$M(x ; y ; z) \\in (\\text{IC}) \\iff \\left\\{\n\nx - 2&=&2t\n\ny - 0&=&4t\n\nz - 4&=&-4t,\nend{array}\\right.\n \\text{avec } t \\in \\mathbb{R} \\iff\n\\left\\{\n\nx &=&2+2t\n\ny &=&\\phantom{2 + }4t\n\nz &=&4 - 4t\nend{array}\\right. \\text{où} t \\in \\mathbb{R}$.\n\n• On désigne par $\\mathcal{P}$ le plan orthogonal à la droite (IC) passant par le point G, et par J l'intersection de $\\mathcal{P}$ avec (lC).\n\n \n\n \n• \nLe vecteur $\\vec{\\text{IC}}\\begin{pmatrix}2\n4\n-4end{pmatrix}$ est un vecteur normal au plan $\\mathcal{P}$. On sait qu'alors :\n \n$M(x ; y ; z) \\in \\mathcal{P} \\iff 2x + 4y - 4z + d = 0$, avec $d \\in \\mathbb{R}$.\n\nAinsi G(4 ; 4 ; 4) $\\in \\mathcal{P} \\iff 2 \\times 4 + 4 \\times 4 - 4 \\times 4 + d = 0 \\iff d = - 8$.\n\nOn a donc $M(x ; y ; z) \\in \\mathcal{P} \\iff 2x + 4y - 4z - 8 = 0 \\iff x + 2y - 2z - 4 = 0$.\n\n \n• \n \n\nJ étant commun à (IC) et $\\mathcal{P}$, ses coordonnées $(x ; y ; z)$ vérifient les équations paramétriques de (IC) et l'équation cartésienne de $\\mathcal{P}$, soit le système :\n\n$\\left\\{\n\nx &=&2+2t\n\ny &=&\\phantom{2 + }4t\n\nz &=&4 - 4t\n\nx + 2y - 2z - 4 &=& 0\nend{array}\\right.$ \n\nEn remplaçant $x, y$ et $z$ par leurs valeurs en fonction de $t$ dans la dernière équation on obtient :\n\n$2+2t + 2\\times 4t - 2\\times (4 - 4t) - 4 = 0 \\iff 2 + 2t + 8t - 8 + 8t - 4 = 0\n\n\\iff 18t - 10 = 0\\iff 9t - 5 = 0 \\iff t = \\frac{5}{9}$.\n\nEn utilisant la représentation paramétrique de (IC), on obtient :\n\n$x = 2 + 2"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j1-ex2-v2",
    "title": "Métropole 2024 (J1) — Exercice 2",
    "year": 2024,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session J1 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j1-ex2-v2-u1",
        "exerciseId": "generic-2024-metropole-j1-ex2-v2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nUne agence de marketing a étudié la satisfaction des clients concernant le service clientèle à l'occasion de l'achat d'un téléviseur. Ces achats ont été réalisés soit sur internet, soit dans une chaîne de magasins d'électroménager, soit dans une enseigne de grandes surfaces.\n\nLes achats sur internet représentent $60 \\%$ des ventes, les achats en magasin d'électroménager $30 \\%$ des ventes et ceux en grandes surfaces $10 \\%$ des ventes.\n\nUne enquête montre que la proportion des clients satisfaits du service clientèle est de :\n\n \n• $75 \\%$ pour les clients sur internet ;\n \n• $90 \\%$ pour les clients en magasin d'électroménager ;\n \n• $80 \\%$ pour les clients en grande surface.\nend{itemize}\n\nOn choisit au hasard un client ayant acheté le modèle de téléviseur concerné.\n\nOn définit les évènements suivants :\n\n \n• $I$ : « le client a effectué son achat sur internet »;\n \n• $M$ : « le client a effectué son achat en magasin d'électroménager »;\n \n• $G$ : « le client a effectué son achat en grande surface »;\n \n• $S$ : « le client est satisfait du service clientèle ».\nend{itemize}\n\nSi $A$ est un évènement quelconque, on notera $\\overline{A}$ son évènement contraire et $P(A)$ sa probabilité.\n\n \n• Reproduire et compléter l'arbre ci-contre.\n\n \n\n [Figure] \n end{center}\n\n \n• Calculer la probabilité que le client ait réalisé son achat sur internet et soit satisfait du service clientèle.\n\n \n• Démontrer que $P(S)=0,8$.\n\n \n• Un client est satisfait du service clientèle. Quelle est la probabilité qu'il ait effectué son achat sur internet ? On donnera un résultat arrondi à $10^{-3}$ près.\n\n \n• Pour réaliser l'étude, l'agence doit contacter chaque jour 30 clients parmi les acheteurs du téléviseur. On suppose que le nombre de clients est suffisamment important pour assimiler le choix des 30 clients à un tirage avec remise. On note $X$ la variable aléatoire qui, à chaque échantillon de 30 clients, associe le nombre de clients satisfaits du service clientèle.\n\n \n\n \n• Justifier que $X$ suit une loi binomiale dont on précisera les paramètres.\n \n• Déterminer la probabilité, arrondie à $10^{-3}$ près, qu'au moins 25 clients soient satisfaits dans un échantillon de 30 clients contactés sur une même journée.\n end{enumerate}\n\n \n• En résolvant une inéquation, déterminer la taille minimale de l'échantillon de clients à contacter pour que la probabilité qu'au moins l'un d'entre eux",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 4 points}\n\n**Partie A ** end{center}\n\n• \nLa variable aléatoire $X$ suit d'après les conditions de l'énoncé une loi binomiale de paramètres $n = 10$ de probabilité $p = 0,25$.\n\n• \nOn a $P(X \\leqslant 3) \\approx 0.7758$, d'où $P(X > 3) \\approx 0,2242$ soit environ 0,224 au millième près.\n\n• \n$E(X) = n \\times p = 10 \\times 0,25 = 2,5$.\n\nSur un grand nombre de tirages 25 clients sur 100 passeront moins de 12 minutes à la station.\nend{enumerate}\n\n**Partie B ** end{center}\n\nUn client arrive à la station et se dirige vers une pompe. Il constate que deux voitures sont\ndevant lui, la première accédant à la pompe au moment de son arrivée.\n\nOn désigne par $T_1, T_2, T_3$ les variables aléatoires qui modélisent les temps passés en minute par chacun des trois clients, dans leur ordre d'arrivée, pour alimenter son véhicule entre l'instant où la pompe est disponible pour lui et celui où il la libère.\n\nOn suppose que $T_1$, $T_2$ et $T_3$ sont des variables aléatoires indépendantes de même espérance égale à $6$ et de même variance égale à 1.\n\nOn note $S$ la variable aléatoire correspondant au temps d'attente total passé à la station du troisième client entre son arrivée à la station et son départ de la pompe après avoir alimenté son véhicule.\n\n• \nLa variable aléatoire $T_1$ correspond au temps d'attente passé par le premier client à la station; comme ce premier client n'a personne devant lui, la variable aléatoire correspondant au temps d'attente total passé à la station par le premier client est $T_1$.\n\nLa variable aléatoire $T_2$ correspond au temps d'attente passé par le deuxième client à la station; comme ce deuxième client avait le premier client devant lui, la variable aléatoire correspondant au temps d'attente total passé à la station par le deuxième client est $T_1+T_2$.\n\nLa variable aléatoire $T_3$ correspond au temps d'attente passé par le troisième client à la station; comme ce troisième client avait deux autres clients devant lui, la variable aléatoire correspondant au temps d'attente total passé à la station par le troisième client est $T_1+T_2+T_3$.\n\nDonc $S=T_1+T_2+T_3$.\n\n• \n \n\n \n• \nL'espérance est linéaire donc:\n\n$E(S)=E\\left (T_1+T_2+T_3\\right ) = E\\left (T_1\\right )+ E\\left (T_2\\right )+ E\\left (T_3\\right ) =6+6+6=18$.\n\nCela signifie que le temps moyen d'attente à la station d'un client qui a deux personnes devant lui est de 18 minutes.\n \n \n• \nLes 3 variables aléatoires $T_1$, $T_2$ et $T_2$ sont indépendantes, donc on peut utiliser l'additivité de la variance:\n\n$V(S)=V\\left (T_1+T_2+T_3\\right ) = V\\left (T_1\\right )+ V\\left (T_2\\right )+ V\\left (T"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j1-ex3",
    "title": "Métropole 2024 (J1) — Exercice 3",
    "year": 2024,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session J1 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j1-ex3-u1",
        "exerciseId": "generic-2024-metropole-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){}.\n\nOn considère les points A$(5 ; 5 ; 0)$, B$(0 ; 5 ; 0)$, C$(0 ; 0 ; 10)$ et D$\\left(0 ; 0 ; -\\frac{5}{2}\\right)$.\n\n [Figure] \nend{center}\n\n \n• \n\n \n• Montrer que $\\vec{n_{1}}\\begin{pmatrix}1 \n -1 \n 0end{pmatrix}$ est un vecteur normal au plan (CAD).\n\n \n• En déduire que le plan (CAD) a pour équation cartésienne : $x-y=0$.\n end{enumerate}\n\n \n• On considère la droite $\\mathcal{D}$ de représentation paramétrique \\renewcommand\\arraystretch{1.8}$\\left\\{\nx&=&\\phantom{5 -}\\frac{5}{2} t \n y&=&5-\\frac{5}{2} t \n z&=&0end{array}\\right.$ où $t \\in \\mathbb{R}$.\\renewcommand\\arraystretch{1}\n\n \n\n \n• On admet que la droite $\\mathcal{D}$ et le plan (CAD) sont sécants en un point H. Justifier que les coordonnées de H sont $\\left(\\frac{5}{2} ; \\frac{5}{2} ; 0\\right)$.\n\n \n• Démontrer que le point H est le projeté orthogonal de B sur le plan (CAD).\n end{enumerate}\n\n \n• \n\n \n• Démontrer que le triangle ABH est rectangle en H.\n\n \n• En déduire que l'aire du triangle ABH est égale à $\\frac{25}{4}$.\n end{enumerate}\n\n \n• \n\n \n• Démontrer que (CO) est la hauteur du tétraèdre ABCH issue de C.\n\n \n• En déduire le volume du tétraèdre ABCH.\n\n emph{On rappelle que le volume d'un tétraèdre est donné par : $V=\\frac{1}{3} \\mathcal{B }h$, où $\\mathcal{B}$ est l'aire d'une base et $h$ la hauteur relative à cette base.}\n end{enumerate}\n\n \n• On admet que le triangle ABC est rectangle en B. Déduire des questions précédentes la distance du point H au plan (ABC).\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\n**Partie A : étude d'une fonction** end{center}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par \n$f(x) = x - \\ln \\left(x^2 + 1\\right),$\n\noù ln désigne la fonction logarithme népérien.\n\n• \n \n\n \n• \nEn posant $u(x) = x^2 + 1$ et avec $u'(x) = 2x$, on obtient :\n\n$\\left [\\ln (u)\\strut \\right ]' = \\frac{u'}{u}$ donc $\\left [\\ln (x^2+1)\\strut \\right ]' = \\frac{2x}{x^2+ 1}$, et donc :\n\npour tout nombre réel $x, f'(x) = 1 - \\frac{2x}{x^2+ 1} = \\frac{x^2 + 1 - 2x}{x^2 + 1} = \\frac{(x - 1)^2}{ x^2 + 1}$.\n\n \n• \nPour tout réel $x$, on a $x^2 \\geqslant 0$ donc $x^2 + 1\\geqslant 1$ donc $x^2 + 1 > 0$.\n\nComme $(x - 1)^2 \\geqslant 0$ quel que soit $x \\in \\mathbb{R}$, on a par quotient $f'(x) \\geqslant 0$ : la fonction $f$ est croissante sur $\\mathbb{R}$.\n end{enumerate}\n\n• \n\nPour tout nombre réel $x > 0$n on a:\n\n$f(x) = x - \\ln \\left[x^2\\left(1 + \\frac{1}{x^2}\\right)\\right] = x - \\ln (x^2) - \\ln \\left(1 + \\frac{1}{x^2}\\right) = x - 2 \\ln(x) - \\ln \\left(1 + \\frac{1}{x^2}\\right)$. \n\n• \n\n• $\\lim_{x \\to + \\infty} \\frac{1}{x^2} = 0$, donc $\\lim_{x \\to + \\infty} 1 + \\frac{1}{x^2} = 1$, puis par composition\n\n $\\lim_{x \\to + \\infty} \\ln \\left(1 + \\frac{1}{x^2}\\right) = \\ln 1 = 0$.\n\n• $x - 2\\ln (x) = x \\left( 1 - 2 \\frac{\\ln (x)}{x}\\right)$.\n\nOn sait (puissances comparées) que $\\lim_{x \\to + \\infty} \\frac{\\ln (x)}{x} = 0$, donc\n\n $\\lim_{x \\to + \\infty} x - 2\\ln (x) = \\lim_{x \\to + \\infty} x = + \\infty$.\nend{list}\n\nConclusion : $\\lim_{x \\to + \\infty}f(x) = + \\infty$.\nend{enumerate}\n\n**Partie B : étude d'une suite**\nend{center}\n\nOn considère la suite $\\left(u_n\\right)$ définie par : \n\\[\\left\\{\n l}\nu_0& 7\n\nu_{n+1} = f\\left(u_n\\right) & u_n - \\ln\\left(u_n^2 + 1\\right) \\text{pour tout } n \\in \\mathbb{N}\nend{array}\\right.\\]\n\n• \nSoit la propriété « $u_n\\geqslant 0$ ».\n\nemph{Initialisation } On a $u_0 = 7 \\geqslant 0$ : la propriété est vraie au rang 0 ;\n\nemph{Hérédité} Soit $n \\in \\mathbb{N}$, tel que $u_n \\geqslant 0$ : la fonction $f$ étant croissante on a donc \n$u_n \\geqslant 0 \\mathbb{R}ightarrow f(u_n) \\geqslant f(0)$; or $f(u_n)=u_{n+1}$ et $f(0)=0$, donc $u_{n+1} \\geqslant 0$.\n\nemph{Conclusion} : la propriété est vraie au rang 0 et si elle est vraie au rang $n \\in \\mathbb{N}$ elle l'est aussi au rang $n + 1$ : d'après le principe de récurrence $u_n \\geqslant 0$, quel que soit $n \\in \\mathbb{N}$.\n\n• \nDe la relation de récurrence : $u_{n+1} = u_n - \\ln\\left(u_n^2 + 1\\right)$ on déduit :\n\n$u_{n+1} - u_n = - \\ln \\left(u_n^2 + 1 \\right)$.\n\n$u_n^2 \\geqslant 0 \\mathbb{R}ightarrow u_n^2 +1 \\geqslant 1 \\mathbb{R}ightarrow \\ln \\left(u_n^2 + 1\\right) \\geqslant \\ln"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-j1-ex4-v2",
    "title": "Métropole 2024 (J1) — Exercice 4",
    "year": 2024,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session J1 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-j1-ex4-v2-u1",
        "exerciseId": "generic-2024-metropole-j1-ex4-v2",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 6 points}\n\n**Partie A : étude de la fonction **\\boldmath$f$\\unboldmath\n\nLa fonction $f$ est définie sur l'intervalle $]0 ; +\\infty[$ par : \n\n\\[f(x)=x-2+\\frac{1}{2} \\ln x,\\]\n où ln désigne la fonction logarithme népérien. On admet que la fonction $f$ est deux fois dérivable sur $] 0 ; +\\infty[$, on note $f'$ sa dérivée et $f''$ sa dérivée seconde.\n\n \n• \n\n \n• Déterminer, en justifiant, les limites de $f$ en 0 et en $+\\infty$.\n\n \n• Montrer que pour tout $x$ appartenant à $] 0 ; +\\infty[$, on a : $f'(x)=\\frac{2x + 1}{2x}$.\n\n \n• Étudier le sens de variation de $f$ sur $] 0 ; +\\infty[$.\n\n \n• Étudier la convexité de $f$ sur $] 0 ; +\\infty[$.\n end{enumerate}\n\n \n• \n\n \n• Montrer que l'équation $f(x)=0$ admet dans $] 0 ; +\\infty[$ une solution unique qu'on notera $\\alpha$ et justifier que $\\alpha$ appartient à l'intervalle $[1 ; 2]$.\n\n \n• Déterminer le signe de $f(x)$ pour $x \\in] 0 ; +\\infty[$.\n\n \n• Montrer que $\\ln (\\alpha)=2(2-\\alpha)$.\n end{enumerate}\nend{enumerate}\n\n**Partie B : étude de la fonction **\\boldmath $g$\\unboldmath\n\nLa fonction $g$ est définie sur $] 0 ; 1]$ par :\n\n\\[g(x) = -\\frac{7}{8} x^{2}+ x - \\frac{1}{4} x^{2} \\ln x.\\]\n\nOn admet que la fonction $g$ est dérivable sur $] 0 ; 1]$ et on note $g'$ sa fonction dérivée.\n\n \n• Calculer $g'(x)$ pour $x \\in ] 0 ; 1]$ puis vérifier que $g'(x)=x f\\left(\\frac{1}{x}\\right)$.\n\n \n• \n\n \n• Justifier que pour $x$ appartenant à l'intervalle $\\left] 0 ; \\frac{1}{\\alpha}\\right[$, on a $f\\left(\\frac{1}{x}\\right)>0$.\n\n \n• On admet le tableau de signes suivant :\n\n \n\n [Figure] \n end{center}\n\n En déduire le tableau de variations de $g$ sur l'intervalle $] 0 ; 1]$. Les images et les limites ne sont pas demandées.\n end{enumerate}\n end{enumerate}\n\n**Partie C : un calcul d'aire.**\n\nOn a représenté sur le graphique ci-dessous :\n\n• La courbe $\\mathcal{C}_{g}$ de la fonction $g$;\n\n• La parabole $\\mathcal{P}$ d'équation $y=-\\frac{7}{8} x^{2}+x$ sur l'intervalle $]0 ; 1]$.\n\nend{itemize}\n\n [Figure] \n end{center}\n\nOn souhaite calculer l'aire $\\mathcal{A}$ du domaine hachuré compris entre les courbes $\\mathcal{C}_{g}$ et $\\mathcal{P}$, et les droites d'équations $x=\\frac{1}{\\alpha}$ et $x=1$.\n\nOn rappelle que $\\ln (\\alpha)=2(2-\\alpha)$.\n\n \n• \n\n \n• Justifier la position relative des courbes $C_{g}$ et $\\mathcal{P}$ sur l'intervalle $\\left.] 0 ; 1\\right]$.\n\n \n• Démontrer l'égalité :\n\n $$\n \\int_{\\frac{1}{\\alpha}}^{1} x^{2} \\ln x \\mathrm",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n \n\n \n• On considère ci-dessous le tableau de variations d'une fonction $f$ définie sur $\\mathbb{R}\\setminus \\{- 2\\}$.\n\n{\\renewcommand{\\arraystretch}{1.1}\n\\psset{nodesep=3pt,arrowsize=2pt 3} \n\\defesp{\\hspace*{1.5cm}}\n\\def\\hauteur{0pt}\n$\n\n \n x & -\\infty & esp & & -2 & & esp & 1 & esp & +\\infty \n\n \n & \\mathbb{R}node{max1}{5} & & & \\vline \\vline & & & \\mathbb{R}node{max2}{3} & & \n\nf & & & & \\vline \\vline & & & & & \\rule{0pt}{\\hauteur}\n\n & & & \\mathbb{R}node{min1}{-\\infty} & \\vline \\vline & \\mathbb{R}node{min2}{-\\infty} & & & & \\mathbb{R}node{min3}{1} \\rule{0pt}{\\hauteur} \n\\ncline{->}{max1}{min1} \n\\ncline{->}{min2}{max2}\n\\ncline{->}{max2}{min3} \n\n \nend{array}$\n}\nend{center}\n \n\n \n• **Affirmation 1 :**\n« La droite d'équation $y = -2$ est asymptote horizontale à la courbe $\\mathcal{C}_f$ de la fonction $f$. » \n\nLa droite d'équation $y = -2$ est asymptote horizontale à la courbe $\\mathcal{C}_f$ de la fonction $f$ si et seulement si $\\lim_{x\\to -\\infty} f(x)=-2$ ou $\\lim_{x\\to +\\infty} f(x)=-2$.\n\nOr, d'après le tableau de variations de $f$, $\\lim_{x\\to -\\infty} f(x)=5$ et $\\lim_{x\\to +\\infty} f(x)=1$.\n\n**Affirmation 1 fausse**\n\n \n• **Affirmation 2:**\n« $\\lim_{x \\to - \\infty} \\frac{2}{f(x) - 5} = + \\infty$. »\n\nD'après le tableau de variations de $f$, celle-ci est décroissante sur l'intervalle $]- \\infty ; -2[$, donc sur cet intervalle $f(x) < 5$ et donc $f(x)-5<0$.\n\nComme $\\lim_{x \\to - \\infty} f(x) = 5$, on a donc $\\lim_{x \\to - \\infty} f(x) - 5 = 0^{-}$ et donc\n\n $\\lim_{x \\to - \\infty} \\frac{1}{f(x) - 5} = - \\infty$ et enfin $\\lim_{x \\to - \\infty} \\frac{2}{f(x) - 5} = - \\infty$.\n \n \n**Affirmation 2 fausse**\n end{enumerate}\n \n\n• On considère la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = xe^{-x}$.\n \n\n \n \n• **Affirmation 3 :** \n« Le point A$\\left(2 ; \\frac{2}{e^2}\\right)$ est l'unique point d'inflexion de la courbe $\\mathcal{C}_g$ de la fonction $g$. » \n\nLa fonction $g$ produit de fonctions dérivables sur $\\mathbb{R}$ est dérivable et sur cet intervalle :\n\n$g'(x) = e^{-x} - xe^{-x} = e^{-x}(1 - x)$, qui est elle-même dérivable sur $\\mathbb{R}$ et \n\n$g''(x) = -e^{-x} - (1 - x)e^{-x} = e^{-x}(x - 2)$.\n\nOn a $g''(x) = 0 \\iff e^{-x}(x - 2) \\iff x - 2 = 0$, puisque $e^{-x} \\ne 0$, quel que soit $x \\in \\mathbb{R}$, donc la dérivée seconde ne s'annule qu'en $x = 2$.\n\nComme $g(2) = 2e^{-2} = \\frac{2}{e^2}$ et comme $g''(x)$ a le signe de $(x - 2)$ et donc change de signe (de moins à plus) en 2, le point A$\\left(2 ; \\frac{2}{e^2}\\right)$ est l'unique point d'inflexion de la courbe $\\mathcal{C}_g$.\n\n \n**Affirmation 3 vraie**\n \n \n• **Affirmation 4 :** \n«"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-novembre-ex1",
    "title": "Métropole 2024 (Novembre) — Exercice 1",
    "year": 2024,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session Novembre 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-novembre-ex1-u1",
        "exerciseId": "generic-2024-metropole-novembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\n**PARTIE A**\n\nOn considère l'équation différentielle \n\\[(E) : y' +\\frac14y = 20e^{-\\frac14 x},\\]\nd'inconnue $y$, fonction définie et dérivable sur l'intervalle $[0 ; +\\infty[$.\n\n• Déterminer la valeur du réel $a$ tel que la fonction $g$ définie sur l'intervalle $[0 ; +\\infty[$ par $g(x) = axe^{-\\frac14 x}$ soit une solution particulière de l'équation différentielle $(E)$.\n\n• On considère l'équation différentielle \n\\[(E') : y' +\\frac14 y = 0,\\]\nd'inconnue $y$, fonction définie et dérivable sur l'intervalle $[0 ; +\\infty[$.\n\nDéterminer les solutions de l'équation différentielle $(E')$.\n\n• En déduire les solutions de l'équation différentielle $(E)$.\n\n• Déterminer la solution $f$ de l'équation différentielle $(E)$ telle que $f(0) = 8$.\nend{enumerate}\n\n**PARTIE B**\n\nOn considère la fonction $f$ définie sur l'intervalle $[0 ; +\\infty[$ par \n\\[f(x) = (20x + 8)e^{-\\frac14 x}.\\]\n\nOn admet que la fonction $f$ est dérivable sur l'intervalle $[0 ; +\\infty[$ et on note $f'$ sa fonction dérivée sur l'intervalle $[0 ; +\\infty[$. De plus, on admet que $\\lim_{x \\to + \\infty}f(x) = 0$.\n\n• \n \n\n \n• Justifier que, pour tout réel $x$ positif, \n\\[f'(x) = (18 - 5x)e^{-\\frac14 x}.\\]\n\n \n• En déduire le tableau de variations de la fonction $f$. On précisera la valeur exacte du maximum de la fonction $f$ sur l'intervalle $[0 ; +\\infty[$.\n end{enumerate}\n\n• Dans cette question on s'intéresse à l'équation $f(x) = 8$.\n \n\n \n• Justifier que l'équation $f(x) = 8$ admet une unique solution, notée $\\alpha$, dans l'intervalle [14 ; 15].\n \n• Recopier et compléter le tableau ci-dessous en faisant tourner étape par étape la fonction solution\\_equation ci-contre, écrite en langage Python\n\n|c|*{4}{>{\\centering \\arraybackslash}X|}} \n $a$ &14&&&&\n \n $b$ &15&&&&\n \n $b - a$ &1&&&&\n \n $m$ &14,5&&&&\\cellcolor[gray]{0.2}\n \nCondition $f(m) > 8$ &FAUX & & & &\\cellcolor[gray]{0.2}\n \nend{tabularx}\nend{minipage}\n\n{\\footnotesize\n \nfrom math import exp \n\ndef f(x):\n\n return (20*x+8)*exp(-1/4*x)\n\n \n\ndef solution\\_equation():\n\n a,b = 14,15\n\n while b-a > 0.1 :\n\n \n\n m = (a+b)/2\n\n if f(m) > 8:\n\n | a = m\n\n else:\n\n | b = m\n\nend{tabular}\n\n return a,b\n \nend{tabular}}\n\nend{minipage}\n \n• Quel est l'objectif de la fonction solution\\_equation\ndans le contexte de la question ?\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n**PARTIE A**\n\nOn considère l'équation différentielle \n$(E) : y' +\\frac14y = 20e^{-\\frac14 x},$\n\nd'inconnue $y$, fonction définie et dérivable sur l'intervalle $[0 ; +\\infty[$.\n\n• \nSoit $g$ la fonction définie sur l'intervalle $[0 ; +\\infty[$ par $g(x) = axe^{-\\frac14 x}$.\n\nLa fonction linéaire $u$ définie par $u(x) = - \\frac14 x$ est dérivable sur $\\mathbb{R}$ et sur cet intervalle $u'(x) = - \\frac14$.\n\nLa fonction composée $g(u(x)) = axe^{u(x)}$ est elle aussi dérivable sur $\\mathbb{R}$ et sur cet intervalle, $g'(u) = ae^{u(x)} + axu' \\times e^{u(x)} = ae^{-\\frac14 x} + ax \\times \\left(- \\frac14 \\right)e^{-\\frac14 x} = e^{-\\frac14 x}\\left(a - \\frac{ax}{4}\\right)$.\n\nOr $g'(x) + \\frac14g(x) = e^{-\\frac14 x}\\left(a - \\frac{ax}{4}\\right) + \\frac14 \\times axe^{-\\frac14 x} = e^{-\\frac14 x}\\left(a - \\frac{ax}{4} + \\frac{ax}{4} \\right) = ae^{-\\frac14 x}$.\n\nDonc $g$ est solution de l'équation différentielle sur $[0 ; +\\infty[$, si sur cet intervalle :\n\n$ae^{-\\frac14 x} = 20e^{-\\frac14 x} \\iff a = 20$, car quel que soit $x$ réel, $e^{-\\frac14 x} \\ne 0$.\n\nLa fonction $g : x \\longmapsto 20x e^{-\\frac14 x}$ définie sur l'intervalle $[0 ; +\\infty[$ est une solution particulière de l'équation $(E)$.\n\n• On considère l'équation différentielle \n$(E') : y' +\\frac14 y = 0,$\n\nd'inconnue $y$, fonction définie et dérivable sur l'intervalle $[0 ; +\\infty[$.\n\nL'équation $(E')$ peut s'écrire $y' = - \\frac14y$ et on sait que les solutions de cette équation $(E')$ sont les fonctions $f$ définies par:\n\n$f(x) = Ke^{-\\frac14 x}$, avec $K \\in \\mathbb{R}$.\n\n• \nLes solutions $f$ de l'équation $(E)$ sont telles que pour $x \\in [0 ; + \\infty[$, \n\n$f'(x) + \\frac14f(x) = 20e^{- \\frac14 x}$ ou d'après la question 1. :\n\n$f'(x) + \\frac14f(x) = g'(x) + \\frac14g(x) \\iff f'(x) - g'(x) = \\frac14[f(x) - g(x)]$ soit par linéarité de la dérivation :\n\n$(f - g)'(x) + \\frac14[(f - g ](x) = 0$ : ceci signifie que la fonction $f - g$ est solution de $(E')$ c'est-à)dire que \n\n$f(x) - g(x) = Ke^{-\\frac14 x} \\iff f(x) = Ke^{-\\frac14 x} + g(x)$ ou enfin \n$f(x) = Ke^{-\\frac14 x} + 20xe^{-\\frac14 x}\\iff f(x) = (20x + K)e^{-\\frac14 x}$, avec $K \\in \\mathbb{R}$.\n\nLes solutions de $(E)$ sur l'intervalle $[0 ; +\\infty[$ sont donc les fonctions $f$ définies par:\n\n$f(x) = e^{-\\frac14 x}(20x + K)$, avec $K \\in \\mathbb{R}$.\n\n• \nOn a $f(0) = 8 \\iff (20 \\times 0 + K)e^{0} = 8 \\iff K = 8$, donc :\n\n$f(x) = (20x + 8)e^{-\\frac14 x} = 4\\left (5x + 2\\right )e^{-\\frac14 x}$.\nend{enumerate}\n\n**PARTIE B**\n\nOn considère la fonction $f$ définie sur $[0 ; +\\infty[$ par \n$f(x) = (20x + 8)e^{-\\frac14 x}$.\n\n• \n \n\n \n• \n\nLa fo"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-novembre-ex2",
    "title": "Métropole 2024 (Novembre) — Exercice 2",
    "year": 2024,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session Novembre 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-novembre-ex2-u1",
        "exerciseId": "generic-2024-metropole-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "6 points}\n\nOn dispose de deux urnes opaques U$_1$ et U$_2$.\n\nL'urne U$_1$ contient 4 boules noires et 6 boules blanches.\n\nL'urne U$_2$ contient 1 boule noire et 3 boules blanches.\n\nOn considère l'expérience aléatoire suivante :\n\nOn pioche au hasard une boule dans U$_1$ que l'on place dans U$_2$, puis on pioche au hasard une boule dans U$_2$.\n\nOn note:\n\n• $N_1$ l'évènement « Piocher une boule noire dans l'urne U$_1$ ».\n\n• $N_2$ l'évènement « Piocher une boule noire dans l'urne U$_2$ ».\nend{itemize}\n\nPour tout évènement $A$, on note $\\overline{A}$ son évènement contraire.\n\n**PARTIE A**\n\n• On considère l'arbre de probabilités ci-contre.\n \n\n \n• Justifier que la probabilité de piocher une boule noire dans l'urne U$_2$ sachant qu'on a pioché une boule blanche dans l'urne U$_1$ est $0,2$.\n \n• Recopier et compléter l'arbre de probabilités ci-contre, en faisant apparaître sur chaque branche les probabilités des évènements concernés, sous forme décimale.\n end{enumerate}\nend{enumerate}\nend{minipage}\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 1cm,levelsep=2.5cm]{\\TR{}}\n{\\pstree{\\TR{$N_1$ }}\n {\\TR{$N_2$}\n \\TR{$\\overline{N_2}$} \n }\n\\pstree{\\TR{$\\overline{N_1}$ }}\n {\\TR{$N_2$}\\ncput*{0,2}\n \\TR{$\\overline{N_2}$} \n }\n}\nend{center}\nend{minipage}\n\n• Calculer la probabilité de piocher une boule noire dans l'urne U$_1$ et une boule noire dans l'urne U$_2$.\n\n• Justifier que la probabilité de piocher une boule noire dans l'urne U$_2$ est égale à 0,28.\n\n• On a pioché une boule noire dans l'urne U$_2$\n\nCalculer la probabilité d'avoir pioché une boule\nblanche dans l'urne U$_1$ . On donnera le résultat sous forme décimale arrondie à $10^{-2}$.\nend{enumerate}\n\n**PARTIE B**\n\n$n$ désigne un entier naturel non nul.\n\nL'expérience aléatoire précédente est répétée $n$ fois de façon identique et indépendante, c'est-à-dire que les urnes U$_1$ et U$_2$ sont remises dans leur configuration initiale, avec respectivement 4 boules noires et 6 boules blanches dans l'urne U$_1$ et 1 boule noire et 3 boules blanches dans l'urne U$_2$, entre chaque expérience.\n\nOn note $X$ la variable aléatoire qui compte le nombre de fois où on pioche une boule noire dans l'urne U$_2$.\n\nOn rappelle que la probabilité de piocher une boule noire dans l'urne U$_2$ est égale à 0,28 et celle de piocher une boule blanche dans l'urne U$_2$ est égale à 0,72.\n\n• Déterminer la loi de probabilité suivie par $X$. J",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "6 points}\n\nOn dispose de deux urnes opaques U$_1$ et U$_2$.\nL'urne U$_1$ contient 4 boules noires et 6 boules blanches.\nL'urne U$_2$ contient 1 boule noire et 3 boules blanches.\n\nOn considère l'expérience aléatoire suivante :\non pioche au hasard une boule dans U$_1$ que l'on place dans U$_2$, puis on pioche au hasard une boule dans U$_2$.\n\n• $N_1$ l'évènement « Piocher une boule noire dans l'urne U$_1$ ».\n\n• $N_2$ l'évènement « Piocher une boule noire dans l'urne U$_2$ ».\nend{list}\n\nPour tout évènement $A$, on note $\\overline{A}$ son évènement contraire.\n\n**PARTIE A**\n\n• \n \n\n \n• \nSi on a pioché une boule blanche dans U$_1$ et qu'on l'a mise dans U$_2$, il y a dans l'urne U$_2$ 1 boule noire et 4 boules blanches.\nLa probabilité de piocher alors une boule noire dans l'urne U$_2$ est $P_{\\overline{N_1}}\\left (N_2\\right ) = \\frac{1}{5}=0,2$. \n \n \n• \nDans U$_1$ il y a 4 boules noires et 6 boules blanches donc la probabilité de piocher une boule noire est $P\\left (N_1\\right )=\\frac{4}{10}=0,4$. \n\nSi on a pioché une boule noire dans U$_1$ et qu'on l'a mise dans U$_2$, il y a dans l'urne U$_2$ 2 boules noires et 3 boules blanches.\nLa probabilité de piocher alors une boule noire dans l'urne U$_2$ est $P_{N_1}\\left (N_2\\right )= \\frac{2}{5}=0,4$. \n \n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 1cm,levelsep=2.5cm]{\\TR{}}\n{\\pstree{\\TR{$N_1$ }\\ncput*{$\\blue 0,4$}}\n {\\TR{$N_2$}\\ncput*{$\\blue 0,4$}\n \\TR{$\\overline{N_2}$}\\ncput*{$\\blue 0,6$}\n }\n\\pstree{\\TR{$\\overline{N_1}$ }\\ncput*{$\\blue 0,6$}}\n {\\TR{$N_2$}\\ncput*{$0,2$}\n \\TR{$\\overline{N_2}$}\\ncput*{$\\blue 0,8$}\n }\n}\nend{center}\n\n end{enumerate}\n\n• La probabilité de piocher une boule noire dans l'urne U$_1$ et une boule noire dans l'urne U$_2$ est:\n$P\\left ( N_1 \\cap N_2 \\right ) = P\\left (N_1\\right ) \\times P_{N_1}\\left (N_2\\right ) = 0,4\\times 0,4 = 0,16$.\n\n• On cherche la probabilité de piocher une boule noire dans l'urne U$_2$.\n\n D'après la formule des probabilités totales:\n\n$P\\left (N_2\\right ) = P\\left ( N_1 \\cap N_2 \\right ) + P\\left ( \\overline{N_1} \\cap N_2 \\right )= 0,16 + 0,6 \\times 0,2 = 0,28$.\n\n• On a pioché une boule noire dans l'urne U$_2$.\n\nLa probabilité d'avoir pioché une boule blanche dans l'urne U$_1$ est:\n\n$P_{N_2}\\left (\\overline{N_1}\\right ) = \\frac{P\\left ( N_2 \\cap \\overline{N_1} \\right )}{P\\left (N_2\\right ) } = \\frac{0,12}{0,28} = \\frac37 \\approx 0,43$.\n\nend{enumerate}\n\n**PARTIE B**\n\n$n$ désigne un entier naturel non nul.\n\nL'expérience aléatoire précédente est répétée $n$ fois de façon identique et indépendante, c'est-à-dire que les urnes U$_1$ et U$_2$ sont remises dans leur co"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-novembre-ex3",
    "title": "Métropole 2024 (Novembre) — Exercice 3",
    "year": 2024,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session Novembre 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-novembre-ex3-u1",
        "exerciseId": "generic-2024-metropole-novembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "4 points}\n\nRépondre par VRAI ou FAUX à chacune des affirmations suivantes et justifier votre réponse.\n Toute réponse non justifiée ne sera pas prise en compte dans la notation.\n\nToutes les questions de cet exercice sont indépendantes.\n\n• On considère la suite $(u_n)$ définie pour tout entier naturel non nul $n$ par \n\\[u_n = \\frac{25 + (- 1)^n}{n}.\\]\n\n**Affirmation 1 :** La suite $(u_n)$ est divergente.\n\n• On considère la suite $(w_n)$ définie pour tout entier naturel $n$ par $\\left\\{\n\nw_0&=&1\nw_{n+1}&=&\\frac{w_n}{1 + w_n}\nend{array}\\right.$\n\nOn admet que pour tout entier naturel $n, w_n > 0$.\n\nOn considère la suite $(t_n)$ définie pour tout entier naturel $n$ par $t_n =\\frac{k}{w_n}$ où $k$ est un nombre réel strictement positif.\n\n**Affirmation 2 :** La suite $(t_n)$ est une suite arithmétique strictement croissante.\n\n• On considère la suite $(v_n)$ définie pour tout entier naturel $n$ par $\\left\\{\nv_0&=&1\n\nv_{n+1}&=&\\ln \\left(1 + v_n\\right)\nend{array}\\right.$\n\nOn admet que pour tout entier naturel $n, v_n > 0$.\n\n**Affirmation 3 :** La suite $(v_n)$ est décroissante.\n\n• On considère la suite $(I_n)$ définie pour tout entier naturel $n$ par $I_n = \\int_1^{\\text{e}} [\\ln (x)]^n \\text{d}x$.\n\n**Affirmation 4 :** Pour tout entier naturel $n, I_{n+1} = e - (n + 1) I_n$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_suites_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "4 points}\n\n• On considère la suite $(u_n)$ définie pour tout $n$ non nul par \n$u_n = \\frac{25 + (- 1)^n}{n}.$\n\n**Affirmation 1 :** La suite $(u_n)$ est divergente.\n\nPour tout $n$ non nul, on a:\n$ -1 \\leqslant (-1)^n \\leqslant +1$\ndonc $ 25-1 \\leqslant 25+(-1)^n \\leqslant 25+1$\ndonc $ 24 \\leqslant 25+(-1)^n \\leqslant 26$\ndonc $ \\frac{24}{n} \\leqslant \\frac{25+(-1)^n}{n} \\leqslant \\frac{26}{n}$\ndonc $ \\frac{24}{n} \\leqslant u_n \\leqslant \\frac{26}{n}$\n\nOr $\\lim_{n\\to +\\infty} \\frac{24}{n} = \\lim_{n\\to +\\infty} \\frac{26}{n} = 0$ donc, d'après le théorème des gendarmes, on peut déduire que la suite $(u_n)$ est convergente et que $\\lim_{n\\to +\\infty} u_n=0$.\n\n **Affirmation 1 fausse**\n\n• On considère la suite $(w_n)$ définie pour tout entier naturel $n$ par $\\left\\{\n l}\nw_0&1\nw_{n+1}&\\frac{w_n}{1 + w_n}\nend{array}\\right.$\n\nOn admet que pour tout entier naturel $n, w_n > 0$n et on considère la suite $(t_n)$ définie pour tout entier naturel $n$ par $t_n =\\frac{k}{w_n}$ où $k$ est un nombre réel strictement positif.\n\n**Affirmation 2 :** La suite $(t_n)$ est une suite arithmétique strictement croissante.\n\nPour tout $n$, on a: $t_{n+1}\n= \\frac{k}{w_{n+1}}\n= \\frac{k}{\\frac{w_n}{1+w_n}}\n= \\frac{k\\left (1+w_n\\right )}{w_n}\n= \\frac{k+kw_n}{w_n}\n=\\frac{k}{w_n} +k\n=t_n+k$\n\nDonc la suite $(t_n)$ est arithmétique de raison $k$.\n\nDe plus, $k>0$ donc la suite $(t_n)$ est strictement croissante.\n\n **Affirmation 2 vraie**\n\n• On considère la suite $(v_n)$ définie pour tout entier naturel $n$ par \n$\\left\\{\n l}\nv_0&1\n\nv_{n+1}&\\ln \\left(1 + v_n\\right)\nend{array}\\right.$\n\nOn admet que pour tout entier naturel $n$, $v_n > 0$,\n\n**Affirmation 3 :** La suite $(v_n)$ est décroissante.\n\nSoit $\\mathcal{P}_n$ la propriété: $v_n>v_{n+1}$.\n\nOn va démontrer par récurrence que cette propriété est vraie pour tout $n$.\n\n• **Initialisation**\n\n$v_0=1$ et $v_1=\\ln\\left (1+v_0\\right ) = \\ln\\left (2\\right ) \\approx 0,69$; donc $v_0>v_1$.\n\nLa propriété est vraie pour $n=0$.\n\n• **Hérédité**\n\nOn suppose que $v_n > v_{n+1}$; c'est l'hypothèse de récurrence.\n\n$v_n > v_{n+1}$ donc $1+v_n > 1+v_{n+1}$\n\nOr la fonction ln est croissante sur $]0 ; +\\infty[$ donc\n$\\ln\\left (1+v_n\\right ) >\\ln\\left ( 1+v_{n+1}\\right )$, ce qui veut dire que\n$v_{n+1} > v_{n+2}$.\nLa propriété est donc héréditaire.\n\n• **Conclusion**\n\nLa propriété est vraie au rang 0. Elle est héréditaire pour tout $n\\geqslant 0$. Donc, d'après le principe de récurrence, elle est vraie pour tout $n\\geqslant 0$.\nend{list}\n\nOn a démontré que, pour tout $n\\geqslant 0$, on avait: $v_{n} > v_{n+1}$; donc la suite $(v_n)$ est décroissante.\n\n **Affirmatio"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-novembre-ex4",
    "title": "Métropole 2024 (Novembre) — Exercice 4",
    "year": 2024,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session Novembre 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-novembre-ex4-u1",
        "exerciseId": "generic-2024-metropole-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5 points}\n\nL'objectif de cet exercice est de déterminer la distance entre deux droites non coplanaires.\n\nPar définition, la distance entre deux droites non coplanaires de l'espace, $(d_1)$ et $(d_2)$ est la longueur du segment [EF], où E et F sont des points appartenant respectivement à $(d_1)$ et à $(d_2)$ tels que la droite (EF) est orthogonale à $(d_1)$ et $(d_2)$.\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nSoit $(d_1)$ la droite passant par A$(1 ; 2 ; -1)$ de vecteur directeur $\\vec{u_1}\\begin{pmatrix}1\n2\n0end{pmatrix}$ et $(d_2)$ la droite dont une représentation paramétrique est : \n$\\left\\{\n\nx&=&0\ny &=& 1 + t\nz &=& 2 + t\n\nend{array}\\right., t \\in \\mathbb{R}.$\n\n• Donner une représentation paramétrique de la droite $(d_1)$\n\n• Démontrer que les droites $(d_1)$ et $(d_2)$ sont non coplanaires.\n\n• Soit $\\mathcal{P}$ le plan passant par A et dirigé par les vecteurs non colinéaires $\\vec{u_1}$ et $\\vec{w}\\begin{pmatrix}2\n-1\n1\nend{pmatrix}$.\n\nJustifier qu'une équation cartésienne du plan $\\mathcal{P}$ est : $-2x +y +5z +5 = 0$.\n\n• \n \n\n \n• Sans chercher à calculer les coordonnées du point d'intersection, justifier que la droite\n$(d_2)$ et le plan $\\mathcal{P}$ sont sécants.\n \n• On note F le point d'intersection de la droite $(d_2)$ et du plan $\\mathcal{P}$.\n \nVérifier que le point F a pour coordonnées $\\left(0 ; - \\frac53 ; - \\frac23\\right)$.\nend{enumerate}\nend{enumerate}\n \nSoit $(\\delta)$ la droite passant par F et de vecteur directeur $\\vec{w}$. On admet que les droites $(\\delta)$ et $(d_1)$ sont sécantes en un point E de coordonnées $\\left( -\\frac23 ; - \\frac43 ; -1\\right)$.\n\n \n\n• \n \n\n \n• Justifier que la distance EF est la distance entre les droites $(d_1)$ et $(d_2)$. \n \n• Calculer la distance entre les droites $(d_1)$ et $(d_2)$.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nL'objectif de cet exercice est de déterminer la distance entre deux droites non coplanaires.\n\nSoit $(d_1)$ la droite passant par A$(1 ; 2 ; -1)$ de vecteur directeur $\\vec{u_1}\\begin{pmatrix}1\n2\n0end{pmatrix}$ et $(d_2)$ la droite dont une représentation paramétrique est : \n$\\left\\{\n\nx&=&0\ny &=& 1 + t\nz &=& 2 + t\n\nend{array}\\right., t \\in \\mathbb{R}.$\n\n• \n\nOn a $M(x ; y ; z) \\in (d_1) \\iff \\text{il existe } t' \\in \\mathbb{R}, \\text{tel que } \\vec{\\text{A}M} = t'\\vec{u_1} \\iff $\n\n$\\left\\{\n\nx- 1&=&1t'\n\ny - 2&=&2t'\n\nz-(-1)&=&0t'\nend{array}\\right. t \\in \\mathbb{R} \\iff \\left\\{\n\nx &=&1 + t'\n\ny &=&2 + 2t'\n\nz&=&- 1\nend{array}\\right. t \\in \\mathbb{R} $.\n\n• On démontre que les droites $(d_1)$ et $(d_2)$ sont non coplanaires.\n\n$\\bullet $ $(d_2)$ a pour vecteur directeur le vecteur $\\vec{u_2}\\begin{pmatrix}0\n1\n1end{pmatrix}$ et ce vecteur n'est pas colinéaire à $\\vec{u_1}$ : les droites $(d_1)$ et $(d_2)$ ne sont pas parallèles.\n\n$\\bullet $ $(d_1)$ et $(d_2)$ sont sécantes s'il existe $t$ et $t'$ deux réels tels que :\n\n$\\left\\{\n\n0&=&1 + t'\n\n1 + t&=&2 + 2t'\n\n2 + t &=&-1 \n\nend{array}\\right.\\iff \\left\\{\n\n-1&=& t'\n\nt & =&1 + 2t'\n\nt &=&-3 \n\nend{array}\\right.\\iff \\left\\{\n\n-1&=& t'\n\nt & =&-1 \n\nt &=&-3 \n\nend{array}\\right.$ : ce système n'a pas de solution.\n\nConclusion : les deux droites ne sont ni parallèles ni sécantes, elles sont donc non coplanaires.\n\n• Soit $\\mathcal{P}$ le plan passant par A et dirigé par les vecteurs non colinéaires $\\vec{u_1}$ et $\\vec{w}\\begin{pmatrix}2\n-1\n1\nend{pmatrix}$.\n\nOn va justifier qu'une équation cartésienne du plan $\\mathcal{P}$ est : $-2x + y + 5z + 5 = 0$.\n\nSi un point $M(x ; y ; z)$ appartient au plan défini par le point A et les deux vecteurs $\\vec{u_1}$ et $\\vec{w}$, on sait que il existe $\\alpha$ et $\\beta$ tels que :\n$\\vec{\\text{A}M} = \\alpha\\vec{u_1} + \\beta\\vec{w}$,\n\nsoit avec les coordonnées :\n$\\left\\{\n\nx - 1&=&1\\alpha + 2\\beta\n\ny - 2&=&2\\alpha - 1\\beta\n\nz + 1&=&0\\alpha + 1\\beta\nend{array}\\right. \\iff \\left\\{\n\nx &=&\\alpha + 2\\beta + 1\n\ny &=&2\\alpha - \\beta + 2\n\nz&=&\\beta - 1\nend{array}\\right.$\n\nOr quels que soient $\\alpha$ et $\\beta$ :\n\n${\\red - 2}(\\alpha + 2\\beta + 1) + {\\red 1}(2\\alpha - \\beta + 2) + {\\red 5}(\\beta - 1)+ {\\red 5} = -2\\alpha - 4\\beta - 2 + 2\\alpha - \\beta + 2 + 5\\beta - 5 + 5 = 0$.\n\nDonc une équation cartésienne du plan est ${\\red -2}x + {\\red 1}y + {\\red 5}z + {\\red 5} = 0$.\n\n• \n \n\n \n• \n\nOn a vu que $(d_1)$ et $(d_2)$ ne sont pas coplanaires donc $(d_2)$ ne peut appartenir au plan précédent et $(d_1)$ et $(d_2)$ ne sont pas parallèles donc la droite $(d_2)$ est sécante au plan $\\mathcal{P}$.\n\nemph{A"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-sud-novembre-ex1",
    "title": "Amérique du Sud 2024 (Novembre) — Exercice 1",
    "year": 2024,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session Novembre 2024 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2024-amerique-du-sud-novembre-ex1-u1",
        "exerciseId": "generic-2024-amerique-du-sud-novembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\nVoici la répartition des principaux groupes sanguins des habitants de France:\n\n\\psset{xunit=1.2cm,yunit=0.25cm}\n [Figure] \n\nemph{\\scriptsize Source : https://fr.statista.com!statistiques/6 56036/ groupes-sanguins-repartition-rh- france/}\n\nend{center}\n\nA+, O+, B+, A$-$, O$-$, AB+, B$-$ et AB$-$ sont les différents groupes sanguins combinés aux rhésus.\n\nPar exemple: A + est le groupe sanguin A de rhésus +.\n\nUne expérience aléatoire consiste à choisir une personne au hasard dans la population française et à déterminer son groupe sanguin et son rhésus.\n\nDans l'exercice, on adopte les notations du type :\n\n$A$ + est l'évènement « la personne est de groupe sanguin A et de rhésus + » \n\n$A -$ est l'évènement « la personne est de groupe sanguin A et de rhésus $-$ »\n\n$A$ est l'évènement « la personne est de groupe sanguin A »\n\nLes parties 1 et 2 sont indépendantes.\n\n**Partie 1**\n\nOn note $Rh$ + l'évènement « La personne est de rhésus positif ».\n\n• Justifier que la probabilité que la personne choisie soit de rhésus positif est égale à 0,849.\n\n• Démontrer à l'aide des données de l'énoncé que $P_{Rh+}(A) = 0,450$ à 0,001 près.\n\n• Une personne se souvient que son groupe sanguin est AB mais a oublié son rhésus.\n\nQuelle est la probabilité que son rhésus soit négatif ? Arrondir le résultat à 0,001 près.\nend{enumerate}\n\n**Partie 2**\n\nDans cette partie, les résultats seront arrondis à $0,001$ près.\n\nUn donneur universel de sang est une personne de groupe sanguin O et de rhésus négatif. On rappelle que 6,5 \\% de la population française est de groupe O$-$.\n\n• On considère $50$ personnes choisies au hasard dans la population française et on note $X$ la variable aléatoire qui compte le nombre de donneurs universels.\n \n\n \n• Déterminer la probabilité que 8 personnes soient des donneurs universels. Justifier votre réponse.\n \n• On considère la fonction ci-dessous nommée \\texttt{proba} d'argument k écrite en langage Python.\n \n\n \ndef proba(k):\n\n p=0\n\n for i in range(k+1):\n\n p = p + binomiale(i,50,0.065)\n \n return p\n \nend{tabular}\nend{center}\nCette fonction utilise la fonction binomiale d'argument $i, n$ et $p$, créée pour l'occasion, qui renvoie la valeur de la probabilité $P(X = i)$ dans le cas où $X$ suit une loi binomiale de paramètres $n$ et $p$.\n\nDéterminer la valeur numérique renvoyée par la fonction \\texttt{proba} lorsqu'on saisit \\texttt{proba(8)} dans la console Pytho",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nVoici la répartition des principaux groupes sanguins des habitants de France:\n\n\\scalebox{0.7}{\n\\psset{xunit=1.2cm,yunit=0.25cm}\n [Figure] \n\n}\nend{center}\n\nUne expérience aléatoire consiste à choisir une personne au hasard dans la population française et à déterminer son groupe sanguin et son rhésus.\n\n**Partie 1**\n\n• \nLe pourcentage de personne ayant un rhésus positif est:\n$38,2+36,5+7,7+2,5$ soit $84,9 \\%$.\nDonc la probabilité $P\\left (Rh+\\right )$ que la personne choisie soit de rhésus positif est égale à $0,849$.\n\n• \nOn cherche $P_{Rh+}(A)= \\frac{P\\left (Rh+ \\cap A\\right )}{P\\left (Rh+\\right )}\n= \\frac{P\\left (A+\\right )}{P\\left (Rh+\\right )}$\n\nIl y a $38,2 \\%$ de personnes A+ dans la population donc $P\\left (A+\\right )=0,382$.\n\nDonc $P_{Rh+}(A)= =\\frac{0,382}{0,849}\\approx 0,450$.\n\n• Une personne se souvient que son groupe sanguin est AB mais a oublié son rhésus.\n\nLa probabilité que son rhésus soit négatif est:\n$P_{AB}\\left (Rh-\\right ) = \\frac{P\\left (Rh- \\cap AB\\right )}{P\\left (AB\\right )}\n= \\frac{P\\left (AB-\\right )}{P\\left (AB\\right )}.$\n\nIl y a $0,4 \\%$ de personnes AB-- dans la population donc $P\\left (AB-\\right )=0,004$.\n\n$2,5+0,4=2,9$ donc il y a $2,9 \\%$ de personnes AB dans la population donc $P\\left (AB\\right )=0,029$.\n\n$\\frac{0,004}{0,029}\\approx 0,138$ donc la probabilité que son rhésus soit négatif est $0,138$ à $0,001$ près.\n\nend{enumerate}\n\n**Partie 2**\n\nUn donneur universel de sang est une personne de groupe sanguin O et de rhésus négatif. On rappelle que $6,5 \\%$ de la population française est de groupe O$-$ donc $P\\left (O-\\right )=0,065$.\n\n• On considère $50$ personnes choisies au hasard dans la population française et on note $X$ la variable aléatoire qui compte le nombre de donneurs universels.\n \n\n \n• \nLe choix au hasard de 50 personnes peut être assimilé à un tirage avec remise donc la variable aléatoire $X$ qui compte le nombre de donneurs universels suit la loi binomiale de paramètres $n=50$ et $p=0,065$.\n\nLa probabilité que 8 personnes soient des donneurs universels est donc:\n\n$P\\left( X=8\\right ) = \\binom{50}{8}\\times 0,065^{8}\\times \\left (1-0,065\\right )^{50-8} \\approx 0,010$.\n\n \n• On considère la fonction ci-dessous nommée \\texttt{proba} d'argument \\texttt{k} écrite en langage Python.\n \n\n\\ttfamily\n\n \ndef proba(k):\n\n p = 0\n\n for i in range(k+1):\n\n p = p + binomiale(i , 50 , 0.065)\n \n return p\n \n \nend{tabular}\nend{center}\n\nCette fonction utilise la fonction \\texttt{binomiale} d'argument $i, n$ et $p$, créée pour l'occasion, qui renvoie la valeur de la probabilité $P(X = i)$ dans le cas où $X$ suit une loi binomi"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-sud-novembre-ex2",
    "title": "Amérique du Sud 2024 (Novembre) — Exercice 2",
    "year": 2024,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session Novembre 2024 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2024-amerique-du-sud-novembre-ex2-u1",
        "exerciseId": "generic-2024-amerique-du-sud-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}\n\nCet exercice contient 5 affirmations.\n\nPour chaque affirmation, répondre par VRAI ou FAUX en justifiant la réponse.\n\nToute absence de justification ou justification incorrecte ne sera pas prise en compte dans la notation.\n\n**Partie 1**\n\nOn considère la suite $(u_n)$ définie par:\n\n$u_0 = 10$ et pour tout entier naturel $n, u_{n+1} = \\frac13 u_n + 2$.end{center}\n\n• **Affirmation 1** : La suite $(u_n)$ est décroissante minorée par 0.\n\n• **Affirmation 2** : $\\lim_{n \\to + \\infty} u_n = 0$.\n\n• **Affirmation 3** : La suite $(v_n)$ définie pour tout entier naturel $n$ par $v_n = u_n - 3$ est géométrique.\nend{enumerate}\n\n**Partie 2**\n\nOn considère l'équation différentielle $(E) : y' = \\frac32 y + 2$ d'inconnue $y$, fonction définie et \ndérivable sur $\\mathbb{R}$\n\n• **Affirmation 4** : Il existe une fonction constante solution de l'équation différentielle (E).\n\n• Dans un repère orthonormé (O; \\vec{i}, \\vec{j}){} on note $\\mathcal{C}_f$ la courbe représentative de la fonction $f$ solution de $(E)$ telle que $f(0) = 0$.\n\n• **Affirmation 5** : La tangente au point d'abscisse 1 de $\\mathcal{C}_f$ a pour coefficient directeur $2 e^{\\frac32}$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n**Partie 1**\n\n$u_0 = 10$ et pour tout entier naturel $n, u_{n+1} = \\frac13 u_n + 2$.end{center}\n\n• **Affirmation 1** : Vraie \nDémonstration par récurrence :\n\nsoit $P_n$ la proposition : « $0 \\leqslant u_{n+1} \\leqslant u_n $ ».\n\nemph{Initialisation} : $I_0 = 10$ et $I_1 = \\frac13 \\times 10 + 2 = \\frac{10}{3} + \\frac63 = \\frac{16}{3} < \\frac{30}{3}$, soit $0\\leqslant I_1 \\leqslant I_0$ : la proposition est vraie au rang $0$ ;\n\nemph{Hérédité} : supposons que pour $n \\in \\mathbb{N}$, $0\\leqslant u_{n+1} \\leqslant u_n$ ; il en résulte par produit par le réel positif $\\frac13$ que $0 \\leqslant \\frac13 u_{n+1} \\leqslant \\frac13 u_n$ puis par somme avec 2 :\n\n$2 \\leqslant \\frac13 u_{n+1} + 2 \\leqslant \\frac13 u_n + 2$, soit finalement :\n\n$2 \\leqslant u_{n+2} \\leqslant u_{n+1}$ : la proposition est vraie au rang $n + 1$.\n\nemph{Conclusion} : la proposition est vraie au rang 0 et si elle est vraie au rang $n \\in \\mathbb{N}$ elle l'est aussi au rang $n + 1$. D'après le principe de récurrence quel que soit $n \\in \\mathbb{N}, $\n\n$ 0 < 2 \\leqslant u_{n+1} \\leqslant u_n$, autrement dit la suite est décroissante et minorée par $0$.\n\n• **Affirmation 2** : Fausse\n\nEn effet dans la question précédente on a montré au moment de l'hérédité que pour $n \\in \\mathbb{N}, u_{n+1} \\geqslant 2$, donc pour $n\\in \\mathbb{N}, u_n \\geqslant 2 > 0$ : la limite de la suite ne peut être nulle.\n\n• **Affirmation 3** : Vraie .\n\n$v_{n+1} = u_{n+1} - 3 = \\frac13u_n + 2 - 3 = \\frac13u_n - 1 = \\frac13(u_n - 3) = \\frac13v_n$.\n\nL'égalité $v_{n+1} = \\frac13v_n$ vraie pour tout naturel $n$ montre que le suite $(v_n)$ est une suite géométrique de raison $\\frac13$ et de premier terme $v_0 = u_0 - 3 = 10 - 3 = 7$.\n\nOn sait qu'alors pour $n \\in \\mathbb{N}, v_n = v_0 \\times q^n$ (avec $q$ raison de la suite), soit $v_n = 7\\times \\left(\\frac13\\right)^n$.\n\nComme $0 < \\frac13 < 1$, on sait que $\\lim_{n \\to + \\infty} v_n = 0$ et il en résulte que $\\lim_{n \\to + \\infty} u_n = 3$, ce qui améliore le résultat de la question précédente.\nend{enumerate}\n\n**Partie 2**\n\nOn considère l'équation différentielle $(E) : y' = \\frac32 y + 2$ d'inconnue $y$, fonction définie et \ndérivable sur $\\mathbb{R}$\n\n• **Affirmation 4** : Vraie. Il existe une fonction constante solution de l'équation différentielle (E).\n\nSoit $g$ la fonction constante définie sur $\\mathbb{R}$ par $g(x) = K$, avec $K \\in \\mathbb{R}$ ; alors $g'(x) = 0$.\n\n$g$ est donc solution de l'équation différentielle si \n\n$g'(x) = \\frac32g(x) + 2 \\iff 0 = \\frac32 \\times K + 2 \\iff \\frac32K = - 2 \\iff K= - \\frac43$.\n\n• Dans un repère orthonormé (O; \\vec{i},"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-sud-novembre-ex3",
    "title": "Amérique du Sud 2024 (Novembre) — Exercice 3",
    "year": 2024,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session Novembre 2024 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2024-amerique-du-sud-novembre-ex3-u1",
        "exerciseId": "generic-2024-amerique-du-sud-novembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "5 points}\n\n**Partie 1**\n\nOn considère la fonction $f$ définie sur l'ensemble des nombres réels $\\mathbb{R}$ par :\n\\[f(x) = \\left(x^2 - 4\\right)e^{-x}.\\]\n\nOn admet que la fonction $f$ est dérivable sur $\\mathbb{R}$ et on note $f'$ sa fonction dérivée.\n\n• Déterminer les limites de la fonction $f$ en $-\\infty$ et en $+\\infty$.\n\n• Justifier que pour tout réel $x, f'(x) = \\left(-x^2 + 2x + 4\\right)e^{-x}$.\n\n• En déduire les variations de la fonction $f$ sur $\\mathbb{R}$.\nend{enumerate}\n\n**Partie 2**\n\nOn considère la suite $(I_n)$ définie pour tout entier naturel $n$ par $I_n = \\int_{-2}^0 x^ne^{-x} \\text{d}x$.\n\n• Justifier que $I_0 = e^2 - 1$.\n\n• En utilisant une intégration par partie, démontrer l'égalité :\n\n\\[I_{n+1} = (- 2)^{n+1} \\text{e}^2 + (n + 1)I_n.\\]\n\n• En déduire les valeurs exactes de $I_1$ et de $I_2$.\nend{enumerate}\n\n**Partie 3**\n\n• Déterminer le signe sur $\\mathbb{R}$ de la fonction $f$ définie dans la partie 1.\n\n• On a représenté ci-contre la courbe $\\mathcal{C}_f$ de la fonction $f$ dans un repère orthonormé (O; \\vec{i}, \\vec{j}).\n\nLe domaine $D$ du plan hachuré ci-contre est délimité par la courbe $\\mathcal{C}_f$, l'axe des abscisses et l'axe des ordonnées.\n\nCalculer la valeur exacte, en unité d'aire, de l'aire $S$ du domaine $D$.\nend{enumerate}\nend{minipage}\n\n\\psset{unit=0.5cm}\n [Figure] \nend{minipage}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n**Partie 1**\n\nOn considère la fonction $f$ définie sur l'ensemble des nombres réels $\\mathbb{R}$ par :\n\\[f(x) = \\left(x^2 - 4\\right)e^{-x}.\\]\n\n• Limites :\n\n$\\bullet $ : en $- \\infty$ : de $\\lim_{x \\to - \\infty}x^2 = + \\infty$ d'où \n$\\lim_{x \\to - \\infty}x^2 - 4 = + \\infty$ et $\\lim_{x \\to - \\infty}e^{-x} =\n + \\infty$ on en déduit par produit de limites que $\\lim_{x \\to - \\infty} f(x) = + \\infty$ ;\n\n$\\bullet $ : en $+ \\infty$ $f(x) = x^2e^{-x} - 4e^{-x}$ : on sait que \n\n$\\lim_{x \\to + \\infty}4e^{-x} = 0$ et que $\\lim_{x \\to + \\infty}x^2e^{-x} = \\lim_{x \\to + \\infty}\\frac{x^2}{e^x} = 0$ (puissances comparées), donc :\n\n$\\lim_{x \\to + \\infty} f(x) = 0$.\n\n• \n$f$ est dérivable comme produit de deux fonctions dérivables sur $\\mathbb{R}$. Sur cet intervalle :\n\n$f'(x) = 2xe^{-x} + \\left(x^2 - 4\\right) \\times (- 1)e^{-x} = e^{-x}(2x - x^2 + 4) = \\left(- x^2 + 2x + 4\\right)e^{-x}$.\n\n• \nOn sait que quel que soit $x \\in\\mathbb{R}, e^{-x} > 0$, donc le signe de $f'(x)$ est celui du trinôme $- x^2 + 2x + 4$.\n\nOn a $- x^2 + 2x + 4 = -\\left(x^2 - 2x - 4\\right) = -\\left[(x - 1)^2 - 1 - 4\\right] = -\\left[(x - 1)^2 - 5\\right] =$\n\n$- x^2 + 2x + 4 = - \\left(x - 1 + \\sqrt 5\\right)\\left(x - 1 - \\sqrt 5\\right)$ : ce trinôme a deux racines $1 - \\sqrt 5$ et $1 + \\sqrt 5$.\n\nOn sait que le trinôme a le signe de $a = -1$, donc est négatif sauf sur l'intervalle \n\n$\\left[1 - \\sqrt 5 ; 1 + \\sqrt 5\\right]$ où il est positif.\n\nOn a donc le tableau de variations :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nOn a $f\\left(1 - \\sqrt 5\\right) = \\left(2 - 2\\sqrt 5 \\right)e^{\\sqrt 5 - 1} \\approx - 8,5$ ;\n\n$f\\left(1 + \\sqrt 5\\right) = \\left(2 + 2\\sqrt 5 \\right)e^{\\sqrt 5 -+ 1} \\approx 0,25$ ;\n\n$f(0) = - 4$\nend{enumerate}\n\n**Partie 2**\n\nOn considère la suite $(I_n)$ définie pour tout entier naturel $n$ par $I_n = \\int_{-2}^0 x^ne^{-x} \\text{d}x$.\n\n• \n$I_0 = \\int_{-2}^0 e^{-x} \\text{d}x = \\left[- e^{-x}\\right]_{-2}^0 = - e^{0} - e^{2} = e^2 - 1$.\n\n• \nOn calcule $I_n$ en faisant une intégration par partie : on a \n\n$\\left\\{\n\nu(x) &=& e^{-x}&u'(x) &=& - e^{-x}\n\nv'(x)&=&x^n&v(x) &=&\\frac{x^{n+1}}{n+1}\n\nend{array}\\right.$ on a \n\n$I_n = \\left[e^{-x} \\times \\frac{x^{n+1}}{n+1}\\right]_{-2}^0\n - \\int_{-2}^0 - e^{-x}\\frac{x^{n+1}}{n+1} = 0 - \\frac{(-2)^{n+1}e^{2}}{n + 1} + \\frac{1}{n+1}\\int_{-2}^0 e^{-x}x^{n+1} \\text{d}x = $\n\n$- \\frac{(-2)^{n+1}e^{2}}{n + 1} + \\frac{I_{n+1}}{n + 1}$,\n\ndonc $I_n = - \\frac{(-2)^{n+1}e^{2}}{n + 1} + \\frac{I_{n+1}}{n + 1}$ et en multipliant chaque membre par $n + 1$,\n\n$(n + 1)I_n = -(- 2)^{n+1}e^2 + I_{n+1} \\iff I_{n+1} = (- 2)^{n+1} \\text{e}^2 + (n + 1)"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-sud-novembre-ex4",
    "title": "Amérique du Sud 2024 (Novembre) — Exercice 4",
    "year": 2024,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session Novembre 2024 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2024-amerique-du-sud-novembre-ex4-u1",
        "exerciseId": "generic-2024-amerique-du-sud-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5 points}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère les trois points A(3 ; 0 ; 0), B(0 ; 2 ; 0) et C(0 ; 0 ; 2).\n\n\\psset{unit=0.8cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nL'objectif de cet exercice est de démontrer la propriété suivante :\n\n« Le carré de l'aire du triangle ABC est égal à la somme des carrés des aires des trois autres faces du tétraèdre OABC »,\n\n**Partie 1 : Distance du point O au plan (ABC)**\n\n• Démontrer que le vecteur $\\vec{n}(2 ; 3 ; 3)$ est normal au plan (ABC).\n\n• Démontrer qu'une équation cartésienne du plan (ABC) est : $2x + 3y + 3z - 6 = 0$.\n\n• Donner une représentation paramétrique de la droite $d$ passant par O et de vecteur directeur $\\vec{n}$.\n\n• On note H le point d'intersection de la droite $d$ et du plan (ABC).\n\nDéterminer les coordonnées du point H.\n\n• En déduire que la distance du point O au plan (ABC) est égale à $\\frac{3\\sqrt{22}}{11}$ \nend{enumerate}\n\n**Partie 2 : Démonstration de la propriété**\n\n• Démontrer que le volume du tétraèdre OABC est égal à 2.\n\n• En déduire que l'aire du triangle ABC est égale à $\\sqrt{22}$.\n\n• Démontrer que pour le tétraèdre OABC, « le carré de l'aire du triangle ABC est égal à la somme des carrés des aires des trois autres faces du tétraèdre ».\n\nOn rappelle que le volume d'un tétraèdre est donné par $V = \\frac13B \\times h$ où $B$ est l'aire d'une \nbase du tétraèdre et $h$ est la hauteur relative à cette base.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère les trois points A(3 ; 0 ; 0), B(0 ; 2 ; 0) et C(0 ; 0 ; 2).\n\n**Partie 1 : Distance du point O au plan (ABC)**\n\n• Soit le vecteur $\\vec{n}(2 ; 3 ; 3)$.\n\n• Le vecteur $\\vec{AB}$ a pour coordonnées $\\left ( -3 ; 2 ; 0\\right )$.\n\n$\\vec{AB}\\cdot\\vec{n}=-3 \\times 2 + 2\\times 3 + 0 \\times 3 = 0$ donc $\\vec{AB} \\perp \\vec{n}$\n\n• Le vecteur $\\vec{AC}$ a pour coordonnées $\\left ( -3 ; 0 ; 2\\right )$.\n\n$\\vec{AC}\\cdot\\vec{n}=-3 \\times 2 + 0\\times 3 + 2 \\times 3 = 0$ donc $\\vec{AC} \\perp \\vec{n}$\nend{list}\n\nLe vecteur $\\vec{n}$ est donc orthogonal aux deux vecteurs $\\vec{AB}$ et $\\vec{AC}$ non colinéaires, donc il est normal au plan (ABC).\n\n• \nLe plan (ABC) est l'ensemble des points M de coordonnées $\\left ( x ; y ; z\\right )$ tels que $\\vec{AM} \\perp \\vec{n}$.\n\nLe vecteur $\\vec{AM}$ a pour coordonnées $\\left ( x-3 ; y ; z\\right )$.\n\n$\\vec{AM} \\perp \\vec{n}\n\\iff \\vec{AM} \\cdot \\vec{n} = 0\n\\iff 2\\left (x-3\\right ) + 3y + 3z=0\n\\iff 2x +3y +3z -6=0$\n\nLe plan (ABC) a donc pour équation cartésienne:\n\n\\[M(x ; y ; z) \\in \\text{ABC} \\iff 2x +3y +3z -6 = 0.\\]\n\n• La droite $d$ passant par O et de vecteur directeur $\\vec{n}$ est l'ensemble des points M de coordonnées $\\left ( x ; y ; z\\right )$ tels que $\\vec{OM}$ et $\\vec{n}$ soient colinéaires, c'est-à-dire tels que \n\n$\\vec{OM}=t.\\vec{n}$ où $t\\in\\mathbb{R}$.\n\nLe vecteur $\\vec{OM}$ a pour coordonnées $\\left ( x ; y ; z\\right )$.\nOr\n$\\vec{OM}=t.\\vec{n}\n\\iff \n\\left \\{\n\n l}\nx & 2t\n\ny & 3t\n\nz & 3t\nend{array}\n\\right . $\n\nLa droite $d$ passant par O et de vecteur directeur $\\vec{n}$ a donc pour représentation paramétrique:\n$\\left \\{\n\n l}\nx & 2t\n\ny & 3t\n\nz & 3t\nend{array}\n\\right . t\\in\\mathbb{R}$\n\n• On note H le point d'intersection de la droite $d$ et du plan (ABC).\n\nLes coordonnées de H vérifient le système\n$\\left \\{\n\n l}\nx & 2t\n\ny & 3t\n\nz & 3t\n\n2x+3y+3z-6& 0\nend{array}\n\\right . $\n\nOn a donc: $2\\left (2t\\right )+3\\left (3t\\right )+3\\left (3t\\right )-6= 0$, donc \n$22t=6$ donc $t=\\frac{3}{11}$.\n\nLes coordonnées de H sont donc: $\\left (\\frac{6}{11} ; \\frac{9}{11} ; \\frac{9}{11} \\right )$.\n\n• La distance du point O au plan (ABC) est OH.\n\n$\\text{OH}^2=\\left (\\frac{6}{11} \\right )^2 + \\left (\\frac{9}{11} \\right )^2 + \\left (\\frac{9}{11} \\right )^2 = \\frac{36+81+81}{11^2}=\\frac{198}{11^2}$\ndonc $\\text{OH} = \\frac{\\sqrt{198}}{11}=\\frac{3\\sqrt{22}}{11}$.\nend{enumerate}\n\n**Partie 2 : Démonstration de la propriété**\n\n• \nEn prenant pour base le triangle OAB et pour hauteur OC, le volume du tétraèdre OABC vaut $\\frac{\\text{OC}\\times \\text{aire(OA"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-nord-juin-ex1",
    "title": "Amérique du Nord 2024 (Juin) — Exercice 1",
    "year": 2024,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session Juin 2024 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2024-amerique-du-nord-juin-ex1-u1",
        "exerciseId": "generic-2024-amerique-du-nord-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nUn jeu vidéo récompense par un objet tiré au sort les joueurs ayant remporté un défi. L'objet tiré peut être « commun » ou « rare ». Deux types d'objets communs ou rares sont disponibles, des épées et des boucliers.\n\nLes concepteurs du jeu vidéo ont prévu que :\n\n• la probabilité de tirer un objet rare est de 7 \\% ;\n\n• si on tire un objet rare, la probabilité que ce soit une épée est de 80 \\% ;\n\n• si on tire un objet commun, la probabilité que ce soit une épée est de 40 \\%.\nend{itemize}\n\nemph{Les parties **\\rm A** et **\\rm B** sont indépendantes.}\n\n**Partie A**\n\nUn joueur vient de remporter un défi et tire au sort un objet. On note :\n\n• $R$ l'évènement « le joueur tire un objet rare » ;\n\n• $E$ l'évènement « le joueur tire une épée » ;\n\n• $\\overline{R}$ et $\\overline{E}$ les évènements contraires des évènements $R$ et $E$.\nend{itemize}\n\n• Dresser un arbre pondéré modélisant la situation, puis calculer $P(R \\cap E)$.\n\n• Calculer la probabilité de tirer une épée.\n\n• Le joueur a tiré une épée. Déterminer la probabilité que ce soit un objet rare. Arrondir\nle résultat au millième.\nend{enumerate}\n\n**Partie B**\n\nUn joueur remporte $30$ défis.\n\nOn note $X$ la variable aléatoire correspondant au nombre d'objets rares que le joueur obtient après avoir remporté $30$ défis. Les tirages successifs sont considérés comme indépendants.\n\n• Déterminer, en justifiant, la loi de probabilité suivie par la variable aléatoire $X$. Préciser ses paramètres, ainsi que son espérance.\n\n• Déterminer $P(X < 6)$. Arrondir le résultat au millième.\n\n• Déterminer la plus grande valeur de $k$ telle que $P(X \\geqslant k) \\geqslant 0,5$. Interpréter le résultat dans le contexte de l'exercice.\n\n• Les développeurs du jeu vidéo veulent proposer aux joueurs d'acheter un « ticket\nd'or » qui permet de tirer $N$ objets. La probabilité de tirer un objet rare reste de 7 \\%.\n\nLes développeurs aimeraient qu'en achetant un ticket d'or, la probabilité qu'un joueur obtienne au moins un objet rare lors de ces $N$ tirages soit supérieure ou égale à $0,95$.\n\nDéterminer le nombre minimum d'objets à tirer pour atteindre cet objectif. On veillera à détailler la démarche mise en œuvre.\nend{enumerate}\n\n**\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_seuil_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A**\n\n• D'après l'énoncé, on a : $p(R) = 0,07$ ; $p_R (E) = 0,8$ et $p_{\\overline{R}}(E) = 0,4$ \n\nOn en déduit l'arbre pondéré modélisant la situation :\n\n [Figure] \nend{center}\net on a : $p(R\\cap E) = p(R)\\times p_{R}(E)= 0,07\\times 0,8 = 0,056$\n\n• $R$ et $\\overline R$ constituent une partition de l'univers.\n\nD'après la loi des probabilités totales: $p(E) = p(R\\cap E) + p \\left (\\overline{R}\\cap E\\right )$\n\ndonc $p(E)= p(R)\\times p_{R}(E) + p(\\overline{R})\\times p_{\\overline{R}}(E)$\n\ndonc $p(E) =0,056+0,93\\times 0,4=0,428$.\n\n• On cherche la probabilité que le joueur obtienne un objet rare sachant qu'il a tiré une épée.\n\n$p_{E}(R)=\\frac{p(R \\cap E)}{p(E)}=\\frac{0,056}{0,428} \\approx 0,131$ au millième près.\n\nend{enumerate}\n\n**Partie B**\n\n• Les 30 défis constituent une répétition d'expériences aléatoires identiques et indépendantes à deux issues, il s'agit donc d'un schéma de Bernoulli. La variable aléatoire $X$ suit donc la loi binomiale $\\mathcal{B}( 30 ; 0,07)$ de paramètres $n=30$ et $p=0,07$\n\nSon espérance est $E(X)=n \\times p = 30 \\times 0,07=2,1$\n\n• $p(X < 6) = p(X \\leqslant 5 ) \\approx 0,984$ au millième près.\n\n• \nOn cherche le plus grand entier $k$ tel que $p(X \\geqslant k) \\geqslant 0,5$\n\n$p(X \\geqslant k) \\geqslant 0,5 \\iff 1 - p(X < k) \\geqslant 0,5 \\iff -p(X < k) \\geqslant -0,5 \\iff$\n\n$p(X<k) \\leqslant 0,5 \\iff p(X \\leqslant k-1) \\leqslant 0,5$.\n\nEn utilisant la calculatrice on trouve : $ p(X \\leqslant 1) \\approx 0,3694$ et $ p(X \\leqslant 2) \\approx 0,6487$\n\nLa plus grande valeur de $k$ telle que $p(X \\geqslant k) \\geqslant 0,5$ est donc $k=2$.\n\nAprès avoir remporté 30 défis, dans au moins 50 \\% des cas, le joueur aura tiré au moins 2 objets rares.\n\n• On cherche le plus petit entier naturel $n$ tel que $p(X \\geqslant 1) \\geqslant 0,95$\n\n$p(X \\geqslant 1) \\geqslant 0,95 \\iff 1-p(X=0) \\geqslant 0,95 \\iff -p(X=0) \\geqslant -0,05 \\iff $\n\n$p(X=0) \\leqslant 0,05 $ ; or $p(X = 0) = \\binom{n}{0}\\times 0,07^{0}\\times 0,93^{n} = 0,93^{n}$\n\n$0,93^{n} \\leqslant 0,05 \\iff \\ln\\left( 0,93^{n} \\right) \\leqslant\\ln\\left( 0,05\\right) $ car $\\ln$ est croissante sur $] 0 ; +\\infty[$\n\n$\\iff n \\ln\\left(0,93 \\right) \\leqslant\\ln\\left(0,05\\right) \\iff n \\geqslant \\frac{\\ln\\left(0,05\\right)}{\\ln\\left(0,93 \\right)}$ car $\\ln\\left(0,93 \\right) < 0$\n\n$\\iff n \\geqslant 41,3 \\iff n \\geqslant 42$\n\nIl faut donc tirer au minimum $42$ objets pour que la probabilité qu’un\njoueur obtienne au moins un objet rare soit supérieure ou égale à $0,95$.\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-nord-juin-ex2",
    "title": "Amérique du Nord 2024 (Juin) — Exercice 2",
    "year": 2024,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session Juin 2024 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2024-amerique-du-nord-juin-ex2-u1",
        "exerciseId": "generic-2024-amerique-du-nord-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 4 points}\n\nemph{Cet exercice est un questionnaire à choix multiple.\n\nPour chaque question, une seule des quatre réponses proposées est exacte.\n\nLe candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\n\nAucune justification n'est demandée. \n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.}\n\nemph{Les quatre questions sont indépendantes.}\n\nL'espace est rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\n• On considère les points A(1 ; 0 ; 3) et B(4 ; 1 ; 0).\n\nUne représentation paramétrique de la droite (AB) est:\n\n}\n**a. **$\\left\\{\n\nx &=& \\phantom{-}3 + t \n\ny &=& \\phantom{-}1\n\nz &=& - 3 +3t\nend{array}\\right.$ avec $t \\in \\mathbb{R}$&**b. **$\\left\\{\n\nx &=& 1+4t\n\ny &=&\\phantom{1 + 4}t\n\nz &=& 3end{array}\\right.$ avec $t \\in \\mathbb{R}$\n\n**c. **$\\left\\{\n\nx &=& 1 + 3t\n\ny &=&\\phantom{1 + 3}t\n\nz&=&3 - 3t\nend{array}\\right.$ avec $t \\in \\mathbb{R}$&**d. **$\\left\\{\n\nx&=&4 + t\n\ny&=&1\n\nz&=&3 - 3t\nend{array}\\right.$ avec $t \\in \\mathbb{R}$\nend{tabularx}\nend{center}\n\nOn considère la droite $(d)$ de représentation paramétrique \n\n$\\left\\{\n\nx&=&3 + 4t\n\ny&=&\\phantom{3 + }6t\n\nz&=&4 - 2t\nend{array}\\right.$ avec $t \\in \\mathbb{R}$\n\n• Parmi les points suivants, lequel appartient à la droite $(d)$ ?\n\n}\n**a. ** M(7 ; 6 ; 6) &**b. ** N(3 ; 6 ; 4) &**c. **P$(4 ; 6 ; -2)$&**d. ** R$(-3 ; -9 ; 7)$\nend{tabularx}\nend{center}\n\n• On considère la droite $(d')$ de représentation paramétrique \n\n$\\left\\{\n\nx&=&- 2 + 3k\ny&=&- 1 - 2k\n\nz&=&\\phantom{-}1 + k\nend{array}\\right.$ avec $k \\in \\mathbb{R}$\n\nLes droites $(d)$ et $(d')$ sont:\n\n}\n**a. ** sécantes &**b. ** non coplanaires&**c. ** parallèles&**d. ** confondues\nend{tabularx}\nend{center}\n\n• On considère le plan $(P)$ passant par le point I(2 ; 1 ; 0) et perpendiculaire à la droite $(d)$.\n\nUne équation du plan $(P)$ est:\n\n}\n**a. ** $2x + 3y - z - 7=0$ &**b. ** $- x + y - 4z + 1 = 0$\n\n**c. ** $4x + 6y - 2z + 9 = 0$ &**d. ** $2x + y + 1 = 0$\nend{tabularx}\nend{center}\n\nend{enumerate}\n\n**\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_droite_intersection",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• On considère les points A$(1 ; 0 ; 3)$ et B$(4 ; 1 ; 0)$.\n\nUne représentation paramétrique de la droite (AB) est :\n**c. ** $\\left\\{\n l}x&1+3t\ny&t\nz&3-3 t\nend{array}\\right.$ avec $t \\in \\mathbb{R}$\n\nOn vérifie que pour $t=0$ on obtient les coordonnées du point A et pour $t=1$, on obtient les coordonnées du point B.\n\nLa réponse correcte est la réponse C.\n\n• Le paramètre $t=1$ permet de vérifier l'ordonnée des trois premiers points mais pas leurs autres coordonnées, donc le seul point qui appartient à la droite (d) est R.\n\nPour $t=-\\frac{3}{2}$ on trouve les coordonnées de R.\n\nLa réponse correcte est la réponse D.\n\n• \n\n$\\overrightarrow{u} \\begin{pmatrix} 4 \n 6 \n -2 end{pmatrix}$ est un vecteur directeur de (d).\n\n$\\overrightarrow{u'} \\begin{pmatrix} 3 \n -2 \n 1 end{pmatrix}$ est un vecteur directeur de (d').\n\nLes vecteurs $\\overrightarrow{u}$ et $\\overrightarrow{u'}$ n'ont pas leur coordonnées proportionnelles donc ils ne sont pas colinéaires. Donc les droites (d) et (d$'$) sont ni parallèles ni confondues.\n\nLes deux droites sont sécantes s’il existe deux réels $t$ et $k$ tels que :\n\n$\\left\\{\n r}3+4t&-2+3k\n6t&-1-2k\n4-2t&1+k\nend{array}\\right. \\iff \\left\\{\n r}4t-3k&-5\n6t+2k&-1\n-2t-k&-3\nend{array}\\right.\\iff \\left\\{\n r}-5k&-11 L_1+2L_3\n2t&-7 L_2+2L_3\n-2t-k&-3 \\phantom{ L_2+2L_3}\nend{array}\\right. \\iff \\left\\{\n r} k& \\frac{11}{5} \nt&\\frac{-7}{2}\n-2t-k&-3 \nend{array}\\right.$\n\nor $-2 \\times \\frac{-7}{2}- \\frac{11}{5} = \\frac{24}{5} \\neq -3$\n\ndonc les droites (d) et (d$'$) ne sont pas sécantes, et comme elles sont ni parallèles ni sécantes, elles sont non coplanaires.\n\nLa réponse correcte est la réponse B.\n\n• \nLe vecteur $\\overrightarrow{u} \\begin{pmatrix} 4 \n 6 \n -2end{pmatrix}$ vecteur directeur de (d) est un vecteur normal au plan (P).\n\ndonc $M( x ; y ; z ) \\in (P) \\iff \\overrightarrow{IM}.\\overrightarrow{u}=0 \\iff 4(x -2)+6(y-1)-2(z- 0) = 0 \\iff 4x +6y-2z-14 = 0$\n\ndonc $M( x ; y ; z ) \\in (P) \\iff 2x +3y - z -7 = 0$\n\nUne équation du plan (P) est : $2x +3y - z -7 = 0$.\n\nLa réponse correcte est la réponse A.\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-nord-juin-ex3",
    "title": "Amérique du Nord 2024 (Juin) — Exercice 3",
    "year": 2024,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session Juin 2024 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2024-amerique-du-nord-juin-ex3-u1",
        "exerciseId": "generic-2024-amerique-du-nord-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nLe but de cet exercice est d'étudier la fonction $f$ définie sur l'intervalle $]0 ; +\\infty[$ par : \n\n\\[f(x) = x\\ln \\left(x^2\\right) -\\frac 1x.\\]\n\n**Partie A : lectures graphiques**\n\nOn a tracé ci-dessous la courbe représentative $(\\mathcal{C}_f)$ de la fonction $f$, ainsi que la droite $(T)$, tangente à la courbe $(\\mathcal{C}_f)$ au point A de coordonnées $(1 ; -1)$.\n\nCette tangente passe également par le point B$(0 ; -4)$.\n\n\\psset{xunit=1.5cm,yunit=0.6cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Lire graphiquement $f'(1)$ et donner l'équation réduite de la tangente $(T)$.\n\n• Donner les intervalles sur lesquels la fonction $f$ semble convexe ou concave.\n\nQue semble représenter le point A pour la courbe $(\\mathcal{C}_f)$ ?\nend{enumerate}\n\n**Partie B : étude analytique**\n\n• Déterminer, en justifiant, la limite de $f$ en $+\\infty$, puis sa limite en $0$.\n\n• On admet que la fonction $f$ est deux fois dérivable sur l'intervalle $]0 ; +\\infty[$.\n \n\n \n• Déterminer $f'(x)$ pour $x$ appartenant à l'intervalle $]0 ; +\\infty[$.\n \n• Montrer que pour tout $x$ appartenant à l'intervalle $]0 ; +\\infty[$,\n\n\\[f''(x) = \\frac{2(x + 1)(x - 1)}{x^3}.\\]\n end{enumerate}\n\n• \n \n\n \n• Étudier la convexité de la fonction $f$ sur l'intervalle $]0 ; +\\infty[$.\n \n• Étudier les variations de la fonction $f'$, puis le signe de $f'(x)$ pour $x$ appartenant à l'intervalle $]0 ; +\\infty[$.\n \nEn déduire le sens de variation de la fonction $f$ sur l'intervalle $]0 ; +\\infty[$.\n end{enumerate}\n\n• \n \n\n \n• Montrer que l'équation $f(x) = 0$ admet une unique solution $\\alpha$ sur l'intervalle $]0 ; +\\infty[$.\n \n• Donner la valeur arrondie au centième de $\\alpha$ et montrer que $\\alpha$ vérifie :\n \n\\[\\alpha^2 = \\text{exp} \\left(\\frac{1}{\\alpha^2}\\right).\\]\n end{enumerate}\nend{enumerate}\n\n**\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A : lectures graphiques**\n\n• $f'(1)$ est le coefficient directeur de la tangente à $\\mathcal{C}_f$ en A donc $f'(1)=\\frac{y_{\\text{B}}- y_{\\text{A}}}{x_{\\text{B}} - x_{\\text{A}}}=\\frac{-4+1}{0-1}=3$,\n de plus, l'ordonnée à l'origine de $(\\mathcal{T} )$ est $- 4$ donc l'équation réduite de $(\\mathcal{T} )$ est $y=3x-4$\n\n• $f$ semble concave sur $]0 ; 1[$ ( car $\\mathcal{C}_f$ semble située au-dessous ses tangentes ) et $f$ semble convexe sur $]1 ; +\\infty[$ ( car $\\mathcal{C}_f$ semble située au-dessus de ses tangentes ).\n\nLe point A$(1 ; -1)$ semble être un point d’inflexion de la courbe $\\mathcal{C}_f$.\nend{enumerate}\n\n**Partie B : étude analytique**\n\n• \n\n• $\\lim\\limits_{x \\to +\\infty} x = +\\infty$ et $\\lim\\limits_{x \\to +\\infty} \\ln\\left(x^2\\right)= \\lim\\limits_{x \\to +\\infty} 2\\ln\\left(x\\right)= +\\infty$ donc par produit \n\n$\\lim\\limits_{x \\to +\\infty}x \\ln\\left(x^2\\right)=+\\infty$\n\nde plus $\\lim\\limits_{x \\to +\\infty} \\frac{1}{x}=0$ donc par somme $\\lim\\limits_{x \\to +\\infty} f(x)=+\\infty$\n\n• $\\lim\\limits_{x \\to 0} x\\ln\\left(x^2\\right)= \\lim\\limits_{x \\to 0} 2x\\ln\\left(x\\right)= 0$ par croissance comparée\n\nde plus $\\lim\\limits_{x \\to 0} -\\frac{1}{x}=-\\infty$ ( car $x>0$ ) donc par somme $\\lim\\limits_{x \\to 0} f(x)=-\\infty$\n\nL’axe des ordonnées est asymptote verticale à $\\mathcal{C}_f$.\nend{itemize}\n\n• On admet que la fonction $f$ est deux fois dérivable sur l’intervalle $]0 ; +\\infty[$.\n\n• $f$ est dérivable sur $]0 ; +\\infty[$ comme somme de fonctions dérivables :\n\n$ f= uv - w$ avec $u(x)=x$ ; $v(x)=\\ln\\left(x^2\\right)$ et $w(x)=\\frac{1}{x}$\n\ndonc $ f'=u'v+ v'u - w'$ avec $u'(x)=1$ ; $v'(x)=\\frac{2x}{x^2}=\\frac{2}{x}$ et $w'(x)=-\\frac{1}{x^2}$\n\ndonc $f'(x)=1 \\times \\ln\\left(x^2\\right) + \\frac{2}{x} \\times x + \\frac{1}{x^2} =\\ln\\left(x^2\\right) +2+ \\frac{1}{x^2}=2\\ln\\left(x\\right) + 2 + \\frac{1}{x^2}$.\n\n• $f'$ est dérivable sur $] 0 ; +\\infty [$ comme somme de fonctions dérivables \n\n$f''(x)= \\frac{2}{x}+ \\frac{-2x}{x^4}= \\frac{2x^2}{x^3}-\\frac{2}{x^3}= \\frac{2(x^2-1)}{x^3}=\\frac{2(x+1)(x-1)}{x^3}$.\nend{enumerate}\n\n• \n\n• On étudie le signes de $f''(x)$ :\n\n [Figure] \n\n$f$ est donc concave sur $]0 ; 1[$ et convexe sur $]1 ; +\\infty[$.\n\nLa dérivée s'annulant en $x = 1$ en changeant de signe, $\\mathcal{C}_f$ a un point d'inflexion en $x = 1$ , c'est le point A$(1 ; -1)$.\n\n• On utilise le tableau de signes de $f''(x)$ pour établir le tableau de variations de $f'$ :\n\n [Figure] \n\n$f'(1) = 2\\ln\\left(1\\right) +2+ \\frac{1}{1^2} =3.$\n\n$f'$ admet pour minimum 3 sur $]0 ; +\\infty[$ donc $\\forall x \\in ]0 ; +\\infty[$ , $f'(x) > 0$ donc $f$ est"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-amerique-du-nord-juin-ex4",
    "title": "Amérique du Nord 2024 (Juin) — Exercice 4",
    "year": 2024,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session Juin 2024 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2024-amerique-du-nord-juin-ex4-u1",
        "exerciseId": "generic-2024-amerique-du-nord-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 6 points}\n\nPour tout entier naturel $n$, on considère les intégrales suivantes :\n\n\\[I_n = \\int_0^{\\pi} \\text{e}^{- nx}\\sin (x) \\text{d}x, J_n = \\int_0^{\\pi} \\text{e}^{-nx}\\cos (x) \\text{d}x.\\]\n\n• Calculer $I_0$.\n\n• \n \n\n \n• Justifier que, pour tout entier naturel $n$ , on a $I_n \\geqslant 0$.\n \n• Montrer que, pour tout entier naturel $n$ , on a $I_{n+1} - I_n \\leqslant 0$.\n \n• Déduire des deux questions précédentes que la suite $\\left(I_n\\right)$ converge.\n end{enumerate}\n\n• \n \n\n \n• Montrer que, pour tout entier naturel $n$ , on a : \n \\[I_n \\leqslant \\int_0^{\\pi} \\text{e}^{- nx} \\text{d}x.\\]\n \n\n \n• Montrer que, pour tout entier naturel $n \\geqslant 1$, on a : \n \\[\\int_0^{\\pi} \\text{e}^{- nx} \\text{d}x = \\frac{1 - e^{-n \\pi}}{n}.\\]\n \n \n• Déduire des deux questions précédentes la limite de la suite $\\left(I_n\\right)$.\n end{enumerate}\n\n• \n \n\n \n• En intégrant par parties l'intégrale $I_n$ de deux façons différentes, établir les deux relations suivantes, pour tout entier naturel $n \\geqslant 1$ :\n\n$I_n = 1 + e^{-n\\pi} - nJ_n$ et $I_n = \\frac 1n J_n$end{center}\n\n \n• En déduire que, pour tout entier naturel $n \\geqslant 1$, on a \n \\[I_n = \\frac{1 + e^{-n \\pi}}{n^2 + 1}\\]\n end{enumerate}\n\n• On souhaite obtenir le rang $n$ à partir duquel la suite $\\left(I_n\\right)$ devient inférieure à 0,1.\n\nRecopier et compléter la cinquième ligne du script Python ci-dessous avec la\ncommande appropriée.\n\n \n1 &**from** math **import ***\n\n2 &def seuil() :\n\n3 & n = 0\n\n4 & I = 2\n\n5 & \\ldots\n\n6 & n=n+1\n\n7 & I=(1+exp(-n*pi))/(n*n+1)\n\n8 & **return** n\n \nend{tabular}\nend{center}\n\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• $I_0 = \\int_{0}^{\\pi} \\sin(x) \\mathrm{d}x = \\left[ -\\cos(x) \\right]_0^{\\pi} =- \\cos(\\pi) + \\cos(0)=-(-1)+1 = 2$.\n\n• \n\n• Pour tout entier naturel $n$ , on a : \n$\\forall x \\in [ 0 ; \\pi ]$, $\\sin(x) \\geqslant 0$ et $e^{-nx} >0$\ndonc $\\forall x \\in [ 0 ; \\pi ]$, $e^{-nx}\\sin(x) \\geqslant 0$.\n\ndonc $ \\int_{0}^{\\pi} e^{-nx} \\sin(x) \\mathrm{d}x \\geqslant 0$ \ndonc pour tout entier naturel $n$ , on a $I_n \\geqslant 0$.\n\n• \n$I_{n+1}-I_n= \\int_{0}^{\\pi} e^{-(n+1)x} \\sin(x) \\mathrm{d}x - \\int_{0}^{\\pi} e^{-nx} \\sin(x) \\mathrm{d}x = \\int_{0}^{\\pi} e^{-(n+1)x} \\sin(x) -e^{-nx} \\sin(x) \\mathrm{d}x $ par linéarité.\n\nDonc $I_{n+1}-I_n= \\int_{0}^{\\pi} \\sin(x) \\left(e^{-nx} \\times e^{-x} - e^{-nx}\\right) \\mathrm{d}x = \\int_{0}^{\\pi} e^{-nx} \\sin(x) \\left(e^{-x} -1\\right) \\mathrm{d}x$\n\n$\\forall x \\in [0 ; \\pi]$, $e^{-nx}\\sin(x) \\geqslant 0$ de plus \n\n$x \\in [0 ; \\pi] \\iff 0 \\leqslant x \\leqslant \\pi \\iff -\\pi \\leqslant -x \\leqslant 0 \\iff e^{-\\pi} \\leqslant e^{-x} \\leqslant e^0 $ car la fonction exp est croissante.\n\ndonc $\\forall x \\in [0 ; \\pi]$, $e^{-x} \\leqslant 1 \\iff e^{-x}-1 \\leqslant 0$\ndonc $\\forall x \\in [0 ; \\pi]$,\n\n$e^{-nx}\\sin(x) \\left(e^{-x}-1 \\right) \\leqslant 0$,\n\ndonc par propriété des intégrales, $ \\int_{0}^{\\pi} e^{-nx} \\sin(x) \\left(e^{-x} -1\\right) \\mathrm{d}x \\leqslant 0$\n\ndonc pour tout entier naturel $n$ , on a $I_{n+1}-I_n \\leqslant 0$.\n\n• Pour tout entier naturel $n$ , on a $I_{n+1} \\leqslant I_n $ donc la suite $\\left( I_n \\right)$ est décroissante et pour tout entier naturel $n$ , on a $I_n \\geqslant 0$ donc $\\left( I_n \\right)$ est minorée par $0$.\n\nDonc d'après le théorème de convergence monotone, la suite $\\left(I_n \\right)$ converge.\nend{enumerate}\n\n• \n\n• $\\forall x \\in [ 0 ; \\pi ]$, $\\sin(x) \\leqslant 1$ donc $\\forall x \\in [ 0 ; \\pi ]$, $e^{-nx} \\sin(x) \\leqslant e^{-nx} $\n\ndonc par propriété de l'intégration : $I_n \\leqslant \\int_{0}^{\\pi} e^{-nx} \\mathrm{d}x$\n\n• Soit $n \\geqslant 1$ , $ \\int_{0}^{\\pi} e^{-nx} \\mathrm{d}x = \\left[ \\frac{-1}{n} e^{-nx} \\right]_{0}^{\\pi} = \\frac{-1}{n} e^{-n\\pi}- \\frac{-1}{n} e^{0} =\\frac{1}{n} \\left(-e^{-n\\pi} +1 \\right) = \\frac{1- e^{-n\\pi}}{n}$\n\n• \nPour tout entier naturel $n$ , $0 \\leqslant I_n \\leqslant \\frac{1-e^{-n\\pi}}{n}$.\n\nOr $\\lim\\limits_{n \\to +\\infty} \\frac{1-e^{-n\\pi}}{n} = 0$ car $\\lim\\limits_{n \\to +\\infty} e^{-n\\pi}= 0$.\n\nDonc d'après le théorème d'encadrement, $\\lim\\limits_{n \\to +\\infty} I_n = 0$ \nend{enumerate}\n\n• \n\n• \n$I_n = \\int_{0}^{\\pi} e^{-nx} \\sin(x) \\mathrm{d}x$ \n\n• On pose $u(x)=e^{-nx}$ et $v'(x)=\\sin(x)$ ; \n\ndonc $u'(x)=-ne^{-nx}$ et $v(x)= -\\cos(x)$.\n\nD'après l"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-asie-j1-ex1",
    "title": "Asie 2024 (J1) — Exercice 1",
    "year": 2024,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 1 officiel de la session J1 2024 (Asie).",
    "units": [
      {
        "id": "generic-2024-asie-j1-ex1-u1",
        "exerciseId": "generic-2024-asie-j1-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\n**Partie A**\n\nOn considère une fonction $f$ définie sur $[0 ; +\\infty[$, représentée par la courbe\n$\\mathcal{C}$ ci-dessous.\n\nLa droite $T$ est tangente à la courbe $\\mathcal{C}$ au point A d'abscisse $\\frac52$.\n\n\\psset{xunit=2cm,arrowsize=2pt 3,comma}\n [Figure] \nend{center}\n\n• Dresser, par lecture graphique, le tableau des variations de la fonction $f$ sur l'intervalle [0 ; 5].\n\n• Que semble présenter la courbe $\\mathcal{C}$ au point A ?\n\n• La dérivée $f'$ et la dérivée seconde $f''$ de la fonction $f$ sont représentées par les courbes ci-dessous.\n\nAssocier à chacune de ces deux fonctions la courbe qui la représente.\n\nCe choix sera justifié.\n\nX}}\n\\psset{xunit=1cm,yunit=0.2cm,arrowsize=2pt 3,comma}\n [Figure] &\n\\psset{xunit=1cm,yunit=0.28cm,arrowsize=2pt 3,comma}\n [Figure] \n\nCourbe $\\mathcal{C}_1$ &Courbe $\\mathcal{C}_2$\n\nend{tabularx}\n\n• La courbe $\\mathcal{C}_3$ ci-contre peut-elle être la\nreprésentation graphique sur $[0 ; +\\infty[$ d'une primitive de la fonction $f$ ? Justifier.\nend{minipage}\n\n\\psset{xunit=1cm,yunit=0.5cm,arrowsize=2pt 3,comma}\n [Figure] \nend{minipage}\nend{enumerate}\n\n**Partie B**\n\nDans cette partie, on considère que la fonction $f$, définie et deux fois dérivable sur\n$[0 ; +\\infty[$,\nest définie par\n\\[f(x) = (4x - 2)e^{-x+1}.\\]\n\nOn notera respectivement $f'$ et $f''$ la dérivée et la dérivée seconde de la fonction $f$.\n\n• Étude de la fonction $f$\n \n\n \n• Montrer que $f'(x) = (-4x + 6)e^{-x+1}$.\n \n• Utiliser ce résultat pour déterminer le tableau complet des variations de la fonction $f$ sur $[0 ; +\\infty[$. On admet que $\\lim_{x \\to + \\infty}f(x) = 0$.\n \n• Étudier la convexité de la fonction $f$ et préciser l'abscisse d'un éventuel point d'inflexion de la courbe représentative de $f$.\n end{enumerate}\n\n• On considère une fonction $F$ définie sur $[0 ; +\\infty[$ par $F(x) = (ax + b)e^{-x+1}$, où $a$ et $b$ sont deux nombres réels.\n \n\n \n• Déterminer les valeurs des réels $a$ et $b$ telles que la fonction $F$ soit une primitive de la fonction $f$ sur $[0 ; +\\infty[$.\n \n• On admet que $F(x) = (-4x - 2)e^{-x+1}$ est une primitive de la fonction $f$ sur\n $[0 ; +\\infty[$.\n\nEn déduire la valeur exacte, puis une valeur approchée à $10^{-2}$ près, de l'intégrale\n\n\\[I = \\int_{\\frac32}^8 f(x) \\text{d}x.\\]\n end{enumerate}\n\n• Une municipalité a décidé de construire une piste de trottinette freestyle.\n\nLe profil de cette piste est donné pa",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A**\n\n \n• Par lecture graphique :\n\n \n\n [Figure] \n end{center}\n\n \n• La courbe $\\mathcal{C}$ semble traverser la tangente au point A et donc admettre un point d'inflexion au point A.\n\n \n• La fonction $f$ est croissante sur l'intervalle $[0 ; 1,5[$ puis décroissante sur l'intervalle $]1,5 ; 5]$, sa dérivée est donc positive puis négative. La courbe représentant la dérivée $f'$ de $f$ est donc la courbe $\\mathcal{C}_2$.\n\n La fonction $f$ est concave sur $[0 ; 2,5[$ puis convexe sur $]2,5 ; 5]$, sa dérivée seconde est donc négative puis positive. La courbe représentant la dérivée seconde $f''$ de $f$ est donc la courbe $\\mathcal{C}_1$.\n\n \n• Si $F$ est une primitive de $f$, on aura donc $f = F'$ et $f'= F''$.\n\n$f$ est négative sur $[0 ; 0,5[$ puis positive, une primitive est donc décroissante sur $[0 ; 0,5[$ puis croissante : ce n'est pas le cas (c'est même exactement le contraire) de la fonction représentée par $\\mathcal{C}_3$.\n\n$\\mathcal{C}_3$ n'est donc pas la représentation graphique d'une primitive de la fonction $f$.\n\nend{enumerate}\n\n**Partie B**\n\n \n• \n \n\n \n• $f$ est de la forme $u\\times v$ avec $u(x)=4x-2$ et $v(x)=e^{-x+1}$.\n\n On a donc $u'(x)= 4$ et $v'(x)=-1 \\times e^{-x+1}$.\n\n $f'= u'v + v'u$ donc, pour tout réel $x$ positif :\n\n $f'(x) = 4 \\times e^{-x+1} -1 \\times e^{-x+1} \\times (4x-2)= (4-4x+2)e^{-x+1} = (-4x+6)e^{-x+1}$.\n\n \n• Déterminons le signe de $-4x+6$ : $\\aligned[t] -4x+6 >0 &\\iff 6 > 4x \n\n &\\iff \\frac{3}{2}>xendaligned$\n\n les images pertinentes sont : \n $f(0)= (4\\times 0 -2) e ^{-0+1}= -2e$\n\n et \n $f\\left( \\frac{3}{2}\\right)= \\left(4 \\times \\frac{3}{2}-2\\right)e^{-\\frac{3}{2}+1}=4e^{-\\frac{1}{2}}$ (la limite en $+\\infty$ est admise).\n\n emph{Remarque :} On a $-2e \\approx -5,43$, ce qui confirme la lecture graphique de la **partie A** \\linebreak et $ f\\left(\\frac{3}{2}\\right)\\approx 2,43 $, là aussi, conforme.\n\n On a donc le tableau :\n\n \n\n [Figure] \n end{center}\n\n \n• Pour tout réel $x$ positif on a :\n\n $f''(x)= -4 \\times e^{-x+1} -1 \\times e^{-x+1} \\times (-4x+6)= (-4+4x-6)e^{-x+1}= (4x-10)e^{-x+1}$\n\n Déterminons le signe de $4x-10$ : $\\aligned[t] 4x-10 >0 &\\iff 4x > 10 \n\n &\\iff x>\\frac{5}{2}endaligned$\n\n \n\n [Figure] \n end{center}\n\n La fonction $f$ est donc concave sur $\\left[0 ; \\frac{5}{2}\\right]$ et convexe sur $\\left[\\frac{5}{2} ; +\\infty\\right[$.\n\n Le point A, d'abscisse $\\frac{5}{2}$ est un point d'inflexion de la courbe représentative de $f$.\n\n end{enumerate}\n \n• \n\n \n\n \n• Soit $F$ la fonction définie sur $[0 ; +\\infty[$ par $F(x)=(ax+b)e^{-x+1}$ avec $a$ et $b$ deux nombres réels.\n\n $F$ est dérivable sur $[0 ;"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-asie-j1-ex2-v2",
    "title": "Asie 2024 (J1) — Exercice 2",
    "year": 2024,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 2 officiel de la session J1 2024 (Asie).",
    "units": [
      {
        "id": "generic-2024-asie-j1-ex2-v2-u1",
        "exerciseId": "generic-2024-asie-j1-ex2-v2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}}\n\nDans l'espace muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){} d'unité 1 cm, on considère les points : A$(3 ; -1 ; 1)$ ; B$(4 ; -1 ; 0)$ ;\n C$(0 ; 3 ; 2)$ ; D$(4 ; 3 ; -2)$ et S$(2 ; 1 ; 4)$.\n\nDans cet exercice on souhaite montrer que SABDC est une pyramide à base ABDC trapézoïdale de sommet S, afin de calculer son volume.\nend{minipage}\n\n\\psset{unit=1cm}\n [Figure] \nend{minipage}\n\n• Montrer que les points A, B et C ne sont pas alignés.\n\n• \n \n\n \n• Montrer que les points A, B, C et D sont coplanaires.\n \n• Montrer que le quadrilatère ABDC est un trapèze de bases [AB] et [CD].\n\nemph{On rappelle qu'un trapèze est un quadrilatère ayant deux côtés opposés parallèles appelés bases}.\n end{enumerate}\n\n• \n \n\n \n• Démontrer que le vecteur $\\vec{n}(2 ; 1 ; 2)$ est un vecteur normal au plan (ABC).\n \n• En déduire une équation cartésienne du plan (ABC).\n \n• Déterminer une représentation paramétrique de la droite $\\Delta$ passant par le point S et orthogonale au plan (ABC).\n \n• On note I le point d'intersection de la droite $\\Delta$ et du plan (ABC).\n\nMontrer que le point I a pour coordonnées $\\left(\\frac23 ; \\frac13 ; \\frac83 \\right)$, puis montrer que $\\mathrm{SI} = \\np[cm]{2}$.\n end{enumerate}\n\n• \n \n\n \n• Vérifier que le projeté orthogonal H du point B sur la droite (CD) a pour coordonnées H$(3 ; 3 ; -1)$ et montrer que HB $= 3\\sqrt 2$ cm.\n \n• Calculer la valeur exacte de l'aire du trapèze ABDC.\n\nOn rappelle que l'aire d'un trapèze est donnée par la formule\n\\[\\mathcal{A} = \\frac{b + B}{2} \\times h\\]\n\noù $b$ et $B$ sont les longueurs des bases du trapèze et $h$ sa hauteur.\n end{enumerate}\n\n• Déterminer le volume de la pyramide SABDC.\n\nOn rappelle que le volume $V$ d'une pyramide est donné par la formule\n\n$V = \\frac13 \\times$ aire de la base $\\times$ hauteurend{center}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• On a : $\\vec{\\mathrm{AB}}\\begin{pmatrix} 4 - 3\n -1 - (-1) \n 0-1end{pmatrix} = \\begin{pmatrix}1\n0\n-1end{pmatrix}$ et $\\vec{\\mathrm{AC}}\\begin{pmatrix} 0 - 3\n 3 - (-1) \n 2-1end{pmatrix} = \\begin{pmatrix}-3\n4\n1end{pmatrix}$.\n\nOn a $x_{\\vec{\\mathrm{AC}}} = -3 x_{\\vec{\\mathrm{AB}}}$, mais $y_{\\vec{\\mathrm{AC}}} \\neq -3 y_{\\vec{\\mathrm{AB}}}$, les vecteurs sont donc non colinéaires, et donc les points A, B et C ne sont pas alignés.\n\n• \n \n\n \n• On sait que A, B et C ne sont pas alignés, et donc qu'ils définissent un plan. Pour montrer que les points A, B, C et D sont coplanaires, il suffit de montrer que D est un point du plan (ABC), ce qui équivaut à prouver qu'un vecteur reliant un point du plan (ABC) au point D est coplanaire à deux vecteurs non colinéaires du plan (ABC).\n\n Pas tout à fait au hasard (car on a regardé l'énoncé de la question suivante), on va choisir d'exprimer le vecteur $\\vec{\\mathrm{CD}}$ en fonction d'une base de (ABC) constituée des vecteurs $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$ dont on a déjà déterminé les coordonnées précédemment.\n\n On a : $\\vec{\\mathrm{CD}}\\begin{pmatrix}4 - 0\n3 - 3\n-2 - 2end{pmatrix} = \\begin{pmatrix}4\n0\n-4end{pmatrix}$.\n\n On remarque que l'on a : $\\vec{\\mathrm{CD}} = 4\\times \\vec{\\mathrm{AB}} + 0\\times \\vec{\\mathrm{AC}}$.\n\n Le vecteur $\\vec{\\mathrm{CD}}$ peut donc être écrit comme combinaison linéaire des vecteurs $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{AC}}$, donc c'est un vecteur du plan (ABC), et puisque C est dans le plan (ABC), on en déduit que D est également dans (ABC).\n\n Finalement, puisque D est dans (ABC), les quatre points A, B, C et D sont bien coplanaires.\n\n \n• À la question précédente, on a établi $\\vec{\\mathrm{CD}} = 4\\times \\vec{\\mathrm{AB}} + 0\\times \\vec{\\mathrm{AC}}$, c'est-à-dire $\\vec{\\mathrm{CD}} = 4\\times \\vec{\\mathrm{AB}}$. Les vecteurs $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{CD}}$ étant colinéaires, les segments [AB] et [CD] sont portés par des droites parallèles (strictement, car C n'est pas aligné avec A et B).\n\n ABCD est donc une figure plane (les quatre points étant coplanaires), c'est donc un quadrilatère, non croisé (puisque $\\vec{\\mathrm{AB}}$ et $\\vec{\\mathrm{CD}}$ sont colinéaires de même sens, cela signifie que ABDC est non croisé, ABCD serait un quadrilatère croisé), dont les côtés [AB] et [DC] sont parallèles : le quadrilatère ABDC est donc bien un trapèze, de bases [AB] et [DC].\n end{enumerate}\n\n• \n\n \n• Comme on est dans un repère (O; \\vec{i}, \\vec{j}, \\vec{k}){} orthonormé, on va utiliser les coordonnées des vecteurs pour calculer le produit scalaire :\n \n\n \n• $\\ve"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-asie-j1-ex3",
    "title": "Asie 2024 (J1) — Exercice 3",
    "year": 2024,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session J1 2024 (Asie).",
    "units": [
      {
        "id": "generic-2024-asie-j1-ex3-u1",
        "exerciseId": "generic-2024-asie-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "5 points}}\n\nDans la revue emph{Lancet Public Health}, les chercheurs affirment qu'au 11 mai 2020, 5,7 \\% des adultes français avaient déjà été infectés par la COVID 19.\n\n{\\small emph{Source : https://www.thelancet.com/journals/lanpub/article/PIIS2468-2667 (21) 00064-5/fulltext}}\n\nOn se servira de cette donnée pour les parties A et B de cet exercice.\n\n**Partie A**\n\n• On prélève un individu dans la population française adulte au 11 mai 2020.\n\nOn note $I$ l'évènement : « l'adulte a déjà été infecté par la COVID 19 »\n\nQuelle est la probabilité que cet individu prélevé ait déjà été infecté par la COVID 19 ?\n\n• On prélève un échantillon de $100$ personnes de la population supposées choisies de façon indépendante les unes des autres.\n\nOn assimile ce prélèvement à un tirage avec remise.\n\nOn appelle $X$ la variable aléatoire qui compte le nombre de personnes ayant déjà été infectées.\n \n\n \n• Justifiez que $X$ suit une loi binomiale dont on donnera les paramètres.\n \n• Calculer son espérance mathématique. Interpréter ce résultat dans le cadre de\nl'exercice.\n \n• Quelle est la probabilité qu'il n'y ait aucune personne infectée dans l'échantillon ?\n\nOn donnera une valeur approchée à $10^{-4}$ près du résultat.\n \n• Quelle est la probabilité qu'il y ait au moins $2$ personnes infectées dans l'échantillon ?\n\nOn donnera une valeur approchée à $10^{-4}$ près du résultat.\n \n• Déterminer le plus petit entier $n$ tel que $P(X \\leqslant n) > 0,9$.\n\nInterpréter ce résultat dans le contexte de l'exercice.\n end{enumerate}\nend{enumerate}\n\n**Partie B :**\n\nUn test a été mis en place : celui-ci permet de déterminer (même longtemps après l'infection), si une personne a ou non déjà été infectée par la COVID 19.\n\nSi le test est positif, cela signifie que la personne a déjà été infectée par la COVID 19.\n\nDeux paramètres permettent de caractériser ce test: sa sensibilité et sa spécificité.\n\nLa **sensibilité** d'un test est la probabilité qu'il soit positif sachant que la personne a été infectée par la maladie. (II s'agit donc d'un vrai positif).\n\nLa **spécificité** d'un test est la probabilité que le test soit négatif sachant que la personne n'a pas été infectée par la maladie. (II s'agit donc d'un vrai négatif).\n\nLe fabricant du test fournit les caractéristiques suivantes:\n\n• Sa sensibilité est de 0,8.\n\n• Sa spécificité est de 0,99.\nend{itemize}\n\nOn prélève un individu soumis au test dans la",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n \n\n**Partie A**\n\n \n• Puisque l'individu est choisi dans la population française, on suppose qu'il y a une situation d'équiprobabilité et que les proportions sont assimilables à des probabilités.\n\nComme 5,7 \\% des adultes avaient déjà été infectés, d'après l'étude du emph{Lancet}, la probabilité que l'individu choisi ait déjà été infecté est de $P(I) = 0,057$.\n\n \n• \n\n \n• \n\n \n• On a une épreuve de Bernoulli, dont le succès : « l'individu choisi a déjà été infecté », a une probabilité $p = 0,057$;\n \n• Cette épreuve est répétée $N = 100$ fois, de façon identique et indépendante (car le prélèvement des 100 individus est assimilé à un tirage avec remise);\n \n• $X$ est une variable aléatoire qui compte le nombre de succès parmi ces répétitions.\n end{itemize}\n\n Avec ces éléments, on peut affirmer que $X$ suit la loi binomiale de paramètres $N = 100$ et $p = 0,057$.\n\n emph{Remarque :} le paramètre donnant le nombre de répétitions est souvent noté $n$, plutôt que $N$, mais dans la question **2. e.**, un entier $n$ est introduit, donc pour éviter le conflit de notation, on utilise $N$ ici.\n\n \n• Puisque $X$ suit une loi binomiale, on a : $E(X) = N\\times p = 100\\times 0,057 = 5,7$. On en déduit que dans un échantillon de 100 personnes adultes choisies au sein de la population française le 11 mai 2020, en moyenne, 5,7 d'entre eux avaient déjà été infectés par la COVID 19.\n\n \n• La probabilité demandée est celle de l'évènement $\\{X = 0\\}$.\n\nPour les variables aléatoires régies par la loi binomiale, on a (pour $k$ entier naturel inférieur à $n$) : $P(X = k) = \\binom{N}{k} \\times p^k \\times (1 - p)^{N-k}$.\n\nOn a donc, ici : $P(X = 0) = \\binom{100}{0 }\\times 0,057^0 \\times 0,943^{100} = 0,943^{100} \\approx 0,0028$.\n\n \n• La probabilité qu'au moins deux personnes de l'échantillon aient été préalablement infectées est de :\n\n$P(X \\geqslant 2 ) = 1 - P\\big( \\overline{X \\geqslant 2} \\big) = 1 - P(X \\leqslant 1) = 1 - P(X = 0) - P(X = 1)$. (Certains modèles de calculatrices n'ont pas besoin de ce calcul).\n\nÀ la calculatrice, on obtient : $P(X \\geqslant 2) \\approx 0,9801$.\n\n \n• Par exploration à la calculatrice, on constate que pour $n \\leqslant 8$, on a une probabilité inférieure ou égale à 0,9, avec $P(X \\leqslant 8) \\approx 0,8829$ et $P(X \\leqslant 9) \\approx 0,9408$.\n\nL'entier cherché est 9.\n\nCela signifie que dans un échantillon de cent adultes choisis dans la population française le 11 mai 2020, il y a plus de neuf chances sur dix que le nombre d'entre eux préalablement infectés par la COVID 19 est inférieur ou égal à 9.\n end{enumerate}\nend{enumerate}\n\n**Parti"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-asie-j1-ex4",
    "title": "Asie 2024 (J1) — Exercice 4",
    "year": 2024,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 4 officiel de la session J1 2024 (Asie).",
    "units": [
      {
        "id": "generic-2024-asie-j1-ex4-u1",
        "exerciseId": "generic-2024-asie-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5 points}}\n\nPour chacune des affirmations suivantes, préciser si elle est vraie ou fausse puis justifier\nla réponse donnée.\n\nToute réponse non argumentée ne sera pas prise en compte.\n\n• **Affirmation 1 **: Toute suite décroissante et minorée par 0 converge vers 0.\n\n• On considère une suite $\\left(u_n\\right)$ définie sur $\\mathbb{N}$ telle que, pour tout entier $n$,on a \\linebreak $u_n \\leqslant \\frac{-9^n + 3^n}{7^n}$.\n\n**Affirmation 2** : $\\lim_{n \\to + \\infty} u_n =- \\infty$.\n\n• On considère la fonction suivante écrite en langage Python:\n\n1 {\\tiny $\\blacktriangledown$}& def terme(N):\n\n2& U =1\n\n3 {\\tiny $\\blacktriangledown$}& for i in range(N) :\n\n4& U=U+i\n\n5& return U\n\nend{tabular}\nend{center}\n\n**Affirmation 3** : terme(4) renvoie la valeur 7.\n\n• Lors d'un concours, le gagnant a le choix entre deux prix :\n\n• Prix A : il reçoit 1000 euros par jour pendant 15 jours ;\n\n• Prix B : il reçoit 1 euro le 1\\up{er} jour, 2 euros le 2e jour, 4 euros le 3e jour et pendant 15 jours la somme reçue double chaque jour.\nend{itemize}\n\n**Affirmation 4 **: La valeur du prix A est plus élevée que la valeur du prix B.\n\n• On considère la suite $\\left(v_n\\right)$ définie pour tout entier $n \\geqslant 1$ par\n\\[v_n = \\int_1^n \\ln x \\text{d}x.\\]\n\n**Affirmation 5 **: La suite $\\left(v_n\\right)$ est croissante.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_suites_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n \n• **Affirmation 1 : FAUSSE.**\n\n La propriété du cours indique que toute suite décroissante et minorée par 0 converge vers une limite $ell$, avec $ell\\geqslant 0$.\n\n Il suffit donc d'exhiber un contre-exemple.\n\n La suite constante égale à 1 est décroissante (mais pas strictement décroissante) et minorée par 0 (entre autres), et pourtant, elle converge vers 1, et pas vers 0.\n\n Si on préfère donner un contre exemple avec une suite strictement décroissante, on peut par exemple choisir la suite définie sur $\\mathbb{N}^*$ et de terme général : $u_n = 1 + \\frac{1}{n}$, par exemple. Cette suite est assez clairement décroissante, minorée par 0 et converge vers 1.\n\n \n• **Affirmation 2 : VRAIE.**\n\n En effet, pour $n$ entier naturel : $v_n = \\frac{-9^n + 3^n}{7^n} = -\\left(\\frac{9}{7}\\right)^n \\times \\frac{1 - \\left(\\frac{3}{9}\\right)^n }{1} = -\\left(\\frac{9}{7}\\right)^n \\times \\left(1 - \\left(\\frac{1}{3}\\right)^n\\right)$\n\n Comme on a : $\\frac{9}{7}>1$, on en déduit que $\\lim\\limits_{n \\to +\\infty} \\left(\\frac{9}{7}\\right)^n = +\\infty.$\n\n Par ailleurs : $-1 < \\frac{1}{3}<1$, donc on en déduit $\\lim\\limits_{n \\to +\\infty} \\left(\\frac{1}{3}\\right)^n = 0$, donc, par limite de la somme : $\\lim\\limits_{n \\to +\\infty} 1 - \\left(\\frac{1}{3}\\right)^n = 1$.\n\n Finalement, par limite du produit : $\\lim\\limits_{n \\to +\\infty} -\\left(\\frac{9}{7}\\right)^n \\times \\left(1 - \\left(\\frac{1}{3}\\right)^n\\right) = -\\infty$.\n\n Si on a, pour tout $n$ naturel, $u_n \\leqslant v_n$ et $\\lim\\limits_{n \\to +\\infty} v_n = -\\infty$, alors, par comparaison : $\\lim\\limits_{n \\to + \\infty} u_n = -\\infty$.\n\n \n• **Affirmation 3 : VRAIE.**\n\n L'appel \\texttt{terme(4)} commence par initialiser la variable \\texttt{U} avec la valeur 1 (ligne 2 de la fonction).\n\n Puis, la boucle \\texttt{for} va s'exécuter \\texttt{N} fois, ici donc 4 fois, avec le compteur \\texttt{i} qui va prendre les valeurs entières entre 0 et \\texttt{N-1}, donc ici 0, 1, 2 et 3.\n\n \n\n \n• La première exécution « modifie » \\texttt{U} en \\texttt{U + 0}, la valeur reste égale à 1;\n \n• La deuxième exécution modifie \\texttt{U} en \\texttt{U + 1}, la valeur devient égale à $1 + 1 = 2$;\n \n• La troisième exécution modifie \\texttt{U} en \\texttt{U + 2}, la valeur devient égale à $2 + 2 = 4$;\n \n• La dernière exécution modifie \\texttt{U} en \\texttt{U + 3}, la valeur devient égale à $4 + 3 = 7$.\n end{itemize}\n\n On a donc bien la valeur 7 renvoyée par cet appel.\n \n• **Affirmation 4 : FAUSSE.**\n\n Pour connaître le montant total du prix A, il suffit de multipler 1000 par 15. Le montant total est donc de $15000$ €.\n\n Pour le prix B, il s'a"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2024-metropole-septembre-ex3",
    "title": "Métropole 2024 (Septembre) — Exercice 3",
    "year": 2024,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Septembre 2024)",
    "genericUrl": "https://www.apmep.fr/-Annee-2024-",
    "context": "Exercice 3 officiel de la session Septembre 2024 (Métropole).",
    "units": [
      {
        "id": "generic-2024-metropole-septembre-ex3-u1",
        "exerciseId": "generic-2024-metropole-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "5 points}\n\nPour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.\n\nLes cinq questions de cet exercice sont indépendantes.\n\n• On considère une suite $\\left(t_n\\right)$ vérifiant la relation de récurrence : \\[ \\text{pour tout entier naturel } n, t_{n+1}= - 0,8t_n + 18.\\]\n\n **Affirmation 1** : La suite $\\left(w_n\\right)$ définie pour tout entier naturel $n$ par $w_n = t_n - 10$ est géométrique.\n \n\n• On considère une suite $\\left(S_n\\right)$ qui vérifie pour tout entier naturel $n$ non nul : \\[ 3n - 4 \\leqslant S_n \\leqslant 3n + 4.\\]\n \n La suite $\\left(u_n\\right)$ est définie, pour tout entier naturel $n$ non nul, par : $u_n=\\frac{S_n}{n}$.\n \n **Affirmation 2** : La suite $\\left(u_n\\right)$ converge.\n \n \n\n• On considère la suite $\\left(v_n\\right)$ définie par :\n \\[ v_1=2 \\text{ et pour tout entier naturel } n\\geqslant1, v_{n+1}=2-\\frac{1}{v_n}. \\]\n \n **Affirmation 3** : Pour tout entier naturel $n \\geqslant 1$, $v_{n}=\\frac{n+1}{n}$.\n \n \n\n• On considère la suite $\\left(u_n\\right)$ définie pour tout entier naturel $n$ par $u_n = e^n-n$.\n \n **Affirmation 4** : La suite $\\left(u_n\\right)$ converge.\n \n \n\n• On considère la suite $\\left(u_n\\right)$ définie à l'aide du script écrit ci-dessous en langage \\textsf{Python}, qui renvoie la valeur de $u_n$.\n \n\\texttt{\n\n \n**def** u(n) :\n\n valeur = 2\n\n **for** k **in range**(n) :\n\n valeur = 0.5 * (valeur + 2/valeur)\n\n **return** valeur\n \nend{tabular}\nend{center}\n}\n\nOn admet que $\\left(u_n\\right)$ est décroissante et vérifie pour tout entier naturel $n$ :\n\n\\[\\sqrt{2} \\leqslant u_n \\leqslant 2.\\]\n\n**Affirmation 5** : La suite $\\left(u_n\\right)$ converge vers $\\sqrt{2}$.\nend{enumerate}\n\n\\pagebreak",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n• On considère une suite $\\left(t_n\\right)$ vérifiant la relation de récurrence : \n\npour tout entier naturel $n$, $t_{n+1}= - 0,8t_n + 18.$\n\n **Affirmation 1** : La suite $\\left(w_n\\right)$ définie pour tout entier naturel $n$ par $w_n = t_n - 10$ est géométrique.\n\n \nPour tout $n$: \n$\n\nw_{n +1} & =t_{n+1}-10 = -0,8 t_n +18 - 10 = -0,8t_n +8 = -0,8\\left ( t_n-10\\right)\n\n& = -0,8 w_n\nend{aligned}$\n\nDonc la suite $(w_n)$ est géométrique de raison $-0,8$.\n \n\n{\\blue\\bf Affirmation 1 vraie} \n \n\n• Soit la suite $\\left(S_n\\right)$ qui vérifie pour tout $n\\in \\mathbb{N}^*$: $3n - 4 \\leqslant S_n \\leqslant 3n + 4.$\n\n La suite $\\left(u_n\\right)$ est définie, pour tout entier naturel $n$ non nul, par : $u_n=\\frac{S_n}{n}$.\n \n **Affirmation 2** : La suite $\\left(u_n\\right)$ converge.\n \n \n\n$n>0$ donc \n\n$3n - 4 \\leqslant S_n \\leqslant 3n + 4.$ entraîne $\\frac{3n - 4}{n} \\leqslant \\frac{S_n}{n} \\leqslant \\frac{3n + 4}{n}$ c'est-à-dire\n$3-\\frac{4}{n} \\leqslant u_n \\leqslant 3+\\frac{4}{n}$.\n\n• $\\lim_{n\\to +\\infty} \\frac{4}{n}=0$ donc $\\lim_{n\\to +\\infty} 3-\\frac{4}{n}=3$\n\n• $\\lim_{n\\to +\\infty} \\frac{4}{n}=0$ donc $\\lim_{n\\to +\\infty} 3+\\frac{4}{n}=3$\n\n• Pour tout $n>0$: $3-\\frac{4}{n} \\leqslant u_n \\leqslant 3+\\frac{4}{n}$\nend{list}\n\nDonc, d'après le théorème des gendarmes, on peut déduire que la suite $(u_n)$ est convergente et que $\\lim_{n\\to +\\infty} u_n=3$.\n\n{\\blue\\bf Affirmation 2 vraie} \n\n• Soit la suite $\\left(v_n\\right)$ définie par :\n$ v_1=2 \\text{ et pour tout entier naturel } n\\geqslant1, v_{n+1}=2-\\frac{1}{v_n}. $\n \n**Affirmation 3** : Pour tout entier naturel $n \\geqslant 1$, $v_{n}=\\frac{n+1}{n}$.\n \n\n \nOn va démontrer cette propriété par récurrence.\n\n• **Initialisation**\n\nPour $n=1$: $v_1=2$ et $\\frac{n+1}{n}=\\frac{1+1}{1}=2$. Donc la propriété est vraie au rang 1.\n\n• **Hérédité**\n\nOn suppose la propriété vraie au rang $n$, c'est-à-dire $v_n=\\frac{n+1}{n}$ (hypothèse de récurrence).\n\n$\n\nv_{n+1} & = 2-\\frac{1}{v_n} = 2 - \\frac{1}{\\frac{n+1}{n}} = 2- \\frac{n}{n+1} = \\frac{2(n+1)-n}{n+1} = \\frac{2n+2-n}{n+1} = \\frac{n+2}{n+1}\n\n& = \\frac{(n+1)+1}{n+1}\nend{aligned}$\n\nDonc la propriété est vraie au rang $n+1$.\n\n• **Conclusion**\n\nLa propriété est vraie au rang 1, et elle est héréditaire pour tout $n\\geqslant 1$. Donc, d'après le principe de récurrence, la propriété est vraie pour tout $n\\geqslant 1$.\nend{list} \n \n\n{\\blue\\bf Affirmation 3 vraie} \n \n\n• On considère la suite $\\left(u_n\\right)$ définie pour tout entier naturel $n$ par $u_n = e^n-n$.\n \n **Affirmation 4** : La suite $\\left(u_n\\right)$ converge.\n \n \n\n \nSoit $f$ la fonction définie sur $\\mathbb"
      },
      {
        "id": "generic-2024-metropole-septembre-ex3-u-python",
        "exerciseId": "generic-2024-metropole-septembre-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• On considère la suite $\\left(u_n\\right)$ définie à l'aide du script écrit ci-dessous en langage \\textsf{Python}, qui renvoie la valeur de $u_n$.\n \n\\texttt{\n\n \n**def** u(n) :\n\n valeur = 2\n\n **for** k **in range**(n) :\n\n valeur = 0.5 * (valeur + 2/valeur)\n\n **return** valeur",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "5 points}\n\n• On considère une suite $\\left(t_n\\right)$ vérifiant la relation de récurrence : \n\npour tout entier naturel $n$, $t_{n+1}= - 0,8t_n + 18.$\n\n **Affirmation 1** : La suite $\\left(w_n\\right)$ définie pour tout entier naturel $n$ par $w_n = t_n - 10$ est géométrique.\n\n \nPour tout $n$: \n$"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j1-ex1-v2",
    "title": "Asie 2023 (J1) — Exercice 1",
    "year": 2023,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J1 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j1-ex1-v2-u1",
        "exerciseId": "generic-2023-asie-j1-ex1-v2",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\n**Partie A**\n\nOn considère la suite $\\left(u_n\\right)_{n\\in \\mathbb{N}}$ définie par $u_0 = 400$ et pour tout entier naturel $n$ : \n\\[u_{n+1} = 0,9u_n + 60.\\]\n\n• \n \n\n \n• Calculer $u_1$ et $u_2$.\n \n• Conjecturer le sens de variation de la suite $\\left(u_n\\right)_{n\\in \\mathbb{N}}$\n end{enumerate} \n\n• Montrer, par récurrence, que pour tout entier naturel $n$, on a l'inégalité \n\\[0 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 600.\\]\n\n• \n \n\n \n• Montrer que la suite $\\left(u_n\\right)_{n\\in \\mathbb{N}}$ est convergente.\n \n• Déterminer la limite de la suite $\\left(u_n\\right)_{n\\in \\mathbb{N}}$. Justifier.\n end{enumerate}\n\n• On donne une fonction écrite en langage Python :\n\n \n**def** mystere(seuil):\n\n n=0\n\n u=400\n\n **while** u <= seuil :\n\n n = n+1\n\n u = 0.9*u+60\n\n **return** n\n \nend{tabularx}\nend{center}\n\nQuelle valeur obtient-on en tapant dans la console de Python: mystere (500) ?\nend{enumerate}\n\n**Partie B**\n\nUn arboriculteur possède un verger dans lequel il a la place de cultiver au maximum $500$ arbres.\n\nChaque année il vend 10 \\% des arbres de son verger et puis il replante $60$ nouveaux arbres.\n\nLe verger compte $400$ arbres en 2023.\n\nL'arboriculteur pense qu'il pourra continuer à vendre et à planter les arbres au même rythme pendant les années à venir.\n\nVa-t-il être confronté à un problème de place dans son verger ? Expliquer votre réponse.\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_conv_monotone",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n \n\n **Partie A**\n\n \n\n \n\n \n• \n\n \n• Calculons : $u_1 = 0,9 \\times u_0 + 60 = 0,9\\times 400 + 60 = 420$\n\n puis : $u_2= 0,9 \\times u_1 + 60 = 0,9\\times 420 + 60 = 438$.\n \n• Avec ces premiers termes calculés (et en regardant les termes suivants à la calculatrice), la suite $(u_n)_{n \\in \\mathbb{N}}$ semble être croissante.\n end{enumerate}\n \n• Pour tout entier naturel $n$, on nomme $I_n$ l'inégalité : $0 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 600$.\n\n Démontrons par récurrence sa véracité :\n\n **Initialisation :** pour $n = 0$, on a $u_0 = 400$ et $u_{0+1} = u_1 = 420$. À l'indice 0, on a donc effectivement : $0\\leqslant u_0 \\leqslant u_1 \\leqslant 600 $ : l'inégalité $I_0$ est vraie.\n\n \n\n **Hérédité :** Pour un entier naturel $n$ quelconque, on suppose que l'inégalité $I_n$ est vraie. On a :\n\n$\\aligned I_n &\\implies 0 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 600\n\n &\\implies 0\\times 0,9 \\leqslant u_n \\times 0,9 \\leqslant u_{n+1}\\times 0,9 \\leqslant 600\\times 0,9 \\text{car }0,9>0\n\n &\\implies 0 + 60 \\leqslant 0,9u_n + 60 \\leqslant 0,9u_{n+1} + 60 \\leqslant 540 + 60 \\text{en ajoutant 60 à chaque membre}\n\n &\\implies 60 \\leqslant u_{n + 1} \\leqslant u_{n+2} \\leqslant 600 \\text{avec la relation de récurrence de la suite } (u_n)\n\n &\\implies 0 \\leqslant u_{n + 1} \\leqslant u_{n+2} \\leqslant 600 \\text{par transitivité, car } 0 \\leqslant 60\n\n &\\implies I_{n+1} \n endaligned $\n\nLa véracité de l'inégalité est donc héréditaire.\n\n**Conclusion :** L'inégalité est vraie à l'indice 0, et pour tout indice $n$ entier naturel, la véracité est héréditaire. En vertu du principe de récurrence, on peut donc conclure que, pour tout entier naturel $n$, on a : $0 \\leqslant u_n \\leqslant u_{n+1} \\leqslant 600$.\n \n• \n \n\n \n• Tirons les conclusions de la question précédente pour la suite. On a :\n\n \n\n \n• $\\forall n \\in \\mathbb{N}, u_n \\leqslant u_{n+1}$. Autrement dit : la suite est croissante.\n \n• $\\forall n \\in \\mathbb{N}, 0\\leqslant u_n \\leqslant 600$. Autrement dit : la suite est bornée par 0 et 600.\n end{itemize}\n\n La suite $(u_n)$ est donc croissante et majorée par 600, et donc, d'après le théorème de convergence monotone, elle est convergente, vers une limite $ell$, qui vérifie ici : $0 \\leqslant ell \\leqslant 600$.\n \n• Posons $f$, la fonction définie sur $\\mathbb{R}$ par $f(x) = 0,9x + 60$.\n\n La suite $(u_n)$ est donc définie par récurrence, et la fonction de récurrence est la fonction $f$, définie ci-dessus. Or, la suite est convergente (d'après la question précédente) et la fonction est continue sur $\\mathbb{R}$ (c'est une fonction affine). En vertu du théorème du p"
      },
      {
        "id": "generic-2023-asie-j1-ex1-v2-u-python",
        "exerciseId": "generic-2023-asie-j1-ex1-v2",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "end{enumerate}\n\n• On donne une fonction écrite en langage Python :\n\n \n**def** mystere(seuil):\n\n n=0\n\n u=400\n\n **while** u <= seuil :\n\n n = n+1\n\n u = 0.9*u+60",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} \n 5 points}\n\n \n\n **Partie A**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j1-ex2",
    "title": "Asie 2023 (J1) — Exercice 2",
    "year": 2023,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J1 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j1-ex2-u1",
        "exerciseId": "generic-2023-asie-j1-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nOn considère le cube ABCDEFGH qui est représenté en ANNEXE.\n\nDans le repère orthonormé $\\left(\\text{A} ; \\vec{\\text{AB}} ; \\vec{\\text{AD}} ; \\vec{\\text{AE}}\\right)$, on considère les points M, N et P de coordonnées :\n\nM$\\left(1 ; 1 ; \\frac34\\right)$, N$\\left(0 ; \\frac12 ; 1\\right)$, P$\\left(1 ; 0 ; -\\frac54\\right)$end{center}\n\nDans cet exercice, on se propose de calculer le volume du tétraèdre FMNP.\n\n• Donner les coordonnées des vecteurs $\\vec{\\text{MN}}$ et $\\vec{\\text{MP}}$.\n\n• Placer les points M, N et P sur la figure donnée en ANNEXE qui sera à rendre avec la copie.\n\n• Justifier que les points M, N et P ne sont pas alignés. \n\nDès lors les trois points définissent le plan (MNP).\n\n• \n \n\n \n• Calculer le produit scalaire $\\vec{\\text{MN}} \\cdot \\vec{\\text{MP}}$, puis en déduire la nature du triangle MNP.\n \n• Calculer l'aire du triangle MNP.\n end{enumerate}\n\n• \n \n\n \n• Montrer que le vecteur $\\vec{n}(5 ; -8 ; 4)$ est un vecteur normal au plan (MNP).\n \n• En déduire qu'une équation cartésienne du plan (MNP) est $5x - 8y + 4z = 0$.\n end{enumerate} \n\n• On rappelle que le point F a pour coordonnées F(1 ; 0 ; 1). \n\nDéterminer une représentation paramétrique de la droite $d$ orthogonale au plan (MNP) et passant par le point F.\n\n• On note L le projeté orthogonal du point F sur le plan (MNP). \n\nMontrer que les coordonnées du point L sont: L$\\left(\\frac47 ; \\frac{24}{35} ; \\frac{23}{35}\\right)$.\n\n• Montrer que FL $= \\frac{3\\sqrt{105}}{35}$ puis calculer le volume du tétraèdre FMNP. \n\nOn rappelle que le volume V d'un tétraèdre est donné par la formule :\n\n$V = \\frac13 \\times \\text{aire d'une base} \\times \\text{hauteur associée à cette base}$.end{center}\n\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• On a les coordonnées suivantes :\n \n $\\vec{\\text{MN}}\\begin{pmatrix} x_\\mathrm{N} - x_\\mathrm{M}\n y_\\mathrm{N}-y_\\mathrm{M} \n z_\\mathrm{N} - z_\\mathrm{M} end{pmatrix}=\\begin{pmatrix} -1\n -\\frac12 \n \\frac14 end{pmatrix}$ et $\\vec{\\text{MP}}\\begin{pmatrix}0\n-1\n-2end{pmatrix}$.\n\n• On obtient la figure suivante :\n \n \n \n \n \n \n \n \n \n \n \n \n\n [Figure] \n \n\n• Les vecteurs $\\vec{\\mathrm{MN}}$ et $\\vec{\\mathrm{MP}}$ sont clairement non colinéaires (l'abscisse de l'un est nulle sans que celle l'autre ne le soit), donc les trois points M, N et P sont non alignés, et définissent donc un plan.\n\n• \n \n\n \n• Puisque le repère est orthonormé, on va calculer le produit scalaire avec les coordonnées :\n\n$\\vec{\\text{MN}} \\cdot \\vec{\\text{MP}} = (-1)\\times 0 + \\left(\\frac{-1}{2}\\right) \\times (-1) + \\frac{1}{4}\\times (-2) = 0 + \\frac{1}{2} - \\frac{1}{2} = 0 $.\n\nLes vecteurs sont donc orthogonaux et non nuls, donc l'angle qu'ils définissent est un angle droit. On en déduit que le triangle est rectangle en M.\n\nCalculons les longueurs MN et MP :\n\n$\\mathrm{MN} = \\sqrt{\\left(-1\\right)^2+\\left(-\\frac{1}{2}\\right)^2+\\left(\\frac{1}{4}\\right)^2 } = \\frac{\\sqrt{21}}{4}$.\n \n$\\mathrm{MP} = \\sqrt{\\left(0\\right)^2+\\left(-1\\right)^2+\\left(-2\\right)^2} = \\sqrt{5}$\n\nComme $\\mathrm{MN} \\neq \\mathrm{MP}$, le triangle est seulement un triangle rectangle en M (il n'est pas isocèle).\n\n \n• L'aire du triangle MNP est la moitié du produit de la longueur d'une base par la longueur de la hauteur correspondante.\n\nComme le triangle est rectangle en M, on choisit [MN] comme base et donc [MP] est donc la hauteur correspondante.\n\nL'aire du triangle est donc $\\mathcal{A}_{\\mathrm{MNP}} = \\frac{\\frac{\\sqrt{21}}{4}\\times \\sqrt{5}}{2} = \\frac{\\sqrt{105}}{8}$\n end{enumerate}\n\n• \n \n\n \n• Avec $\\vec{n}(5 ; -8 ; 4)$ on a :\n\n$\\vec{\\mathrm{MN}}\\cdot \\vec{n} = (-1)\\times 5 + \\left(-\\frac{1}{2}\\right) \\times (-8) + \\frac{1}{4} \\times 4 = -5 + 4 + 1 = 0$\n\n$\\vec{\\mathrm{MP}}\\cdot \\vec{n} = 0\\times 5 + (-1) \\times (-8) + (-2) \\times 4 = 0 + 8 -8 = 0$\n\nLe vecteur non nul $\\vec{n}$ est donc orthogonal à deux vecteurs non colinéaires du plan (MNP), il est donc orthogonal au plan.\n\nC'est donc un vecteur normal de (MNP).\n\n• On en déduit que le plan (MNP) a une équation cartésienne de la forme $5x - 8y + 4z + d= 0$, où $d$ est un nombre réel.\n\nComme $\\mathrm{M} \\in (\\mathrm{MNP})$, $d$ est tel que :\n\n$\\aligned 5x_\\mathrm{M} - 8y_\\mathrm{M} + 4z_\\mathrm{M} + d= 0\n&\\iff 5\\times 1 - 8\\times 1 + 4\\times \\frac{3}{4} + d =0\n\n&\\iff 5 - 8 + 3 + d=0\n\n&\\iff d = 0\n endaligned$\n\nUne équation cartésienne de (MNP) est donc bien $5"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j1-ex3",
    "title": "Asie 2023 (J1) — Exercice 3",
    "year": 2023,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J1 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j1-ex3-u1",
        "exerciseId": "generic-2023-asie-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nSoit $k$ un réel strictement positif.\n\nLe but de cet exercice est de déterminer le nombre de solutions de l'équation \n\\[\\ln (x) = kx\\]\n de paramètre $k$.\n \n\n• **Conjectures graphiques :**\n\nOn a représenté, ci-dessous, dans un repère orthogonal, la courbe d'équation $y = \\ln (x)$, la droite d'équation $y = x$ ainsi que la droite d'équation $y = 0,2x$ :\n\n\\psset{unit=0.8cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nÀ partir du graphique ci-dessus, conjecturer le nombre de solutions de l'équation $\\ln (x) = kx$ pour $k = 1$ puis pour $k = 0,2$.\n\n• Étude du cas $k = 1$ :\n\nOn considère la fonction $f$, définie et dérivable sur $]0 ; +\\infty[$, par: \n\\[f(x) = \\ln (x) - x.\\]\n\nOn note $f'$ la fonction dérivée de la fonction $f$.\n \n\n \n• Calculer $f'(x)$.\n \n• Étudier le sens de variation de la fonction $f$ sur $]0 ; +\\infty[$.\n\nDresser le tableau des variations de la fonction $f$ en y faisant figurer la valeur exacte des extremums s'il y en a.\n\nLes limites aux bornes de l'intervalle de définition ne sont pas attendues.\n \n• En déduire le nombre de solutions de l'équation $\\ln (x) = x$.\n end{enumerate} \n\n• Étude du cas général :\n\n$k$ est un nombre réel strictement positif.\n\nOn considère la fonction $g$ définie sur $]0 ; +\\infty[$ par:\n\\[g(x) = \\ln (x) - kx.\\]\n\nOn admet que le tableau des variations de la fonction $g$ est le suivant :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n \n\n \n• Donner, en fonction du signe de $g\\left(\\frac 1k\\right)$ le nombre de solutions de l'équation $g(x) = 0$.\n \n• Calculer $g\\left(\\frac 1k\\right)$ en fonction du réel $k$.\n \n• Montrer que $g\\left(\\frac 1k\\right) > 0$ équivaut à $\\ln (k) < - 1$.\n \n• Déterminer l'ensemble des valeurs de $k$ pour lesquelles l'équation $\\ln (x) = kx$ possède exactement deux solutions.\n \n• Donner, selon les valeurs de $k$, le nombre de solutions de l'équation $\\ln (x) = kx$.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• **Conjectures graphiques :**\n\nLe nombre de solutions de l'équation $\\ln (x) = kx$ :\n\n• pour $k = 1$, l'équation ne semble pas avoir de solution, car il semble que la droite d'équation $y = x$ ne coupe pas la courbe représentative de la fonction ln;\n\n• pour $k = 0,2$, l'équation semble avoir deux solutions, car la droite d'équation $y=0,2x$ semble couper la courbe représentative de la fonction ln en deux endroits distincts.\nend{itemize}\n\n• Étude du cas $k = 1$ :\n \n\n \n• $f$ est dérivable sur $\\mathbb{R}^{*+}$, en tant que différence de deux fonctions dérivables sur cet intervalle. Pour tout réel $x$ strictement positif, on a :\n\n$f'(x) = \\ln'(x) - 1 = \\frac{1}{x} - 1 = \\frac{1 - x}{x}$.\n\n \n• On va donc étudier le signe de $f'(x)$ et en déduire les variations, au sein d'un tableau. Comme les limites aux bornes de l'intervalle de définition ne sont pas attendues, on ne va pas les déterminer.\n\nSur $\\mathbb{R}^{*+}$, $x$ est strictement positif, donc le signe de $f'(x)$ est le signe de $1 - x$.\n\n$1 - x > 0 \\iff x < 1$. $f(1) = \\ln(1) - 1 = 0-1 = -1$.\n\nOn a donc :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• On en déduit que sur son ensemble de définition, $f$ atteint un maximum égal à $-1$ pour $x = 1$, donc $f$ est à valeurs strictement négatives sur $\\mathbb{R}^{*+}$.\n\nIl n'y a donc aucune solution à l'équation $f(x) = 0$, or $f(x) = 0 \\iff \\ln(x) = x$, donc l'équation $\\ln (x) = x$ n'admet aucune solution.\n end{enumerate}\n\n• Étude du cas général :\n \n\n \n• Discutons du nombre de solutions :\n\n• Si $g\\left(\\frac 1k\\right)< 0$, alors la fonction $g$ a pour maximum un nombre réel strictement négatif, donc l'équation $g(x) = 0$ n'admet aucune solution.\n\n• Si $g\\left(\\frac 1k\\right)= 0$, alors l'équation admet clairement $\\frac{1}{k}$ comme solution et cette solution est la seule, car : $g$ étant strictement croissante sur $\\left]0 ; \\frac{1}{k}\\right]$, $x < \\frac{1}{k} \\implies g(x) < g\\left(\\frac{1}{k}\\right) $ et donc $g(x) < 0$.\n\nEt $g$ étant strictement décroissante sur $\\left[\\frac{1}{k} ; +\\infty\\right[$, $x > \\frac{1}{k} \\implies g(x) < g\\left(\\frac{1}{k}\\right) $ et donc $g(x) < 0$.\n\nAinsi, l'équation admet une unique solution dans ce cas.\n\n• Si $g\\left(\\frac 1k\\right)>0$, alors :\n\n$f$ est continue (car dérivable) et strictement croissante sur $\\left]0 ; \\frac{1}{k}\\right]$, et $0$ est une valeur intermédiaire entre $\\lim\\limits_{x \\to 0}g = -\\infty$ et $g\\left(\\frac{1}{k}\\right)>0$, donc d'après le théorème de la bijection, l'équation $g(x) = 0$ admet une unique solution $\\alpha$ sur cet intervalle.\n\nPuis, de façon analogue"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j1-ex4",
    "title": "Asie 2023 (J1) — Exercice 4",
    "year": 2023,
    "center": "Asie",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J1 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j1-ex4-u1",
        "exerciseId": "generic-2023-asie-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nemph{Pour chacune des cinq questions de cet exercice, une seule des quatre réponses proposées est exacte.\n\n Le candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\n\nAucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.}\n\nUne urne contient 15 billes indiscernables au toucher, numérotées de 1 à 15. \n\nLa bille numérotée 1 est rouge.\n\nLes billes numérotées 2 à 5 sont bleues.\n\nLes autres billes sont vertes.\n\nOn choisit une bille au hasard dans l'urne.\n\nOn note $R$ (respectivement $B$ et $V$) l'évènement : « La bille tirée est rouge » (respectivement bleue et verte).\n\n**Question 1 :**\n\nQuelle est la probabilité que la bille tirée soit bleue ou numérotée d'un nombre pair ?\n\nX|}} \nRéponse A&Réponse B&Réponse C&Réponse D\n\n$\\frac{7}{15}$&$\\frac{9}{15}$&$\\frac{11}{10}$&\\small Aucune des\naffirmations précédentes n'est juste.\n \nend{tabularx}\nend{center}\n\n**Question 2 :**\n\nSachant que la bille tirée est verte, quelle est la probabilité qu'elle soit numérotée 7?\n\nX|}} \nRéponse A&Réponse B&Réponse C&Réponse D\n\n$\\frac{1}{15}$&$\\frac{7}{15}$&$\\frac{1}{10}$&\\small Aucune des\naffirmations précédentes n'est juste.\n \nend{tabularx}\nend{center}\n\nUn jeu est mis en place. Pour pouvoir jouer, le joueur paie la somme de $10$ euros appelée la mise.\n\nCe jeu consiste à tirer une bille au hasard dans l'urne.\n\n• [$\\bullet $]Si la bille tirée est bleue, le joueur remporte, en euro, trois fois le numéro de la bille. \n\n• [$\\bullet $]Si la bille tirée est verte, le joueur remporte, en euro, le numéro de la bille.\n\n• [$\\bullet $]Si la bille tirée est rouge, le joueur ne remporte rien.\nend{itemize}\n\nOn note $G$ la variable aléatoire qui donne le gain algébrique du joueur, c'est-à-dire la différence entre ce qu'il remporte et sa mise de départ. \n\nPar exemple, si le joueur tire la bille bleue numérotée 3, alors son gain algébrique est $-1$ euro.\n\n**Question 3 :**\n\nQue vaut P(G = 5)?\n\nX|}} \nRéponse A&Réponse B&Réponse C&Réponse D\n\n$\\frac{1}{15}$&$\\frac{2}{15}$&$\\frac{1}{3}$&\\small Aucune des\naffirmations précédentes n'est juste.\n \nend{tabularx}\nend{center}\n\n**Question 4 :**\n\nQuelle est la valeur de $P_R(G = 0)$ ?\n\nX|}} \nRéponse A&Réponse B&Réponse C&Réponse D\n\n$0$&$\\frac{1}{15}$&$1$&\\small Aucune des\naffirmations précédentes n'est juste.\n \nend{tabularx}\nend{cent",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n \n\n Pour ce QCM, aucune justification n'est attendue, dans ce corrigé, on en donne quand même.\n\n Pour ce problème il convient de bien visualiser la situation. Nous avons des billes prélevées au hasard dans l'urne, et les billes sont indiscernables au toucher, donc nous sommes dans une situation d'équiprobabilité : chaque bille a une probabilité égale à $\\frac{1}{15}$ d'être choisie dans l'urne.\n\n On peut donc avoir la visualisation suivante :\n\n \\begin{footnotesize}\n \nX|}} \n n\\up{o} bille&1&2&3&4&5&6&7&8&9&10&11&12&13&14&15\n \n couleur &$R$&$B$&$B$&$B$&$B$&$V$&$V$&$V$&$V$&$V$&$V$&$V$&$V$&$V$&$V$\n \n $G=$&$-10$&$-4$&$-1$&2&5&$-4$&$-3$&$-2$&$-1$&0&1&2&3&4&5\n \n end{tabularx}\n end{footnotesize}\n\n Chaque colonne de ce tableau a une probabilité de $\\frac{1}{15}$.\n\n \n\n **Question 1 : réponse B**\n\n \n\n Pour que la bille tirée soit bleue ou numérotée d'un nombre pair, il faut avoir choisi une bille dont le numéro est dans $\\{2 ; 3 ; 4 ; 5 ; 6 ; 8 ; 10 ; 12 ; 14\\}$, il y a donc 9 issues favorables, parmi 15 issues possibles, la probabilité est de $\\frac{9}{15}$.\n\n \n\n **Question 2 : Réponse C**\n\n \n\n Il y a une seule bille verte portant le numéro 7, et il y a dix billes vertes, donc la probabilité est $\\frac{\\frac1{15}}{\\frac{10}{15} } = \\frac{1}{10}$.\n\n \n\n **Question 3 : réponse B**\n\n \n\n L'événement (G = 5) est réalisé par un choix de bille portant le numéro 5 (bille bleue donc on a : \\linebreak$G = 3\\times 5 - 10 = 5$) ou le numéro 15 (bille verte donc $G = 15 - 10 = 5$). Il y a donc deux issues favorables sur 15 issues possibles : la probabilité est de $\\frac{2}{15}$.\n\n \n\n **Question 4 : Réponse A**\n\n \n\n L'événement $(G=0)$ est réalisé uniquement par le choix de la bille numérotée 10.\n\n Comme cette bille est verte, cela implique que l'événement $(G = 0) \\cap R$ est impossible, donc sa probabilité est nulle et donc, en divisant ce 0 par $P(R)$, on obtient encore 0.\n\n \n\n **Question 5 : Réponse C**\n\n L'événement $(G = - 4)$ est réalisé par les billes numérotées 2 et 6, la première est bleue et la seconde est verte, donc $P_{(G =-4)}(V) = \\frac{\\frac{1}{15}}{\\frac{2}{15}} = \\frac{1}{2}$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-septembre-ex1",
    "title": "Métropole 2023 (Septembre) — Exercice 1",
    "year": 2023,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session Septembre 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-septembre-ex1-u1",
        "exerciseId": "generic-2023-metropole-septembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}}\n\n \n\nLa paratuberculose est une maladie digestive infectieuse qui touche les vaches. Elle est due à la présence d'une bactérie dans l'intestin de la vache.\n\nOn réalise une étude dans une région dont 0,4 \\% de la population de vaches est infectée.\n\nIl existe un test qui met en évidence la réaction immunitaire de l'organisme infecté par la bactérie.\n\nLe résultat de ce test peut être soit « positif », soit « négatif ».\n\nOn choisit une vache au hasard dans la région.\n\nCompte tenu des caractéristiques du test, on sait que :\n\n• Si la vache est atteinte par l'infection, la probabilité que son test soit positif est de $0,992$ ;\n\n• Si la vache n'est pas atteinte par l'infection, la probabilité que son test soit négatif est de 0,984 .\nend{itemize}\n\nOn désigne par :\n \n\n \n• $I$ l'évènement « {}la vache est atteinte par l'infection » ;\n \n• $T$ l'évènement « {}la vache présente un test positif ».\n end{itemize}\n\nOn note $\\overline{I}$ l'évènement contraire de $I$ et $\\overline{T}$ l'évènement contraire de $T$.\n\n**Les parties A et B sont indépendantes.**\n\n**Partie A**\n\n \n• Reproduire et compléter l'arbre pondéré ci-dessous modélisant la situation.\n\n \n\n \n \n [Figure] \n \n end{center}\n\n \n• \n\n \n• Calculer la probabilité que la vache ne soit pas atteinte par l'infection et que son test soit négatif. On donnera le résultat à $10^{-3}$ près.\n\n \n• Montrer que la probabilité, à $10^{-3}$ près, que la vache présente un test positif est environ égale à 0,020.\n\n \n• La « {}valeur prédictive positive du test » est la probabilité que la vache soit atteinte par l'infection sachant que son test est positif. Calculer la valeur prédictive positive de ce test. On donnera le résultat à $10^{-3}$ près.\n\n \n• Le test donne une information erronée sur l'état de santé de la vache lorsque la vache n'est pas infectée et présente un résultat positif au test ou lorsque la vache est infectée et présente un résultat négatif au test.\n\n Calculer la probabilité que ce test donne une information erronée sur l'état de santé de la vache. On donnera un résultat à $10^{-3}$ près.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\n\\setcounter{enumi}{2}\n \n• Lorsqu'on choisit au hasard dans la région un échantillon de 100 vaches, on assimile ce choix à un tirage avec remise.\n\n On rappelle que, pour une vache choisie au hasard dans la région, la probabilité que le test soit positif est égale à 0,02.\n\n On note",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n\n \n\nLa paratuberculose est une maladie digestive infectieuse qui touche les vaches. Elle est due à la présence d'une bactérie dans l'intestin de la vache.\nOn réalise une étude dans une région dont 0,4 \\% de la population de vaches est infectée.\nIl existe un test qui met en évidence la réaction immunitaire de l'organisme infecté par la bactérie.\nLe résultat de ce test peut être soit « positif », soit « négatif ».\nOn choisit une vache au hasard dans la région.\n\n• Si la vache est atteinte par l'infection, la probabilité que son test soit positif est de $0,992$ ;\n\n• Si la vache n'est pas atteinte par l'infection, la probabilité que son test soit négatif est de $0,984$.\nend{list}\n\n \n• $I$ l'évènement « {}la vache est atteinte par l'infection » ;\n \n• $T$ l'évènement « {}la vache présente un test positif ».\n end{list}\n\nOn note $\\overline{I}$ l'évènement contraire de $I$ et $\\overline{T}$ l'évènement contraire de $T$.\n\n**Partie A**\n\n \n• On complète l'arbre pondéré ci-dessous modélisant la situation.\n\n \\pstree[treemode=R,nodesepA=0pt,nodesepB=4pt,levelsep=3.5cm,nrot=:U]{\\TR{}}\n {\n \\pstree[nodesepA=4pt]{\\TR{$I$}\\naput{\\small $0,004$}}\n { \n \\TR{$T$}\\naput{\\blue\\small $0,992$}\n \\TR{$\\overline{T}$}\\nbput{\\blue\\small $1-0,992=0,008$} \n }\n \\pstree[nodesepA=4pt]{\\TR{$\\overline{I}$}\\nbput{\\blue\\small $1-0,004=0,996$}}\n {\n \\TR{$T$}\\naput{\\blue\\small $1-0,984=0,016$}\n \\TR{$\\overline{T}$}\\nbput{\\blue\\small $0,984$} \n }\n}\n\nend{center}\n\n \n• \n\n \n• La probabilité que la vache ne soit pas atteinte par l'infection et que son test soit négatif est:\n $P\\left (\\overline{I} \\cap \\overline{T} \\right )= 0,996\\times 0,984 \\approx 0,980$. \n \n\n \n• La probabilité que la vache présente un test positif est $P(T)$.\n \nD'après la formule des probabilités totales:\n\n$P(T)=P\\left (I\\cap T\\right ) + P\\left (\\overline{I}\\cap T\\right )\n=0,004\\times 0,992 + 0,996\\times 0,016\n=0,019904$\nsoit\n$0,020$ à $10^{-3}$ près,\n \n \n• La « {}valeur prédictive positive du test » est la probabilité que la vache soit atteinte par l'infection sachant que son test est positif, c'est-à-dire: $P_{T}(I)$.\n \n\n$P_{T}(I) = \\frac{P(I\\cap T)}{P(T)}\n= \\frac{0,004\\times 0,992}{0,02}\n\\approx 0,199$\n\n \n• Le test donne une information erronée sur l'état de santé de la vache lorsque la vache n'est pas infectée et présente un résultat positif au test, c'est-à-dire avec une probabilité de $P\\left (\\overline{I}\\cap T\\right )$, ou lorsque la vache est infectée et présente un résultat négatif au test, c'est-à-dire avec une probabilité de $P\\left (I\\cap \\overline{T}\\right )$.\n\nLa probabilité que ce test donne une informatio"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-septembre-ex2",
    "title": "Métropole 2023 (Septembre) — Exercice 2",
    "year": 2023,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session Septembre 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-septembre-ex2-u1",
        "exerciseId": "generic-2023-metropole-septembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}}\n\nOn considère la fonction $f$ définie sur l'intervalle $] 0 ; +\\infty[$ par \n\\[f(x) = (2-\\ln x) \\times \\ln x,\\]\n\noù $\\ln$ désigne la fonction logarithme népérien.\n\nOn admet que la fonction $f$ est deux fois dérivable sur $]0 ; +\\infty[$.\n\nOn note $C$ la courbe représentative de la fonction $f$ dans un repère orthogonal et $C'$ la courbe représentative de la fonction $f'$, fonction dérivée de la fonction $f$.\n\nLa **courbe** $\\boldsymbol{C}'$ est donnée ci-dessous ainsi que son unique tangente horizontale (T).\n\n [Figure] \nend{center}\n\n \n• Par lecture graphique, avec la précision que permet le tracé ci-dessus, donner :\n\n \n\n \n• le coefficient directeur de la tangente à $C$ au point d'abscisse 1.\n\n \n• le plus grand intervalle sur lequel la fonction $f$ est convexe.\n end{enumerate}\n\n \n• \n\n \n• Calculer la limite de la fonction $f$ en $+\\infty$.\n\n \n• Calculer $\\lim\\limits_{x \\to 0} f(x)$. Interpréter graphiquement ce résultat.\n end{enumerate}\n\n \n• Montrer que la courbe $C$ coupe l'axe des abscisses en deux points exactement dont on précisera les coordonnées.\n\n \n• \n\n \n• Montrer que pour tout réel $x$ appartenant à $]0 ; +\\infty[, f'(x) = \\frac{2(1-\\ln x)}{x}$.\n\n \n• En déduire, en justifiant, le tableau de variations de la fonction $f$ sur $]0 ; +\\infty[$.\n end{enumerate}\n\n \n• On note $f''$ la dérivée seconde de $f$ et on admet que pour tout réel $x$ appartenant à $]0 ; +\\infty[$, $f''(x) = \\frac{2(\\ln x-2)}{x^{2}}$.\n\nDéterminer par le calcul le plus grand intervalle sur lequel la fonction $f$ est convexe et préciser les coordonnées du point d'inflexion de la courbe $C$.\nend{enumerate}\n\n\\vspace{1cm}\n {\\large ****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n\nOn considère la fonction $f$ définie sur l'intervalle $] 0 ; +\\infty[$ par \n$f(x) = (2-\\ln x) \\times \\ln x,$\n\noù $\\ln$ désigne la fonction logarithme népérien.\n\nOn admet que la fonction $f$ est deux fois dérivable sur $]0 ; +\\infty[$.\nOn note $C$ la courbe représentative de la fonction $f$ dans un repère orthogonal et $C'$ la courbe représentative de la fonction $f'$, fonction dérivée de la fonction $f$.\n\nLa **courbe** $\\boldsymbol{C}'$ est donnée ci-dessous ainsi que son unique tangente horizontale $(T)$.\n\n\\begin{figure}[t]\n\\centering\n\\psset{xunit=0.7cm, yunit=3.5cm,comma}\n\\def\\xmin {-1.9} \\def\\xmax {17.8} \\def\\ymin {-0.39} \\def\\ymax {2.18}\n [Figure] \nend{figure}\n\n \n• \n\n \n\n \n• Le coefficient directeur de la tangente à $C$ au point d'abscisse 1 est $f'(1)$; graphiquement, c'est environ 2.\n\n \n• Le plus grand intervalle sur lequel la fonction $f$ est convexe est le plus grand intervalle sur lequel la fonction $f'$ est croissante, soit $[7,4 ; +\\infty[$.\n end{enumerate}\n\n \n• \n\n \n• \n$\\left .\n\n\\lim _{x\\to +\\infty} \\ln x = +\\infty\n\n\\lim _{x\\to +\\infty} 2-\\ln x = -\\infty\nend{array} \n\\right \\}\n\\lim _{x\\to +\\infty} \\left (2-\\ln x\\right )\\times \\ln x = -\\infty$\net donc\n$\\lim _{x\\to +\\infty} f(x) = -\\infty$.\n\n \n• \n$\\left .\n\n\\lim _{x\\to 0} \\ln x = -\\infty\n\n\\lim _{x\\to +\\infty} 2-\\ln x = +\\infty\nend{array} \n\\right \\}\n\\lim _{x\\to 0} \\left (2-\\ln x\\right )\\times \\ln x = -\\infty$\net donc\n$\\lim _{x\\to 0} f(x) = -\\infty$.\n \nOn en déduit que la courbe $C$ admet la droite d'équation $x=0$ comme asymptote verticale. \n end{enumerate}\n\n \n• \nLes abscisses des points d'intersection de la courbe $C$ et de l'axe des abscisses sont solutions de l'équation $f(x)=0$; on résout cette équation.\n\n$f(x)=0\n\\iff\n(2-\\ln x)\\times \\ln x=0\n\\iff\n2-\\ln x = 0 \\text{ ou } \\ln x = 0\n\\iff\n\\ln x = 2 \\text{ ou } \\ln x = 0\n\n\\phantom{f(x)=0}\n\\iff\nx=e^{2} \\text{ ou } x=1$\n\nLes coordonnées des points d'intersection de la courbe $C$ et de l'axe des abscisses sont donc \n$(1 ; 0)$ et $(e^{2} ; 0)$.\n\n \n• \n\n \n• Pour tout réel $x$ appartenant à $]0 ; +\\infty[$: \n \n$f'(x)= \\left (0-\\frac{1}{x}\\right ) \\times \\ln x + (2-\\ln x)\\times \\frac{1}{x}\n= -\\frac{\\ln x}{x} + \\frac{2-\\ln x}{x}\n= \\frac{2-2\\ln x}{x}\n= \\frac{2 \\left (1-\\ln x\\right )}{x}$\n\n \n• \n$f'(x)$ s'annule et change de signe quand $1-\\ln x = 0$, donc pour $x=e$.\n\n$f(e)= (2-\\lne)\\times \\lne = (2-1)\\times 1=1$\n\nD'où le tableau de variations de la fonction $f$:\n\n{\\renewcommand{\\arraystretch}{1.3}\n\\psset{nodesep=3pt,arrowsize=2pt 3}\n\\defesp{\\hspace*{2.5cm}}\n\\def\\hauteur{0pt}\n$\n|}\n \nx & 0 & esp & e & esp & +\\infty \n \n \nx & 0 & \\pmb{+} & \\vline\\h"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-septembre-ex3",
    "title": "Métropole 2023 (Septembre) — Exercice 3",
    "year": 2023,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session Septembre 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-septembre-ex3-u1",
        "exerciseId": "generic-2023-metropole-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par: $\\left\\{\n\nu_{1}&=&\\frac{1}{e} \n\nu_{n+1}&=&\\frac{1}{e}\\left(1+\\frac{1}{n}\\right) u_{n} \\text{pour tout entier } n \\geqslant 1.end{array}\\right.$\n\n \n• Calculer les valeurs exactes de $u_{2}$ et $u_{3}$. On détaillera les calculs.\n\n \n• On considère une fonction écrite en langage Python qui, pour un entier naturel $n$ donné, affiche le terme $u_{n}$. Compléter les lignes $L_{2}$ et $L_{4}$ de ce programme.\n\n \n\n \nl|}\n \n $L_{1}$ & def suite(n): \n\n $L_{2}$ & \\ldots \\ldots \\ldots \\ldots \\ldots \\ldots \n\n $L_{3}$ & for i in range(1, n): \n\n $L_{4}$ & u=\\ldots \\ldots \\ldots \\ldots \\ldots \\ldots\n\n $L_{5}$ & return u \n\n \n end{tabular}\n end{center}\n\n \n• On admet que tous les termes de la suite $\\left(u_{n}\\right)$ sont strictement positifs.\n \n\n \n• Montrer que pour tout entier naturel $n$ non nul, on a : $1+\\frac{1}{n} \\leqslant e$.\n\n \n• En déduire que la suite $\\left(u_{n}\\right)$ est décroissante.\n \n• La suite $\\left(u_{n}\\right)$ est-elle convergente ? Justifier votre réponse.\n end{enumerate}\n\n \n• \n\n \n• Montrer par récurrence que pour tout entier naturel non nul, on a : $u_{n}=\\frac{n}{e^{n}}$.\n \n• En déduire, si elle existe, la limite de la suite $\\left(u_{n}\\right)$.\n end{enumerate}\nend{enumerate}\n\n{\\large ****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_conv_monotone",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par: \n$\\left\\{\n\nu_{1}=\\frac{1}{e} \n\n\\text{pour tout entier } n \\geqslant 1, u_{n+1}=\\frac{1}{e}\\left(1+\\frac{1}{n}\\right) u_{n}\nend{array}\n\\right.$\n\n \n• \n\n• Pour $n=1$: $u_2=u_{1+1}=\\frac{1}{e}\\left (1+\\frac{1}{1}\\right )u_1 =\\frac{1}{e}(2)\\frac{1}{e}=\\frac{2}{e^{2}}$\n\n• Pour $n=2$: $u_3=u_{2+1}=\\frac{1}{e}\\left (1+\\frac{1}{2}\\right )u_2 =\\frac{1}{e}\\left (\\frac{3}{2}\\right )\\frac{2}{e^2}=\\frac{3}{e^{3}}$\nend{list}\n\n \n• On considère une fonction écrite en langage Python qui, pour un entier naturel $n$ donné, affiche le terme $u_{n}$. On complète les lignes $L_{2}$ et $L_{4}$ de ce programme.\n\n \n\n \nl|}\n \n $L_{1}$ & def suite(n): \n\n $L_{2}$ & \\blue u = 1/e \n\n $L_{3}$ & for i in range(1, n): \n\n $L_{4}$ & u = \\blue 1/e*(1+1/i)*u\n\n $L_{5}$ & return u \n\n \n end{tabular}\n end{center}\n\n \n• On admet que tous les termes de la suite $\\left(u_{n}\\right)$ sont strictement positifs.\n \n\n \n• \n$n\\geqslant 1 \\implies \\frac{1}{n}\\leqslant 1 \\implies 1+\\frac{1}{n}\\leqslant 2$ donc $1+\\frac{1}{n}\\leqslant e$\n\n \n• \n$1+\\frac{1}{n}\\leqslant e$ donc $\\frac{1}{e} \\left (1+\\frac{1}{n}\\right )\\leqslant 1$\n\nOr pour tout $n$, $u_n>0$, donc:\n$\\frac{1}{e} \\left (1+\\frac{1}{n}\\right ) u_n\\leqslant u_n$\nc'est-à-dire $u_{n+1}\\leqslant u_n$.\n\nLa suite $\\left(u_{n}\\right)$ est décroissante.\n \n \n• \nPour tout $n$, $u_n>0$ donc la suite $(u_n)$ est minorée par 0.\n\nOn a démontré que cette suite était décroissante donc, d'après le théorème de la convergence monotone, la suite $(u_n)$ est convergente. \n end{enumerate}\n\n \n• \n\n \n• Soit $\\mathcal{P}_n$ la propriété: $u_{n}=\\frac{n}{e^{n}}$.\n \n\n• **Initialisation**\n\nPour $n=1$: $u_1=\\frac{1}{e}$ et $\\frac{n}{e^{n}}=\\frac{1}{e}$\n\nDonc la propriété est vraie au rang $n=1$.\n\n• **Hérédité**\n\nOn suppose que la propriété est vraie au rang $n\\geqslant 1$; c'est l'hypothèse de récurrence.\n\n$u_{n+1} = \\frac{1}{e}\\left (1+\\frac{1}{n}\\right ) u_n\n= \\frac{1}{e}\\left (\\frac{n+1}{n}\\right ) \\frac{n}{e^n}\n= \\frac{n+1}{e^{n+1}}$\ndonc la propriété est vraie au rang $n+1$.\n\n• **Conclusion**\n\nLa propriété est vraie au rang 1, elle est héréditaire pour tout $n\\geqslant 1$, donc, d'après le principe de récurrence, elle est vraie pour tout $n\\geqslant 1$.\nend{list} \n \nOn a donc démontré que, pour tout $n\\geqslant 1$, on a: $u_{n}=\\frac{n}{e^{n}}$.\n\n \n• \nOn sait que\n$\\lim _{x\\to +\\infty} \\frac{e^{x}}{x}=+\\infty$,\ndonc \n$\\lim _{x\\to +\\infty} \\frac{x}{e^{x}}=0$.\n\nOn en déduit que\n$\\lim _{n\\to +\\infty} \\frac{n}{e^{n}}=0$\net donc que\n$\\lim _{n\\to +\\infty} u_n=0$.\n\n end{enumerate}\nend{enumerate}\n\n{\\large ****"
      },
      {
        "id": "generic-2023-metropole-septembre-ex3-u-python",
        "exerciseId": "generic-2023-metropole-septembre-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• On considère une fonction écrite en langage Python qui, pour un entier naturel $n$ donné, affiche le terme $u_{n}$. Compléter les lignes $L_{2}$ et $L_{4}$ de ce programme.\n\n \n\n \nl|}\n \n $L_{1}$ & def suite(n): \n\n $L_{2}$ & \\ldots \\ldots \\ldots \\ldots \\ldots \\ldots \n\n $L_{3}$ & for i in range(1, n): \n\n $L_{4}$ & u=\\ldots \\ldots \\ldots \\ldots \\ldots \\ldots",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "• On considère une fonction écrite en langage Python qui, pour un entier naturel $n$ donné, affiche le terme $u_{n}$. On complète les lignes $L_{2}$ et $L_{4}$ de ce programme.\n\n \n\n \nl|}\n \n $L_{1}$ & def suite(n): \n\n $L_{2}$ & \\blue u = 1/e \n\n $L_{3}$ & for i in range(1, n):"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-septembre-ex4",
    "title": "Métropole 2023 (Septembre) — Exercice 4",
    "year": 2023,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session Septembre 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-septembre-ex4-u1",
        "exerciseId": "generic-2023-metropole-septembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}}\n\nemph{Cet exercice est un questionnaire à choix multiples.\n\nPour chacune des questions suivantes, une seule des quatre réponses proposées est exacte. Une réponse exacte rapporte un point. Une réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point. Pour répondre, indiquer sur la copie le numéro de la question et la lettre de la réponse choisie. Aucune justification n'est demandée.}\n\nL'espace est rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère :\n\nles points A$(-1 ; -2 ; 3)$, B$(1 ; -2 ; 7)$ et C$(1 ; 0 ; 2)$;\n\nla droite $\\Delta$ de représentation paramétrique : $\\left\\{\nx=1-t \n y=2 \n z=-4+3 tend{array}\\right.$, où $t \\in \\mathbb{R}$;\n\nle plan $\\mathcal{P}$ d'équation cartésienne : $3 x+2 y+z-4=0$;\n\nle plan $\\mathcal{Q}$ d'équation cartésienne : $-6 x-4 y-2 z+7=0$.\n\n \n• Lequel des points suivants appartient au plan $\\mathcal{P}$ ?\n\n \np{5mm}@{}X}}\n a.& $R(1 ; -3 ; 1)$;&\n b.& $S(1 ; 2 ; -1)$;&\n c.& $T(1 ; 0 ; 1)$;&\n d.& $U(2 ; -1 ; 1)$.\n\n end{tabularx}\n\n \n• Le triangle ABC est :\n\n \np{5mm}@{}X}}\n a.& équilatéral ;&\n b.& rectangle isocèle ;\n\n c.& isocèle non rectangle ;&\n d.& rectangle non isocèle.\n\n end{tabularx}\n\n \n• La droite $\\Delta$ est :\n\n \np{5mm}@{}X}}\n a.& orthogonale au plan $\\mathcal{P}$ ;&\n b.& sécante au plan $\\mathcal{P}$ ;\n\n c.& incluse dans le plan $\\mathcal{P}$ ;&\n d.& strictement parallèle au plan $\\mathcal{P}$.\n\n end{tabularx}\n\n \n• On donne le produit scalaire $\\vec{\\mathrm{BA}} \\cdot \\vec{\\mathrm{BC}}=20$.\n\n Une mesure au degré près de l'angle $\\widehat{\\mathrm{ABC}}$ est :\n\n \np{5mm}@{}X}}\n a.& $34^{\\circ}$;&\n b.& $120^{\\circ}$;&\n c.& $90^{\\circ}$;&\n d.& $0^{\\circ}$.\n\n end{tabularx}\n\n \n• L'intersection des plans $\\mathcal{P}$ et $\\mathcal{Q}$ est :\n\n \np{5mm}@{}X}}\n a.& un plan ;&\n b.& l'ensemble vide ; \n\n c.& une droite ;&\n d.& réduite à un point.\n\n end{tabularx}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}}\n\nL'espace est rapporté à un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\n• les points A$(-1 ; -2 ; 3)$, B$(1 ; -2 ; 7)$ et C$(1 ; 0 ; 2)$;\n\n• la droite $\\Delta$ de représentation paramétrique : $\\left\\{\nx=1-t \n y=2 \n z=-4+3 tend{array}\\right.$, où $t \\in \\mathbb{R}$;\n\n• le plan $\\mathcal{P}$ d'équation cartésienne : $3 x+2 y+z-4=0$;\n\n• le plan $\\mathcal{Q}$ d'équation cartésienne : $-6 x-4 y-2 z+7=0$.\nend{list}\n\n \n• Lequel des points suivants appartient au plan $\\mathcal{P}$ ?\n\n \np{5mm}@{}X}}\n a.& $R(1 ; -3 ; 1)$;&\n b.& $S(1 ; 2 ; -1)$;&\n c.& $T(1 ; 0 ; 1)$;&\n d.& $U(2 ; -1 ; 1)$.\n\n end{tabularx}\n\n} || p{0.93\\linewidth}}\n$3x_{\\text T} +2y_{\\text T} +z_{\\text T}-4\n= 3+0+1-4=0$ donc $\\text T \\in \\mathcal{P}$\n\n**Réponse c.**\nend{tabular}\n\n \n• Le triangle ABC est :\n\n \np{5mm}@{}X}}\n a.& équilatéral ;&\n b.& rectangle isocèle ;\n\n c.& isocèle non rectangle ;&\n d.& rectangle non isocèle.\n\n end{tabularx}\n\n} || p{0.93\\linewidth}}\nLes vecteurs $\\vec{AB}$ et $\\vec{AC}$ ont respectivement pour coordonnées\n$\\begin{pmatrix}\n2\n0\n4\nend{pmatrix}$\net\n$\\begin{pmatrix}\n2\n2\n-1\nend{pmatrix}$.\n\nDonc $\\vec{AB}\\cdot\\vec{AC} = 2\\times 2+0\\times 2+4\\times (-1)=0$ donc $\\vec{AB}\\perp \\vec{AC}$ donc ABC est rectangle en A.\n\n$\\text{AB}^2=2^2+0^2+4^2=20$ et $\\text{AC}^2=2^2+2^2+(-1)^2=9$, donc $\\text{AB}\\neq \\text{AC}$\n\nLe triangle ABC n'est pas isocèle.\n\n**Réponse d.**\nend{tabular}\n\n \n• La droite $\\Delta$ est :\n\n \np{5mm}@{}X}}\n a.& orthogonale au plan $\\mathcal{P}$ ;&\n b.& sécante au plan $\\mathcal{P}$ ;\n\n c.& incluse dans le plan $\\mathcal{P}$ ;&\n d.& strictement parallèle au plan $\\mathcal{P}$.\n\n end{tabularx}\n\n} || p{0.93\\linewidth}}\nLa droite $\\Delta$ a pour vecteur directeur\n$\\vec v\n\\begin{pmatrix}\n-1\n0\n3\nend{pmatrix}$,\net le plan $\\mathcal{P}$ a pour vecteur normal\n$\\vec n\n\\begin{pmatrix}\n3\n2\n1\nend{pmatrix}$.\n\n$\\vec v\\cdot \\vec n = -1\\times 3 +0\\times 2+3\\times 1 = 0$ donc $\\vec v\\perp \\vec n$, et donc $\\Delta$ est parallèle à $\\mathcal{P}$.\n\nLe point H de coordonnées $(1 ; 2 ; -4)$ appartient à $\\Delta$.\n\n$3x_{\\text H} +2y_{\\text H} +z_{\\text H}-4 \n=3\\times 1 + 2\\times 2 -4-4=-1\\neq 0$ donc $\\text H n°tin\\mathcal{P}$.\n\nLa droite $\\Delta$ n'est pas incluse dans le plan $\\mathcal{P}$.\n\n**Réponse d.**\nend{tabular}\n\n \n• On donne le produit scalaire $\\vec{\\mathrm{BA}} \\cdot \\vec{\\mathrm{BC}}=20$.\n\n Une mesure au degré près de l'angle $\\widehat{\\mathrm{ABC}}$ est :\n\n \np{5mm}@{}X}}\n a.& $34^{\\circ}$;&\n b.& $120^{\\circ}$;&\n c.& $90^{\\circ}$;&\n d.& $0^{\\circ}$.\n\n end{tabularx}\n\n} || p{0.93\\linewidth}}\nLe triangle ABC est rectangle en A donc l'angle $\\widehat{\\mathrm{"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j1-ex1-v2",
    "title": "Métropole 2023 (J1) — Exercice 1",
    "year": 2023,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J1 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j1-ex1-v2-u1",
        "exerciseId": "generic-2023-metropole-j1-ex1-v2",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nDans un souci d'améliorer sa politique en matière de développement durable, une entreprise a réalisé une enquête statistique sur sa production de déchets.\n\nDans cette enquête, les déchets sont classés en trois catégories :\n\n• $69 \\%$ des déchets sont minéraux et non dangereux;\n\n• $28 \\%$ des déchets sont non minéraux et non dangereux;\n\n• les déchets restants sont des déchets dangereux.\nend{itemize}\n\nCette enquête statistique nous apprend également que :\n\n• $73 \\%$ des déchets minéraux et non dangereux sont recyclables ;\n\n• $49 \\%$ des déchets non minéraux et non dangereux sont recyclables ;\n\n• $35 \\%$ des déchets dangereux sont recyclables.\nend{itemize}\n\nemph{Les parties {\\rm A} et {\\rm B} sont indépendantes et peuvent être traitées séparément.}\n\n**Partie A**\n\nDans cette entreprise, on prélève au hasard un déchet. On considère les évènements suivants :\n\n• $M$ : « Le déchet prélevé est minéral et non dangereux » ;\n\n• $N$ : « Le déchet prélevé est non minéral et non dangereux »;\n\n• $D$ : « Le déchet prélevé est dangereux »;\n\n• $R$ : « Le déchet prélevé est recyclable ».\nend{itemize}\n\nOn note $\\overline{R}$ l'évènement contraire de l'évènement $R$.\n\n• Recopier et compléter l'arbre pondéré ci-dessous représentant la situation de l'énoncé.\nend{enumerate}\n\n \n [Figure] \nend{center}\n\n\\setcounter{enumi}{1}\n\n• Justifier que la probabilité que le déchet soit dangereux et recyclable est égale à 0,0105.\n\n• Déterminer la probabilité $P\\left(M \\cap \\overline{R}\\right)$ et interpréter la réponse obtenue dans le contexte de l'exercice.\n\n• Démontrer que la probabilité de l'évènement $R$ est $P(R)=0,6514$.\n\n• On suppose que le déchet prélevé est recyclable. Déterminer la probabilité que ce déchet soit non minéral et non dangereux. emph{On donnera la valeur arrondie au dix-millième.}\nend{enumerate}\n\n**Partie B**\n\nOn rappelle que la probabilité qu'un déchet prélevé au hasard soit recyclable est égale à 0,6514.\n\n• Afin de contrôler la qualité de la collecte dans l'entreprise, on prélève un échantillon de 20 déchets pris au hasard dans la production. On suppose que le stock est suffisamment important pour assimiler le prélèvement de cet échantillon à un tirage avec remise.\n\nOn désigne par $X$ la variable aléatoire égale au nombre de déchets recyclables dans cet échantillon.\n\n \n\n \n• On admet que la variable aléatoire $X$ suit une loi binomiale. Préciser ses paramètre",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_seuil_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n \n\n **Partie A**\n\n \n\n \n• \n\n Puisqu'on prélève au hasard un déchet, on est en situation d'équiprobabilité et les proportions sont assimilables à des probabilités. On peut donc compléter l'arbre pondéré ci-contre.\n end{minipage}\n\n [Figure] \n \n\n• L'évènement « le déchet est dangereux et recyclable » est $D \\cap R$.\n\n$P(D \\cap R) = P(D) \\times P_{D}(R) = 0,03 \\times 0,35 = 0,0105$.\n\n• $P\\left(M \\cap \\overline{R}\\right) = P(M) \\times P_{M}\\left(\\overline{R}\\right) = 0,69 \\times 0,27 = 0,1863 $.\n\nDans le contexte de l'exercice, cela signifie que sur l'ensemble des déchets produits par l'entreprise, 18,63 \\% d'entre eux sont des déchets qui sont minéraux et non recyclables.\n\n• Les évènements $M$, $N$ et $D$ partitionnent l'univers, donc, d'après la loi des probabilités totales, on en déduit :\n\n$P(R) = P(R \\cap M) + P(R \\cap N) + P(R \\cap D) = 0,69 \\times 0,73 + 0,28 \\times 0,49 + 0,03 \\times 0,35 = 0,6514$\n\nOn obtient bien la probabilité annoncée.\n\n• La probabilité demandée est :\n\n$ P_{R}(N) = \\frac{P(R \\cap N)}{P(R)} = \\frac{0,28 \\times 0,49}{0,6514} = \\frac{686}{3257}\\approx 0,2106$ au dix-millième près.\n\nend{enumerate}\n\n**Partie B**\n\n• \n \n\n \n• On admet que la variable aléatoire $X$ suit une loi binomiale. Puisqu'elle compte le nombre de déchets recyclables, le succès est donc l'évènement $R$, de probabilité $p = 0,6514$, ceci dans un lot de 20 déchets, ce qui signifie qu'il y a eu $n = 20$ répétitions identiques et indépendantes.\n\nC'est donc la loi binomiale $\\mathcal{B}(20 ; 0,6514)$ que suit $X$.\n\n \n• On cherche la probabilité de l'évènement $(X = 14)$. On a :\n\n$P(X=14) = \\binom{20}{14} p^{14}\\times (1-p)^{20 - 14} = \\binom{20}{14} 0,6514^{14}\\times 0,3486^{6} \\approx 0,1723$ au dix-millième près.\n end{enumerate}\n\n• Dans cette question, on prélève désormais $n$ déchets, où $n$ désigne un entier naturel strictement positif. On note $X_n$ la variable aléatoire qui compte le nombre de déchets recyclables dans ce nouvel échantillon. $X_n$ suit donc la loi binomiale de paramètres $(n ; 0.6514)$\n \n\n \n• On a $p_{n} = P(X_n = 0) = \\binom{n}{0} p^0 (1 - p)^{n} = (1 - p)^n = 0,3486^n$.\n\nLa probabilité qu'aucun déchet ne soit recyclable sur un échantillon de $n$ déchet est donc de $p_n = 0,3486^n$\n\n \n• L'évènement « au moins un déchet du prélèvement est recyclable » est contraire de celui dont on a calculé la probabilité à la question précédente. On est donc amené à résoudre :\n\n$\\aligned 1 - p_n \\geqslant 0,9999 &\\iff -p_n \\geqslant -0,0001\n\n&\\iff p_n \\leqslant 0,0001 \\text{car }-1<0\n\n&\\iff 0,3486^n \\leqslant 0,0001\n\n&\\iff n \\ln(0,3486) \\leqslant \\ln(0,0"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j1-ex2",
    "title": "Métropole 2023 (J1) — Exercice 2",
    "year": 2023,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J1 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j1-ex2-u1",
        "exerciseId": "generic-2023-metropole-j1-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n\n\\[f(x)=\\mathrm{e}^{3 x}-(2 x+1) \\mathrm{e}^{x}\\]\n\nLe but de cet exercice est d'étudier la fonction $f$ sur $\\mathbb{R}$.\n\n**Partie A - Étude d'une fonction auxiliaire**\n\nOn définit la fonction $g$ sur $\\mathbb{R}$ par :\n\n\\[g(x)=3 \\mathrm{e}^{2 x}- 2 x - 3\\]\n\n• \n \n\n \n• Déterminer la limite de la fonction $g$ en $-\\infty$.\n \n• Déterminer la limite de la fonction $g$ en $+\\infty$.\n end{enumerate}\n\n• \n \n\n \n• On admet que la fonction $g$ est dérivable sur $\\mathbb{R}$, et on note $g'$ sa fonction dérivée. Démontrer que pour tout nombre réel $x$, on a $g'(x)=6 \\mathrm{e}^{2 x}-2$.\n \n• Étudier le signe de la fonction dérivée $g'$ sur $\\mathbb{R}$.\n \n• En déduire le tableau de variations de la fonction $g$ sur $\\mathbb{R}$. Vérifier que la fonction $g$ admet un minimum égal à $\\ln (3) - 2$.\n end{enumerate}\n\n• \n \n\n \n• Montrer que $x=0$ est solution de l'équation $g(x) = 0$.\n \n• Montrer que l'équation $g(x)=0$ admet une deuxième solution, non nulle, notée $\\alpha$, dont on donnera un encadrement d'amplitude $10^{-1}$.\n end{enumerate}\n\n• Déduire des questions précédentes le signe de la fonction $g$ sur $\\mathbb{R}$.\n end{enumerate}\n\n**Partie B - Étude de la fonction \\boldmath$f$\\unboldmath**\n\n• La fonction $f$ est dérivable sur $\\mathbb{R}$, et on note $f'$ sa fonction dérivée.\n\nDémontrer que pour tout nombre réel $x$, on a $f'(x)=\\mathrm{e}^{x} g(x)$, où $g$ est la fonction définie dans la **partie A**.\n\n• En déduire alors le signe de la fonction dérivée $f'$ puis les variations de la fonction $f$ sur $\\mathbb{R}$.\n\n• Pourquoi la fonction $f$ n'est-elle pas convexe sur $\\mathbb{R}$ ? Expliquer.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n**Partie A - Étude d'une fonction auxiliaire**\n\n• \n \n\n \n• Déterminons la limite de la fonction $g$ en $-\\infty$.\n\n$\\lim\\limits_{x \\to -\\infty} 2x = -\\infty$, donc par composition : $\\lim\\limits_{x \\to -\\infty} e^{2x} = \\lim\\limits_{y \\to -\\infty} e^{y} = 0$.\n\nPar ailleurs, $\\lim\\limits_{x \\to -\\infty} -2x - 3 = +\\infty$\n\nPar limite de somme, on en déduit finalement : $\\lim\\limits_{x \\to -\\infty} g(x) = +\\infty$.\n\n \n• Pour la limite de la fonction $g$ en $+\\infty$, sous la forme actuelle, on a une forme indéterminée.\n\n$\\forall x \\in \\mathbb{R}^*, g(x) = 2x \\times \\left(3 \\times \\frac{e^{2x}}{2x} - 1 - \\frac{3}{2x}\\right)$\n\nOn a $\\lim\\limits_{x \\to +\\infty} 2x = +\\infty$.\n\nOr, par composition, $\\lim\\limits_{x \\to +\\infty} \\frac{e^{2x}}{2x} = \\lim\\limits_{y \\to +\\infty} \\frac{e^y}{y} = +\\infty$, d'après la propriété des croissances comparées.\n\nPar limite de produit, somme et quotient, on a : $\\lim\\limits_{x \\to +\\infty} 3\\times \\frac{e^{2x}}{2x} - 1 - \\frac{3}{2x} = +\\infty$.\n\nFinalement, par limite du produit : $\\lim\\limits_{x \\to +\\infty}g(x) = +\\infty$.\n end{enumerate}\n\n• \n \n\n \n• Soit $x$ un nombre réel :\n\n$g'(x) = 3 \\times 2 \\times e^{2x} - 2\\times 1 - 0 = 6 \\mathrm{e}^{2 x}-2$.\n\nOn arrive bien à l'expression annoncée.\n\n \n• Résolvons l'inéquation suivante :\n\n$\\aligned g'(x) > 0 &\\iff 6e^{2x}-2 > 0\n\n&\\iff 6e^{2x} > 2\n\n&\\iff e^{2x} > \\frac{1}{3} \\text{car }6 > 0\n\n&\\iff 2x > \\ln\\left(\\frac{1}{3}\\right) \\text{car ln est strictement croissante sur } \\mathbb{R}^{*+}\n\n&\\iff 2x > -\\ln(3)\n\n&\\iff x > \\frac{-1}{2}\\ln(3)\n\n endaligned$\n\nLa fonction $g'$ est donc à valeurs strictement positives sur $\\left] \\frac{-1}{2}\\ln(3) ; +\\infty\\right[$ et à valeurs strictement négatives sur $\\left] -\\infty ; \\frac{-1}{2}\\ln(3)\\right[$ (en résolvant une inéquation similaire).\n\n \n• On en déduit le tableau de variations de la fonction $g$ sur $\\mathbb{R}$.\n\nCalculons l'image de $\\frac{-1}{2}\\ln(3)$ :\n\n$ \\aligned g\\left(\\frac{-1}{2}\\ln(3)\\right) &=3\\times e^{2\\frac{-1}{2}\\ln(3)}-2\\times \\frac{-1}{2}\\ln(3) -3 = 3e^{-\\ln(3)} +\\ln(3) - 3 = 3e^{\\ln \\frac13} +\\ln(3) - 3\n&= 3\\times \\frac{1}{3} + \\ln(3) - 3 = \\ln(3) - 2\n endaligned$.\n\n \n \n\n [Figure] \n end{center}\n \n\n \n \n \n \n \n \n \n\nLa fonction $g$ admet bien un minimum égal à $\\ln (3)-2$, atteint pour $x = -\\frac{1}{2}\\ln(3)$.\n end{enumerate}\n\n• \n \n\n \n• Calculons l'image de 0 par $g$ :\n\n$g(0) = 3e^{2\\times 0} - 2\\times 0 - 3 = 3 - 0 - 3 = 0$.\n\nOn a $g(0) = 0$, donc $x = 0$ est bien solution de l'équation $g(x)=0$.\n \n• Le nombre $\\ln (3)-2$ est strictement négatif, donc :\n\n• Sur l'intervalle $\\left]-\\frac{1}{2}\\ln(3) ; +\\infty"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j1-ex3",
    "title": "Métropole 2023 (J1) — Exercice 3",
    "year": 2023,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J1 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j1-ex3-u1",
        "exerciseId": "generic-2023-metropole-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nemph{Cet exercice est un questionnaire à choix multiple.\n\nPour chaque question, une seule des quatre réponses proposées est exacte. Le candidat indiquera sur sa copie le numéro de la question et la réponse choisie. Aucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.\n\nLes cinq questions sont indépendantes.}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère les points A$(-1 ; 2 ; 5)$, B$(3 ; 6 ; 3)$, C$(3 ; 0 ; 9)$ et D$(8 ; -3 ; -8)$.\n\nOn admet que les points A, B et C ne sont pas alignés.\n\n• ABC est un triangle :\n\n{@{}>{\\bfseries}p{5mm}@{}X >{\\bfseries}p{5mm}@{}X}\na.& isocèle rectangle en A&\nb.& isocèle rectangle en B\n\nc.& isocèle rectangle en C&\nd.& équilatéral\n\nend{tabularx}\n\n• Une équation cartésienne du plan (BCD) est :\n\n{@{}>{\\bfseries}p{5mm}@{}X >{\\bfseries}p{5mm}@{}X}\na.& $2 x+y+z-15=0$&\nb.& $9 x-5 y+3=0$\n\nc.& $4 x+y+z-21=0$&\nd.& $11 x+5 z-73=0$\n\nend{tabularx}\n\n• On admet que le plan (ABC) a pour équation cartésienne $x- 2y - 2z + 15 = 0$.\n\nOn appelle H le projeté orthogonal du point D sur le plan (ABC).\n\nOn peut affirmer que :\n\n{@{}>{\\bfseries}p{5mm}@{}X >{\\bfseries}p{5mm}@{}X}\na.& H$(-2 ; 17 ; 12)$&\nb.& H$(3 ; 7 ; 2)$\n\nc.& H$(3 ; 2 ; 7)$&\nd.& H$(-15 ; 1 ; -1)$\n\nend{tabularx}\n\n• Soit la droite $\\Delta$ de représentation paramétrique $\\left\\{\nx=\\phantom{-}5+t \n y=\\phantom{-}3-t \n z =-1 + 3tend{array}\\right.$, avec $t$ réel.\n\nLes droites (BC) et $\\Delta$ sont :\n\n{@{}>{\\bfseries}p{5mm}@{}X >{\\bfseries}p{5mm}@{}X}\na.& confondues&\nb.& strictement parallèles\n\nc.& sécantes&\nd.& non coplanaires\n\nend{tabularx}\n\n• On considère le plan $\\mathcal{P}$ d'équation cartésienne $2x - y + 2z - 6 = 0$.\n\nOn admet que le plan (ABC) a pour équation cartésienne $x-2 y-2 z+15=0$.\n\nOn peut affirmer que :\n\n{@{}>{\\bfseries}p{5mm}@{}X }\na.& les plans $\\mathcal{P}$ et (ABC) sont strictement parallèles\n\nb.& les plans $\\mathcal{P}$ et (ABC) sont sécants et leur intersection est la droite (AB)\n\nc.& les plans $\\mathcal{P}$ et (ABC) sont sécants et leur intersection est la droite (AC)\n\nd.& les plans $\\mathcal{P}$ et (ABC) sont sécants et leur intersection est la droite (BC)\n\nend{tabularx}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\nemph{Cet exercice est un questionnaire à choix multiples. Aucune justification n'est attendue pour cet exercice, on en fournit quand même dans ce corrigé.}\n\n \n• **Réponse A.**\n\nIci, les quatre propositions peuvent se vérifier avec les longueurs des côtés du triangle ABC. On va donc les déterminer. Comme le repère est orthonormé, on a :\n\n$\\mathrm{AB} = \\sqrt{(x_\\mathrm{B} - x_\\mathrm{A})^2+(y_\\mathrm{B} - y_\\mathrm{A})^2+(z_\\mathrm{B} - z_\\mathrm{A})^2} = \\sqrt{(3 + 1)^2 + (6-2)^2 + (3 - 5)^2} = \\sqrt{36}=6$\n\n$\\mathrm{BC} = \\sqrt{(x_\\mathrm{C} - x_\\mathrm{B})^2+(y_\\mathrm{C} - y_\\mathrm{B})^2+(z_\\mathrm{C} - z_\\mathrm{B})^2} = \\sqrt{(3-3)^2 + (0-6)^2 + (9-3)^2} = \\sqrt{72}=6\\sqrt{2}$\n\n$\\mathrm{AC} = \\sqrt{(x_\\mathrm{C} - x_\\mathrm{A})^2+(y_\\mathrm{C} - y_\\mathrm{A})^2+(z_\\mathrm{C} - z_\\mathrm{A})^2} = \\sqrt{(3 + 1)^2 + (0-2)^2 + (9 - 5)^2} = \\sqrt{36}=6$\n\nABC est donc clairement un triangle isocèle en A, (et on peut vérifier rapidement que le carré du côté opposé à A est égal à la somme des carrés des deux autres côtés, et donc que le triangle est aussi rectangle en A).\n\nemph{Remarque :} si on a confiance en ses calculs, une fois qu'on a calculé AB et BC, on peut s'arrêter : on voit clairement que le triangle ne sera pas équilatéral, et donc il sera rectangle et isocèle, car c'est un point commun aux trois autres propositions et le côté [BC] étant plus long que AB, cela signifie que [BC] est l'hypoténuse, et donc que le sommet principal du triangle est A.\n\n \n• **Réponse C.**\n\nIci, il faut s'armer de patience et vérifier si les coordonnées des points B, C et D vérifient les équations proposées. (On peut aussi chercher à trouver une équation du plan, mais c'est plutôt plus compliqué).\n\nPour la proposition **a.**, les coordonnées de D ne vérifient pas l'équation : elle est incorrecte.\n\nPour la proposition **b.**, les coordonnées de C et de D ne vérifient pas l'équation.\n\nPour la proposition **d.**, aucunes des coordonnées des points B, C et D ne vérifient pas l'équation.\n\nPar contre, pour l'équation de la proposition **c.**, on a :\n\n$4 x_\\mathrm{B}+y_\\mathrm{B}+z_\\mathrm{B}-21=4\\times 3 + 6 + 3 - 21 = 12 + 9 - 21 =0$ donc B appartient à ce plan.\n\n$4 x_\\mathrm{C}+y_\\mathrm{C}+z_\\mathrm{C}-21=4\\times 3 + 0 + 9 - 21 = 12 + 9 -21 =0$ donc C appartient à ce plan.\n\n$4 x_\\mathrm{D}+y_\\mathrm{D}+z_\\mathrm{D}-21=4\\times 8 - 3 - 8 - 21 = 32 - 11 - 21 = 0$ donc D appartient à ce plan.\n\nAinsi, l'équation de la proposition **c.** décrit un plan qui contient les points B, C et D : c'est le plan (BCD).\n\n \n• **Réponse B.**\n\nIci, on peut procéder par tests succ"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j1-ex4",
    "title": "Métropole 2023 (J1) — Exercice 4",
    "year": 2023,
    "center": "Métropole",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J1 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j1-ex4-u1",
        "exerciseId": "generic-2023-metropole-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nOn considère la suite $\\left(u_{n}\\right)$ définie par $u_{0}=5$ et pour tout entier naturel $n$,\n\n\\[ u_{n+1}=\\frac{1}{2}\\left(u_{n}+\\frac{11}{u_{n}}\\right)\\]\n\nOn admet que la suite $\\left(u_{n}\\right)$ est bien définie.\n\n**Partie A - Étude de la suite \\boldmath$ \\left(u_{n}\\right)$**\\unboldmath\n\n• Donner $u_{1}$ et $u_{2}$ sous forme de fractions irréductibles.\n\n• On considère la fonction $f$ définie sur l'intervalle $]0 ; +\\infty [$ par :\n\n\\[f(x)=\\frac{1}{2}\\left(x+\\frac{11}{x}\\right)\\]\n\nDémontrer que la fonction $f$ est croissante sur l'intervalle $\\left[\\sqrt{11} ; +\\infty\\right[$.\n\n• Démontrer par récurrence que pour tout entier naturel $n$, on a $: u_{n} \\geqslant u_{n+1} \\geqslant \\sqrt{11}$.\n\n• En déduire que la suite $\\left(u_{n}\\right)$ converge vers une limite réelle. On note $a$ cette limite.\n\n• Après avoir déterminé et résolu une équation dont $a$ est solution, préciser la valeur exacte de $a$.\nend{enumerate}\n\n**Partie B - Application géométrique**\n\nPour tout entier naturel $n$, on considère un rectangle $R_{n}$ d'aire 11 dont la largeur est notée $ell_{n}$ et longueur $L_{n}$\n\nLa suite $\\left(L_{n}\\right)$ est définie par $L_{0}=5$ et, pour tout entier naturel $n$,\n\n\\[L_{n+1}=\\frac{L_{n}+ell_{n}}{2} \\]\n\n• \n \n\n \n• Expliquer pourquoi $ell_{0}=2,2$.\n \n• Établir que pour tout entier naturel $n$,\n\n\\[ell_{n}=\\frac{11}{L_{n}}.\\]\n end{enumerate}\n\n• Vérifier que la suite $\\left(L_{n}\\right)$ correspond à la suite $\\left(u_{n}\\right)$ de la **partie A**.\n\n• Montrer que pour tout entier naturel $n$, on a $ell_{n} \\leqslant \\sqrt{11} \\leqslant L_{n}$.\n\n• On admet que les suites $\\left(L_{n}\\right)$ et $\\left(ell_{n}\\right)$ convergent toutes les deux vers $\\sqrt{11}$. Interpréter géométriquement ce résultat dans le contexte de la **partie B**.\n\n• Voici un script, écrit en langage Python, relatif aux suites étudiées dans cette partie :\n\nl >{\\ttfamily}l|} \n1 & def heron(n): \n\n2 & $L$=5 \n\n3 & $ell$=2.2 \n\n4 & for i in range(n): \n\n5 & $L$ = ($L$+$ell$) / 2 \n\n6 & $ell$ = 11 / $L$ \n\n7 & return round($ell$,6), round($L$,6)\n\n \nend{tabular}\nend{center}\n\nOn rappelle que la fonction Python \\texttt{round(x,k)} renvoie une version arrondie du nombre \\texttt{x} avec \\texttt{k} décimales.\n\n \n\n \n• Si l'utilisateur tape \\texttt{heron(3)} dans une console d'exécution Python, qu'obtient-il comme valeurs de sortie pour $ell$ et $L$ ?\n \n• Donner une interprétatio",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n**Partie A - Étude de la suite \\boldmath{$\\left(u_{n}\\right)$}**\n\n• Calculons $u_{1}$ : $u_1 = \\frac{1}{2}\\left(u_0 + \\frac{11}{u_0}\\right) = \\frac{1}{2}\\left(5 + \\frac{11}{5}\\right) = \\frac{1}{2}\\times \\frac{25 + 11}{5} = \\frac{18}{5}$.\n\n\\hphantom{Calculons $u_{1}$ : } $u_2 = \\frac{1}{2}\\left(u_1 + \\frac{11}{u_1}\\right) = \\frac{1}{2}\\left(\\frac{18}{5} + \\frac{11}{\\frac{18}{5}}\\right) = \\frac{1}{2}\\times \\left(\\frac{18}{5}+\\frac{55}{18}\\right) = \\frac{599}{180}$.\n\n• La fonction $f$ est dérivable sur son ensemble de définition (c'est une fraction rationnelle).\n\nPour tout réel strictement positif, on a:\n\n$f'(x) = \\frac{1}{2}\\left(1 + 11\\times \\frac{-1}{x^2}\\right) = \\frac{1}{2}\\times \\frac{x^2 - 11}{x^2} = \\frac{x^2-11}{2x^2}$\n\nPour tout $x$ dans l'intervalle $\\left[\\sqrt{11} ; +\\infty\\right[$, on a :\n\n$\\aligned x \\geqslant \\sqrt{11} &\\implies x^2 \\geqslant 11 \\text{ car la fonction carré est croissante sur }\\mathbb{R}^+\n\n&\\implies x^2 - 11 \\geqslant 0\n\n&\\implies \\frac{x^2-11}{2x^2} \\geqslant 0 \\text{car, pour tout réel non nul, } 2x^2>0 \n\n&\\implies f'(x) \\geqslant 0\n endaligned$\n\nSur l'intervalle $\\left[\\sqrt{11} ; +\\infty\\right[$, $f'$ est à valeurs positives, donc $f$ est croissante.\n\n• emph{Remarque :} on constate que la fonction $f$ est telle que, pour tout entier naturel $n$, on a :\n\n$u_{n+1} = f(u_n)$, et par ailleurs, on va calculer $f\\left(\\sqrt{11}\\right) = \\frac{1}{2}\\left(\\sqrt{11} + \\frac{11}{\\sqrt{11}}\\right) = \\frac{1}{2}\\left(\\sqrt{11} + \\sqrt{11}\\right) = \\sqrt{11}$\n\nPour tout entier naturel $n$, on s'intéresse à l'inégalité : $ u_{n} \\geqslant u_{n+1} \\geqslant \\sqrt{11}$.\n\nemph{Initialisation :} Pour $n = 0$, on a $u_n = 5$ et $u_{n+1} = u_1 = \\frac{18}{5} = 3,6$ et par ailleurs, on a $\\sqrt{11}\\approx 3,32$ donc on a bien $u_0\\geqslant u_1 \\geqslant\\sqrt{11}$. L'inégalité est vraie à l'indice 0.\n\n emph{Hérédité :} Pour un entier naturel $n$ quelconque fixé, on suppose que l'inégalité est vraie pour l'indice $n$, c'est-à-dire que l'on a : $ u_{n} \\geqslant u_{n+1} \\geqslant \\sqrt{11}$.\n\n $\\aligned u_{n} \\geqslant u_{n+1} \\geqslant \\sqrt{11}\n &\\implies f(u_n) \\geqslant f(u_{n+1}) \\geqslant f\\left(\\sqrt{11}\\right) \\text{car }f\\text{ est croissante sur }\\left[\\sqrt{11} ; +\\infty \\right[\n\n &\\implies u_{n+1}\\geqslant u_{n+2} \\geqslant \\sqrt{11} \\text{grâce aux éléments de la remarque}\n endaligned$\n\nemph{Conclusion :} On a montré que l'inégalité est vraie pour l'indice 0, et que, pour tout entier naturel $n$ la véracité est héréditaire de l'indice $n$ à l'indice $(n+1)$. En vertu du principe de récurrence, on peut en déduire que :"
      },
      {
        "id": "generic-2023-metropole-j1-ex4-u-python",
        "exerciseId": "generic-2023-metropole-j1-ex4",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• On admet que les suites $\\left(L_{n}\\right)$ et $\\left(ell_{n}\\right)$ convergent toutes les deux vers $\\sqrt{11}$. Interpréter géométriquement ce résultat dans le contexte de la **partie B**.\n\n• Voici un script, écrit en langage Python, relatif aux suites étudiées dans cette partie :\n\nl >{\\ttfamily}l|} \n1 & def heron(n): \n\n2 & $L$=5 \n\n3 & $ell$=2.2 \n\n4 & for i in range(n): \n\n5 & $L$ = ($L$+$ell$) / 2 \n\n6 & $ell$ = 11 / $L$",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} 5 points}\n\n**Partie A - Étude de la suite \\boldmath{$\\left(u_{n}\\right)$}**\n\n• Calculons $u_{1}$ : $u_1 = \\frac{1}{2}\\left(u_0 + \\frac{11}{u_0}\\right) = \\frac{1}{2}\\left(5 + \\frac{11}{5}\\right) = \\frac{1}{2}\\times \\frac{25 + 11}{5} = \\frac{18}{5}$.\n\n\\hphantom{Calculons $u_{1}$ : } $u_2 = \\frac{1}{2}\\left(u_1 + \\frac{11}{u_1}\\right) = \\frac{1}{2}\\left(\\frac{18}{5} + \\frac{11}{\\frac{18}{5}}\\right) = \\frac{1}{2}\\times \\left(\\frac{18}{5}+\\frac{55}{18}\\right) = \\frac{599}{180}$.\n\n• La fonction $f$ est dérivable sur son ensemble de définition (c'est une fraction rationnelle).\n\nPour tout réel strictement positif, on a:"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-nord-j2-ex1",
    "title": "Amérique du Nord 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2023-amerique-du-nord-j2-ex1-u1",
        "exerciseId": "generic-2023-amerique-du-nord-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\n**\\large Partie A**\n\nLe plan est muni d'un repère orthogonal.\n\nOn considère une fonction $f$ définie et dérivable sur $\\mathbb{R}$. On note $f'$ sa fonction dérivée. On donne ci-dessous la courbe représentative de la fonction dérivée $f'$.\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \n\nend{center}\n\nDans cette partie, les résultats seront obtenus par lecture graphique de la courbe représentative de la fonction dérivée $f'$. Aucune justification n'est demandée.\n\n• Donner le sens de variation de la fonction $f$ sur $\\mathbb{R}$. On utilisera des valeurs approchées si besoin.\n\n• Donner les intervalles sur lesquels la fonction $f$ semble être convexe.\nend{enumerate}\n\n**\\large Partie B**\n\nOn admet que la fonction $f$ de la partie $\\mathbf{A}$ est définie sur $\\mathbb{R}$ par \n\\[f(x)=\\left(x^{2}- 5 x + 6\\right) \\mathrm{e}^{x}.\\]\n\nOn note $\\mathcal{C}$ la courbe représentative de la fonction $f$ dans un repère.\n\n• \n \n\n \n• Déterminer la limite de la fonction $f$ en $+\\infty$.\n \n• Déterminer la limite de la fonction $f$ en $-\\infty$.\n end{enumerate}\n\n• Montrer que, pour tout réel $x$, on a $f'(x)=\\left(x^{2}-3 x+1\\right) \\mathrm{e}^{x}$.\n\n• En déduire le sens de variation de la fonction $f$.\n\n• Déterminer l'équation réduite de la tangente $(\\mathcal{T})$ à la courbe $\\mathcal{C}$ au point d'abscisse 0.\nend{enumerate}\n\nOn admet que la fonction $f$ est deux fois dérivable sur $\\mathbb{R}$. On note $f''$ la fonction dérivée seconde de la fonction $f$. On admet que, pour tout réel $x$, on a $f''(x) = (x + 1)(x - 2) \\mathrm{e}^{x}$.\n\n• \n \n\n \n• Étudier la convexité de la fonction $f$ sur $\\mathbb{R}$.\n \n• Montrer que, pour tout $x$ appartenant à l'intervalle $[-1 ; 2]$, on a $f(x) \\leqslant x + 6$. \n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**\\large Partie A**\n\nLe plan est muni d'un repère orthogonal.\n\nOn considère une fonction $f$ définie et dérivable sur $\\mathbb{R}$. On note $f'$ sa fonction dérivée. On donne ci-dessous la courbe représentative de la fonction dérivée $f'$.\n\n\\scalebox{0.8}{\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \n}\nend{center}\n\n• Le sens de variation de la fonction $f$ sur $\\mathbb{R}$ est donné par le signe de la dérivée $f'$.\n\n \\textbullet Sur $]-\\infty ; 0,4[$, $f'>0$ donc $f$ est strictement croissante.\n\n \\textbullet Sur $]0,4 ; 2,6[$, $f'<0$ donc $f$ est strictement décroissante.\n\n \\textbullet Sur $]2,6 ; +\\infty[$, $f'>0$ donc $f$ est strictement croissante.\n\n• La fonction $f$ est convexe sur les intervalles sur lesquels la dérivée $f'$ est croissante, soit sur $]-\\infty ; -1[$ et sur $]2 ; +\\infty[$.\nend{enumerate}\n\n**\\large Partie B**\n\nOn admet que la fonction $f$ de la partie $\\mathbf{A}$ est définie sur $\\mathbb{R}$ par \n$f(x)=\\left(x^{2}- 5 x + 6\\right) \\mathrm{e}^{x}$.\n\nOn note $\\mathcal{C}$ la courbe représentative de la fonction $f$ dans un repère.\n\n• \n \n\n \n• On détermine la limite de la fonction $f$ en $+\\infty$.\n \n$\\left .\n\n\\lim_{x\\to +\\infty} \\left (x^2-5x+6\\right ) = \\lim_{x\\to +\\infty} x^2 = +\\infty\n\n\\lim_{x\\to +\\infty} e^{x} = +\\infty\nend{array}\n\\right \\} \n\\implies\n\\lim_{x\\to +\\infty} \\left (x^2-5x+6\\right )e^{x} = +\\infty$\n\ndonc\n$\\lim_{x\\to +\\infty} f(x)=+\\infty$ \n \n \n• On détermine la limite de la fonction $f$ en $-\\infty$.\n \nPour $x\\neq 0$, $f(x)=x^2\\left (1-\\frac{5}{x} +\\frac{6}{x^2}\\right )e^{x} \n= x^2e^{x}\\left (1-\\frac{5}{x} +\\frac{6}{x^2}\\right )$\n\n$\\left .\n\n\\lim_{x\\to -\\infty} x^2 e^{x} = 0\n\n\\lim_{x\\to -\\infty} \\left (1-\\frac{5}{x} +\\frac{6}{x^2}\\right )=1\nend{array}\n\\right \\} \n\\implies\n\\lim_{x\\to -\\infty} x^2e^{x}\\left (1-\\frac{5}{x} +\\frac{6}{x^2}\\right ) = 0$\n\ndonc\n$\\lim_{x\\to -\\infty} f(x)=0$\n \n end{enumerate}\n\n• \nLa fonction $f$ est dérivable sur $\\mathbb{R}$ et:\n\n$f'(x)=\\left (2x-5\\right )e^{x} + \\left (x^2-5x+6\\right )\\times e^{x}\n= \\left ( 2x-5+x^2-5x+6\\right )e^{x}\n= \\left (x^2-3x+1\\right )e^{x}$\n\n• Pour déterminer le sens de variation de la fonction $f$, on étudie le signe de $f'(x)$.\n\nPour tout $x$, $e^{x}>0$ donc $f'(x)$ est du signe de $x^2-3x+1$.\n\n$\\Delta=(-3)^2-4\\times 1 \\times 1 = 5>0$;\n$x'=\\frac{-(-3)-\\sqrt{5}}{2\\times 1} = \\frac{3-\\sqrt{5}}{2}$\net $x''=\\frac{3+\\sqrt{5}}{2}$\n\n{\n\\renewcommand{\\arraystretch}{1.5}\n\\defesp{\\hspace*{2cm}}\n$\n |} \n \nx & -\\infty & esp & \\frac{3-\\sqrt{5}}{2} & esp & \\frac{3+\\sqrt{5}}{2} & esp & +\\infty \n\n \nx^2-3x+1 & & \\pmb{+} & \\vline\\hspace{-2.7pt}{0} & \\pmb{-} & \\vline\\hspace{-2.7"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-nord-j2-ex2",
    "title": "Amérique du Nord 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2023-amerique-du-nord-j2-ex2-u1",
        "exerciseId": "generic-2023-amerique-du-nord-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nOn étudie un groupe de 3000 sportifs qui pratiquent soit l'athlétisme dans le club A, soit le basketball dans le club B.\n\nEn 2023, le club A compte 1700 membres et le club B en compte 1300.\n\nOn décide de modéliser le nombre de membres du club A et du club B respectivement par deux suites $\\left(a_{n}\\right)$ et $\\left(b_{n}\\right)$, où $n$ désigne le rang de l'année à partir de 2023.\n\nL'année 2023 correspond au rang 0. On a alors $a_{0}= 1700$ et $b_{0} = 1300$.\n\nPour notre étude, on fait les hypothèses suivantes :\n\n• durant l'étude, aucun sportif ne quitte le groupe ;\n\n• chaque année, $15 \\%$ des sportifs du club A quittent ce club et adhèrent au club B ;\n\n• chaque année, $10 \\%$ des sportifs du club B quittent ce club et adhèrent au club $A$.\nend{itemize}\n\n• Calculer les nombres de membres de chaque club en 2024.\n\n• Pour tout entier naturel $n$, déterminer une relation liant $a_{n}$ et $b_{n}$.\n\n• Montrer que la suite $\\left(a_{n}\\right)$ vérifie la relation suivante pour tout entier naturel $n$, on a : \n\\[a_{n+1}= 0,75 a_{n} + 300.\\]\n\n• \n \n\n \n• Démontrer par récurrence que pour tout entier naturel $n$, on a :\n\\[1200 \\leqslant a_{n+1} \\leqslant a_{n} \\leqslant 1700.\\]\n \n• En déduire que la suite $\\left(a_{n}\\right)$ converge.\n end{enumerate}\n\n• Soit $\\left(v_{n}\\right)$ la suite définie pour tout entier naturel $n$ par $v_{n}=a_{n}- 1200$.\n \n\n \n• Démontrer que la suite $\\left(v_{n}\\right)$ est géométrique.\n \n• Exprimer $v_{n}$ en fonction de $n$.\n \n• En déduire que pour tout entier naturel $n, a_{n}= 500 \\times 0,75^{n}+ 1200$.\n end{enumerate}\n\n• \n \n\n \n• Déterminer la limite de la suite $\\left(a_{n}\\right)$.\n \n• Interpréter le résultat de la question précédente dans le contexte de l'exercice.\n end{enumerate}\n\n• \n \n\n \n• Recopier et compléter le programme Python ci-dessous afin qu'il renvoie la plus petite valeur de n à partir de laquelle le nombre de membres du club A est strictement inférieur à 1280.\n\n\\psset{unit=1cm}\n\n**def**&seuil() :\n\n&n = 0\n&A = 1700\n\n&**while ...** :\n\n& n=n+1\n\n& A = \\ldots\n\n&**return**\\ldots\n\nend{tabular}\n\nend{center}\n \n• Déterminer la valeur renvoyée lorsqu'on appelle la fonction seuil.\n end{enumerate}\nend{enumerate} \n \n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nOn étudie un groupe de 3000 sportifs qui pratiquent soit l'athlétisme dans le club A, soit le basketball dans le club B.\n\nEn 2023, le club A compte 1700 membres et le club B en compte 1300.\n\nOn décide de modéliser le nombre de membres du club A et du club B respectivement par deux suites $\\left(a_{n}\\right)$ et $\\left(b_{n}\\right)$, où $n$ désigne le rang de l'année à partir de 2023.\nL'année 2023 correspond au rang 0. On a alors $a_{0}= 1700$ et $b_{0} = 1300$.\n\nPour notre étude, on fait les hypothèses suivantes :\n\n• durant l'étude, aucun sportif ne quitte le groupe ;\n\n• chaque année, $15 \\%$ des sportifs du club A quittent ce club et adhèrent au club B ;\n\n• chaque année, $10 \\%$ des sportifs du club B quittent ce club et adhèrent au club $A$.\nend{itemize}\n\n• \n\n• $a_1 = a_0 - \\frac{15}{100}a_0 + \\frac{10}{100}b_0\n= 1700 - 255 + 130 = 1575$\n\n• $b_1 = b_0 - \\frac{10}{100}b_0 + \\frac{15}{100}a_0\n= 1300 - 130 + 255 = 1425$\nend{list}\n\n• Comme on suppose que durant l'étude, aucun sportif ne quitte le groupe, on a, pour tout entier naturel $n$, $a_{n}+b_{n}=3000$.\n\n• \nD'après le texte, on a:\n$a_{n+1} = a_n - \\frac{15}{100} a_n +\\frac{10}{100} b_n$.\n\nOr $a_n+b_n=3000$ donc $b_n=3000 - a_n$.\nOn a alors:\n\n$a_{n+1} = a_n - \\frac{15}{100} a_n +\\frac{10}{100} \\left (3000-a_n\\right )\n= a_n - \\frac{15}{100} a_n + \\frac{10}{100}\\times 3000 - \\frac{10}{100}a_n\n\n\\phantom{a_{n+1}}\n= a_n - \\frac{25}{100}a_n + 300\n= \\frac{75}{100}a_n + 300\n= 0,75 a_n +300$\n\n• \n \n\n \n• Soit la propriété: $1200 \\leqslant a_{n+1} \\leqslant a_{n} \\leqslant 1700$.\n \n\n• **Initialisation**\n\n$a_0=1700$ et $a_1=1575$ donc $1200 \\leqslant a_{1} \\leqslant a_{0} \\leqslant 1700$\n\nDonc la propriété est vraie pour $n=0$.\n\n• **Hérédité**\n\nOn suppose la propriété vraie au rang $n$, soit $1200 \\leqslant a_{n+1} \\leqslant a_{n} \\leqslant 1700$; c'est l'hypothèse de récurrence.\n\n$1200 \\leqslant a_{n+1} \\leqslant a_{n} \\leqslant 1700\n\n\\iff 0,75\\times 1200 \\leqslant 0,75\\times a_{n+1} \\leqslant 0,75\\times a_{n} \\leqslant 0,75\\times 1700\n\n\\iff 900 \\leqslant 0,75\\times a_{n+1} \\leqslant 0,75\\times a_{n} \\leqslant 1275\n\n\\iff 900 +300 \\leqslant 0,75\\times a_{n+1} +300\\leqslant 0,75\\times a_{n} +300\\leqslant 1275 +300\n\n\\iff 1200 \\leqslant a_{n+2} \\leqslant a_{n+1}\\leqslant 1575$\n\nOr $1575\\leqslant 1700$ donc $1200 \\leqslant a_{n+2} \\leqslant a_{n+1}\\leqslant 1700$. \n\nLa propriété est donc vraie au rang $n+1$ donc elle est héréditaire.\n\n• **Conclusion**\n\nLa propriété est vraie au rang 0 et elle est héréditaire pour tout $n\\geqslant 0$; donc d'après le principe de récurrence, la propriété est vraie pour to"
      },
      {
        "id": "generic-2023-amerique-du-nord-j2-ex2-u-python",
        "exerciseId": "generic-2023-amerique-du-nord-j2-ex2",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• Recopier et compléter le programme Python ci-dessous afin qu'il renvoie la plus petite valeur de n à partir de laquelle le nombre de membres du club A est strictement inférieur à 1280.\n\n\\psset{unit=1cm}\n\n**def**&seuil() :\n\n&n = 0\n&A = 1700\n\n&**while ...** :\n\n& n=n+1\n\n& A = \\ldots",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} \n 5 points}\n\nOn étudie un groupe de 3000 sportifs qui pratiquent soit l'athlétisme dans le club A, soit le basketball dans le club B.\n\nEn 2023, le club A compte 1700 membres et le club B en compte 1300.\n\nOn décide de modéliser le nombre de membres du club A et du club B respectivement par deux suites $\\left(a_{n}\\right)$ et $\\left(b_{n}\\right)$, où $n$ désigne le rang de l'année à partir de 2023.\nL'année 2023 correspond au rang 0. On a alors $a_{0}= 1700$ et $b_{0} = 1300$.\n\nPour notre étude, on fait les hypothèses suivantes :"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-nord-j2-ex3",
    "title": "Amérique du Nord 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2023-amerique-du-nord-j2-ex3-u1",
        "exerciseId": "generic-2023-amerique-du-nord-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nDans l'espace muni d'un repère orthonormé d'unité $1 \\mathrm{ cm}$, on considère les points\n\n$\\mathrm{D}(3 ; 1 ; 5)$, \n$\\mathrm{E}(3 ; -2 ; -1)$, \n$\\mathrm{F}(-1 ; 2 ; 1)$, \n$\\mathrm{G}(3 ; 2 ; -3)$.end{center}\n\n• \n \n\n \n• Déterminer les coordonnées des vecteurs $\\overrightarrow{\\text{EF}}$ et $\\overrightarrow{\\text{FG}}$.\n \n• Justifier que les points $\\mathrm{E}, \\mathrm{F}$ et $\\mathrm{G}$ ne sont pas alignés.\n end{enumerate}\n\n• \n \n\n \n• Déterminer une représentation paramétrique de la droite (FG).\n \n• On appelle $\\mathrm{H}$ le point de coordonnées $(2 ; 2 ; -2)$.\n\nVérifier que $\\mathrm{H}$ est le projeté orthogonal de E sur la droite (FG) .\n \n• Montrer que l'aire du triangle EFG est égale à $12\\mathrm{ cm}^{2}$.\n end{enumerate}\n\n• \n \n\n \n• Démontrer que le vecteur $\\vec{n}\\begin{pmatrix}2 \n 1 \n 2end{pmatrix}$ est un vecteur normal au plan (EFG).\n \n• Déterminer une équation cartésienne du plan (EFG) .\n \n• Déterminer une représentation paramétrique de la droite $(d)$ passant par le point $\\mathrm{D}$ et orthogonale au plan (EFG) .\n \n• On note K le projeté orthogonal du point D sur le plan (EFG).\n\nÀ l'aide des questions précédentes, calculer les coordonnées du point $\\mathrm{K}$.\n end{enumerate}\n\n• \n \n\n \n• Vérifier que la distance $D K$ est égale à $5 \\mathrm{ cm}$.\n \n• En déduire le volume du tétraèdre DEFG.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nDans l'espace muni d'un repère orthonormé d'unité $1 \\mathrm{ cm}$, on considère les points\n\n\\[\\mathrm{D}(3 ; 1 ; 5), \n\\mathrm{E}(3 ; -2 ; -1), \n\\mathrm{F}(-1 ; 2 ; 1), \n\\mathrm{G}(3 ; 2 ; -3)\\]\n\n• \n \n\n \n• Le vecteur $\\overrightarrow{\\text{EF}}$ a pour coordonnées\n$\\begin{pmatrix}\n-1-3 \n 2-(-2) \n 1-(-1)\nend{pmatrix}\n=\n\\begin{pmatrix}\n-4 \n 4 \n 2\nend{pmatrix}$\n \n \n Le vecteur $\\overrightarrow{\\text{FG}}$ a pour coordonnées\n$\\begin{pmatrix}\n3-(-1) \n 2-2 \n -3-1\nend{pmatrix}\n=\n\\begin{pmatrix}\n4 \n 0 \n-4\nend{pmatrix}$\n\n \n• \n$-4\\times (-1)=4$ et $4\\times (-1)=-4\\neq 0$ donc les vecteurs $\\vec{EF}$ et $\\vec{FG}$ ne sont pas colinéaires; on en déduit que les points E, F et G ne sont pas alignés. \n \n \n end{enumerate}\n\n• \n \n\n \n• \nLa droite (FG) passe par le point F et a pour vecteur directeur $\\vec{FG}$; elle a donc pour représentation paramétrique:\n\n$\\left \\{\n\n l l}\nx & x_{\\text F} + 4t\n\ny & y_{\\text F} +0t & t\\in\\mathbb{R}\n\nz & z_{\\text F} + (-4)t\nend{array}\n\\right . $ soit\n$\\left \\{\n\n l l}\nx & -1 + 4t\n\ny & \\phantom{-}2 & t\\in\\mathbb{R}\n\nz & \\phantom{-}1-4t\nend{array}\n\\right.$\n\n \n• On appelle $\\mathrm{H}$ le point de coordonnées $(2 ; 2 ; -2)$.\n\n$\\mathrm{H}$ est le projeté orthogonal de E sur la droite (FG) si H appartient à la droite (FG) et si les vecteurs $\\vec{EH}$ et $\\vec{FG}$ sont orthogonaux.\n\n• Le point H appartient à la droite (FG) si on peut trouver une valeur de $t$ telle que:\n$\\left \\{\n\n l}\nx_{\\text H} & -1 + 4t\n\ny_{\\text H} & \\phantom{-}2 \n\nz_{\\text H} & \\phantom{-}1-4t\nend{array}\n\\right . $\nc'est-à-dire\n$\\left \\{\n\n l}\n2 & -1 + 4t\n\n2 & \\phantom{-}2 \n\n-2 & \\phantom{-}1-4t\nend{array}\n\\right . $\n\nLa valeur $t=\\frac{3}{4}$ convient donc le point H appartient à la droite (FG).\n\n• Le vecteur $\\overrightarrow{\\text{EH}}$ a pour coordonnées\n$\\begin{pmatrix}\n2-3 \n 2-(-2) \n -2-(-1)\nend{pmatrix}\n=\n\\begin{pmatrix}\n-1 \n 4 \n-1\nend{pmatrix}$\net $\\vec{FG}$ a pour coordonnées\n$\\begin{pmatrix}\n4 \n 0 \n -4\nend{pmatrix}$\n\n$\\vec{EH}\\cdot\\vec{FG} = (-1)\\times 4 + 4\\times 0 + (-1)\\times (-4)=0$ donc $\\vec{EH}\\perp\\vec{FG}$\nend{list}\n\nLe point H est donc le projeté orthogonal du point E sur la droite (FG).\n\n \n• \nD'après les questions précédentes, [EH] est la hauteur du triangle EFG correspondant à la base [FG]; donc l'aire du triangle EFG vaut, en cm$^2$:\n\n$\\mathcal{A}=\\frac{\\text{EH}\\times \\text{FG}}{2}$. \n\n• $\\vec{EH} \\begin{pmatrix}\n-1 \n 4 \n-1\nend{pmatrix}$\ndonc\n$\\text{EH}=\\sqrt{(-1)^2+4^2+(-1)^2} = \\sqrt{18}=3\\sqrt{2}$\n\n• $\\vec{FG} \\begin{pmatrix}\n4 \n 0 \n-4\nend{pmatrix}$\ndonc\n$\\text{FG}=\\sqrt{4^2+0^2+(-4)^2} = \\sqrt{32}=4\\sqrt{2}$\nend{list}\n\nDonc l'aire du"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-nord-j2-ex4",
    "title": "Amérique du Nord 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Amérique du Nord",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Nord, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Amérique du Nord).",
    "units": [
      {
        "id": "generic-2023-amerique-du-nord-j2-ex4-u1",
        "exerciseId": "generic-2023-amerique-du-nord-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nemph{Cet exercice est un questionnaire à choix multiple. \nPour chaque question, une seule des quatre réponses proposées est exacte.\nLe candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\nAucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.\nLes cinq questions sont indépendantes.}\n\n• On considère la fonction $f$ définie sur l'intervalle $]1 ; +\\infty[$ par \n\\[f(x)= 0,05 - \\frac{\\ln x}{x - 1}.\\]\n\nLa limite de la fonction $f$ en $+\\infty$ est égale à :\n\n}\n**a. ** $+\\infty$&**b. **0,05&**c. **$-\\infty$&**d. **0\nend{tabularx}\nend{center}\n\n• On considère une fonction $h$ continue sur l'intervalle $[-2 ; 4]$ telle que :\n\n\\[h(-1)=0, h(1) = 4, h(3) = -1.\\]\n\nOn peut affirmer que :\n\n**a. ** la fonction $h$ est croissante sur l'intervalle $[-1 ; 1]$.\n\n**b. ** la fonction $h$ est positive sur l'intervalle $[-1 ; 1]$.\n\n**c. ** il existe au moins un nombre réel $a$ dans l'intervalle $[1 ; 3]$ tel que $h(a) = 1$.\n\n**d. ** l'équation $h(x)=1$ admet exactement deux solutions dans l'intervalle \n\n$[-2 ; 4]$.\nend{tabularx}\nend{center}\n\n• On considère deux suites $\\left(u_{n}\\right)$ et $\\left(v_{n}\\right)$ à termes strictement positifs telles que \n\n$\\lim _{n \\rightarrow+\\infty} u_{n}=+\\infty$ et $\\left(v_{n}\\right)$ converge vers 0 .\n\nOn peut affirmer que :\n\n}\n**a. **la suite $\\left(\\frac{1}{v_{n}}\\right)$ converge.&\n**b. ** la suite $\\left(\\frac{v_{n}}{u_{n}}\\right)$ converge.\n\n**c. ** la suite $\\left(u_{n}\\right)$ est croissante.&\n**d. ** $\\lim _{n \\rightarrow+\\infty}\\left(-u_{n}\\right)^{n}=-\\infty$\nend{tabularx}\nend{center}\n\n• Pour participer à un jeu, un joueur doit payer $4$ €.\n\nIl lance ensuite un dé équilibré à six faces :\n\n• s'il obtient 1, il remporte $12$ €;\n\n• s'il obtient un nombre pair, il remporte $3$€;\n\n• sinon, il ne remporte rien.\nend{itemize}\n\nEn moyenne, le joueur :\n\n}\n**a. **gagne $3,50$ €&**b. **perd $3$ €logo.\n\n**c. **perd $1,50$ €&**d. **perd $0,50$ €.\nend{tabularx}\nend{center}\n\n• On considère la variable aléatoire $X$ suivant la loi binomiale $\\mathcal{B}(3 ; p)$.\n\nOn sait que $P(X = 0) = \\frac{1}{125}$. On peut affirmer que :\n\n\\renewcommand\\arraystretch{1.9}\n\n}\n**a. **$p = \\frac{1}{5}$&**b. **$P(X = 1) =\\frac{124}{125}$\n\n**c. **$p = \\frac{4}{5}$&**d. **$P(X= 1) =\\frac{4}{5}$\nend{tabularx}\nend{center}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_seuil_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n• On considère la fonction $f$ définie sur l'intervalle $]1 ; +\\infty[$ par \n$f(x)= 0,05 - \\frac{\\ln x}{x - 1}$.\n\nLa limite de la fonction $f$ en $+\\infty$ est égale à :\n\n}\n**a. ** $+\\infty$&**b. **0,05&**c. **$-\\infty$&**d. **0\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\n$f(x)= 0,05 - \\frac{\\ln x}{x - 1}\n= 0,05 - \\frac{\\ln x}{x}\\times \\frac{x}{x-1}$\n\nOr $\\lim_{x\\to +\\infty} \\frac{\\ln x}{x}=0$\net\n$\\lim_{x\\to +\\infty} \\frac{x}{x-1}=1$\ndonc\n$\\lim_{x\\to +\\infty} \\frac{\\ln x}{x}\\times \\frac{x}{x-1}=0$.\n[7pt]\nOn en déduit que $\\lim_{x\\to +\\infty}f(x)=0,05$.\n\n**Réponse b.**\nend{tabular}\n\n• On considère une fonction $h$ continue sur $[-2 ; 4]$ telle que :\n$h(-1)=0$, $h(1) = 4$, $h(3) = -1$.\n\nOn peut affirmer que :\n\n**a. ** la fonction $h$ est croissante sur l'intervalle $[-1 ; 1]$.\n\n**b. ** la fonction $h$ est positive sur l'intervalle $[-1 ; 1]$.\n\n**c. ** il existe au moins un nombre réel $a$ dans l'intervalle $[1 ; 3]$ tel que $h(a) = 1$.\n\n**d. ** l'équation $h(x)=1$ admet exactement deux solutions dans l'intervalle \n\n$\\phantom{d. }[-2 ; 4]$.\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nC'est l'application du théorème des valeurs intermédiaires sur l'intervalle $[1 ; 3]$.\n\n**Réponse c.**\nend{tabular}\n\n• On considère deux suites $\\left(u_{n}\\right)$ et $\\left(v_{n}\\right)$ à termes strictement positifs telles que \n\n$\\lim _{n \\rightarrow+\\infty} u_{n}=+\\infty$ et $\\left(v_{n}\\right)$ converge vers 0 .\n\nOn peut affirmer que :\n\n}\n**a. **la suite $\\left(\\frac{1}{v_{n}}\\right)$ converge.&\n**b. ** la suite $\\left(\\frac{v_{n}}{u_{n}}\\right)$ converge.\n\n**c. ** la suite $\\left(u_{n}\\right)$ est croissante.&\n**d. ** $\\lim _{n \\rightarrow+\\infty}\\left(-u_{n}\\right)^{n}=-\\infty$\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nLimite du quotient de deux suites.\n\n**Réponse b.**\nend{tabular}\n\n• Pour participer à un jeu, un joueur doit payer $4$ €.\n\nIl lance ensuite un dé équilibré à six faces :\n\n• s'il obtient 1, il remporte $12$ €;\n\n• s'il obtient un nombre pair, il remporte $3$ €;\n\n• sinon, il ne remporte rien.\nend{itemize}\n\nEn moyenne, le joueur :\n\n}\n**a. **gagne $3,50$ €&**b. **perd $3$ €logo.\n\n**c. **perd $1,50$ €&**d. **perd $0,50$ €.\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nSoit $X$ la variable aléatoire qui donne le gain (mise moins ce que l'on gagne); on cherche l'espérance mathématique de cette variable aléatoire.\n\nX|}}\n \ntirage & nombre 1 & nombre pair & autre\n\n \ngain & $12-4=8$ & $3-4=-1$ & $0-4=-4$\n\n \nprobabilité & $\\frac{1}{6}$ & $\\frac{3}{6}$ & $\\frac{2}{6}$\\rule[-12pt]{0pt}{30pt}\n\n \nend{tabularx}\nend{center}\n\n$E(X)= 8"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j2-ex1",
    "title": "Asie 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j2-ex1-u1",
        "exerciseId": "generic-2023-asie-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\n**Partie A**\n\nOn considère deux cubes ABCDEFGH et BKLCFJMG positionnés comme sur la figure suivante:\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nLe point I est le milieu de [EF].\n\nDans toute la suite de l'exercice, on se place dans le repère orthonormé $\\left(\\text{A} ; \\vec{\\text{AB}} ; \\vec{\\text{AD}} ; \\vec{\\text{AE}}\\right)$.\n\nAinsi, par exemple, les points F{}, G et J ont pour coordonnées \n\nF(1 ; 0 ; 1), G(1 ; 1 ; 1) et J(2 ; 0 ; 1).end{center}\n\n• Montrer que le volume du tétraèdre FIGB est égal à $\\frac{1}{12}$ d'unité de volume. \n\nOn rappelle que le volume $V$ d'un tétraèdre est donné par la formule :\n\n$V = \\frac13 \\times \\text{aire d'une base} \\times \\text{hauteur correspondante}$.end{center}\n\n• Déterminer les coordonnées du point I.\n\n• Montrer que le vecteur $\\vec{\\text{DJ}}$ un vecteur normal au plan (BIG).\n\n• Montrer qu'une équation cartésienne du plan (BIG) est $2x - y + z - 2 = 0$.\n\n• Déterminer une représentation paramétrique de la droite $d$, orthogonale à (BIG) et passant par F{}.\n\n• \n \n\n \n• La droite $d$ coupe le plan (BIG) au point L$'$.\n \nMontrer que les coordonnées du point L$'$ sont $\\left(\\frac23 ; \\frac16 ; \\frac56\\right)$.\n \n• Calculer la longueur FL$'$.\n \n• Déduire des questions précédentes l'aire du triangle IGB.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A**\n\nOn considère deux cubes ABCDEFGH et BKLCFJMG positionnés comme sur la figure suivante:\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nLe point I est le milieu de [EF].\n\nDans toute la suite de l'exercice, on se place dans le repère orthonormé $\\left(\\text{A} ; \\vec{\\text{AB}} ; \\vec{\\text{AD}} ; \\vec{\\text{AE}}\\right)$.\n\nAinsi, par exemple, les points F{}, G et J ont pour coordonnées \n\nF(1 ; 0 ; 1), G(1 ; 1 ; 1) et J(2 ; 0 ; 1).end{center}\n\n• \n\nPuisque ABCDEFGH et BKLCFJMG sont des cubes on a FG = BF = EH = AD $ = 1$ et comme I est le milieu de [EF], on a FI $= \\frac12 \\times $ EF $ = \\frac12 \\times 1 = \\frac12$.\n\nEn prenant comme base le triangle rectangle isocèle BFG et la hauteur [FI], on a donc :\n\n$V_{\\text{FIGB}} = \\frac13 \\times \\frac12 \\times 1 \\times 1 \\times \\frac12 = \\frac{1}{12}$ (unité de volume).\n\n• \nOn a $\\vec{\\text{AI}} = \\vec{\\text{AE}} + \\vec{\\text{EI}} = \\vec{\\text{AE}} + \\frac12\\vec{\\text{EF}} = \\vec{\\text{AE}} + \\frac12\\vec{\\text{AB}} + 0\\vec{\\text{AD}}$. les coordonnées de I sont donc : $\\left(\\frac12 ; 0 ; 1\\right)$.\n\n• \nAvec J(2 ; 0 ; 1) et D(0 ; 1 ; 0), on obtient $\\vec{\\text{DJ}}\\begin{pmatrix}2\n-1\n1end{pmatrix}$.\n\nD'autre part $\\vec{\\text{BI}}\\begin{pmatrix}- \\frac12\n0 - 0\n1 - 0 end{pmatrix}$ soit $\\vec{\\text{BI}}\\begin{pmatrix}- \\frac12\n0 \n1end{pmatrix}$.\n\nDe G(1 ; 1 ; 1) on obtient $\\vec{\\text{BG}}\\begin{pmatrix}0\n1\n1end{pmatrix}$.\n\nOn a donc $\\vec{\\text{DJ}}\\cdot \\vec{\\text{BI}} = -1 + 0 + 1 = 0$ et \n\n$\\vec{\\text{DJ}}\\cdot \\vec{\\text{BG}} = 0 - 1 + 1 = 0$.\n\nConclusion $\\vec{\\text{DJ}}$ est un vecteur normal à deux vecteurs non colin\"aires du plan (BIG) : c'est un vecteur normal à ce plan.\n\n• \nOn sait donc d'après la question précédente que :\n\n$M(x ; y ; z) \\in (\\text{BIG}) \\iff 2x - 1y + 1z + d = 0$ avec $d \\in \\mathbb{R}$.\n\nOr B(1 ; 0 ; 0)$ \\in (\\text{BIG}) \\iff 2\\times 1 - 1 \\times 0 + 1 \\times 0 + d = 0 \\iff 2 + d = 0 \\iff d = - 2$.\n\nOn a donc $M(x ; y ; z) \\in (\\text{BIG}) \\iff 2x - 1y + 1z - 2 = 0$\n\n• \nLa droite $d$ orthogonale à (BIG) a un vecteur directeur colinéaire à $\\vec{\\text{DJ}}$.\n\nOn a F(1 ; 0 ; 1). D'autre part donc $M(x ; y ; z) \\in d \\iff$\n\n$ \\vec{\\text{F}M} = t \\vec{\\text{DJ}}, t \\in \\mathbb{R} \\iff \\left\\{\n\nx - 1&=&2t\n\ny - 0&=&- t\n\nz- 1&=&t\nend{array}\\right., t \\in \\mathbb{R} \\iff \\left\\{\n\nx &=&1 + 2t\n\ny - 0&=&\\phantom{1 + }- t\n\nz&=&1 + t\nend{array}\\right., t \\in \\mathbb{R}$\n\n• \n \n\n \n• \nSi L$'(x ; y ; z)$ est commun à $d$ et au plan (BIG) ses coordonnées vérifient les équations paramétriques de $d$ et l'équation du plan (BIG) soit le système :\n \n$\\left\\{\n\nx &=&1 + 2t"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j2-ex2",
    "title": "Asie 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j2-ex2-u1",
        "exerciseId": "generic-2023-asie-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 6 points}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par\n\n\\[f(x) = \\ln \\left(e^{2x} - e^x + 1\\right).\\]\n\nOn note $\\mathcal{C}_f$ sa courbe représentative représentée ci-dessous.\n\n\\psset{unit=1.5cm,arrowsize=2pt 3,comma=true}\n [Figure] \nend{center}\n\nUn élève formule les conjectures suivantes à partir de cette représentation graphique :\n\n \n**1. **L'équation $f(x) = 2$ semble admettre au moins une solution.\n\n**2. **Le plus grand intervalle sur lequel la fonction $f$ semble être croissante est $[- 0,5 ; +\\infty[$.\n\n**3. **L'équation de la tangente au point d'abscisse $x = 0$ semble être: $y = 1,5x$.\n \nend{tabularx}\n\nLe but de cet exercice est de valider ou rejeter les conjectures concernant la fonction $f$.\n\n**Partie A : Étude d'une fonction auxiliaire**\n\nOn définit sur $\\mathbb{R}$ la fonction $g$ définie par \n\\[g(x) = e^{2x} - e^x + 1.\\]\n\n• Déterminer $\\lim_{x \\to - \\infty} g(x)$.\n\n• Montrer que $\\lim_{x \\to + \\infty} g(x) = + \\infty$.\n\n• Montrer que $g'(x) = e^x\\left(2e^x - 1\\right)$ pour tout $x \\in \\mathbb{R}$.\n\n• Étudier le sens de variation de la fonction $g$ sur $\\mathbb{R}$.\n\nDresser le tableau des variations de la fonction $g$ en y faisant figurer la valeur exacte des extremums s'il y en a, ainsi que les limites de $g$ en $-\\infty$ et $+ \\infty$.\n\n• En déduire le signe de $g$ sur $\\mathbb{R}$.\n\n• Sans en mener nécessairement les calculs, expliquer comment on pourrait établir le résultat\nde la question 5 en posant $X = e^x$.\nend{enumerate}\n\n**Partie B**\n\n• Justifier que la fonction $f$ est bien définie sur $\\mathbb{R}$.\n\n• La fonction dérivée de la fonction $f$ est notée $f'$.\n\nJustifier que $f'(x) = \\frac{g'(x)}{g(x)}$ pour tout $x \\in \\mathbb{R}$.\n\n• Déterminer une équation de la tangente à la courbe au point d'abscisse $0$.\n\n• Montrer que la fonction $f$ est strictement croissante sur $[-\\ln (2) ; +\\infty[$.\n\n• Montrer que l'équation $f(x) = 2$ admet une unique solution $\\alpha$ sur $[-\\ln (2) ; +\\infty[$ et déterminer une valeur approchée de $\\alpha$ à $10^{-2}$ près.\nend{enumerate}\n\n**Partie C**\n\nÀ l'aide des résultats de la partie B, indiquer, pour chaque conjecture de l'élève, si elle est vraie ou fausse. Justifier.\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 6 points}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par \n\n\\[f(x) = \\ln \\left(e^{2x} - e^x + 1\\right).\\]\n\nOn note $\\mathcal{C}_f$ sa courbe représentative représentée ci-dessous.\n\n\\psset{unit=1.35cm,arrowsize=2pt 3,comma=true}\n [Figure] \nend{center}\n\nUn élève formule les conjectures suivantes à partir de cette représentation graphique :\n\n \n**1. **L'équation $f(x) = 2$ semble admettre au moins une solution.\n\n**2. **Le plus grand intervalle sur lequel la fonction $f$ semble être croissante est $[- 0,5 ; +\\infty[$.\n\n**3. **L'équation de la tangente au point d'abscisse $x = 0$ semble être: $y = 1,5x$.\n \nend{tabularx}\n\nLe but de cet exercice est de valider ou rejeter les conjectures concernant la fonction $f$.\n\n**Partie A : Étude d'une fonction auxiliaire**\n\nOn définit sur $\\mathbb{R}$ la fonction $g$ définie par \n\\[g(x) = e^{2x} - e^x + 1.\\]\n\n• \nOn a $\\lim_{x \\to - \\infty}2x = X = - \\infty$, donc $\\lim_{x \\to - \\infty}\\text{e}^X = 0$ ; d'autre part $\\lim_{x \\to - \\infty}\\text{e}^x = 0$, donc par somme de limites $\\lim_{x \\to - \\infty}g(x) = 1$.\n\n• \nOn peut écrire $g(x) = \\text{e}^x \\left(\\text{e}^x - 1 + \\text{e}^{-x} \\right)$.\n\nComme $\\lim_{x \\to + \\infty}\\text{e}^x = + \\infty$ et $\\lim_{x \\to + \\infty}\\text{e}^{-x} = 0$, on a par somme de limites $\\lim_{x \\to + \\infty}\\text{e}^x - 1 + \\text{e}^{-x} = + \\infty$ et enfin par produit de limites $\\lim_{x \\to - \\infty}g(x) = + \\infty$.\n\n• \n$g$ somme de fonctions dérivables sur $\\mathbb{R}$ est dérivable sur cet intervalle et \n\n$g'(x) = 2\\text{e}^{2x} - \\text{e}^{x} = \\text{e}^{x}\\left(2\\text{e}^{x} - 1\\right)$.\n\n• \nD'après la question précédente comme $\\text{e}^{x} > 0$, quel que soit le réel $x$, le signe de $g'(x)$ est celui de $2\\text{e}^{x} - 1$.\n\n$\\bullet $$2\\text{e}^{x} - 1 = 0 \\iff 2\\text{e}^{x} = 1 \\iff \\text{e}^{x} = \\frac12 \\iff x = \\ln \\frac12 = - \\ln 2$ (par croissance de la fonction logarithme népérien);\n\n$\\bullet $$2\\text{e}^{x} - 1 > 0 \\iff 2\\text{e}^{x} > 1 \\iff \\text{e}^{x} >\\frac12 \\iff x > \\ln \\frac12 =- \\ln 2$ ;\n\n$\\bullet $$2\\text{e}^{x} - 1 < 0 \\iff 2\\text{e}^{x} < 1 \\iff \\text{e}^{x} < \\frac12 \\iff x < \\ln \\frac12 = - \\ln 2$.\n\nLa fonction $g$ est donc décroissante sur $]- \\infty ; - \\ln 2[$ et croissante sur $]- \\ln 2 ; +\\infty[$.\n\nDonc $g(- \\ln 2) = \\text{e}^{-2\\ln 2} - \\text{e}^{- \\ln 2} + 1 1 = \\frac{1}{\\text{e}^{2\\ln 2}} - \\frac{1}{\\text{e}^{\\ln 2}} + 1 = \\frac{1}{\\text{e}^{\\ln 4}} - \\frac{1}{\\text{e}^{\\ln 2}} + 1 = \\frac14 - \\frac12 + 1 = \\frac34$ est le minimum de la fonction $g$ sur $\\mathbb{R}$.\n\nD'où le tableau de variations :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Fi"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j2-ex3",
    "title": "Asie 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j2-ex3-u1",
        "exerciseId": "generic-2023-asie-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 4 points}\n\nemph{Marie Sklodowska-Curie ($1867-1934$) est une physicienne (mais aussi chimiste et mathématicienne), polonaise naturalisée française.\n\nDeux Prix Nobel lui ont été décernés: un en Physique (partagé avec son mari et Henri Becquerel) en $1903$ et un en Chimie en $1911$ pour la découverte de deux nouveaux éléments, le polonium (nom donné en hommage à ses origines) et le radium}.\n\nOn décide d'étudier le rayonnement radioactif du polonium lors de la désintégration des noyaux atomiques au cours du temps.\n\nAu début de l'expérience, on dispose d'un morceau de $2$ g de polonium.\n\nOn sait que $1$ g de polonium contient $3 \\times 10^{21}$ noyaux atomiques.\n\nOn admet que, au bout de 24 heures, $0,5 \\%$ des noyaux se sont désintégrés et que, pour compenser cette disparition, on ajoute alors $0,005$ g de polonium.\n\nOn modélise la situation à l'aide d'une suite $\\left(v_n\\right)_{n \\in \\mathbb{N}}$ ; on note $v_0$ le nombre de noyaux contenus dans le polonium au début de l'expérience.\n\nPour $n \\geqslant 1, v_n$ désigne le nombre de noyaux contenus dans le polonium au bout de $n$ jours écoulés.\n\n• \n \n\n \n• Vérifier que $v_0 = 6\\times 10^{21}$.\n \n• Expliquer que, pour tout nombre entier naturel $n$, on a\n\n\\[v_{n+1} = 0,995v_n + 1,5 \\times 10^{19}.\\]\n end{enumerate}\n\n• \n \n\n \n• Démontrer, par récurrence sur $n$, que $0 \\leqslant v_{n+1} \\leqslant v_n$.\n \n• En déduire que la suite $\\left(v_n\\right)_{n\\in \\mathbb{N}}$ est convergente.\n end{enumerate}\n\n• On considère la suite $\\left(u_n\\right)_{n \\in \\mathbb{N}}$ définie, pour tout entier naturel $n$, par: \\[u_n = v_n - 3 \\times 10^{21}.\\]\n \n\n \n• Montrer que la suite $\\left(u_n\\right)_{n \\in \\mathbb{N}}$ est géométrique de raison $0,995$.\n \n• En déduire que, pour tout entier naturel $n, v_n = 3 \\times 10^{21}\\left(0,995^n + 1\\right)$.\n \n• En déduire la limite de la suite $\\left(v_n\\right)_{n \\in \\mathbb{N}}$ et interpréter le résultat dans le contexte de l'exercice.\n end{enumerate}\n\n• Déterminer, par le calcul, au bout de combien de jours le nombre de noyaux de polonium sera inférieur à $4,5 \\times 10^{21}$. Justifier la réponse.\n\n• On souhaite disposer de la liste des termes de la suite $\\left(v_n\\right)_{n \\in \\mathbb{N}}$.\n\nPour cela, on utilise une fonction appelée noyaux programmée en langage Python et retranscrite partiellement ci-après.\n\n\\cline{2-2}\n1 &def noyaux (n) :\n\n2 & V =6*10**21\n\n3& L=[V]\n\n4& for k i",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 4 points}\n\nOn décide d'étudier le rayonnement radioactif du polonium lors de la désintégration des noyaux atomiques au cours du temps.\n\nAu début de l'expérience, on dispose d'un morceau de $2$ g de polonium.\n\nOn sait que $1$ g de polonium contient $3 \\times 10^{21}$ noyaux atomiques.\n\nOn admet que, au bout de 24 heures, $0,5 \\%$ des noyaux se sont désintégrés et que, pour compenser cette disparition, on ajoute alors $0,005$ g de polonium.\n\nOn modélise la situation à l'aide d'une suite $\\left(v_n\\right)_{n \\in \\mathbb{N}}$ ; on note $v_0$ le nombre de noyaux contenus dans le polonium au début de l'expérience. \n\nPour $n \\geqslant 1, v_n$ désigne le nombre de noyaux contenus dans le polonium au bout de $n$ jours écoulés.\n\n• \n \n\n \n• \n$v_0 = 2 \\times 3 \\times 10^{21} = 6 \\times 10^{21}$noyaux atomiques.\n \n• \nSi $v_n$ est le nombre de noyaux contenus dans le polonium au bout de $n$ jours, le lendemain 0,5 \\% ont disparu, il reste donc $v_n \\left( 1 -\\frac{0,5}{100}\\right) = v_n \\times (1 - 0,005) = 0,995v_n$ que l'on augmente de 0,005. Donc $v_{n+1} = 0,995v_n + 0,005 \\times 3 \\times 10^{21} = 0,995v_n + 0,015 \\times 10^{21}$ ou encore \n\n\\[v_{n+1} = 0,995v_n + 1,5 \\times 10^{19}.\\]\n end{enumerate}\n\n• \n \n\n \n• \nemph{Initialisation} :\n\nPour $n = 0, u_0 = 6\\times 10^{21}$ ;\n\nPour $n = 1$, la relation de récurrence donne :\n\n$u_1 = 0,995\\times 6\\times 10^{21}v + 1,5 \\times 10^{19} = 5,97 \\times 10^{21} + 1,5 \\times 10^{19} = 597 \\times 10^{19} + 1,5 \\times 10^{19} = 598,5 \\times 10^{19} = 5,985 \\times 10^{21}$.\n\nOn a donc $0\\leqslant v_{1} \\leqslant v_0$. la proposition est vraie au rang $n = 0$.\n\nemph{Hérédité} : soit $n \\in \\mathbb{N}$ tel que $0 \\leqslant v_{n+1} \\leqslant v_n$. On peut écrire successivement : \n\n$0 \\leqslant v_{n+1} \\leqslant v_n \\iff 0,995\\times 0 \\leqslant 0,995v_{n+1} \\leqslant 0995v_n \\iff 0 + 1,5 \\times 10^{19} \\leqslant v_{n+1} \\times 0,995 + 1,5 \\times 10^{19} \\leqslant 0,995v_n + 1,5 \\times 10^{19}$ soit $1,5 \\times 10^{19} \\leqslant u_{n+2} \\leqslant u_{n+1}$. La proposition est donc vraie au rang $n + 1$.\n\nemph{Conclusion }: la proposition est vraie au rang 0 et si elle est vraie au rang $n$ elle l'est aussi au rang $n + 1$ : d'après le principe de récurrence, pour tout $n \\in \\mathbb{N}$ :\n\\[0 \\leqslant v_{n+1} \\leqslant v_n.\\]\n\n \n• \n \nLa partie gauche de la proposition montre que la suite $\\left(v_n\\right)_{n\\in \\mathbb{N}}$ est minorée par $0$ et la partie de droite montre que la suite $\\left(v_n\\right)_{n\\in \\mathbb{N}}$ est décroissante, donc la suite $\\left(v_n\\right)_{n\\in \\mathbb{N}}$ est convergente vers un réel $ell \\geqsl"
      },
      {
        "id": "generic-2023-asie-j2-ex3-u-python",
        "exerciseId": "generic-2023-asie-j2-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• On souhaite disposer de la liste des termes de la suite $\\left(v_n\\right)_{n \\in \\mathbb{N}}$.\n\nPour cela, on utilise une fonction appelée noyaux programmée en langage Python et retranscrite partiellement ci-après.\n\n\\cline{2-2}\n1 &def noyaux (n) :\n\n2 & V =6*10**21\n\n3& L=[V]\n\n4& for k i",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} \n 4 points}\n\nOn décide d'étudier le rayonnement radioactif du polonium lors de la désintégration des noyaux atomiques au cours du temps.\n\nAu début de l'expérience, on dispose d'un morceau de $2$ g de polonium.\n\nOn sait que $1$ g de polonium contient $3 \\times 10^{21}$ noyaux atomiques.\n\nOn admet que, au bout de 24 heures, $0,5 \\%$ des noyaux se sont désintégrés et que, pour compenser cette disparition, on ajoute alors $0,005$ g de polonium.\n\nOn modélise la situation à l'aide d'une suite $\\left(v_n\\right)_{n \\in \\mathbb{N}}$ ; on note $v_0$ le nombre de noyaux contenus dans le polonium au début de l'expérience."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-asie-j2-ex4",
    "title": "Asie 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Asie",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Asie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Asie).",
    "units": [
      {
        "id": "generic-2023-asie-j2-ex4-u1",
        "exerciseId": "generic-2023-asie-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nemph{Pour chacune des cinq questions de cet exercice, une seule des quatre réponses proposées est exacte.\nLe candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\n\nAucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.}\n\nOn considère L une liste de nombres constituée de termes consécutifs d'une suite arithmétique de premier terme 7 et de raison 3, le dernier nombre de la liste est 2023 soit:\n\nL = [7, 10, \\ldots , 2023].end{center}\n\n**Question 1 :** Le nombre de termes de cette liste est :\n\nX|}} \nRéponse A &Réponse B & Réponse C &Réponse D\n\n2023 & 673 & 672 &2016\n \nend{tabularx}\nend{center}\n\n**Question 2 :** On choisit au hasard un nombre dans cette liste. La probabilité de tirer un nombre pair est:\n\nX|}} \nRéponse A &Réponse B & Réponse C &Réponse D\n\n$\\frac12$&$\\frac{34}{673}$&$\\frac{336}{673}$ &$\\frac{337}{673}$\\rule[-4mm]{0mm}{9mm}\n \nend{tabularx}\nend{center}\n\nOn rappelle qu'on choisit au hasard un nombre dans cette liste.\n\nOn s'intéresse aux évènements suivants :\n\n• [$\\bullet $]Évènement $A$ : « obtenir un multiple de 4 »\n\n• [$\\bullet $]Évènement $B$ : « obtenir un nombre dont le chiffre des unités est 6 »\nend{itemize}\n\nPour répondre aux questions suivantes on pourra utiliser l'arbre pondéré ci-dessous et on donne\n$p(A \\cap B) = \\frac{34}{673}$.\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 1cm,levelsep=2.5cm]{\\TR{}}\n{\\pstree{\\TR{$A$ }\\taput{\\small$\\frac{168}{673}$}}\n{\\TR{$B$ }\\taput{}\n\\TR{$\\overline{B}$}\\tbput{}\n}\n\\pstree{\\TR{$\\overline{A}$ }\\tbput{}}\n{\\TR{$B$ }\\taput{\\small $\\frac{33}{505}$}\n\\TR{$\\overline{B}$}\\tbput{}\n}\n}\nend{center}\n\n**Question 3 :**\n\nLa probabilité d'obtenir un multiple de 4 ayant 6 comme chiffre des unités est:\n\nX|}} \nRéponse A &Réponse B& Réponse C&Réponse D\n\n$\\frac{168}{673} \\times \\frac{34}{673}$&$\\frac{34}{673}$&$\\frac{17}{84}$&$\\frac{168}{34}$\\rule[-4mm]{0mm}{9mm}\n \nend{tabularx}\nend{center}\n\n**Question 4 :** $P_B(A)$ est égale à :\n\nX|}} \nRéponse A &Réponse B& Réponse C&Réponse D\n\n$\\frac{36}{168}$&$\\frac12$&$\\frac{33}{168}$&$\\frac{34}{67}$\\rule[-4mm]{0mm}{9mm}\n \nend{tabularx}\nend{center}\n\n**Question 5:** On choisit, au hasard, successivement, $10$ éléments de cette liste.\n\nUn élément peut être choisi plusieurs fois. La probabilité qu'aucun de ces $10$ nombres ne soit un multiple de",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nemph{Pour chacune des cinq questions de cet exercice, une seule des quatre réponses proposées est exacte.\nLe candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\n\nAucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.}\n\n**Question 1 :** Le nombre de termes de cette liste est : 673 : en effet,\n\nle $n$-ième terme de la liste est $7 + 3(n - 1)$ ; il faut donc résoudre l'équation :\n\n$2023 = 7 + 3(n - 1) \\iff 2016 = 3(n - 1) \\iff 3 \\times 672 = 3(n - 1) \\iff 672 = n - 1 \\iff n = 673$.\n\n**Question 2 :** On choisit au hasard un nombre dans cette liste. La probabilité de tirer un nombre pair est:\n\nIl faut trouver $n$ tel que $7 + 3(n - 1) = 2k$, avec $k \\in \\mathbb{N}$,soit $7 + 3n - 3 = 2k \\iff 4 + 3n = 2k$.\n\nIl faut que la somme $4 + 3n$ soit paire ; comme 4 est pair il faut donc que $3n$ soit pair et comme 3 est impair il faut que $n$ soit pair.\n\nSur les 673 nombres de la liste le premier et le dernier nombre de la liste sont impairs ; il y a donc 336 nombres pairs. Réponse C\n\nOn rappelle qu'on choisit au hasard un nombre dans cette liste. \n\nOn s'intéresse aux évènements suivants :\n\n• [$\\bullet $]Évènement $A$ : « obtenir un multiple de 4 »\n\n• [$\\bullet $]Évènement $B$ : « obtenir un nombre dont le chiffre des unités est 6 »\nend{itemize}\n\nPour répondre aux questions suivantes on pourra utiliser l'arbre pondéré ci-dessous et on donne\n$p(A \\cap B) = \\frac{34}{673}$.\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 1cm,levelsep=2.5cm]{\\TR{}}\n{\\pstree{\\TR{$A$ }\\taput{\\footnotesize$\\frac{168}{673}$}}\n{\\TR{$B$ }\\taput{\\footnotesize $\\frac{17}{84}$}\n\\TR{$\\overline{B}$}\\tbput{\\footnotesize $\\frac{67}{84}$}\n}\n\\pstree{\\TR{$\\overline{A}$ }\\tbput{\\footnotesize$\\frac{505}{673}$}}\n{\\TR{$B$ }\\taput{\\footnotesize $\\frac{33}{505}$}\n\\TR{$\\overline{B}$}\\tbput{\\footnotesize $\\frac{472}{505}$}\n}\n}\nend{center}\n\n**Question 3 :**\n\nLa probabilité d'obtenir un multiple de 4 ayant 6 comme chiffre des unités est donnée par \n\n$p(A \\cap B) = \\frac{34}{673}$ ! Réponse B\n\n**Question 4 :** $P_B(A)$ est égale à :\n\n$P_B(A) = \\frac{P(B \\cap A)}{P(B)}$.\n\nOr $P(B) = P(A \\cap B) + P\\left(\\overline{A} \\cap B \\right) = \\frac{34}{673} + \\frac{505}{673} \\times\n\\frac{33}{505} = \\frac{34}{673} + \\frac{33}{673} = \\frac{67}{673}$.\n\nDonc $P_B(A) = \\frac{\\frac{34}{673}}{\\frac{67}{673}} = \\frac{34}{67}$. Réponse D\n\n**Question 5:** On choisit, au hasard, successivement, $10$ éléments de cette liste. \n\nUn élément peut être choisi plusieurs fois. La probabilité qu'a"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j2-ex1",
    "title": "Métropole 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j2-ex1-u1",
        "exerciseId": "generic-2023-metropole-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} QCM\n 5 points}\n\nCet exercice est un questionnaire à choix multiples. \n\nPour chaque question, une seule des quatre propositions est exacte. \n\nIndiquer sur la copie le numéro de la question et la lettre de la proposition choisie. \n\nAucune justification n'est demandée.\n\nPour chaque question, une réponse exacte rapporte un point. Une réponse fausse, une réponse multiple ou l'absence de réponse ne rapporte ni n'enlève de point.\n\n**Question 1 :**\n\nSoit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = x\\text{e}^x$.\n\nUne primitive $F$ sur $\\mathbb{R}$ de la fonction $f$ est définie par:\n\n**A.** $F(x) = \\frac{x^2}{2}\\text{e}^x$&**B** $F(x) = (x - 1)\\text{e}^x$\n\n**C.** $F(x) = (x + 1)\\text{e}^x$&**D.** $F(x) = \\frac2 x \\text{e}^{x^2}$.\nend{tabularx}\nend{center}\n\n**Question 2 :**\n\nLa courbe $\\mathcal{C}$ ci-dessous représente une fonction $f$ définie et deux fois dérivable\nsur $]0 ; +\\infty[$. On sait que :\n\n• [$\\bullet $] le maximum de la fonction $f$ est atteint au point d'abscisse 3 ;\n\n• [$\\bullet $] le point P d'abscisse 5 est l'unique point d'inflexion de la courbe $\\mathcal{C}$.\nend{itemize}\n\n\\psset{unit=0.85cm,arrowsize=2pt 4}\n [Figure] \nend{center}\n\nOn a:\n\n**A. ** pour tout $x \\in ]0 ; 5[, f(x)$ et $f'(x)$ sont de même signe;&\n**B. ** pour tout $x \\in ]5 ; +\\infty[ , f(x)$ et $f'(x)$ sont de même signe;\n\n**C. ** pour tout $x \\in ]0 ; 5[, f'(x)$ et $f''(x)$ sont de même signe;&\n**D. ** pour tout $x \\in ]5 ; +\\infty[, f(x)$ et $f''(x)$ sont de même signe.\nend{tabularx}\nend{center}\n\n**Question 3 :**\n\nOn considère la fonction $g$ définie sur $[0 ; +\\infty[$ par $g(t) = \\frac{a}{b + \\text{e}^{-t}}$ où $a$ et $b$ sont deux nombres réels.\n\nOn sait que $g(0) = 2$ et $\\lim_{t \\to + \\infty} g(t) = 3$. \n\nLes valeurs de $a$ et $b$ sont:\n\n**A. ** $a = 2$ et $b = 3$&**B. ** $a = 4$ et $b = \\frac43$\n\n**C. ** $a = 4$ et $b = 1$&**D. **$a = 6$ et $b = 2$\nend{tabularx}\nend{center}\n\n**Question 4 :**\n\nAlice dispose de deux urnes A et B contenant chacune quatre boules indiscernables au toucher.\n\nL'urne A contient deux boules vertes et deux boules rouges.\n\nL'urne B contient trois boules vertes et une boule rouge.\n\nAlice choisit au hasard une urne puis une boule dans cette urne. Elle obtient une boule verte.\n\nLa probabilité qu'elle ait choisi l'urne B est:\n\n\\renewcommand\\arraystretch{2.1}\n\n**A. ** $\\frac38$&**B. ** $\\frac12$\n\n**C. ** $\\frac35$&**D. ** $\\frac58$\nend{tabularx}\nen",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\nPour ce QCM, aucune justification n'est demandée. On en fournit quand même dans ce corrigé.\n\n• **Réponse B.**\n\n$F$ est dérivable sur $\\mathbb{R} $, en tant que produit de fonctions dérivables sur cet intervalle.\n\n$F$ est de la forme $u \\times v$ avec $u(x)=x-1$ et $v(x)=\\mathrm{e}^x$\n\nOn a donc, pour tout réel $x$, $u'(x)=1$ et $v'(x) =\\mathrm{e}^x$\n\n$F= u'\\times v + v'\\times u$ donc, pour tout réel $x$, $F'(x) = \\mathrm{e}^x+ (x-1) \\mathrm{e}^x = x\\mathrm{e}^x=f(x)$ .\n\nDonc $F$ est une primitive de $f$ sur $\\mathbb{R}$.\n\n• **Réponse D.**\n\nPar lecture graphique : $f(x)<0$ sur $]0 ; 1[$ et $f(x)>0$ sur $]1 ; +\\infty[$.\n\nD'après l'énoncé : le maximum de la fonction $f$ est atteint au point d'abscisse 3 donc $f'(x)>0$ sur $]0 ; 3[$ et $f'(x) <0$ sur $]3 ; +\\infty[$.\n\nD'après l'énoncé : le point d'abscisse 5 est le seul point d'inflexion, de plus, par lecture graphique, la fonction est concave puis convexe donc : $f''(x)<0$ sur $]0 ; 5[$ et $f''(x) >0$ sur $]5 ; +\\infty[$.\n\nPour tout $x \\in ]5 ; +\\infty[$, $f(x)$ et $f''(x)$ sont de même signe.\n\n• **Réponse D.**\n\nPour tout réel positif $t$, $g(t)=\\frac{a}{b+\\mathrm{e}^{-t}}$.\n\nD'une part $g(0)=\\frac{a}{b+\\mathrm{e}^0}=\\frac{a}{b+1}=2$ donc $\\frac{a}{b+1}=2 \\iff a=2(b+1)=2b+2$.\n\nD'autre part :\n\n$\\lim\\limits_{t \\to +\\infty}{-t}=-\\infty$ et $\\lim\\limits_{X\\to -\\infty}{\\mathrm{e}^X}=0$, donc, par composition, $\\lim\\limits_{t\\to +\\infty}{ \\mathrm{e}^{-t}}=0$\n\nd'où, par somme, $\\lim\\limits_{t\\to +\\infty} b+ \\mathrm{e}^{-t}=b$\n\net donc, par quotient $\\lim\\limits_{t\\to +\\infty}\\frac{a}{b+\\mathrm{e}^{-t}}=\\frac{a}{b}$\n\nd'où $\\frac{a}{b}=3 \\Leftrightarrow a=3b$\n\nOn a donc $a=2b+2=3b$ d'où $b=2$ et $a=3\\times 2=6$\n\n• **Réponse C.**\n\nSoient:\n \n\n \n• $A$ l'évènement « Alice choisit l'urne A »\n \n• $B$ l'évènement « Alice choisit l'urne B »\n \n• $V$ l'évènement « Elle obtient une boule verte »\n \n• $R$ l'évènement « Elle obtient une boule rouge »\nend{itemize}\n\n La situation peut être représentée à l'aide de l'arbre ci-contre :\n end{minipage} \n\n \n\n [Figure] \n\nOn cherche la probabilité $P_V(B)$.\n\n$P(\\mathrm{V} \\cap B) = P(B) \\times P_ B(V)=\\frac{1}{2}\\times \\frac{3}{4}=\\frac{3}{8}$\n\nLes évènements $A$ et $B$ partitionnant l'univers, la loi des probabilités totales donne :\n\n$P(V)=P(V\\cap A )+p(V \\cap B) =P(A) \\times P_A(V) +\\frac{3}{8}=\\frac{1}{2}\\times \\frac{1}{2}+\\frac{3}{8}=\\frac{1}{4}+\\frac{3}{8}= \\frac{2}{8}+\\frac{3}{8}=\\frac{5}{8}$\n\n$P_V(B)=\\frac{P(V\\cap B)}{P(V)}= \\frac{\\frac{3}{8}}{\\frac{5}{8}}= \\frac{3}{5}$.\n\n• **Réponse B.**\n\nOn cherche l'algorithme qui permet de calculer la somme des 100 premiers termes d"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j2-ex2-v2",
    "title": "Métropole 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j2-ex2-v2-u1",
        "exerciseId": "generic-2023-metropole-j2-ex2-v2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 6 points}\n\nOn considère la fonction $f$ définie sur $]-1,5 ; +\\infty[$ par \n\\[f(x) = \\ln (2x + 3) - 1.\\]\n\nLe but de cet exercice est d'étudier la convergence de la suite $\\left(u_n\\right)$ définie par :\n\n$u_0 = 0$ et $u_{n+1} = f\\left(u_n\\right)$ pour tout entier naturel $n$.end{center}\n\n**Partie A : Étude d'une fonction auxiliaire**\n\nOn considère la fonction $g$ définie sur $]-1,5 ; +\\infty[$ par $g(x) = f(x) - x$.\n\n• Déterminer la limite de la fonction $g$ en $-1,5$.\n\nOn admet que la limite de la fonction $g$ en $+ \\infty$ est $-\\infty$.\n\n• Étudier les variations de la fonction $g$ sur $]-1,5 ; +\\infty[$.\n\n• \n \n\n \n• Démontrer que, dans l'intervalle $]-0,5 ; +\\infty[$, l'équation $g(x) = 0$ admet une unique solution $\\alpha$.\n \n• Déterminer un encadrement de $\\alpha$ d'amplitude $10^{-2}$.\n end{enumerate} \nend{enumerate}\n\n**Partie B : Étude de la suite** \\boldmath $\\left(u_n\\right)$\\unboldmath\n\nOn admet que la fonction $f$ est strictement croissante sur $]-1,5 ; +\\infty[$.\n\n• Soit $x$ un nombre réel. Montrer que si $x \\in [-1 ; \\alpha]$ alors $f(x) \\in [-1 ; \\alpha]$.\n\n• \n \n\n \n• Démontrer par récurrence que pour tout entier naturel $n$ :\n \\[ -1 \\leqslant u_n \\leqslant u_{n+1} \\leqslant \\alpha.\\]\n \n• En déduire que la suite $\\left(u_n\\right)$ converge.\n end{enumerate} \nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_comparaison_gendarmes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 6 points}\n\n**Partie A**\n\nOn considère la fonction $g$ définie sur $ ]- 1,5 ; +\\infty[ $ par $g(x)=f(x)-x=\\ln(2x+3)-1-x$.\n\n• $\\lim\\limits_{x\\to-1,5^+}{2x+3}=0^+$ ( $x> - 1,5$ donc $2x+3>0$)\n\nor $\\lim\\limits_{X\\to 0}\\ln (X) =-\\infty$ donc, par composition, $\\lim\\limits_{x\\to - 1,5}\\ln(2x+3)= -\\infty$.\n\nDe plus, $\\lim\\limits_{x\\to -1,5}-1-x= 0,5$ donc, par somme, $\\lim\\limits_{x\\to -1,5}g(x)=-\\infty$.\n\n• $g$ est dérivable sur $]-1,5 ; +\\infty[$ comme composée de fonctions dérivables sur cet intervalle.\n\n$g$ est de la forme $\\ln(u)+v$ avec $u(x)=2x-3$ et $v(x)=-1-x$ . On a donc $u'(x)=2$ et $v'(x)=-1$.\n\n$g'=\\frac{u'}{u}+v'$ donc, pour tout réel $x \\in ]-1,5 ; +\\infty[$, $g'(x) =\\frac{2}{2x+3}-1=\\frac{2-2x-3}{2x+3}=\\frac{-2x-1}{2x+3}$.\n\nSur l'intervalle $]-1,5 ; +\\infty[ $, $2x+3$ est strictement positif donc le signe de $g'(x)$ est le signe de $-2x-1$ : $g'(x)$ est donc strictement positif sur l'intervalle $ ]-1,5 ; -0,5[$ et strictement négatif sur l'intervalle $ ]-0,5 ; +\\infty[$.\n\n$g$ est donc strictement croissante sur l'intervalle $ ]- 1,5 ; -0,5[ $ et strictement décroissante sur l'intervalle $ ]-0,5 ; +\\infty[$.\n\n• \n \n\n \n• Sur l'intervalle $]-0,5 ; +\\infty[ $, la fonction $g$ est une fonction continue (car dérivable) et strictement décroissante. D'où le tableau de variations :\n \n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n$g(-0,5) =\\ln(2\\times (-0,5)+3)- 1 + 0,5 = \\ln(2) - 0,5 \\approx 0,19$ et $\\lim\\limits_{x\\to +\\infty}g(x)=- \\infty$ (admis), donc 0 est une valeur intermédiaire entre $g(-0,5)$ et $\\lim\\limits_{x\\to +\\infty}g(x)$.\n \nEn vertu du corollaire au théorème des valeurs intermédiaires appliqué aux fonctions strictement monotones, l'équation $g(x)=0$ admet une unique solution sur l'intervalle $]-0,5 ; +\\infty[$.\n \n• La calculatrice donne :\n \n$\\bullet $$g(0,2) \\approx 0,24$ et $g(0,3) \\approx - 0,02$ donc $0,2 < \\alpha < 0,3$ ;\n \n$\\bullet $$g(0,25) \\approx 0,003$ et $g(0,26) \\approx - 0,002$ donc $0,25\\leqslant\\alpha \\leqslant 0,26$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\n• $f$ est croissante sur l'intervalle $ ]-1,5 ; +\\infty[ $ et donc en particulier sur l'intervalle $[-1 ; \\alpha]$ .\n\nDonc $-1 \\leqslant x \\leqslant \\alpha \\Longrightarrow f(-1) \\leqslant f(x) \\leqslant f(\\alpha)$.\n\nOr $g(\\alpha ) = 0 = f(\\alpha) -\\alpha$ donc $ f(\\alpha)=\\alpha$ et $f(-1) = \\ln(2\\times(-1)+3)-1= \\ln(1) - 1 =- 1$\n\ndonc $- 1 \\leqslant f(x) \\leqslant\\alpha $, c'est à dire $f(x) \\in [-1 ; \\alpha]$.\n\n• \n \n\n \n• \nemph{Initialisation :} à l'indice $n=0$ :\n \nOn a $u_0=0$ et $u_1=f(u_0)=f(0)=\\ln(3)-1\\approx 0,099$ donc $-1 \\leqslant u_0 \\leqslant u_1 \\leqslant\\al"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j2-ex3",
    "title": "Métropole 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j2-ex3-u1",
        "exerciseId": "generic-2023-metropole-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 6 points}\n\nLa figure ci-dessous correspond à la maquette d'un projet architectural.\n\nIl s'agit d'une maison de forme cubique (ABCDEFGH) accolée à un garage de forme cubique (BIJKLMNO) où L est le milieu du segment [BF] et K est le milieu du segment [BC].\n\nLe garage est surmonté d'un toit de forme pyramidale (LMNOP) de base carrée LMNO et de sommet P positionné sur la façade de la maison.\n\n\\psset{unit=1cm,arrowsize=2pt 4}\n [Figure] \nend{center}\n\nOn munit l'espace du repère orthonormé $\\left(\\text{A} ; \\vec{\\imath}, \\vec{\\jmath}, \\vec{k}\\right)$, avec $\\vec{\\imath} = \\frac12\\vec{\\text{AB}}, \\vec{\\jmath} = \\frac12\\vec{\\text{AD}}$ et $\\vec{k} = \\frac12\\vec{\\text{AE}}$.\n\n• \n \n\n \n• Par lecture graphique, donner les coordonnées des points H, M et N.\n \n• Déterminer une représentation paramétrique de la droite (HM).\n end{enumerate}\n\n• L'architecte place le point P à l'intersection de la droite (HM) et du plan (BCF).\n\nMontrer que les coordonnées de P sont $\\left(2 ; \\frac23 ; \\frac43\\right)$.\n\n• \n \n\n \n• Calculer le produit scalaire $\\vec{\\text{PM}} \\cdot \\vec{\\text{PN}}$.\n \n• Calculer la distance PM.\n \nOn admet que la distance PN est égale à $\\frac{\\sqrt{11}}{3}$.\n \n• Pour satisfaire à des contraintes techniques, le toit ne peut être construit que si l'angle $\\widehat{\\text{MPN}}$ ne dépasse pas $55^\\circ$.\n \nLe toit pourra-t-il être construit ?\n end{enumerate}\n\n• Justifier que les droites (HM) et (EN) sont sécantes.\n\nQuel est leur point d'intersection ?\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 6 points}\n\n• \n \n\n \n• Dans le repère $\\big(\\mathrm{A} ; \\vec{i},\\vec{j},\\vec{k}\\big)$, on a les points suivants :\n\nH$(0 ; 2 ; 2)$, M$ (3 ; 0 ; 1) $ et N$(3 ; 1 ; 1)$. \n\n• On a $\\vec{\\mathrm{HM}}\\begin{pmatrix} x_\\mathrm{M}-x_\\mathrm{H}\ny_\\mathrm{M}-y_\\mathrm{H}\nz_\\mathrm{M}-z_\\mathrm{H} end{pmatrix} = \\begin{pmatrix} 3\n-2\n-1end{pmatrix}$\n\nLa droite (HM) est dirigée par $\\vec{\\mathrm{HM}}$ et elle passe par H, elle admet donc comme représentation paramétrique : $ \\left\\{\n x=x_\\mathrm{H} + tx_{\\vec{\\mathrm{HM}}}\ny=y_\\mathrm{H} + ty_{\\vec{\\mathrm{HM}}}\nz=z_\\mathrm{H} + tz_{\\vec{\\mathrm{HM}}} end{array}\\right. t \\in \\mathbb{R} $, soit ici : $ \\left\\{\n x=3t\ny=2 -2 t\nz=2-t end{array}\\right. t \\in \\mathbb{R} $\n end{enumerate}\n\n• Dans le repère $\\big(\\mathrm{A} ; \\vec{i},\\vec{j},\\vec{k}\\big)$, on a les coordonnées suivantes :\n\n B$(2 ; 0 ; 0)$ \n C$ (2 ; 2 ; 0) $ \n F$(2 ; 0 ; 2)$ \n\nLe plan (BCF) est parallèle au plan $yOz$, son équation est donc de la forme $x=c$ , $c\\in\\mathbb{R}$.\n\nIci on a donc $x=2$\n\nCherchons le paramètre $t$ tel qu'un point $M_t$ de paramètre $t$ dans la représentation de (HM) soit un point de (BCF) :\n\n $\\aligned M_t \\in (\\mathrm{BCF}) &\\iff x_{M_t} = 2\n\n &\\iff 3t=2\n\n &\\iff t = \\frac{2}{3}\n endaligned$\n\n P est donc $M_{\\frac{2}{3}}$ sur la droite (HM), il a donc comme coordonnées :\n\n$x_P=2$, $y_P=2-2\\times \\frac{2}{3}=\\frac{6}{3}-\\frac{4}{3}=\\frac{2}{3}$ et $z_P=2-\\frac{2}{3}=\\frac{6}{3}-\\frac{2}{3}=\\frac{4}{3}$ .\n\nCela confirme P$\\left(2 ; \\frac{2}{3} ; \\frac{4}{3}\\right) $\n\n• \n \n\n \n• $\\vec{\\mathrm{PM}}\\begin{pmatrix} x_\\mathrm{M}-x_\\mathrm{P}\ny_\\mathrm{M}-y_\\mathrm{P}\nz_\\mathrm{M}-z_\\mathrm{P} end{pmatrix} = \\begin{pmatrix} 3-2\n0-\\frac{2}{3}\n1-\\frac{4}{3}end{pmatrix}= \\begin{pmatrix} 1\n-\\frac{2}{3}\n-\\frac{1}{3}end{pmatrix}$ et de même : $\\vec{\\mathrm{PN}} \\begin{pmatrix} 1\n\\frac{1}{3}\n-\\frac{1}{3}end{pmatrix}$ .\n\nComme le repère est orthonormé, on peut calculer le produit scalaire à l'aide des coordonnées :\n\n$ \\vec{\\mathrm{PM}}\\cdot \\vec{\\mathrm{PN}} = 1\\times 1 -\\frac{2}{3} \\times \\frac{1}{3} -\\frac{1}{3} \\times \\left(-\\frac{1}{3}\\right) = 1 -\\frac{2}{9}+\\frac{1}{9} = \\frac{8}{9}$\n\n \n• $\\mathrm{PM}=\\sqrt{1^2+{\\left(-\\frac{2}{3} \\right)}^2 +{\\left(-\\frac{1}{3} \\right)}^2} =\\sqrt{1+\\frac{4}{9}+\\frac{1}{9}}=\\sqrt{\\frac{14}{9}}=\\frac{\\sqrt{14}}{3}$\n\n \n• On sait que $\\vec{\\mathrm{PM}}\\cdot \\vec{\\mathrm{PN}}=PM \\times PN \\times \\cos\\left( \\widehat{MPN}\\right)$.\n\nOn a donc $\\frac{8}{9}=\\frac{\\sqrt{14}}{3}\\times \\frac{\\sqrt{11}}{3}\\times \\cos \\left( \\widehat{MPN} \\right)$.\n\nd'où $\\cos \\left( \\widehat{MPN} \\right) = \\frac{8}{\\sqrt{11}\\sqrt{14}}$"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-metropole-j2-ex4",
    "title": "Métropole 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Métropole",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Métropole, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Métropole).",
    "units": [
      {
        "id": "generic-2023-metropole-j2-ex4-u1",
        "exerciseId": "generic-2023-metropole-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 3 points}\n\nUne société de production s'interroge sur l'opportunité de programmer un jeu télévisé. \n\nCe jeu réunit quatre candidats et se déroule en deux phases :\n\n$\\bullet $La première phase est une phase de qualification. \n\nCette phase ne dépend que du hasard. Pour chaque candidat, la probabilité de se qualifier est $0,6$.\n\n$\\bullet $La deuxième phase est une compétition entre les candidats qualifiés. \n\nElle n'a lieu que si deux candidats au moins sont qualifiés. \n\nSa durée dépend du nombre de candidats qualifiés comme l'indique le tableau ci-dessous (lorsqu'il n'y a pas de deuxième phase, on considère que sa durée est nulle).\n\n|*{5}{>{\\centering \\arraybackslash}X|}} \n\\small Nombre de candidats qualifiés pour la deuxième phase&0&1&2&3&4\n \n\\small Durée de la deuxième phase en minutes&0 &0 &5 &9 &11\n \nend{tabularx}\nend{center}\n\nPour que la société décide de retenir ce jeu, il faut que les deux conditions suivantes soient vérifiées :\n\nCondition n°1 : La deuxième phase doit avoir lieu dans au moins 80 \\% des cas.\n\nCondition n°2 : La durée moyenne de la deuxième phase ne doit pas excéder $6$ minutes.\n\n**Le jeu peut-il être retenu ?**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 3 points}\n\nVérifions d'abord la condition 1 portant sur la première phase.\n\nNous avons :\n\n• une expérience à deux issues (le candidat est qualifié), le succès est « être qualifié », a une probabilité $p = 0,6$ ;\n\n• cette expérience est répétée quatre fois (quatre candidats) de façon identique et indépendante, donc $n=4$ répétitions;\n\n• dans ce schéma de Bernoulli de paramètres $n=4$ et $p=0,6$, on note $X$ la variable aléatoire qui compte le nombre de succès.\nend{itemize}\n\nAvec ces éléments, on peut dire que $X$ suit la loi binomiale $ \\mathcal{B}\\left(4 ; 0,6\\right)$.\n\nLa condition 1 « la deuxième phase doit avoir lieu dans 80\\% des cas » correspond à l'évènement « au moins deux candidats sont sélectionnés » a une probabilité supérieure ou égale à 0,8 (c'est à dire correspond à $P(X \\geqslant 2)\\geqslant 0,8$.\n\nAvec la calculatrice : $ P(X \\geqslant 2) \\approx 0,821$.\n\nOn a donc bien : $P(X \\geqslant 2)\\geqslant 0,8$, la condition 1 est donc vérifiée.\n\n \n\nPour la condition 2 :\n\nSoit $T$ la variable aléatoire donnant la durée de la deuxième phase.\n\nLes valeurs prises par $T$ sont : 0, 5, 9 et 11.\n\nLa deuxième phase dure 11 minutes lorsque quatre candidats sont sélectionnés donc\n\n $P(T=11)=P(X=4)= \\binom{4}{4}\\times 0,6^4\\times 0,4^{0}=0,6^4= 0,1296$.\n\nDe même :\n\n$P(T=9)=P(X=3)= \\binom{4}{3}\\times 0,6^3\\times 0,4^1= 0,3456$.\n\n$P(T=5)=P(X=2)= \\binom{4}{2}\\times 0,6^2\\times 0,4^2= 0,3456$.\n\n$P(T=0)=P(X=0)+P(X=1)= \\binom{4}{0}\\times 0,6^0\\times 0,4^4+ \\binom{4}{1}\\times 0,6^1\\times 0,4^3= 0,0256 + 0,1536 = 0,1792$\n\nOn peut résumer les résultats dans le tableau de la loi de probabilité de la loi $T$ : \n\n \n$t_i$ & 0 & 5 & 9 & 11\n \n$P(T=t_i)$ & 0,1792 & 0,3456 & 0,3456 & 0,1296\n \nend{tabular}\nend{center}\n\nLa durée moyenne du jeu correspond à l'espérance de la variable aléatoire $T$.\n\n$E(T)= 0 \\times P(T=0) + 5 \\times P(T=5) + 9 \\times P(T=9) + 11 \\times P(T=11)$\n\n$E(T) = 0 + 5\\times 0,3456+ 9 \\times 0,3456 + 11 \\times 0,1296= 6,264$\n\nLa durée moyenne du jeu est donc supérieur à 6 minutes, la deuxième condition n'est pas vérifiée, le jeu ne peut donc pas être retenu."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-nouvelle-caledonie-j2-ex1",
    "title": "Nouvelle-Calédonie 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2023-nouvelle-caledonie-j2-ex1-u1",
        "exerciseId": "generic-2023-nouvelle-caledonie-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} 5 points\n}\n\nOn considère le cube ABCDEFGH d'arête 1 représenté ci-contre.\n\nOn note K le milieu du segment [HG].\n\nOn se place dans le repère orthonormé $\\left(\\text{A} ; \\vec{\\text{AD}}, \\vec{\\text{AB}}, \\vec{\\text{AE}}\\right)$.\n\n• Justifier que les points C, F et K définissent un plan.\n\n• \n \n\n \n• Donner, sans justifier, les longueurs KG, GF et GC.\n \n• Calculer l'aire du triangle FGC.\n \n• Calculer le volume du tétraèdre FGCK.\n end{enumerate}\nend{enumerate} \nend{minipage}\n\n\\psset{unit=0.75cm,arrowsize=2pt 3}\n [Figure] \nend{minipage}\n\n \nOn rappelle que le volume $V$ d'un tétraèdre est donné par:\n\\[V = \\frac13\\mathcal{B} \\times h,\\]\noù $\\mathcal{B}$ est l'aire d'une base et $h$ la hauteur correspondante.\n\n• \n \n\n \n• On note $\\vec{n}$ le vecteur de coordonnées $\\begin{pmatrix}1\n2\n1end{pmatrix}$.\n \nDémontrer que $\\vec{n}$ est normal au plan (CFK).\n \n• En déduire qu'une équation cartésienne du plan (CFK) est:\n\\[x + 2y + z - 3 = 0.\\]\n end{enumerate}\n\n• On note $\\Delta$ la droite passant par le point G et orthogonale au plan (CFK). \n\nDémontrer qu'une représentation paramétrique de la droite $\\Delta$ est:\n\\[\\left\\{\n\nx&=&1 + t\n\ny&=&1 + 2t\n\nz&=&1 + t\nend{array}\\right. (t \\in \\mathbb{R}))\\]\n\n• Soit L le point d'intersection entre la droite $\\Delta$ et le plan (CFK).\n \n\n \n• Déterminer les coordonnées du point L.\n \n• En déduire que LG $= \\frac{\\sqrt 6}{6}$.\n end{enumerate}\n\n• En utilisant la question 2., déterminer la valeur exacte de l'aire du triangle CFK.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points\n}\n\nOn considère le cube ABCDEFGH d'arête 1 représenté ci-contre.\n\nOn note K le milieu du segment [HG].\n\nOn se place dans le repère orthonormé $\\left(\\text{A} ; \\vec{\\text{AD}}, \\vec{\\text{AB}}, \\vec{\\text{AE}}\\right)$.\n\nend{minipage}\n\n\\scalebox{0.8}{\n\\psset{unit=0.75cm,arrowsize=2pt 3}\n [Figure] \n}\nend{minipage}\n\n• Les points C, F et K définissent un plan si et seulement si ils ne sont pas alignés. \n\n• $\\vec{AC}=\\vec{AD}+\\vec{AB}$ donc le point C a pour coordonnées\n$\\begin{pmatrix}\n1 \n 1 \n 0\nend{pmatrix}$.\n\n• $\\vec{AF}=\\vec{AB}+\\vec{AE}$ donc le point F a pour coordonnées\n$\\begin{pmatrix}\n0 \n 1 \n 1 \nend{pmatrix}$.\n\n• $\\vec{AH}=\\vec{AD}+\\vec{AE}$ donc le point H a pour coordonnées\n$\\begin{pmatrix}\n1 \n 0 \n 1 \nend{pmatrix}$.\n\n$\\vec{AG}=\\vec{AD}+\\vec{AB}+\\vec{AE}$ donc le point G a pour coordonnées\n$\\begin{pmatrix}\n1 \n 1 \n 1 \nend{pmatrix}$.\n\nK est le milieu de [HG] donc il a pour coordonnées\n$\\begin{pmatrix}\n\\frac{x_{\\text H}+x_{\\text G}}{2} \n[4pt] \\frac{y_{\\text H}+y_{\\text G}}{2} \n[4pt] \\frac{z_{\\text H}+z_{\\text G}}{2} \nend{pmatrix}\n=\\begin{pmatrix}\n\\frac{1+1}{2} \n[4pt] \\frac{0+1}{2} \n[4pt] \\frac{1+1}{2} \nend{pmatrix}\n=\\begin{pmatrix}\n1 \n[4pt] \\frac{1}{2} \n[4pt] 1 \nend{pmatrix}$.\nend{list}\n\n$\\vec{CF}$ et $\\vec{CK}$ ont pour coordonnées respectives\n$\\begin{pmatrix}\nx_{\\text F}-x_{\\text C} \n y_{\\text F}-y_{\\text C} \n z_{\\text F}-z_{\\text C} \nend{pmatrix}\n=\n\\begin{pmatrix}\n-1 \n 0 \n 1\nend{pmatrix}$\net\n$\\begin{pmatrix}\nx_{\\text K}-x_{\\text C} \n y_{\\text K}-y_{\\text C} \n z_{\\text K}-z_{\\text C} \nend{pmatrix}\n=\n\\begin{pmatrix}\n0 \n -\\frac{1}{2} \n 1\nend{pmatrix}$.\n\nDonc les vecteurs $\\vec{CF}$ et $\\vec{CK}$ ne sont pas colinéaires donc les points C, F et K ne sont pas alignés, et donc ces trois points définissent un plan.\n\n• \n \n\n \n• $\\text{KG}=\\frac{1}{2}$, $\\text{GF}=1$ et $\\text{GC}=1$.\n \n• Le triangle FGC est rectangle en G donc son aire vaut en unités d'aire:\n\n $\\mathcal{A}=\\frac{\\text{GF}\\times\\text{GC}}{2}=\\frac{1}{2}$.\n \n• Le tétraèdre FGCK a pour base le triangle FGC et pour hauteur KG donc son volume vaut, en unité de volume: \n $\\frac{1}{3}\\times \\mathcal{A}\\times \\text{KG}=\\frac{1}{3}\\times \\frac{1}{2}\\times\\frac{1}{2}=\\frac{1}{12}$.\n end{enumerate}\n\n• \n \n\n \n• On note $\\vec{n}$ le vecteur de coordonnées $\\begin{pmatrix}1\n2\n1end{pmatrix}$.\n \n\n• $\\vec{n}\\cdot\\vec{CF}=1\\times (-1) + 2\\times 0 + 1\\times 1 = 0$ donc $\\vec{n}\\perp\\vec{CF}$.\n\n• $\\vec{n}\\cdot\\vec{CK}=1\\times 0 + 2\\times (-\\frac{1}{2}) + 1\\times 1 = 0$ donc $\\vec{n}\\perp\\vec{CK}$.\nend{list}\n\nLe vecteur $\\vec{n}$ est donc orthogonal à deux vecteurs directeurs du plan (CFK) donc c'est un"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-nouvelle-caledonie-j2-ex2",
    "title": "Nouvelle-Calédonie 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2023-nouvelle-caledonie-j2-ex2-u1",
        "exerciseId": "generic-2023-nouvelle-caledonie-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} 5 points\n}\n\nOn considère la fonction $f$ définie sur $[0 ; +\\infty[$ par:\n\\[f(x) = xe^{-x}.\\]\nOn note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé du plan.\n\nOn admet que $f$ est deux fois dérivable sur $[0 ; +\\infty[$.\n\nOn note $f'$ sa dérivée et $f''$ sa dérivée seconde.\n\n• En remarquant que pour tout $x$ dans $[0 ; +\\infty[$, on a \n\\[f(x) = \\frac{x}{e^x}.\\]\ndémontrer que la courbe $\\mathcal{C}_f$ possède une asymptote en $+ \\infty$ dont on donnera une équation.\n\n• Démontrer que pour tout réel $x$ appartenant à $[0 ; +\\infty[$ : \n\\[f'(x) = (1 - x)e^{-x}.\\]\n\n• Dresser le tableau de variations de $f$ sur $[0 ; +\\infty[$ , sur lequel on fera figurer les valeurs aux bornes ainsi que la valeur exacte de l'extremum.\n\n• Déterminer, sur l'intervalle $[0 ; +\\infty[$, le nombre de solutions de l'équation \n\\[f(x) = \\frac{367}{1000}.\\]\n\n• On admet que pour tout $x$ appartenant à $[0 ; +\\infty[$ : \n\\[f''(x) = e^{-x}(x - 2).\\]\n\nÉtudier la convexité de la fonction $f$ sur l'intervalle $[0 ; +\\infty[$.\n\n• Soit $a$ un réel appartenant à $[0 ; +\\infty[$ et A le\npoint de la courbe $\\mathcal{C}_f$ d'abscisse $a$.\n\nOn note $T_a$ la tangente à $\\mathcal{C}_f$ en A.\n\nOn note H$_a$ le point d'intersection de la droite $T_a$ et de l'axe des ordonnées.\n\nOn note $g(a)$ l'ordonnée de H$_a$.\n\nLa situation est représentée sur la figure ci-contre.\nend{minipage}\n\n\\psset{xunit=1cm,yunit=8cm,arrowsize=2pt 3}\n [Figure] \nend{minipage}\n\n \n\n \n• Démontrer qu'une équation réduite de la tangente $T_a$ est:\n\\[y = \\left[(1- a)e^{-a}\\right]x + a^2e^{-a}.\\]\n \n• En déduire l'expression de $g(a)$.\n \n• Démontrer que $g(a)$ est maximum lorsque A est un point d'inflexion de la courbe $\\mathcal{C}_f$.\n \nemph{Les traces de recherche, même incomplètes ou infructueuses, seront valorisées}.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points\n}\n\nOn considère la fonction $f$ définie sur $[0 ; +\\infty[$ par: $f(x) = xe^{-x}$.\n\n• \n\n$f(x)=x e^{-x}=\\frac{x}{e^{x}}$.\nOr $\\lim_{x\\to +\\infty} \\frac{e^{x}}{x}=+\\infty$; \ndonc $\\lim_{x\\to +\\infty} \\frac{x}{e^{x}} =0$ et donc $\\lim_{x\\to +\\infty} f(x)=0$.\n\nOn en déduit que la courbe $\\mathcal{C}_f$ possède une asymptote en $+ \\infty$ d'équation $y=0$; c'est l'axe des abscisses.\n\n• Pour tout réel $x$ appartenant à $[0 ; +\\infty[$:\n$f'(x)=1\\times e^{-x}+x\\times (-1)e^{-x}=(1-x)e^{-x}$.\n\n• \n\nPour tout réel $x$, $e^{-x}>0$ donc $f'(x)$ est du signe de $(1-x)$ sur $[0 ; +\\infty[$.\n\nOn étudie le signe de $f'(x)$ sur $[0 ; +\\infty[$.\n\n{\\renewcommand{\\arraystretch}{1.5}\n\\defesp{\\hspace*{3cm}}\n$\n |} \n \nx & 0 & esp & 1 & esp & +\\infty \n\n \n1-x & & \\pmb{+} & \\vline\\hspace{-2.7pt}{0} & \\pmb{-} & \n\n \ne^{-x} & & \\pmb{+} & \\vline\\hspace{-2.7pt}{\\phantom 0} & \\pmb{+} & \n\n \nf'(x) & & \\pmb{+} & \\vline\\hspace{-2.7pt}{0} & \\pmb{-} & \n\n \nend{array}$\n}\nend{center}\n\n$f(0)=0$; $f(1)=e^{-1}$ et $\\lim_{x\\to +\\infty} f(x)=0$.\n\nOn dresse le tableau de variations de $f$ sur $[0 ; +\\infty[$:\n\n{\\renewcommand{\\arraystretch}{1.3}\n\\psset{nodesep=3pt,arrowsize=2pt 3}\n\\defesp{\\hspace*{2.5cm}}\n\\def\\hauteur{0pt}\n$\n|}\n \nx & 0 & esp & 1 & esp & +\\infty \n \n \nf'(x) & & \\pmb{+} & \\vline\\hspace{-2.7pt}0 & \\pmb{-} & \n \n \n & & & \\mathbb{R}node{max}{e^{-1}} & & \n \nf(x) & & & & & \\rule{0pt}{\\hauteur} \n \n & \\mathbb{R}node{min1}{0} & & & & \\mathbb{R}node{min2}{0} \\rule{0pt}{\\hauteur} \n \\ncline{->}{min1}{max} \n \\ncline{->}{max}{min2} \n \n \n \nend{array} $\n}\nend{center} \n\n• \n$e^{-1}\\approx 0,369>\\frac{367}{1000}$\n\n• Sur l'intervalle $[0 ; 1]$, la fonction $f$ est continue et strictement croissante; elle va de $0$ à $e^{-1}>0,367$. Donc d'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x)=0,367$ admet une solution unique sur cet intervalle.\n\n• Sur l'intervalle $[1 ; +\\infty[$, la fonction $f$ est continue et strictement décroissante; elle va de $e^{-1}>0,367$ à $0$. Donc d'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x)=0,367$ admet une solution unique sur cet intervalle.\nend{list}\n\nL'équation $f(x) = \\frac{367}{1000}$ admet donc deux solutions sur l'intervalle $[0 ; +\\infty[$.\n\n• On admet que pour tout $x$ appartenant à $[0 ; +\\infty[$ : \n$f''(x) = e^{-x}(x - 2)$.\n\nPour étudier la convexité de la fonction $f$ sur l'intervalle $[0 ; +\\infty[$, on étudie le signe de $f''(x)$.\n\n{\\renewcommand{\\arraystretch}{1.5}\n\\defesp{\\hspace*{3cm}}\n$\n |} \n \nx & 0 & esp & 2 & esp & +\\infty \n\n \nx-2 & & \\pmb{-} & \\vline\\hspace{-2.7pt}{0} & \\pmb{+} & \n\n \ne^{-x} &"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-nouvelle-caledonie-j2-ex3",
    "title": "Nouvelle-Calédonie 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2023-nouvelle-caledonie-j2-ex3-u1",
        "exerciseId": "generic-2023-nouvelle-caledonie-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} 5 points\n}\n\nOn considère la suite $\\left(u_n\\right)$ telle que $u_0 = 0$ et pour tout entier naturel $n$ : \n\\[u_{n+1} = \\frac{-u_n - 4}{u_n + 3}.\\]\n\nOn admet que $u_n$ est défini pour tout entier naturel $n$.\n\n• Calculer les valeurs exactes de $u_1$ et $u_2$.\n\n• On considère la fonction \\texttt{terme} ci-dessous écrite de manière incomplète en langage Python :\n\n \n\\texttt{def terme (n) :}\n\n\\hspace{0.75cm}\\texttt{u = \\ldots}\n\n\\hspace{0.75cm}\\texttt{for i in range(n):}\n\n\\hspace{1.25cm}\\texttt{u = \\ldots}\n\n\\hspace{0.75cm}\\texttt{return(u)}\n \nend{tabular}\n \n\n}\nOn rappelle qu'en langage Python, « \\texttt{i in range (n)} » signifie\nque $i$ varie de $0$ à $n - 1$.\nend{tabular}\nend{center}\n\nRecopier et compléter le cadre ci-dessus de sorte que, pour tout entier naturel $n$, l'instruction \\texttt{terme (n)} renvoie la valeur de $u_n$.\n\n• Soit la fonction $f$ définie sur $]- 3 ; +\\infty[$ par:\n\\[f(x) = \\frac{- x - 4}{x+ 3}.\\]\n\nAinsi, pour tout entier naturel $n$, on a $u_{n+1} = f\\left(u_n\\right)$.\n\nDémontrer que la fonction $f$ est strictement croissante sur $]- 3 ; +\\infty[$.\n\n• Démontrer par récurrence que pour tout entier naturel $n$ :\n\\[- 2 < u_{n+1} \\leqslant u_n.\\]\n\n• En déduire que la suite $\\left(u_n\\right)$ est convergente.\n\n• Soit la suite $\\left(v_n\\right)$ définie pour tout entier naturel $n$ par:\n\\[v_n = \\frac{1}{u_n + 2}.\\]\n\n \n\n \n• Donner $v_0$.\n \n• Démontrer que la suite $\\left(v_n\\right)$ est arithmétique de raison 1.\n \n• En déduire que pour tout entier naturel $n \\geqslant 1 :$\n\\[u_n = \\frac{1}{n + 0,5} - 2.\\]\n \n• Déterminer la limite de la suite $\\left(u_n\\right)$.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points\n}\n\nOn considère la suite $\\left(u_n\\right)$ telle que $u_0 = 0$ et pour tout entier naturel $n$ : \n$u_{n+1} = \\frac{-u_n - 4}{u_n + 3}$.\n\nOn admet que $u_n$ est défini pour tout entier naturel $n$.\n\n• \n$u_1=\\frac{-u_0-4}{u_0+3} = \\frac{0-4}{0+3}=-\\frac{4}{3}$\n\n$u_2=\\frac{-u_1-4}{u_1+3} =\\frac{-\\left (-\\frac{4}{3}\\right )-4}{-\\frac{4}{3}+3} \n= \\frac{\\frac{4}{3} - \\frac{12}{3}}{-\\frac{4}{3}+\\frac{9}{3}}\n= \\frac{-\\frac{8}{3}}{\\frac{5}{3}}\n= -\\frac{8}{5}$\n\n• On considère la fonction \\texttt{terme} ci-dessous écrite de manière incomplète en langage Python; on la complète de sorte que, pour tout entier naturel $n$, l'instruction \\texttt{terme (n)} renvoie la valeur de $u_n$.\n\n \n\\texttt{def terme (n) :}\n\n\\hspace{0.75cm}\\texttt{u = \\blue 0}\n\n\\hspace{0.75cm}\\texttt{for i in range(n):}\n\n\\hspace{1.25cm}\\texttt{u = \\blue (-u - 4) / (u + 3)}\n\n\\hspace{0.75cm}\\texttt{return(u)}\n \nend{tabular}\nend{center}\n\n• Soit la fonction $f$ définie sur $]- 3 ; +\\infty[$ par: $f(x) = \\frac{- x - 4}{x+ 3}$.\n\n$f$ est une fonction rationnelle donc elle est dérivable sur son ensemble de définition donc sur $]- 3 ; +\\infty[$.\n\nSur $]- 3 ; +\\infty[$, on a:\n$f'(x)=\\frac{-1(x+3)-(-x-4)\\times 1}{(x+3)^2}\n= \\frac{-x-3+x+4}{(x+3)^2}\n=\\frac{1}{(x+3)^2}>0$;\ndonc la fonction $f$ est strictement croissante sur $]- 3 ; +\\infty[$.\n\n• Soit $\\mathcal{P}_n$ la propriété: $- 2 < u_{n+1} \\leqslant u_n$.\n\n• **Initialisation**\n\nPour $n=0$, on a: $u_n=u_0=0$ et $u_{n+1}=u_1=-\\frac{4}{3}$; donc on a;\n$-2 < u_1 \\leqslant u_0$.\n\nLa propriété est vraie au rang $0$.\n\n• **Hérédité**\n\nOn suppose la propriété vraie au rang $n\\geqslant 0$, c'est-à-dire: $-2 < u_{n+1} \\leqslant u_{n}$; c'est l'hypothèse de récurrence.\n\nComme $-3<-2$ et que $-2 < u_{n+1} \\leqslant u_{n}$, on se place ans l'intervalle $]- 3 ; +\\infty[$. Sur cet intervalle, la fonction $f$ est strictement croissante donc:\n\n$-2 < u_{n+1} \\leqslant u_{n} \\implies f(-2) < f(u_{n+1}) \\leqslant f(u_{n})$\n\n$f(-2)= \\frac{-(-2)-4}{-2+3}=-2$; $f(u_{n+1})=u_{n+2}$ et $f(u_{n})=u_{n+1}$\n\nDonc $f(-2) < f(u_{n+1}) \\leqslant f(u_{n})$ équivaut à $-2 < u_{n+2} \\leqslant u_{n+1}$.\n\nOn a donc démontré que la propriété était vraie au rang $n+1$.\n\n• **Conclusion**\n\nLa propriété est vraie au rang 0, et elle est héréditaire pour $n\\geqslant 0$. D'après le principe de récurrence, on peut dire qu'elle est vraie pour tout entier naturel $n$.\n\nend{list}\n\nPour tout entier naturel $n$, on a donc: $- 2 < u_{n+1} \\leqslant u_n$.\n\n• \n\n• pour tout $n$, $u_{n+1} \\leqslant u_n$ donc la suite $(u_n)$ est décroissante;\n\n• pour tout $n$, $-2< u_n$ donc la suite $(u_n)$ est mino"
      },
      {
        "id": "generic-2023-nouvelle-caledonie-j2-ex3-u-python",
        "exerciseId": "generic-2023-nouvelle-caledonie-j2-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "• Calculer les valeurs exactes de $u_1$ et $u_2$.\n\n• On considère la fonction \\texttt{terme} ci-dessous écrite de manière incomplète en langage Python :\n\n \n\\texttt{def terme (n) :}\n\n\\hspace{0.75cm}\\texttt{u = \\ldots}\n\n\\hspace{0.75cm}\\texttt{for i in range(n):}\n\n\\hspace{1.25cm}\\texttt{u = \\ldots}\n\n\\hspace{0.75cm}\\texttt{return(u)}\n \nend{tabular}",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "• On considère la fonction \\texttt{terme} ci-dessous écrite de manière incomplète en langage Python; on la complète de sorte que, pour tout entier naturel $n$, l'instruction \\texttt{terme (n)} renvoie la valeur de $u_n$.\n\n \n\\texttt{def terme (n) :}\n\n\\hspace{0.75cm}\\texttt{u = \\blue 0}\n\n\\hspace{0.75cm}\\texttt{for i in range(n):}\n\n\\hspace{1.25cm}\\texttt{u = \\blue (-u - 4) / (u + 3)}\n\n\\hspace{0.75cm}\\texttt{return(u)}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-nouvelle-caledonie-j2-ex4",
    "title": "Nouvelle-Calédonie 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Nouvelle-Calédonie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "generic-2023-nouvelle-caledonie-j2-ex4-u1",
        "exerciseId": "generic-2023-nouvelle-caledonie-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} 5 points\n}\n\nemph{Cet exercice est un questionnaire à choix multiples. \n\nPour chacune des questions suivantes, une seule des quatre réponses proposées est exacte.\n Pour répondre, indiquer sur la copie le numéro de la question et la lettre de la réponse choisie. \n\nAucune justification n'est demandée. \n\nUne réponse fausse, une absence de réponse, ou une réponse multiple, ne rapporte\nni n'enlève de point.}\n\n**L'énoncé ci-dessous est commun aux questions 1. et 2.**end{center}\n\nLes $200$ adhérents d'un club sont des filles ou des garçons. Ces adhérents pratiquent l'aviron ou le basket selon la répartition figurant dans le tableau ci-dessous.\n\nX|}}\\cline{2-4}\n\\multicolumn{1}{c|}{ }&**Aviron** &**Basket**&**Total**\n \n**Filles** &25& 80 &105\n \n**Garçons**& 50 &45& 95\n \n**Total**& 75& 125& 200\n \nend{tabularx}\nend{center}\n\nOn choisit un adhérent au hasard et on considère les évènements suivants:\n\n\\begin{description}\n\n• [ ] $F$ : l'adhérent est une fille ;\n\n• [ ] $A$ : l'adhérent pratique l'aviron.\nend{description}\n\n• La probabilité de $F$ sachant $A$ est égale à :\n\n}\n**a. **$\\frac{25}{100}$&**b. **$\\frac{25}{75}$&**c. **$\\frac{25}{105}$&**d. **$\\frac{75}{105}$\nend{tabularx}\nend{center}\n\n• La probabilité de l'évènement $A \\cup F$ est égale à :\n\n}\n**a. **$\\frac{9}{10}$&**b. **$\\frac{1}{8}$&**c. **$\\frac{31}{40}$&**d. **$\\frac{5}{36}$\nend{tabularx}\nend{center}\n\n **L'énoncé ci-dessous est commun aux questions 3. et 4.**end{center}\n\nPour se rendre à son travail, Albert peut utiliser au choix le bus ou le train.\n\n [Figure] \nend{center}\n\nLa probabilité que le bus soit en panne est égale à $b$.\n\nLa probabilité que le train soit en panne est égale à $t$.\n\nLes pannes de bus et de train surviennent de façon indépendante.\n\n• La probabilité $p_1$ que le bus ou le train soient en panne est égale à :\n\n}\n**a. ** $p_1 = bt$ &**b. ** $p_1 = 1 - bt$ &**c. ** $p_1 = b + t$ &**d. ** $p_1 = b + t - bt$\nend{tabularx}\nend{center}\n\n• La probabilité $p_2$ que Albert puisse se rendre à son travail est égale à : \n\n}\n**a. **$p_2 = bt$ &**b. ** $p_2 = 1 - bt$ &**c. ** $p_2 = b + t $&**d. ** $p_2 = b + t - bt$\nend{tabularx}\nend{center}\n\n• On considère une pièce de monnaie pour laquelle la probabilité d'obtenir FACE est égale à $x$.\n\nOn lance la pièce $n$ fois. Les lancers sont indépendants.\n\nLa probabilité $p$ d'obtenir au moins une fois FACE sur les $n$ lancers est égale à \n\n}\n**a. **$p = x^n$&**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_bayes",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points\n}\n\n**L'énoncé ci-dessous est commun aux questions 1. et 2.**end{center}\n\nLes $200$ adhérents d'un club sont des filles ou des garçons. Ces adhérents pratiquent l'aviron ou le basket selon la répartition figurant dans le tableau ci-dessous.\n\nX|}}\\cline{2-4}\n\\multicolumn{1}{c|}{ }&**Aviron** &**Basket**&**Total**\n \n**Filles** &25& 80 &105\n \n**Garçons**& 50 &45& 95\n \n**Total**& 75& 125& 200\n \nend{tabularx}\nend{center}\n\nOn choisit un adhérent au hasard et on considère les évènements suivants:\n\n\\begin{description}\n\n• [ ] $F$ : l'adhérent est une fille ;\n\n• [ ] $A$ : l'adhérent pratique l'aviron.\nend{description}\n\n• La probabilité de $F$ sachant $A$ est égale à :\n\n}\n**a. **$\\frac{25}{100}$&**b. **$\\frac{25}{75}$&**c. **$\\frac{25}{105}$&**d. **$\\frac{75}{105}$\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nIl y a 75 adhérents pratiquant l'aviron dont 25 filles ; la probabilité de $F$ sachant A est donc $\\frac{25}{75} = \\frac13$ !\n\n**Réponse b.**\nend{tabular}\n\n• La probabilité de l'évènement $A \\cup F$ est égale à :\n\n}\n**a. **$\\frac{9}{10}$&**b. **$\\frac{1}{8}$&**c. **$\\frac{31}{40}$&**d. **$\\frac{5}{36}$\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nSur 200 adhérents, il y en a $80+25+50=155$ qui sont des filles ou qui pratiquent l'aviron. La probabilité de $A\\cup F$ est donc $\\frac{155}{200}=\\frac{31}{40}$.\n\n**Réponse c.**\nend{tabular}\n\n **L'énoncé ci-dessous est commun aux questions 3. et 4.**end{center}\n\nPour se rendre à son travail, Albert peut utiliser au choix le bus ou le train.\n\n [Figure] \nend{center}\n\nLa probabilité que le bus soit en panne est égale à $b$.\nLa probabilité que le train soit en panne est égale à $t$.\nLes pannes de bus et de train surviennent de façon indépendante.\n\n• La probabilité $p_1$ que le bus ou le train soient en panne est égale à :\n\n}\n**a. ** $p_1 = bt$ &**b. ** $p_1 = 1 - bt$ &**c. ** $p_1 = b + t$ &**d. ** $p_1 = b + t - bt$\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nOn appelle $B$ l'événement: « le bus est en panne » et $T$ l'événement « le train est en panne » .\n\nLes pannes de bus et de train surviennent de façon indépendante donc \n\n$P(B\\cap T)=P(B)\\times P(T)=bt$.\n\n$p_1=P(B\\cup T)= P(B) + P(T) - P(B\\cap T) = b+t-bt$.\n\n**Réponse d.**\nend{tabular}\n\n• La probabilité $p_2$ que Albert puisse se rendre à son travail est égale à :\n\n}\n**a. **$p_2 = bt$ &**b. ** $p_2 = 1 - bt$ &**c. ** $p_2 = b + t $&**d. ** $p_2 = b + t - bt$\nend{tabularx}\nend{center}\n\n} || p{0.93\\linewidth}}\nPour que Albert puisse se rendre à son travail, il ne faut pas que le bus et le train soient en panne en même temps. Autrement dit,"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j1-ex1",
    "title": "Centres étrangers 2023 (J1) — Exercice 1",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 1,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J1 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j1-ex1-u1",
        "exerciseId": "generic-2023-centres-etrangers-j1-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\n**Partie A**\n\nOn considère la fonction $g$ définie sur l'intervalle $]0 ; +\\infty[$ par\n\\[g(x) = \\ln \\left(x^2\\right) + x - 2\\]\n\n• Déterminer les limites de la fonction $g$ aux bornes de son ensemble de définition.\n\n• On admet que la fonction $g$ est dérivable sur l'intervalle $]0 ; +\\infty[$.\n\nÉtudier les variations de la fonction $g$ sur l'intervalle $]0 ; +\\infty[$.\n\n• \n\n• Démontrer qu'il existe un unique réel strictement positif $\\alpha$ tel que $g(\\alpha) = 0$.\n\n• Déterminer un encadrement de $\\alpha$ d'amplitude $10^{-2}$.\nend{enumerate}\n\n• En déduire le tableau de signe de la fonction $g$ sur l'intervalle $]0 ; +\\infty[$.\nend{enumerate}\n\n**Partie B**\n\nOn considère la fonction $f$ définie sur l'intervalle $]0 ; +\\infty[$ par:\n\\[f(x) = \\frac{(x-2)}{x}\\ln(x).\\]\nOn note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé.\n\n• \n\n• Déterminer la limite de la fonction $f$ en 0.\n\n• Interpréter graphiquement le résultat.\nend{enumerate}\n\n• Déterminer la limite de la fonction $f$ en $+\\infty$.\n\n• On admet que la fonction $f$ est dérivable sur l'intervalle $]0 ; +\\infty[$.\n\nMontrer que pour tout réel $x$ strictement positif, on a $f'(x)=\\frac{g(x)}{x^2}$.\n\n• En déduire les variations de la fonction $f$ sur l'intervalle $]0 ; +\\infty[$,\nend{enumerate}\n\n**Partie C**\n\nÉtudier la position relative de la courbe $\\mathcal{C}_f$ et de la courbe représentative de la fonction $\\ln$ sur l'intervalle $]0 ; +\\infty[$.\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A**\n\nOn considère la fonction $g$ définie sur l'intervalle $]0 ; +\\infty[$ par\n\\[g(x) = \\ln \\left(x^2\\right) + x - 2\\]\n\n• \n$\\bullet $On a $\\lim_{x \\to 0} \\ln x^2 = - \\infty$ et $\\lim_{x \\to 0} x = 0$, d'où par somme de limites : $\\lim_{x \\to 0} g(x) = - \\infty$.\n\n$\\bullet $$\\lim_{x \\to + \\infty} \\ln x^2 = + \\infty$ et $\\lim_{x \\to + \\infty} x = + \\infty$, d'où par somme de limites : $\\lim_{x \\to + \\infty} g(x) = + \\infty$.\n\n• \n\nSur $]0 ; +\\infty[$, on a $g(x) = 2\\ln x + x - 2$, d'où :\n\n$g'(x) = 2\\times \\frac1x + 1$.\nOn a par composition de la dérivation :\n\n$g'(x) = 2 \\times \\frac1x + 1 = \\frac{2 + x}{x}$.\n\nComme $x > 0$, le signe de $g'(x)$ est celui de $2 + x$.\n\nOr $x > 0 \\implies 2 + x > 2 > 0$, donc $g'(x) > 0$ sur l'intervalle $]0 ; +\\infty[$.\n\nLa fonction $g$ est donc croissante et d'après la question précédente de moins l'infini à plus l'infini.\n\n• \n\n• \nD'après la question précédente $g$ est continue car dérivable sur $]0 ; +\\infty[$ et croit de moins l'infini à plus l'infini : d'après le théorème des valeurs intermédiaires il existe donc un réel unique $\\alpha \\in ]0 ; +\\infty[$ tel que $g(\\alpha) = 0$.\n\n• \nLa calculatrice donne :\n\n$g(1) = - 1$ et $g(2) \\approx1,4$, donc $1 < \\alpha < 2$ ;\n\n$g(1,3) \\approx - 0,175$ et $g(1,4) \\approx 0,07$, donc $1,3 < \\alpha < 1,4$ ;\n\n$g(1,37) \\approx - 0,0004$ et $g(1,38) \\approx 0,02$, donc $1,37 < \\alpha < 1,38$\nend{enumerate}\n\n• D'où le tableau de signe :\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\nend{enumerate}\n\n**Partie B**\n\nOn considère la fonction $f$ définie sur l'intervalle $]0 ; +\\infty[$ par:\n\\[f(x) = \\frac{(x-2)}{x}\\ln(x)\\]\n\n• \n \n\n \n• \nOn a successivement :\n\n$\\lim_{x \\to 0} (x - 2) = - 2$ et $\\lim_{x \\to 0} x = 0$, d'où par quotient de limites $\\lim_{x \\to 0} \\frac{(x - 2)}{x} = - \\infty$ ;\n\nD'autre part $\\lim_{x \\to 0} \\ln x = - \\infty$, donc par produit de limites : $\\lim_{x \\to 0} f(x) = + \\infty.$\n \n• \n Géométriquement le résultat précédent montre que l'axe des ordonnées est asymptote verticale à la courbe $\\mathcal{C}_f$.\n end{enumerate}\n\n• \n$\\bullet $On a $\\frac{x - 2}{x} = \\frac{x\\left(1 - \\frac2x\\right)}{x} = 1 - \\frac2x$\n\nDe $\\lim_{x \\to + \\infty} \\frac2x = 0$, il suit $\\lim_{x \\to + \\infty}\\frac{x - 2}{x} = 1$.\n\n$\\bullet $D'autre part on sait que $\\lim_{x \\to + \\infty}\\ln x = + \\infty$. \n\nDonc par produit de limites, on a $\\lim_{x \\to + \\infty}f(x) = + \\infty$.\n\n• On admet que la fonction $f$ est dérivable sur l'intervalle $]0 ; +\\infty[$,\n\nSur l'intervalle $]0 ; +\\infty[$, on a par dérivation du produit :\n\n$f'(x) = \\frac{1 \\times x - 1 \\times (x - 2)}{x^2}\\ln x + \\fra"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j1-ex2-v2",
    "title": "Centres étrangers 2023 (J1) — Exercice 2",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 2,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J1 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j1-ex2-v2-u1",
        "exerciseId": "generic-2023-centres-etrangers-j1-ex2-v2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\nDans un souci de préservation de l'environnement, Monsieur Durand décide de se rendre\nchaque matin au travail en utilisant son vélo ou les transports en commun.\n\nS'il choisit de prendre les transports en commun un matin, il reprend les transports en\ncommun le lendemain avec une probabilité égale à 0,8.\n\nS'il utilise son vélo un matin, il reprend son vélo le lendemain avec une probabilité égale\nà 0,4.\n\nPour tout entier naturel $n$ non nul, on note:\n\n• $T_n$ l'évènement « Monsieur Durand utilise les transports en commun le $n$-ième jour »\n\n• $V_n$ l'évènement « Monsieur Durand utilise son vélo le $n$-ième jour »\n\n• On note $p_n$ la probabilité de l'évènement $T_n$,\nend{itemize}\n\nLe premier matin, il décide d'utiliser les transports en commun. Ainsi, la probabilité de\nl'évènement $T_1$ est $p_1 = 1$.\n\n• Recopier et compléter l'arbre pondéré ci-dessous représentant la situation pour les\n2e et 3e jours,\n\n\\psset{nodesepA=0pt,nodesepB=3pt,treesep=0.75,levelsep=3cm,labelsep=0.1pt}\n\\pstree[treemode=R]{\\TR{$T_1$ }}\n{\\pstree{\\TR{$T_2$ }\\taput{$\\dots$}}\n {\n \\TR{$T_3$ }\\taput{$\\dots$}\n \\TR{$V_3$ }\\tbput{$\\dots$}\n }\n\\pstree{\\TR{$V_2$ }\\tbput{$\\dots$}}\n {\\TR{$T_3$ }\\taput{$\\dots$}\n \\TR{$V_3$ }\\tbput{$\\dots$}\n }\n}\nend{center}\n\n• Calculer $p_3$\n\n• Le 3e jour, M. Durand utilise son vélo.\n\nCalculer la probabilité qu'il ait pris les transports en commun la veille.\n\n• Recopier et compléter l'arbre pondéré ci-dessous représentant la situation pour les\n$n$-ième et $(n + 1)$-ième jours.\n\n\\psset{nodesepA=0pt,nodesepB=3pt,treesep=0.75,levelsep=3cm,labelsep=0.1pt}\n\\pstree[treemode=R]{\\TR{}}\n{\\pstree{\\TR{$T_n$ }\\taput{$p_n$}}\n {\n \\TR{$T_{n+1}$ }\\taput{$\\dots$}\n \\TR{$V_{n+1}$ }\\tbput{$\\dots$}\n }\n\\pstree{\\TR{$V_n$ }\\tbput{$\\dots$}}\n {\\TR{$T_{n+1}$ }\\taput{$\\dots$}\n \\TR{$V_{n+1}$ }\\tbput{$\\dots$}\n }\n}\nend{center}\n\n• Montrer que, pour tout entier naturel $n$ non nul, $p_{n+1} = 0,2p_n + 0,6$.\n\n• Montrer par récurrence que, pour tout entier naturel $n$ non nul, on a\n\\[p_n = 0,75 + 0,25 \\times 0,2^{n-1}.\\]\n\n• Déterminer la limite de la suite $(p_n)$ et interpréter le résultat dans le contexte de\nl'exercice.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nS'il choisit de prendre les transports en commun un matin, il reprend les transports en\ncommun le lendemain avec une probabilité égale à 0,8.\n\nS'il utilise son vélo un matin, il reprend son vélo le lendemain avec une probabilité égale\nà 0,4.\n\nPour tout entier naturel $n$ non nul, on note:\n\n• $T_n$ l'évènement « Monsieur Durand utilise les transports en commun le $n$-ième jour »\n\n• $V_n$ l'évènement « Monsieur Durand utilise son vélo le $n$-ième jour »\n\n• On note $p_n$ la probabilité de l'évènement $T_n$,\nend{itemize}\n\nLe premier matin, il décide d'utiliser les transports en commun. Ainsi, la probabilité de\nl'évènement $T_1$ est $p_1 = 1$.\n\n• \n2e et 3e jours,\n\n\\psset{nodesepA=0pt,nodesepB=3pt,treesep=0.75,levelsep=3cm,labelsep=0.1pt}\n\\pstree[treemode=R]{\\TR{$T_1$ }}\n{\\pstree{\\TR{$T_2$ }\\taput{$0,8$}}\n {\n \\TR{$T_3$ }\\taput{$0,8$}\n \\TR{$V_3$ }\\tbput{$0,2$}\n }\n\\pstree{\\TR{$V_2$ }\\tbput{$0,2$}}\n {\\TR{$T_3$ }\\taput{$0,6$}\n \\TR{$V_3$ }\\tbput{$0,4$}\n }\n}\nend{center}\n\n• Calculer $p_3$\n\nD'après la loi des probabilités totales : $p_3 = p\\left(T_2 \\cap T_3 \\right) + p\\left(V_2 \\cap T_3\\right)$.\n\n$p\\left(T_2 \\cap T_3 \\right) = p\\left(T_2\\right) \\times p_{T_2}\\left(T_3\\right)= 0,8 \\times 0,8 = 0,64$. De même :\n\n$p\\left(V_2 \\cap T_3\\right) = p\\left(V_2\\right) \\times p_{V_2}\\left(T_3\\right)= 0,2 \\times 0,6 = 0,12$.\n\nDonc $p_3 = 0,64 + 0,12 = 0,76$.\n\n• Le 3e jour, M. Durand utilise son vélo.\n\nCalculer la probabilité qu'il ait pris les transports en commun la veille.\n\nOn calcule $p_{V_3}\\left(T_2\\right) = \\frac{p\\left(V_3 \\cap T_2\\right)}{p\\left(V_3\\right)} =\n\\frac{p\\left(T_2 \\cap V_3\\right)}{p\\left(V_3\\right)}$.\n\nOr $p\\left(V_3\\right) = 1 - p_3 = 1 - 0,76 = 0,24$ et \n\n$p\\left(T_2 \\cap V_3\\right) = 0,8 \\times 0,2 = 0,16$, d'où \n\n$p_{V_3}\\left(T_2\\right) = \\frac{0,16}{0,24} = \\frac{16}{24} = \\frac{2}{3}$.\n\n• Recopier et compléter l'arbre pondéré ci-dessous représentant la situation pour les\n$n$-ième et $(n + 1)$-ième jours.\n\n\\psset{nodesepA=0pt,nodesepB=3pt,treesep=0.75,levelsep=3cm,labelsep=0.1pt}\n\\pstree[treemode=R]{\\TR{}}\n{\\pstree{\\TR{$T_n$ }\\taput{$p_n$}}\n {\n \\TR{$T_{n+1}$ }\\taput{$0,8$}\n \\TR{$V_{n+1}$ }\\tbput{$0,2$}\n }\n\\pstree{\\TR{$V_n$ }\\tbput{$1 - p_n$}}\n {\\TR{$T_{n+1}$ }\\taput{$0,6$}\n \\TR{$V_{n+1}$ }\\tbput{$0,4$}\n }\n}\nend{center}\n\n• Montrer que, pour tout entier naturel $n$ non nul, $p_{n+1} = 0,2p_n + 0,6$.\n\nOn a $p_{n+1} = p\\left(T_{n+1}\\right) = p\\left(T_n \\cap T_{n+1} \\right) + p\\left(V_n \\cap T_{n+1}\\right) = 0,8p_n + 0,6\\left(1 - p_n\\right) = 0,8p_n + 0,6 - 0,6p_n = 0,2p_n + 0,6$.\n\n• Montrer par récurrence que, pour tout entier naturel $n$ non"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j1-ex3",
    "title": "Centres étrangers 2023 (J1) — Exercice 3",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J1 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j1-ex3-u1",
        "exerciseId": "generic-2023-centres-etrangers-j1-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nemph{Cet exercice est un questionnaire à choix multiple.\n\nPour chaque question, une seule des quatre réponses proposées est exacte.\n\nLe candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\n\nAucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.\n\nLes cinq questions sont indépendantes.}\n\nDans tout l'exercice, $\\mathbb{R}$ désigne l'ensemble des nombres réels.\n\n• Une primitive de la fonction $f$, définie sur $\\mathbb{R}$ par $f(x) =x\\text{e}^x$, est la fonction $F$, définie sur $\\mathbb{R}$, par :\n\nX}\n**a. ** $F(x) =\\frac{x^2}{2}\\text{e}^x$&**c. ** $F(x) = (x + 1)\\text{e}^x$\n\n**b. ** $F(x) = (x - 1)\\text{e}^x$ &**d. ** $F(x) =x^2 \\text{e}^{x^2}$ \nend{tabularx}\nend{center}\n\n• On considère la fonction $g$ définie par $g(x) = \\ln \\left(\\frac{x - 1}{2x+ 4}\\right).$\n\nLa fonction $g$ est définie sur:\n\nX}\n**a. **$\\mathbb{R}$ & **c. ** $]-\\infty ; -2[ \\cup ]1 ; +\\infty[$\n\n**c. **$]-2 ; +\\infty[$ &**d. ** $]-2 ; 1[$\nend{tabularx}\nend{center}\n\n• La fonction $h$ définie sur $\\mathbb{R}$ par $h(x)= (x + 1)\\text{e}^{x}$ est :\n\nX}\n**a. ** concave sur $\\mathbb{R}$& **c. ** convexe sur $] -\\infty ; -3]$ et concave sur $[-3 ; +\\infty[$\n\n**b. ** convexe sur $\\mathbb{R}$& **d. ** concave sur $]-\\infty ; -3]$ et convexe sur $[-3 ; +\\infty[$\nend{tabularx}\nend{center}\n\n• Une suite $\\left(u_n\\right)$ est minorée par 3 et converge vers un réel $ell$.\n\nOn peut affirmer que :\n\nX}\n**a. ** $ell = 3$ &**c. ** La suite $\\left(u_n\\right)$ est décroissante.\n\n**b. ** $ell \\geqslant 3$ &**d. ** La suite $\\left(u_n\\right)$ est constante à partir d'un certain rang.\nend{tabularx}\nend{center}\n\n• La suite $\\left(w_n\\right)$ est définie par $w_1 = 2$ et pour tout entier naturel $n$ strictement positif, \n\n$w_{n+1} = \\frac1n w_n$.\n\nX}\n**a. ** La suite $\\left(w_n\\right)$ est géométrique&**c. ** $w_5 = \\frac{1}{15}$\n\n**b. ** La suite $\\left(w_n\\right)$ n'admet pas de limite&**d. **La suite $\\left(w_n\\right)$ converge vers 0.\nend{tabularx}\nend{center}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_aux_geom",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n 5 points}\n\n• Une primitive de la fonction $f$, définie sur $\\mathbb{R}$ par $f(x) =x\\text{e}^x$, est la fonction $F$, définie sur $\\mathbb{R}$, par :\n\nAvec $F(x) = (x - 1)\\text{e}^x$, on a $F'(x) = 1\\text{e}^x + (x - 1)\\text{e}^x = \\text{e}^x(1 + x - 1) = x\\text{e}^x$. Réponse **b.**\n\n• On considère la fonction $g$ définie par $g(x) = \\ln \\left(\\frac{x - 1}{2x+ 4}\\right).$\n\nLa fonction est définie quand l'argument du logarithme est supérieur à zéro donc quand \n\n$\\frac{x - 1}{2x+ 4} > 0$ ou ce qui revient au même quand $(x - 1)(2x + 4) = 0$.\n\nOr ce trinôme du second degré a deux zéros$- 2$ et 1 et son coefficient dominant est $+ 2$, donc ce trinôme est positif sauf entre les racines $- 2$ et 1. Réponse **c.**\n\n• La fonction $h$ définie sur $\\mathbb{R}$ par $h(x)= (x + 1)\\text{e}^{x}$ est :\n\nOn peut calculer $h'(x) = (x + 2)\\text{e}^x$, puis $h''(x) = (x + 3)\\text{e}^x$.\n\nComme $\\text{e}^x > 0$ quel que soit le réel $x$ le signe de $h''(x)$ est celui de $x + 3$ qui est positif sur \n\n$]-3 ; + \\infty[$. Sur cet intervalle la fonction est convexe. Réponse **d.**\n\n• Une suite $\\left(u_n\\right)$ est minorée par 3 et converge vers un réel $ell$.\n\nLa limite est supérieure ou égale à 3. Réponse **b.**\n\n• La suite $\\left(w_n\\right)$ est définie par $w_1 = 2$ et pour tout entier naturel $n$ strictement positif, \n\n$w_{n+1} = \\frac1n w_n$.\n\nOn peut démontrer rapidement par récurrence de :\n\n$w_1 = 2$, $w_2 = \\frac{2}{1} = 2$, $w_3 = 1, w_4 = \\frac{1}{3}w_3 = \\frac13 = \\frac{2}{2 \\times 3} = \\frac{2}{(4 - 1)!}$, ...\n\nque $w_n = \\frac{2}{(n-1)!}$, avec $n! = 1 \\times 2 \\times 3 \\times \\ldots \\times n$.\n\nOr $\\lim_{n \\to + \\infty}\\frac{2}{(n- 1)!} = 0$. Réponse **d.**\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j1-ex4",
    "title": "Centres étrangers 2023 (J1) — Exercice 4",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J1",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J1 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J1 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j1-ex4-u1",
        "exerciseId": "generic-2023-centres-etrangers-j1-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "}\n 5 points}\n\nDans l'espace muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}), on considère les\npoints\n\nA$(-1 ; -3 ; 2)$, B$(3 ; -2 ; 6)$ et C$(1 ; 2 ; -4)$.end{center}\n\n• Démontrer que les points A, B et C définissent un plan que l'on notera $\\mathcal{P}$.\n\n• \n \n\n \n• Montrer que le vecteur $\\vec{n}\\begin{pmatrix}13\n-16\n-9end{pmatrix}$ est normal au plan $\\mathcal{P}$.\n \n• Démontrer qu'une équation cartésienne du plan $P$ est $13x - 16y - 9z- 17 = 0$.\n end{enumerate}\nend{enumerate}\n\nOn note $\\mathcal{D}$ la droite passant par le point F$(15 ; -16 ; -8)$ et orthogonale au plan $\\mathcal{P}$.\n\n• Donner une représentation paramétrique de la droite $\\mathcal{D}$.\n\n• On appelle E le point d'intersection de la droite $\\mathcal{D}$ et du plan $\\mathcal{P}$.\n\nDémontrer que le point E a pour coordonnées (2 ; 0 ; 1).\n\n• Déterminer la valeur exacte de la distance du point F au plan $\\mathcal{P}$.\n\n• Déterminer les coordonnées du ou des point(s) de la droite $\\mathcal{D}$ dont la distance au plan $\\mathcal{P}$ est égale à la moitié de la distance du point F au plan $\\mathcal{P}$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n 5 points}\n\nDans l'espace muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}), on considère les\npoints\n\nA$(-1 ; -3 ; 2)$, B$(3 ; -2 ; 6)$ et C$(1 ; 2 ; -4)$.end{center}\n\n• \nOn a $\\vec{\\text{AB}}\\begin{pmatrix}4\n1\n4end{pmatrix}$ et $\\vec{\\text{AC}}\\begin{pmatrix}2\n5\n-6end{pmatrix}$ : ces vecteurs ne sont pas colinéaires, donc les points A, B et C ne sont pas alignés : ils définissent donc un plan $\\mathcal{P}$.\n\n• \n \n\n \n• \nOn a :\n\n$\\bullet $$\\vec{n} \\cdot \\vec{\\text{AB}} = 4 \\times 13 + 1 \\times (- 16) + 4 \\times (-9) = 52 - 16 - 36 = 52 - 52 = 0$ ;\n\n$\\bullet $$\\vec{n} \\cdot \\vec{\\text{AC}} = 2 \\times 13 + 5 \\times (- 13) + (- 6 \\times (-9) = 26 - 65 + 54 = 52 - 52 = 0$.\n\nLe vecteur $\\vec{n}$ est donc orthogonal à deux vecteurs non colinéaires du plan $\\mathcal{P}$ : il est normal à ce plan.\n \n• \nOn sait que $M(x ; y ; z) \\in \\mathcal{P} \\iff ax + by + cz + d = 0$ et que $a, b $ et $c$ sont les composantes d'un vecteur normal à ce plan donc par exemple $\\vec{n}$.\n \nOn a donc $M(x ; y ; z) \\in \\mathcal{P} \\iff 13x - 16y -9z + d = 0$.\n \npar exemple C$(1 ; 2 ; - 4) \\in \\mathcal{P} \\iff 13\\times 1 + 2\\times (-16) -9 \\times (- 4) + d = 0 + d = 0 \\iff 13 - 32 + 36 + d = 0 \\iff 17 + d = 0 \\iff d = - 17$.\n \nOn a donc $M(x ; y ; z) \\in \\mathcal{P} \\iff 13x - 16y - 9z - 17 = 0$.\n end{enumerate}\nend{enumerate}\n\nOn note $\\mathcal{D}$ la droite passant par le point F$(15 ; -16 ; -8)$ et orthogonale au plan $\\mathcal{P}$.\n\n• \nLa droite $\\mathcal{D}$ étant orthogonale au plan $\\mathcal{P}$ a pour vecteur directeur le vecteur $\\vec{n}$ normal au plan $\\mathcal{P}$.\n\nOn a donc $M(x ; y ; z) \\in \\mathcal{D} \\iff \\vec{\\text{F}M} = t \\vec{n}, t \\in \\mathbb{R}$, soit $\\left\\{\n\nx - 15&=&13t\n\ny + 16&=&- 16t\n\nz + 8&=&- 9t\nend{array}\\right., t \\in \\mathbb{R}$\n\n• \nSi E$(x ; y ; z)$ est commun à la droite $\\mathcal{D}$ et au plan $\\mathcal{P}$, ses coordonnées vérifient les équations de la droite et celle du plan donc le système :\n\n$\\left\\{\n\nx - 15&=&13t\n\ny + 16&=&- 16t\n\nz + 8&=&- 9t\n\n13x - 16y - 9z - 17 &=& 0\nend{array}\\right., t \\in \\mathbb{R}$.\n\nEn remplaçant $x, y$ et $z$ par leurs valeurs en fonction de $t$ dans l'équation du plan, on obtient :\n\n$13(13t + 15) - 16(16t - 16)- 9(- 9t - 8) - 17 = 0 \\iff 169t + 195 + 256t + 256 +81t + 72 - 17 = 0 \\iff 506t + 506 = 0 \\iff t = - 1$.\n\nEn reportant cette valeur dans les équations paramétriques de la droite $\\mathcal{D}$, on obtient :\n\n$\\left\\{\n\nx - 15&=&-13 \n\ny + 16&=&16\n\nz + 8&=&9\n\nend{array}\\right.\\iff \\left\\{\n\nx &=&2 \n\ny &=&0\n\nz &=&1\n\nend{array}\\right.$\n\nDonc E(2 ; 0 ; 1).\n\n• \nF et E appartiennent à la droite $\\mathcal{D}$"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j2-ex1",
    "title": "Centres étrangers 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j2-ex1-u1",
        "exerciseId": "generic-2023-centres-etrangers-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} \n 5 points}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par:\n\\[f(x) = \\frac{1}{1 + \\text{e}^{- 3x}}.\\]\n\nOn note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthogonal du plan.\n\nOn nomme A le point de coordonnées $\\left(0 ; \\frac12\\right)$ et B le point de coordonnées $\\left(1 ; \\frac54\\right)$.\n\nOn a tracé ci-dessous la courbe $\\mathcal{C}_f$ et $\\mathcal{T}$ la tangente à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$.\n\n\\psset{xunit=1.25cm,yunit=2.5cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n**Partie A : lectures graphiques**\n\nDans cette partie, les résultats seront obtenus par lecture graphique. Aucune justification n'est demandée.\n\n• Déterminer l'équation réduite de la tangente $\\mathcal{T}$.\n\n• Donner les intervalles sur lesquels la fonction $f$ semble convexe ou concave.\nend{enumerate}\n\n**Partie B : étude de la fonction**\n\n• On admet que la fonction $f$ est dérivable sur $\\mathbb{R}$.\n\nDéterminer l'expression de sa fonction dérivée $f'$.\n\n• Justifier que la fonction $f$ est strictement croissante sur $\\mathbb{R}$.\n\n• \n \n\n \n• Déterminer la limite en $+ \\infty$ de la fonction $f$.\n \n• Déterminer la limite en $- \\infty$ de la fonction $f$.\n end{enumerate}\n\n• Déterminer la valeur exacte de la solution $\\alpha$ de l'équation $f(x) = 0,99$.\nend{enumerate}\n\n**Partie C : Tangente et convexité**\n\n• Déterminer par le calcul une équation de la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$.\n\nOn admet que la fonction $f$ est deux fois dérivable sur $\\mathbb{R}$. \n\nOn note $f''$ la fonction dérivée seconde de la fonction $f$.\n\nOn admet que $f''$ est définie sur $\\mathbb{R}$ par :\n\\[f''(x) = \\frac{9\\text{e}^{-3x} \\left(\\text{e}^{-3x} - 1\\right)}{\\left(1 + \\text{e}^{-3x} \\right)^3}.\\]\n\n• Étudier le signe de la fonction $f''$ sur $\\mathbb{R}$.\n\n• \n \n\n \n• Indiquer, en justifiant, sur quel(s) intervalle(s) la fonction $f$ est convexe.\n \n• Que représente le point A pour la courbe $\\mathcal{C}_f$ ?\n\n• En déduire la position relative de la tangente $\\mathcal{T}$ et de la courbe $\\mathcal{C}_f$.\n\nJustifier la réponse.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par:\n\\[f(x) = \\frac{1}{1 + \\text{e}^{- 3x}}.\\]\n\n\\psset{xunit=1.25cm,yunit=2.5cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n**Partie A : lectures graphiques**\n\n• \nComme indiqué sur la figure pour aller de A en B points de la tangente : + 1 puis $+ \\frac34$, donc coefficient directeur de $\\frac34$ et l'ordonnée à l'origine est égale à $\\frac12$.\n\n$M(x ; y) \\in \\mathcal{T} \\iff y = \\frac34x + \\frac12$.\n\n• \nLa fonction semble être convexe sur $]- \\infty ; 0]$ et concave sur $[0 ; + \\infty[$.\nend{enumerate}\n\n**Partie B : étude de la fonction**\n\n• \n\nEn posant $u(x) = 1 + \\text{e}^{- 3x}$, on a pour tout réel $u'(x) = -3\\text{e}^{- 3x}$.\n\nDe $f(x) = \\frac{1}{u(x)}$, on a donc $f'(x) = - \\frac{u'(x)}{u(x)^2} = - \\frac{-3\\text{e}^{- 3x}}{\\left(1 + \\text{e}^{- 3x}\\right)^2} = \\frac{3\\text{e}^{- 3x}}{\\left(1 + \\text{e}^{- 3x}\\right)^2}$. \n\n• \nOn a pour tout $x \\in \\mathbb{R}$, $\\text{e}^{- 3x} > 0$, donc $1 + \\text{e}^{- 3x} > 1 > 0$ et $\\left(1 + \\text{e}^{- 3x}\\right)^2 > 0$ : tous les termes de la dérivée sont supérieurs à zéro ; on a donc $f'(x) > 0$, sur $\\mathbb{R}$. La fonction $f$ est strictement croissante sur $\\mathbb{R}$.\n\n• \n \n\n \n• \nAvec $X = - 3x$, on a $\\lim_{x \\to + \\infty} -3x = - \\infty$, d'où $\\lim_{X \\to - \\infty} \\text{e}^{X} = 0$, d'où $\\lim_{x \\to + \\infty}1 + \\text{e}^{-3x} = 1$ et enfin $\\lim_{x \\to + \\infty}f(x) = \\frac11 = 1$.\n\nemph{Rem.} la droite d'équation $y = 1 $ est asymptote horizontale à $\\mathcal{C}_f$ au voisinage de plus l'infini.\n \n• \nOn a $\\lim_{x \\to -\\infty}\\text{e}^{-3x} = + \\infty$, puis $\\lim_{x \\to -\\infty}1 + \\text{e}^{-3x}$ et enfin $\\lim_{x \\to -\\infty}\\frac{1}{1 + \\text{e}^{-3x}} = 0$.\n\nemph{Rem.} la droite d'équation $y = 0$ (l'axe des abscisses) est asymptote horizontale à $\\mathcal{C}_f$ au voisinage de moins l'infini.\n end{enumerate}\n\n• \nOn a $f(x) = 0,99 \\iff \\frac{1}{1 + \\text{e}^{- 3x}} = 0,99 \\iff 1 = 0,99\\left(1 + \\text{e}^{- 3x}\\right) \\iff 1 = 0,99 + 0,99\\text{e}^{- 3x} \\iff 0,01 = 0,99\\text{e}^{- 3x} \\iff \\frac{0,01}{0,99} = \\text{e}^{- 3x}\\iff \\frac{1}{99} = \\text{e}^{- 3x}$.\n\nPar croissance de la fonction logarithme népérien :\n\n$\\ln\\left(\\frac{1}{99}\\right) = \\ln \\left(\\text{e}^{- 3x}\\right)\\iff \\ln 1 - \\ln 99 = - 3x \\iff - \\ln 99 = - 3x \\iff x = \\frac{\\ln 99}{3}$ (valeur approchée à la calculatrice 1,532).\nend{enumerate}\n\n**Partie C : Tangente et convexité**\n\n• Déterminer par le calcul une équation de la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$.\n\nOn a $M(x ; y) \\in \\mathcal{T} \\iff y - f(0) = f'(0)(x -"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j2-ex2",
    "title": "Centres étrangers 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j2-ex2-u1",
        "exerciseId": "generic-2023-centres-etrangers-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} \n 5 points}\n\n**Partie A**\n\nOn considère la fonction $f$ définie par :\n\\[f(x) = x - \\ln (1 + x).\\]\n\n• Justifier que la fonction $f$ est définie sur l'intervalle $]-1 ; + \\infty[$.\n\n• On admet que la fonction $f$ est dérivable sur $]-1 ; + \\infty[$.\n\nDéterminer l'expression de sa fonction dérivée $f'(x)$.\n\n• \n \n\n \n• En déduire le sens de variation de la fonction $f$ sur l'intervalle $]-1 ; + \\infty[$.\n \n• En déduire le signe de la fonction $f$ sur l'intervalle $]-1 ; 0[$.\n end{enumerate}\n\n• \n \n\n \n• Montrer que, pour tout $x$ appartenant à l'intervalle $]-1 ; + \\infty[$, on a :\n\n$f(x) = \\ln \\left(\\frac{\\text{e}^x}{1 + x}\\right)$.\n \n• En déduire la limite en $+ \\infty$ de la fonction $f$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn considère la suite $\\left(u_n\\right)$ définie par $u_0 = 10$ et, pour tout entier naturel $n$,\n\n\\[u_{n+1} = u_n- \\ln \\left(1 + u_n\\right).\\]\n\nOn admet que la suite $\\left(u_n\\right)$ est bien définie.\n\n• Donner la valeur arrondie au millième de $u_1$.\n\n• En utilisant la question 3. a. de la partie A, démontrer par récurrence que, pour\ntout entier naturel $n$, on a $u_n \\geqslant 0$.\n\n• Démontrer que la suite $\\left(u_n\\right)$ est décroissante.\n\n• Déduire des questions précédentes que la suite $\\left(u_n\\right)$ converge.\n\n• Déterminer la limite de la suite $\\left(u_n\\right)$.\n\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_rec_type3",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\n**Partie A**\n\n\\[f(x) = x - \\ln (1 + x).\\]\n\n• \n$\\ln u$ est défini si $u > 0$, soit $1 + x > 0 \\iff x > - 1$.\n\nLa fonction $f$ est définie sur l'intervalle $]-1 ; + \\infty[$.\n\n• \n\nEn posant $u(x) = 1 + x$ et donc $u'(x) = 1$, on a alors si $f'(x) = 1 - \\frac{u'(x)}{u(x)} = 1 - \\frac{1}{1 + x} = \\frac{1 + x - 1}{1 + x} = \\frac{x}{1 + x}$ sur $]-1 ; + \\infty[$.\n\n• \n \n\n \n• \nOn sait que $1 + x > 0$, donc le signe de la dérivée est celui de $x$ :\n \n$\\bullet f'(x) = 0 \\iff x = 0$ ;\n\n$\\bullet f'(x) > 0 \\iff x > 0$ : la fonction est croissante sur $[0 ; + \\infty[$ ;\n\n$\\bullet f'(x) < 0 \\iff x < 0$ ; la fonction est décroissante sur $]-1 ; 0[$.\n \n• \nLa fonction $f$ est décroissante sur $]-1 ; 0[$ puis croissante sur $[0 ; + \\infty[$ : elle a donc un minimum en $x = 0, f(0 ) = 0 - 0 = 0$. \n\nSon minimum étant nul, on a donc sur $]-1 ; + \\infty[, f(x) \\geqslant 0$.\n end{enumerate}\n\n• \n \n\n \n• \nOn sait que quel que soit le réel $x$, $x = \\ln \\text{e}^x$. On peut donc écrire :\n\n$f(x) = \\ln \\text{e}^x - \\ln (1 + x) = \\ln \\left(\\frac{\\text{e}^x}{1 + x}\\right)$ par propriété de la fonction logarithme népérien :\n\n $\\ln a - \\ln b = \\ln \\frac ab$\n\n \n• \nEn posant $u = 1 + x \\iff x = u - 1$, on a $f(x) = \\ln \\left(\\frac{\\text{e}^x}{1 + x}\\right) = \\ln \\left(\\frac{\\text{e}^{u - 1}}{u}\\right) = \\ln \\left(\\frac{\\text{e}^{u}\\times \\text{e}^{-1}}{u}\\right) = \\ln \\left(\\frac{1}{\\text{e}}\\frac{\\text{e}^{u}}{u}\\right)$.\n \nOr $x \\to + \\infty \\implies x + 1 = u \\to + \\infty$ et on sait que $\\lim_{u \\to + \\infty} \\frac{\\text{e}^u}{u} = + \\infty$, donc $\\lim_{u \\to + \\infty} \\left(\\frac{1}{\\text{e}}\\frac{\\text{e}^{u}}{u}\\right) = + \\infty$ et enfin $\\lim_{u \\to + \\infty} f(u) = + \\infty$ ou $\\lim_{x \\to + \\infty} f(x) = + \\infty$.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn considère la suite $\\left(u_n\\right)$ définie par $u_0 = 10$ et, pour tout entier naturel $n$,\n\n\\[u_{n+1} = u_n - \\ln \\left(1 + u_n\\right).\\]\n\n• Avec $n = 0$, la relation de récurrence donne :\n$u_1 = u_0 - \\ln (1 + u_0) = 10 - \\ln (1 + 10) = 10 - \\ln 11 \\approx 7,602$.\n\n• \n\nemph{Initialisation } : on a $u_0 = 10 \\geqslant 0$ : l'inégalité est vraie au rang 0.\n\nemph{Hérédité } : Soit $n \\in \\mathbb{N}$ tel que $u_n \\geqslant 0$ : d'après la question **3. a.** la fonction est croissante sur $[0 ; + \\infty[$, et $u_{n+1} = f\\left(u_n\\right) \\geqslant 0$, donc $0 \\leqslant u_{n+1}$ : l'inégalité est vraie au rang $n + 1$.\n\nemph{Conclusion } : l'inégalité est vraie au rang 0 et si elle est vraie au rang $n$, elle l'est aussi au rang $n + 1$ : d'après le principe de récurrence :\n\npour tout entier naturel $n"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j2-ex3",
    "title": "Centres étrangers 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j2-ex3-u1",
        "exerciseId": "generic-2023-centres-etrangers-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} \n 5 points}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère les points \n\nA(3 ; 0 ; 1), B(2 ; 1 ; 2) et C$(- 2 ; - 5 ; 1)$.end{center}\n\n• Démontrer que les points A, B et C ne sont pas alignés.\n\n• Démontrer que le triangle ABC est rectangle en A.\n\n• Vérifier que le plan (ABC) a pour équation cartésienne:\n\\[-x + y - 2z + 5 = 0.\\]\n\n• On considère le point S$(1 ; -2 ; 4)$.\n\nDéterminer la représentation paramétrique de la droite ($\\Delta$), passant par S et\northogonale au plan (ABC).\n\n• On appelle H le point d'intersection de la droite ($\\Delta$) et du plan (ABC).\n\nMontrer que les coordonnées de H sont $(0 ; -1 ; 2)$.\n\n• Calculer la valeur exacte de la distance SH.\n\n• On considère le cercle $\\mathcal{C}$, inclus dans le plan (ABC), de centre H, passant par le\npoint B. On appelle $\\mathcal{D}$ le disque délimité par le cercle $\\mathcal{C}$.\n\nDéterminer la valeur exacte de l'aire du disque $\\mathcal{D}$.\n\n• En déduire la valeur exacte du volume du cône de sommet S et de base le\ndisque $\\mathcal{D}$.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_positions_angles",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère les points \n\nA(3 ; 0 ; 1), B(2 ; 1 ; 2) et C$(- 2 ; - 5 ; 1)$.end{center}\n\n• \nOn considère les vecteurs $\\vec{\\text{AB}}\\begin{pmatrix}-1\n1\n1end{pmatrix}$ et $\\vec{\\text{AC}}\\begin{pmatrix}-5\n-5\n0end{pmatrix}$ : ces coordonnées ne sont pas proportionnelles, donc les vecteurs ne sont pas colinéaires ; les trois points A, B et C définissent donc un plan noté (ABC).\n\n• \nOn a $\\vec{\\text{AB}} \\cdot \\vec{\\text{AC}} = (- 1) \\times (- 5) + 1 \\times (- 5) + 1 \\times 0 = 5 - 5 + 0 = 0$ : les vecteurs $\\vec{\\text{AB}}$ et $\\vec{\\text{AC}}$ sont orthogonaux, les droites (AB) et (AC) sont donc perpendiculaires en A et le triangle ABC est rectangle en A.\n\n• \n\nOn a A$(3 ; 0 ; 1) \\in \\text{ABC} \\iff - 3 + 0 - 2 + 5 = 0$ égalité vraie ;\n\nB$(2 ; 1 ; 2) \\in \\text{ABC} \\iff - 2 + 1 - 4 + 5 = 0$ égalité vraie ;\n\nA$(- 2 ; - 5 ; 1) \\in \\text{ABC} \\iff 2 - 5 - 2 + 5 = 0$ égalité vraie.\n\nLes coordonnées des points A, B et C vérifient l'équation donnée : comme il n'existe qu'un plan contenant trois points distincts non alignés une équation du plan ABC est :\n\n\\[M(x ; y ; z) \\in \\text{ABC} \\iff -x + y - 2z + 5 = 0.\\]\n\n• On considère le point S$(1 ; -2 ; 4)$.\n\nOn sait qu'un vecteur normal au plan ABC a pour coordonnées les coefficients de $x, y$ et $z$ dans l'équation de ce plan. Donc on a $\\vec{n}\\begin{pmatrix}-1\n1\n-2end{pmatrix}$.\n\nLa droite ($\\Delta$) orthogonale au plan ABC a un vecteur directeur colinéaire au vecteur $\\vec{n}$.\n\nDonc $M(x ; y ; z) \\in (\\Delta) \\iff \\vec{\\text{S}M} = t\\vec{n}$, avec $t \\in \\mathbb{R}$, ce qui se traduit par les équations paramétriques:\n\n$\\left\\{\n\nx - 1&=&- t\n\ny - (- 2)&=&1t\n\nz -4&=&-2t\nend{array}\\right.\\iff \\left\\{\n\nx &=&1 - t\n\ny &=& -2 + t\n\nz &=&4 -2t\nend{array}\\right.$ $t \\in \\mathbb{R} \\iff M(x ; y ; z) \\in (\\Delta) $.\n\n• On appelle H le point d'intersection de la droite ($\\Delta$) et du plan (ABC).\n\nLe point commun à la droite ($\\Delta$) et au plan ABC a ses coordonnées qui vérifient les équations de $\\Delta$ et l'équation du plan, soit le système :\n\n$\\left\\{\n \nx &=&1 - t\n\ny &=& -2 + t\n\nz &=&4 -2t\n\n-x + y - 2z + 5 &=& 0\nend{array}\\right.$ En remplaçant $x, y$ et $z$ dans la dernière équation par leur valeur en fonction de $t$, on obtient :\n\n$- (1 - t) + (-2 + t) - 2(4 - 2t) + 5 = 0 \\iff - 1 + t - 2 + t - 8 + 4t + 5 = 0 \\iff 6t - 6 = 0 \n\\iff t = 1$\nOn a donc $x = 1 - 1 = 0, y = - 2 + 1 = - 1, z = 4 - 2 = 2$, soit H$(0 ; - 1 ; 2)$.\n\n• \nOn a SH$^2 = (0 - 1)^2 + (- 1 - (-2))^2 + (2 - 4)^2 = 1 + 1 + 4 = 6$, donc SH $= \\sqrt{6}$.\n\n• On considère"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-centres-etrangers-j2-ex4",
    "title": "Centres étrangers 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Centres étrangers, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Centres étrangers).",
    "units": [
      {
        "id": "generic-2023-centres-etrangers-j2-ex4-u1",
        "exerciseId": "generic-2023-centres-etrangers-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} \n 5 points}\n\nemph{Cet exercice est un questionnaire à choix multiple.\n\nPour chaque question, une seule des quatre réponses proposées est exacte.\n\nLe candidat indiquera sur sa copie le numéro de la question et la réponse choisie.\n\nAucune justification n'est demandée.\n\nUne réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point.\n\nLes cinq questions sont indépendantes.}\n\nUne chaîne de fabrication produit des pièces mécaniques. On estime que 4 \\% des pièces produites par cette chaîne sont défectueuses.\n\nOn choisit au hasard $n$ pièces produites par la chaîne de fabrication. \n\nLe nombre de pièces produites est suffisamment grand pour que ce choix puisse être assimilé à un tirage avec remise. \n\nOn note $X$ la variable aléatoire égale au nombre de pièces défectueuses tirées.\n\nDans les trois questions suivantes, on prend $n = 50$.\n\n• Quelle est la probabilité, arrondie au millième, de tirer au moins une pièce défectueuse ?\n\nX}\n**a. ** 1&**b. ** 0,870&**c. ** 0,600&**d. ** 0,599\\\nend{tabularx}\nend{center}\n\n• La probabilité $p(3 < X \\leqslant 7)$ est égale à :\n\nX}\n**a. **$p(X \\leqslant 7) - p(X > 3)$&\n**b. **$p(X \\leqslant 7) - p(X \\leqslant 3)$\n\n**c. **$p(X < 7)- p(X > 3)$&\n**d. **$p(X < 7) - p(X \\geqslant 3)$\nend{tabularx}\nend{center}\n\n• Quel est le plus petit entier naturel $k$ tel que la probabilité de tirer au plus $k$ pièces défectueuses soit supérieure ou égale à $95 \\%$ ?\n\nX}\n**a. **2&**b. **3&**c. **4&**d. **5\nend{tabularx}\nend{center}\nend{enumerate}\n\nDans les questions suivantes, $n$ ne vaut plus nécessairement $50$.\n\n• Quelle est la probabilité de ne tirer que des pièces défectueuses ?\n\nX}\n**a. **$0,04^n$&**b. **$0,96^n$&**c. **$1 - 0,04^n$ &**d. **$1 - 0,96^n$\nend{tabularx}\nend{center}\n\n• On considère la fonction Python ci-dessous. Que renvoie-t-elle ?\n\n \n**def** seuil (x) :\n\n n=1\n\n **while** 1-0.96**n $<$ x :\n\n n = n + 1\n\n **return** n\n \nend{tabularx}\nend{center}\n\n \n\n \n• Le plus petit nombre $n$ tel que la probabilité de tirer au moins une pièce défectueuse soit supérieure ou égale à x.\n \n• Le plus petit nombre $n$ tel que la probabilité de ne tirer aucune pièce défectueuse soit supérieure ou égale à x.\n \n• Le plus grand nombre $n$ tel que la probabilité de ne tirer que des pièces défectueuses soit supérieure ou égale à x.\n \n• Le plus grand nombre $n$ tel que la probabilité de ne tirer aucune pièce dé",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_seuil_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} \n 5 points}\n\nUne chaîne de fabrication produit des pièces mécaniques. On estime que 4 \\% des pièces produites par cette chaîne sont défectueuses.\n\nOn choisit au hasard $n$ pièces produites par la chaîne de fabrication. \n\nLe nombre de pièces produites est suffisamment grand pour que ce choix puisse être assimilé à un tirage avec remise. \n\nOn note $X$ la variable aléatoire égale au nombre de pièces défectueuses tirées.\n\nDans les trois questions suivantes, on prend $n = 50$.\n\n• \nOn a $p(X\\geqslant 1) = 1 - p(X = 0) = 1 - 0,04^0 \\times 0,96^{50} \\approx 1 - 0,1299 \\approx 0,8701$ soit 0,870 au millième près : réponse **b. **\n\n• La probabilité $p(3 < X \\leqslant 7)$ est égale à :\n$p(X \\leqslant 7) - p(x \\leqslant 3) \\approx 0,9992 - 0,8609$ soit 0,1383. Réponse **b. **\n\n• Quel est le plus petit entier naturel $k$ tel que la probabilité de tirer au plus $k$ pièces défectueuses soit supérieure ou égale à $95 \\%$ ?\n\nLa calculatrice donne $k = 4$, réponse **c.**\n\nDans les questions suivantes, $n$ ne vaut plus nécessairement $50$.\n\n• Quelle est la probabilité de ne tirer que des pièces défectueuses ?\n\nRéponse **a.**\n\n• On considère la fonction Python ci-dessous. Que renvoie-t-elle ?\n\nLa fonction donne le plus petit naturel $n$ tel que $1 - 0,96^n \\geqslant $ x.\n\nRéponse **a.**\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-sud-j2-ex1",
    "title": "Amérique du Sud 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Amérique du Sud",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2023-amerique-du-sud-j2-ex1-u1",
        "exerciseId": "generic-2023-amerique-du-sud-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "5 points}\n\n**Partie A**\n\nUn jeu proposé dans une fête foraine consiste à effectuer trois tirs successivement sur une cible mouvante.\n\nOn a constaté que :\n\n• [$\\bullet $] Si le joueur atteint la cible lors d'un tir alors il ne l'atteint pas lors du tir suivant dans 65 \\% des cas ;\n\n• [$\\bullet $] Si le joueur n'atteint pas la cible lors d'un tir alors il l'atteint lors du tir suivant dans 50 \\% des cas.\nend{itemize}\n\nLa probabilité qu'un joueur atteigne la cible lors de son premier tir est de $0,6$.\n\nemph{Pour tout évènement $A$, on note $p(A)$ sa probabilité et $\\overline{A}$ l'évènement contraire de $A$.}\n\nOn choisit au hasard un joueur à ce jeu de tirs.\n\nOn considère les évènements suivants:\n\n• [$\\bullet $] $A_1$ : « Le joueur atteint la cible lors du 1\\up{er} tir »\n\n• [$\\bullet $] $A_2$ : « Le joueur atteint la cible lors du 2e tir »\n\n• [$\\bullet $] $A_3$ : « Le joueur atteint la cible lors du 3e tir ».\nend{itemize}\n\n• Recopier et compléter, avec les probabilités correspondantes sur chaque branche, l'arbre pondéré ci-dessous modélisant la situation.\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 0.75cm,levelsep=3cm]{\\TR{}}\n{\\pstree{\\TR{$A_1$ }\\taput{$0,6$}}\n {\\pstree{\\TR{$A_{2}$ }}\n {\n \\TR{$A_{3} $}\n \\TR{$\\overline{A_{3} }$}\n }\n \\pstree{\\TR{$\\overline{A_{2} }$}}\n {\n \\TR{$A_{3} $}\n \\TR{$\\overline{A_{3} }$}\n }\n }\n\\pstree{\\TR{$\\overline{A_1}$ }}\n {\\pstree{\\TR{$A_{2}$ }}\n {\n \\TR{$A_{3} $}\n \\TR{$\\overline{A_{3} }$}\n }\n \\pstree{\\TR{$\\overline{A_{2}}$ }}\n {\n \\TR{$A_{3}$ }\n \\TR{$\\overline{A_{3} }$}\n }\n }\n}\nend{center}\n\nSoit $X$ la variable aléatoire qui donne le nombre de fois où le joueur atteint sa cible au cours\ndes trois tirs.\n\n• Montrer que la probabilité que le joueur atteigne exactement deux fois la cible au cours des trois tirs est égale à 0,4015.\n\n• L'objectif de cette question est de calculer l'espérance de la variable aléatoire $X$, notée $E(X)$.\n \n\n \n• Recopier et compléter le tableau ci-dessous donnant la loi de probabilité de la variable aléatoire $X$.\n\nX|}} \n$X = x_i$ &0 &1 &2 &3\n \n$p\\left(X = x_i\\right)$ &0,1& & & 0,0735\n \nend{tabularx}\nend{center}\n \n• Calculer $E(X)$.\n \n• Interpréter le résultat précédent dans le contexte de l'exercice.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn considère $N$, un entier naturel supérieur ou égal à 1.\n\nUn groupe de $N$ personnes se présente à ce stand pour jouer à ce jeu dans des conditions identi",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\n**Partie A**\n\nUn jeu proposé dans une fête foraine consiste à effectuer trois tirs successivement sur une cible mouvante.\n\nOn a constaté que :\n\n• [$\\bullet $] Si le joueur atteint la cible lors d'un tir alors il ne l'atteint pas lors du tir suivant dans 65 \\% des cas ;\n\n• [$\\bullet $] Si le joueur n'atteint pas la cible lors d'un tir alors il l'atteint lors du tir suivant dans 50 \\% des cas.\nend{itemize}\n\nLa probabilité qu'un joueur atteigne la cible lors de son premier tir est de $0,6$.\n\nOn choisit au hasard un joueur à ce jeu de tirs.\n\nOn considère les évènements suivants:\n\n• [$\\bullet $] $A_1$ : « Le joueur atteint la cible lors du 1\\up{er} tir »\n\n• [$\\bullet $] $A_2$ : « Le joueur atteint la cible lors du 2e tir »\n\n• [$\\bullet $] $A_3$ : « Le joueur atteint la cible lors du 3e tir ».\nend{itemize}\n\n• D'après le texte, pour $k=1$ ou $k=2$, on a:\n$P_{A_k}\\left (\\overline{A_{k+1}}\\right) =0,65$ et $P_{\\overline{A_k}}(A_{k+1}) =0,5$.\n\nDonc $P_{A_k}(A_{k+1}) =0,35$ et $P_{\\overline{A_k}}\\left (\\overline{A_{k+1}}\\right ) =0,5$.\n\nOn complète l'arbre pondéré ci-dessous modélisant la situation.\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 0.75cm,levelsep=3cm,nrot=:U]{\\TR{}}\n{\\pstree[nodesepA=2.5pt]{\\TR{$A_1$}\\naput{$0,6$}}\n {\\pstree{\\TR{$A_{2}$}\\naput{$0,35$}}\n {\n \\TR{$A_{3}$}\\naput{$0,35$}\n \\TR{$\\overline{A_{3}}$}\\nbput{$0,65$}\n }\n \\pstree{\\TR{$\\overline{A_{2}}$}\\nbput{$0,65$}}\n {\n \\TR{$A_{3}$}\\naput{$0,5$}\n \\TR{$\\overline{A_{3}}$}\\nbput{$0,5$}\n }\n }\n\\pstree[nodesepA=2.5pt]{\\TR{$\\overline{A_1}$}\\nbput{$0,4$}}\n {\\pstree{\\TR{$A_{2}$}\\naput{$0,5$}}\n {\n \\TR{$A_{3}$}\\naput{$0,35$}\n \\TR{$\\overline{A_{3}}$}\\nbput{$0,65$}\n }\n \\pstree{\\TR{$\\overline{A_{2}}$}\\nbput{$0,5$}}\n {\n \\TR{$A_{3}$}\\naput{$0,5$}\n \\TR{$\\overline{A_{3}}$}\\nbput{$0,5$}\n }\n }\n}\nend{center}\nend{enumerate}\n\nSoit $X$ la variable aléatoire qui donne le nombre de fois où le joueur atteint sa cible au cours des trois tirs.\n\n• La probabilité que le joueur atteigne deux fois la cible au cours des trois tirs est:\n\n$P(X=2)=P\\left (A_1 \\cap A_2 \\cap \\overline{A_3}\\right ) + P\\left (A_1 \\cap \\overline{A_2} \\cap A_3\\right ) + P\\left ( \\overline{A_1} \\cap A_2 \\cap A_3\\right )\n\n\\phantom{P(X=2)}\n=0,6\\times 0,35\\times 0,65 + 0,6\\times 0,65\\times 0,5 + 0,4\\times 0,5\\times 0,35 \n= 0,1365 + 0,195 + 0,07 \n\n\\phantom{P(X=2)}\n=0,4015 $\n\n• \n \n\n \n• On a vu que $P(X=2)=0,4015$; de plus $P(X=0)$ et $P(X=3)$ sont donnés dans le tableau. On a donc:\n \n$P(X=1)=1- \\left (P(X=0)+P(X=2)+P(X=3)\\strut\\right )\n= 1-\\left (0,1 + 0,4015 + 0,0735\\right )\n\n\\phantom{P(X=1)}\n= 1- 0,575\n= 0,425$ \n \nOn complète le tableau"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-sud-j2-ex2",
    "title": "Amérique du Sud 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Amérique du Sud",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2023-amerique-du-sud-j2-ex2-u1",
        "exerciseId": "generic-2023-amerique-du-sud-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "5 points}\n\nDans un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){} on considère les points :\n\n A$(1 ; 1 ; -4)$, B$(2 ; -1 ; -3)$, C$(0 ; -1 ; -1)$ et $\\Omega$(1 ; 1 ; 2).end{center}\n\n• Démontrer que les points A, B et C définissent un plan.\n\n• \n \n\n \n• Démontrer que le vecteur $\\vec{n}$ de coordonnées $\\begin{pmatrix}1\n1\n1end{pmatrix}$ est normal au plan (ABC).\n \n• Justifier qu'une équation cartésienne du plan (ABC) est $x + y + z + 2 = 0$.\n end{enumerate}\n\n• \n \n\n \n• Justifier que le point $\\Omega$ n'appartient pas au plan (ABC).\n \n• Déterminer les coordonnées du point H, projeté orthogonal du point $\\Omega$ sur le plan (ABC).\n end{enumerate}\n end{enumerate}\n\nOn admet que $\\Omega \\text{H} = 2\\sqrt 3$.\n\nOn définit la sphère $S$ de centre $\\Omega$ et de rayon $2\\sqrt 3$ comme l'ensemble de tous les points M de l'espace tels que $\\Omega\\text{M} = 2\\sqrt 3$.\n\n \n\n• Justifier, sans calcul, que tout point N du plan (ABC), distinct de H, n'appartient pas à la sphère $S$.\n\nOn dit qu'un plan $\\mathcal{P}$ est tangent à la sphère $S$ en un point K lorsque les deux conditions suivantes sont vérifiées :\n\n\\[\n\n\\bullet \\text{K} \\in \\mathcal{P} \\cap S\n\n\\bullet (\\Omega\\text{K}) \\perp \\mathcal{P}\nend{array}\n\\]\n\n• Soit le plan $\\mathcal{P}$ d'équation cartésienne $x +y - z - 6 = 0$ et le point K de coordonnées K(3 ; 3 ; 0).\n\nDémontrer que le plan $\\mathcal{P}$ est tangent à la sphère $S$ au point K.\n\n• On admet que les plans (ABC) et $\\mathcal{P}$ sont sécants selon une droite $(\\Delta)$.\n\nDéterminer une équation paramétrique de la droite $(\\Delta)$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nDans un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){} on considère les points :\n\n A$(1 ; 1 ; -4)$, B$(2 ; -1 ; -3)$, C$(0 ; -1 ; -1)$ et $\\Omega$(1 ; 1 ; 2).end{center}\n\n• \nLe vecteur $\\vec{AB}$ a pour coordonnées\n$\\begin{pmatrix}\n2-1 \n -1-1 \n-3-(-4)\nend{pmatrix}\n=\n\\begin{pmatrix}\n1 \n -2 \n 1\nend{pmatrix}$\n et le vecteur $\\vec{AC}$ a pour coordonnées\n$\\begin{pmatrix}\n0-1 \n -1-1 \n-1-(-4)\nend{pmatrix}\n=\n\\begin{pmatrix}\n-1 \n -2 \n 3\nend{pmatrix}$.\n\nCes deux vecteurs ne sont pas colinéaires, donc les points A, B et C ne sont pas alignés; ils définissent donc un plan.\n \n\n• \n \n\n \n• Soit $\\vec{n}$ le vecteur de coordonnées $\\begin{pmatrix}1\n1\n1end{pmatrix}$.\n \n\n• $\\vec{n}\\cdot \\vec{AB}=1\\times 1+1\\times (-2) +1\\times 1=0$ donc $\\vec{n}\\perp \\vec{AB}$;\n\n• $\\vec{n}\\cdot \\vec{AC}=1\\times (-1)+1\\times (-2) +1\\times 3=0$ donc $\\vec{n}\\perp \\vec{AC}$.\nend{list} \n\nLe vecteur $\\vec{n}$ est donc orthogonal à deux vecteurs directeurs du plan (ABC), donc c'est un vecteur normal au plan (ABC).\n \n \n• \nLe plan (ABC) a donc une équation cartésienne de la forme $x+y+z+d=0$. On détermine $d$ en utilisant le fait que le point A appartient au plan (ABC).\n\n$\\text{A}\\in (\\text{ABC})\n\\iff\nx_{\\text A} + y_{\\text A} + z_{\\text A} +d=0\n\\iff\n1+1-4+d=0\n\\iff d=2$\n\nLe plan (ABC) a donc pour équation cartésienne $x+y+z+2=0$.\n \n end{enumerate}\n \n\n• \n \n\n \n• \n$x_{\\Omega} + y_{\\Omega} + z_{\\Omega} +2 = 1+1-2+2=2\\neq 0$ donc $\\Omega n°tin (\\text{ABC})$.\n \n \n• Soit H le projeté orthogonal du point $\\Omega$ sur le plan (ABC).\n \nDonc $\\vec{$\\Omega$H}$ est un vecteur orthogonal au plan (ABC), donc il est colinéaire au vecteur $\\vec n$, et il a donc des coordonnées de la forme\n$\\begin{pmatrix}\nk \nk \nk\nend{pmatrix}$, où $k\\in\\mathbb{R}$.\n\nLes coordonnées de $\\vec{$\\Omega$H}$ sont\n$\\begin{pmatrix}\nx_{\\text H} - x_{\\Omega} \n y_{\\text H} - y_{\\Omega} \n z_{\\text H} - z_{\\Omega}\nend{pmatrix}\n=\n\\begin{pmatrix}\nx_{\\text H} - 1 \n y_{\\text H} -1 \n z_{\\text H} -2\nend{pmatrix}$.\n\nOn déduit donc que\n$\\left \\{\n\n l}\nx_{\\text H} -1& k\n\ny_{\\text H} -1& k\n\nz_{\\text H} -2& k \nend{array}\n\\right .$, c'est-à-dire\n$\\left \\{\n\n r}\nx_{\\text H} & 1+k\n\ny_{\\text H} & 1+k\n\nz_{\\text H} & 2+k \nend{array}\n\\right .$\n\nOr le point H appartient au plan (ABC) donc:\n$x_{\\text H} + y_{\\text H} + z_{\\text H} +2=0\n\\iff\n(1+k)+(1+k)+(2+k)+2=0\n\\iff\n6+3k=0\n\\iff\nk=-2$.\n\nLe point H a donc pour coordonnées\n$\\begin{pmatrix}\n1-2 \n 1-2 \n 2-2\nend{pmatrix}$\nsoit\n$\\begin{pmatrix}\n-1 \n -1 \n 0\nend{pmatrix}$.\n end{enumerate}\n end{enumerate}\n\nOn admet que $\\Omega \\text{H} = 2\\sqrt 3$.\nOn définit la sphère $S$ de centre $\\Omega$ et de rayon $2\\s"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-sud-j2-ex3",
    "title": "Amérique du Sud 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Amérique du Sud",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2023-amerique-du-sud-j2-ex3-u1",
        "exerciseId": "generic-2023-amerique-du-sud-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "5 points}\n\nSoit la suite $\\left(u_n\\right)$ définie par $u_0 = 0$ et, pour tout $n \\in \\mathbb{N}$, \n\\[u_{n+1} = 5u_n - 8n + 6.\\]\n\n• Calculer $u_1$ et $u_2$.\n\n• Soit $n$ un entier naturel.\n\nRecopier et compléter la fonction {\\ttfamily suite\\verb+_+u} d'argument {\\ttfamily n} ci-dessous, écrite en langage Python, afin qu'elle retourne la valeur de $u_n$.\n\nl}\ndef suite\\verb+_+u(n) : \n\n u = \\ldots\n\n for i in range(1,n+1) :\n\n \\vline u = \\ldots\n\n return u\nend{tabular}\nend{center}\n\n• \n \n\n \n• Démontrer par récurrence que, pour tout $n \\in \\mathbb{N} , u_n \\geqslant 2n$.\n \n• En déduire la limite de la suite $\\left(u_n\\right)$.\n \n• Soit $p \\in \\mathbb{N}^*$. Pourquoi peut-on affirmer qu'il existe au moins un entier $n_0$ tel que, pour tout entier naturel $n$ vérifiant, $n \\geqslant n_0$, $u_n \\geqslant 10^p$ ?\nend{enumerate}\n\n• Démontrer que la suite $\\left(u_n\\right)$ est croissante.\n\n• On considère la suite $\\left(v_n\\right)$, définie pour tout $n \\in \\mathbb{N}$, par $v_n = u_n - 2n + 1$.\n \n\n \n• En dessous de la fonction {\\ttfamily suite\\verb+_+u} précédente, on a écrit la fonction {\\ttfamily suite\\verb+_+v} ci-dessous :\n\nl}\ndef suite\\verb+_+v(n):\n\n L = []\n\n for i in range(n+1) :\n\n \\vline L.append(suite\\verb+_+u(i) - 2*i + 1)\n\n return L\nend{tabular}\nend{center}\n\nemph{La commande « L.append » permet de rajouter, en dernière position, un élément dans la liste L.}\n\nLorsqu'on saisit {\\ttfamily suite\\verb+_+v(5)} dans la console, on obtient l'affichage suivant :\n\n l}\n$>>>$ suite\\verb+_+v(5)\n\n$[1, 5, 25, 125, 625, 3125]$\n\nend{tabular}\nend{center}\n\nConjecturer, pour tout entier naturel $n$, l'expression de $v_{n+1}$ en fonction de $v_n$.\n\nDémontrer cette conjecture.\n \n• En déduire, pour tout entier naturel $n$, la forme explicite de $u_n$ en fonction de $n$.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_arbre_totales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nSoit la suite $\\left(u_n\\right)$ définie par $u_0 = 0$ et, pour tout $n \\in \\mathbb{N}$, \n$u_{n+1} = 5u_n - 8n + 6$.\n\n• \n\n• Pour $n=0$ on a:\n$u_1=u_{0+1}=5u_0 -8\\times 0 +6=0-0+6=6$\n\n• Pour $n=1$ on a: $u_2=u_{1+1}=5u_1 -8\\times 1 +6= 5\\times 6 -8+6=28$\nend{list}\n\n• Soit $n$ un entier naturel.\nOn complète la fonction {\\ttfamily suite\\verb+_+u} d'argument {\\ttfamily n} ci-dessous, écrite en langage Python, afin qu'elle retourne la valeur de $u_n$.\n\nl}\ndef suite\\verb+_+u(n) : \n\n u = \\blue 0\n\n for i in range(1,n+1) :\n\n \\vline u = \\blue 5*u - 8*(i-1) + 6\n\n return u\nend{tabular}\nend{center}\n\nemph{Rem}: il aurait sans doute été plus simple de donner comme algorithme:\n\nl}\ndef suite\\verb+_+u(n) : \n\n u = \\blue 0\n\n for i in \\red range(0,n) :\n\n \\vline u = \\blue 5*u - 8*i + 6\n\n return u\nend{tabular}\nend{center}\n\n• \n \n\n \n• Soit $\\mathcal{P}_n$ la propriété: $u_n \\geqslant 2n$.\n\n• **Initialisation**\n\nPour $n=0$, on a: $u_0=0$ et $2n=0$; donc $\\mathcal{P}_0$ est vraie.\n\n• **Hérédité**\n\nOn suppose que $u_n \\geqslant 2n$ pour $n\\geqslant 0$; c'est l'hypothèse de récurrence.\n\n$u_{n+1}=5u_n -8n+6 \\geqslant 5\\times (2n) -8n+6 = 2n+6 = 2(n+1)+4 \\geqslant 2(n+1)$\n\nDonc $\\mathcal{P}_{n+1}$ est vérifiée.\n\n• **Conclusion** \n\nLa propriété est vraie au rang 0, et elle est héréditaire pour tout $n\\geqslant 0$, donc, d'après le principe de récurrence, elle est vraie pour tout $n$.\nend{list} \n\nOn a donc démontré que, pour tout entier naturel $n$, on a: $u_n\\geqslant 2n$. \n \n \n• \n$\\lim _{n\\to +\\infty} 2n=+\\infty$ et $u_n\\geqslant 2n$ donc $\\lim _{n\\to +\\infty} u_n = +\\infty$.\n \n \n• Soit $p \\in \\mathbb{N}^*$.\n \n$\\lim _{n\\to +\\infty} u_n = +\\infty$ donc, d'après la définition de la limite vers $+\\infty$ d'une suite, pour tout réel $A>0$, il existe un rang $n_0$ à partir duquel tous les termes de la suite sont supérieurs à $A$; donc il existe un rang $n_0$ tel que si $n\\geqslant n_0$, alors $u_{n_0}\\geqslant 10^p$.\nend{enumerate}\n\n• \nPour tout $n$, on a:\n$u_{n+1}-u_n=5u_n-8n+6 -u_n = 4u_n - 8n +6$;\nor $u_n\\geqslant 2n$ donc $4u_n-8n\\geqslant 0$ et donc $u_{n+1}-u_n\\geqslant 6$.\n\nOn en déduit que la suite $(u_n)$ est croissante.\n\n• On considère la suite $\\left(v_n\\right)$, définie pour tout $n \\in \\mathbb{N}$, par $v_n = u_n - 2n + 1$.\n \n\n \n• En dessous de la fonction {\\ttfamily suite\\verb+_+u} précédente, on a écrit la fonction {\\ttfamily suite\\verb+_+v} ci-dessous :\n\nl}\ndef suite\\verb+_+v(n):\n\n L = []\n\n for i in range(n+1) :\n\n \\vline L.append(suite\\verb+_+u(i) - 2*i + 1)\n\n return L\nend{tabular}\nend{center}\n\nLorsqu'on saisit {\\ttfamily suite\\verb+_+v(5)} dans la console, on ob"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-amerique-du-sud-j2-ex4",
    "title": "Amérique du Sud 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Amérique du Sud",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Amérique du Sud, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Amérique du Sud).",
    "units": [
      {
        "id": "generic-2023-amerique-du-sud-j2-ex4-u1",
        "exerciseId": "generic-2023-amerique-du-sud-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "5 points}\n\nSoit la fonction $f$ définie sur $\\mathbb{R}$ par \n\\[f(x) = \\ln \\left(1 + \\text{e}^{-x}\\right) + \\frac14 x.\\]\n\nOn note $\\mathcal{C}_f$ la courbe représentative de la fonction $f$ dans un repère orthonormé (O; \\vec{i}, \\vec{j}){} du plan.\n\n**Partie A**\n\n• Déterminer la limite de $f$ en $+ \\infty$.\n\n• On admet que la fonction $f$ est dérivable sur $\\mathbb{R}$ et on note $f'$ sa fonction dérivée.\n \n\n \n• Montrer que, pour tout réel $x, f'(x) = \\frac{e^x - 3}{4\\left(e^x + 1\\right)}$.\n \n• En déduire les variations de la fonction $f$ sur $\\mathbb{R}$.\n \n• Montrer que l'équation $f(x) = 1$ admet une unique solution $\\alpha$ dans l'intervalle [2 ; 5].\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn admettra que la fonction $f'$ est dérivable sur $\\mathbb{R}$ et pour tout réel $x$,\n\n\\[f''(x) = \\frac{e^x}{\\left(e^x + 1\\right)^2}.\\]\n\nOn note $\\Delta$ la tangente à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$.\n\nDans le graphique ci-dessous, on a représenté la courbe $\\mathcal{C}_f$ la tangente $\\Delta$ et le quadrilatère MNPQ tel que M et N sont les deux points de la courbe $\\mathcal{C}_f$ d'abscisses respectives $\\alpha$ et $- \\alpha$, et Q et P sont les deux points de la droite $\\Delta$ d'abscisses respectives $\\alpha$ et $- \\alpha$.\n\n\\psset{unit=1.2cm,arrowsize=2pt 3}\n\n [Figure] \nend{center}\n\n• \n \n\n \n• Justifier le signe de $f''(x)$ pour $x \\in \\mathbb{R}$.\n \n• En déduire que la portion de la courbe $\\mathcal{C}_f$ sur l'intervalle $[-\\alpha ; \\alpha]$, est inscrite dans le quadrilatère MNPQ.\n end{enumerate}\n\n• \n \n\n \n• Montrer que $f(-\\alpha) = \\ln \\left(e^{-\\alpha} + 1\\right) + \\frac34 \\alpha$.\n \n• Démontrer que le quadrilatère MNPQ est un parallélogramme.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "5 points}\n\nSoit la fonction $f$ définie sur $\\mathbb{R}$ par \n$f(x) = \\ln \\left(1 + \\text{e}^{-x}\\right) + \\frac14 x.$\n\nOn note $\\mathcal{C}_f$ la courbe représentative de la fonction $f$ dans un repère orthonormé (O; \\vec{i}, \\vec{j}){} du plan.\n\n**Partie A**\n\n• \n\n• $\\lim _{x\\to +\\infty} e^{-x}=0$ donc $\\lim _{x\\to +\\infty} \\ln\\left (1+e^{-x}\\right ) = \\ln(1)=0$\n\n• $\\lim _{x\\to +\\infty} \\frac{1}{4}x=+\\infty$\nend{list}\n\nDonc $\\lim _{x\\to +\\infty} f(x) = +\\infty$.\n\n• On admet que la fonction $f$ est dérivable sur $\\mathbb{R}$ et on note $f'$ sa fonction dérivée.\n \n\n \n• \n$f'(x)=\\frac{-e^{-x}}{1+e^{-x}}+\\frac{1}{4}\n= \\frac{e^{x}\\times \\left (-e^{-x}\\right )}{e^{x}\\times \\left (1+e^{-x}\\right )}+\\frac{1}{4}\n= \\frac{-1}{e^{x}+1} + \\frac{e^{x}+1}{4\\left (e^{x}+1\\right )}\n= \\frac{-4+e^{x}+1}{4\\left (e^{x}+1\\right )}\n\n\\phantom{f'(x)}\n= \\frac{e^{x}-3}{4\\left (e^{x}+1\\right )}$\n \n \n• \nSur $\\mathbb{R}$, $f'(x)$ est du signe de $e^{x}-3$.\n\n$e^{x}-3\\geqslant 0\n\\iff\ne^{x}\\geqslant 3\n\\iff\nx \\geqslant \\ln(3)$\n\n• sur $\\left ] -\\infty ; \\ln(3)\\strut\\right [$, $f'(x)<0$ donc $f$ est strictement décroissante;\n\n• sur $\\left ] \\ln(3) ; +\\infty\\strut\\right [$, $f'(x)> 0$ donc $f$ est strictement croissante;\n\n• la fonction $f$ admet pour $x=\\ln(3)$ un minimum.\nend{list}\n\n \n• \n\n• $\\ln(3)\\approx 1,1$ donc $[2 ; 5] \\subset ]\\ln(3) ; +\\infty[$, et donc la fonction $f$ est strictement croissante sur $[2 ; 5]$.\n\n• $f(2)=\\ln\\left (1+e^{-2}\\right ) + \\frac{1}{4}\\times 2 \\approx 0,63$ donc $f(2)<1$.\n\n• $f(5)=\\ln\\left (1+e^{-5}\\right ) + \\frac{1}{4}\\times 5 \\approx 6,25$ donc $f(5)>1$. \n• De plus, la fonction $f$ est dérivable sur $\\mathbb{R}$ donc continue.\nend{list}\n \nD'après le corollaire du théorème des valeurs intermédiaires, on peut déduire que l'équation $f(x)=1$ admet une solution unique sur $[2 ; 5]$. On l'appelle $\\alpha$.\n end{enumerate}\n \nend{enumerate}\n\n**Partie B**\n\nOn admettra que la fonction $f'$ est dérivable sur $\\mathbb{R}$ et pour tout réel $x$,\n$f''(x) = \\frac{e^x}{\\left(e^x + 1\\right)^2}$.\n\nOn note $\\Delta$ la tangente à la courbe $\\mathcal{C}_f$ au point d'abscisse $0$.\n\nDans le graphique ci-dessous, on a représenté la courbe $\\mathcal{C}_f$ la tangente $\\Delta$ et le quadrilatère MNPQ tel que M et N sont les deux points de la courbe $\\mathcal{C}_f$ d'abscisses respectives $\\alpha$ et $- \\alpha$, et Q et P sont les deux points de la droite $\\Delta$ d'abscisses respectives $\\alpha$ et $- \\alpha$.\n\n\\psset{unit=1.2cm,arrowsize=2pt 3}\n\n [Figure] \nend{center}\n\n• \n \n\n \n• \n\n• $e^{x}>0$;\n\n• $e^{x}>0$ donc $e^{x}+1>0$ donc $\\left(e^x + 1\\right)^2>0$.\nend{list} \n\nDonc $f''(x"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-septembre-ex1",
    "title": "Polynésie 2023 (Septembre) — Exercice 1",
    "year": 2023,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session Septembre 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-septembre-ex1-u1",
        "exerciseId": "generic-2023-polynesie-septembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} 4 points \n Thème: probabilités}\n\nUne concession automobile vend des véhicules à moteur électrique et des véhicules à moteur thermique.\n\nCertains clients, avant de se rendre sur le site de la concession, ont consulté la plate- forme numérique de la concession. On a ainsi observé que :\n\n• [$\\bullet$ ]20 \\% des clients sont intéressés par les véhicules à moteur électrique et 80 \\% préfèrent s'orienter vers l'achat d'un véhicule à moteur thermique ;\n\n• [$\\bullet$ ]lorsqu'un client souhaite acheter un véhicule à moteur électrique, la probabilité pour que le client ait consulté la plate-forme numérique est de $0,5$ ;\n\n• [$\\bullet$ ]lorsqu'un client souhaite acheter un véhicule à moteur thermique, la probabilité pour que le client ait consulté la plate-forme numérique est de $0,375$.\nend{itemize}\n\nOn considère les évènements suivants:\n\n• [$\\bullet$ ]$C$ : « un client a consulté la plate-forme numérique » ;\n\n• [$\\bullet$ ]$E$ : « un client souhaite acquérir un véhicule à moteur électrique » ;\n\n• [$\\bullet$ ]$T$ : « un client souhaite acquérir un véhicule à moteur thermique ».\nend{itemize}\n\nLes clients font des choix indépendants les uns des autres.\n\n• \n \n\n \n• Calculer la probabilité qu'un client choisi au hasard souhaite acquérir un véhicule à moteur électrique et ait consulté la plate-forme numérique.\n \nOn pourra utiliser un arbre pondéré.\n \n• Démontrer que $P(C) = 0,4$.\n \n• On suppose qu'un client a consulté la plate-forme numérique.\n \nCalculer la probabilité que le client souhaite acheter un véhicule à moteur\nélectrique.\n end{enumerate}\n\n• La concession accueille quotidiennement $17$ clients en moyenne.\n\nOn note $X$ la variable aléatoire donnant le nombre de clients souhaitant acquérir un véhicule à moteur électrique.\n \n\n \n• Préciser la nature et les paramètres de la loi de probabilité suivie par $X$.\n \n• Calculer la probabilité qu'au moins trois des clients souhaitent acheter un véhicule à moteur électrique lors d'une journée.\n \nDonner le résultat arrondi à $10^{-2}$ près.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 4 points \n Thème: probabilités}\n\nUne concession automobile vend des véhicules à moteur électrique et des véhicules à moteur thermique.\n\nCertains clients, avant de se rendre sur le site de la concession, ont consulté la plate- forme numérique de la concession. On a ainsi observé que :\n\n• [$\\bullet$ ]20 \\% des clients sont intéressés par les véhicules à moteur électrique et 80 \\% préfèrent s'orienter vers l'achat d'un véhicule à moteur thermique ;\n\n• [$\\bullet$ ]lorsqu'un client souhaite acheter un véhicule à moteur électrique, la probabilité pour que le client ait consulté la plate-forme numérique est de $0,5$ ;\n\n• [$\\bullet$ ]lorsqu'un client souhaite acheter un véhicule à moteur thermique, la probabilité pour que le client ait consulté la plate-forme numérique est de $0,375$.\nend{itemize}\n\n• $C$ : « un client a consulté la plate-forme numérique » ;\n\n• $E$ : « un client souhaite acquérir un véhicule à moteur électrique » ;\n\n• $T$ : « un client souhaite acquérir un véhicule à moteur thermique ».\nend{list}\n\nLes clients font des choix indépendants les uns des autres.\n\n• \n \n\n \n• On résume les informations dans un arbre pondéré.\n\n \\pstree[treemode=R,nodesepA=0pt,nodesepB=4pt,levelsep=3.5cm,nrot=:U]{\\TR{}}\n {\n \\pstree[nodesepA=4pt]{\\TR{$E$}\\naput{$0,2$}}\n {\n \\TR{$C$}\\naput{$0,5$}\n \\TR{$\\overline{C}$}\\nbput{\\blue $1-0,5=0,5$} \n }\n \\pstree[nodesepA=4pt]{\\TR{$T$}\\nbput{$0,8$}}\n {\n \\TR{$C$}\\naput{$0,375$}\n \\TR{$\\overline{C}$}\\nbput{\\blue $1-0,375=0,625$} \n }\n}\n\nend{center}\n \nLa probabilité qu'un client choisi au hasard souhaite acquérir un véhicule à moteur électrique et ait consulté la plate-forme numérique est:\n\n$P(E\\cap C)= P(E)\\times P_{E}(C)=0,2\\times 0,5 = 0,1$.\n \n\n \n• \nD'après la formule des probabilités totales:\n\n$P(C)=P(E\\cap C) + P(T\\cap C)= 0,1+0,8\\times 0,375 = 0,4$.\n \n \n• On suppose qu'un client a consulté la plate-forme numérique; la probabilité qu'il souhaite acheter un véhicule à moteur électrique est :\n\n$P_{C}(E)= \\frac{P(E\\cap C)}{P(C)}=\\frac{0,1}{0,4} = 0,25$.\n end{enumerate}\n\n• La concession accueille quotidiennement $17$ clients en moyenne.\nOn note $X$ la variable aléatoire donnant le nombre de clients souhaitant acquérir un véhicule à moteur électrique.\n\n \n\n \n• \nLes clients font des choix indépendants les uns des autres, donc on a une répétition de 17 épreuves indépendantes dont la probabilité de succès de chacune est $p=0,2$.\n\nLa variable aléatoire $X$ suit donc la loi binomiale de paramètres $n=17$ et $p=0,2$.\n\n \n• La probabilité qu'au moins trois des clients souhaitent acheter un véhicule à moteur électrique lors d'une journée est $P(X\\g"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-septembre-ex2",
    "title": "Polynésie 2023 (Septembre) — Exercice 2",
    "year": 2023,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session Septembre 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-septembre-ex2-u1",
        "exerciseId": "generic-2023-polynesie-septembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} 6 points \n Thème: fonctions}\n\nemph{Les parties A et B peuvent être traitées indépendamment}\n\n**Partie A**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par\n\n\\[f(x) = \\left(x + \\frac12\\right)e^{-x} + x.\\]\n\n• Déterminer les limites de $f$ en $- \\infty$ et en $+ \\infty$.\n\n• On admet que $f$ est deux fois dérivable sur $\\mathbb{R}$.\n \n\n \n• Démontrer que, pour tout $x \\in \\mathbb{R}$,\n \n\\[f''(x) = \\left(x - \\frac32\\right) e^{-x}.\\]\n\n \n• En déduire les variations et le minimum de la fonction $f'$ sur $\\mathbb{R}$.\n \n• Justifier que pour tout $x \\in \\mathbb{R}, f'(x) > 0$.\n \n• En déduire que l'équation $f(x) = 0$ admet une unique solution sur $\\mathbb{R}$.\n \n• Donner une valeur arrondie à $10^{-3}$ de cette solution.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn considère une fonction $h$, définie et dérivable sur $\\mathbb{R}$, ayant une expression de la forme \n\n$h(x)= (ax + b)e^{-x} + x$, où $a$ et $b$ sont deux réels.end{center}\n\nDans un repère orthonormé ci-après figurent:\n\n• [$\\bullet$ ]la courbe représentative $\\mathcal{C}_h$ de la fonction $h$ ;\n\n• [$\\bullet$ ]les points A et B de coordonnées respectives $(-2 ; -2,5)$ et (2 ; 3,5).\nend{itemize}\n\n\\psset{unit=0.8cm}\n [Figure] \nend{center}\n\n• Conjecturer, avec la précision permise par le graphique, les abscisses des éventuels points d'inflexion de la courbe représentative de la fonction $h$.\n\n• Sachant que la fonction $h$ admet sur $\\mathbb{R}$ une dérivée seconde d'expression\n\n\\[h''(x) = - \\frac32 e^{- x} + xe^{- x}.\\]\n\nvalider ou non la conjecture précédente.\n\n• Déterminer une équation de la droite (AB).\n\n• Sachant que la droite (AB) est tangente à la courbe représentative de la fonction\n$h$ au point d'abscisse 0, en déduire les valeurs de $a$ et $b$.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_vecteurs_bases",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 6 points \n Thème: fonctions}\n\n**Partie A**\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par\n$f(x) = \\left(x + \\frac12\\right)e^{-x} + x.$\n\n• On détermine les limites de $f$ en $- \\infty$ et en $+ \\infty$.\n\n• Limite en $-\\infty$\n\n$\\left .\n\n\\left .\n\n\\lim_{x\\to -\\infty} \\left (x+\\frac{1}{2}\\right )=-\\infty\n\n\\lim_{x\\to -\\infty} e^{-x} = +\\infty\n\nend{array}\n\\right \\}\n\\lim_{x\\to -\\infty} \\left (x+\\frac{1}{2}\\right ) e^{-x}=-\\infty\n\n\\lim_{x\\to -\\infty} x = -\\infty\nend{array}\n\\right \\}\n\\text{ donc }\\lim_{x\\to -\\infty} f(x)=-\\infty$\n\n• Limite en $+\\infty$\n\n$f(x)= xe^{-x} + \\frac{1}{2}e^{-x} +x$.\nOn sait que $\\lim_{x\\to +\\infty} e^{-x}=0$ et que\n\n$\\lim_{x\\to +\\infty} \\frac{e^{x}}{x}=+\\infty$ donc $\\lim_{x\\to +\\infty} \\frac{x}{e^{x}}=0$ donc $\\lim_{x\\to +\\infty} xe^{-x}=0$.\n\n$\\left .\n\n\\lim_{x\\to +\\infty} x e^{-x}=0\n\n\\lim_{x\\to +\\infty} \\frac{1}{2}e^{-x} = 0\n\n\\lim_{x\\to +\\infty} x = +\\infty\nend{array}\n\\right \\}\n\\text{ donc }\\lim_{x\\to +\\infty} f(x)=+\\infty$\nend{list}\n\n• On admet que $f$ est deux fois dérivable sur $\\mathbb{R}$.\n \n\n \n• \nPour tout $x$ de $\\mathbb{R}$, $f(x)= \\left (x+\\frac{1}{2}\\right )e^{-x} +x$ donc\n\n$f'(x)=1\\times e^{-x} + \\left (x+\\frac{1}{2}\\right )\\times (-1) e^{-x} + 1\n= \\left ( -x +\\frac{1}{2}\\right )e^{-x}+1$, et donc\n\n$f''(x)= -1\\times e^{-x} + \\left (-x+\\frac{1}{2}\\right )\\times (-1) e^{-x}\n= \\left ( x-\\frac{3}{2}\\right )e^{-x}$. \n\n \n• \nLe signe de $f''$ donne les variations de $f'$.\n\nPour tout $x$, $e^{-x}>0$ donc $f''(x)$ est du signe de $\\left (x-\\frac{3}{2}\\right )$.\n\n• Si $x<\\frac{3}{2}$, $f''(x)<0$ donc $f'$ est décroissante;\n\n• Si $x>\\frac{3}{2}$, $f''(x)>0$ donc $f'$ est croissante;\n\n• Si $x=\\frac{3}{2}$, $f''(x)=0$ donc $f'$ admet un minimum égal à \n\n$f'\\left (\\frac{3}{2}\\right ) = \\left (-\\frac{3}{2} + \\frac{1}{2}\\right )e^{-\\frac{3}{2}}+1=1-e^{-\\frac{3}{2}}$.\nend{list}\n\n \n• \nLa fonction $f'$ admet pour minimum\n\n$f'\\left (\\frac{3}{2}\\right ) =1-e^{-\\frac{3}{2}} \\approx 0,78>0$; donc pour tout $x \\in \\mathbb{R}, f'(x) > 0$.\n \n \n• \n\n• La fonction $f$ est dérivable sur $\\mathbb{R}$ donc continue sur $\\mathbb{R}$.\n\n• Pour tout réel $x$, $f'(x)>0$ donc la fonction $f$ est strictement croissante sur $\\mathbb{R}$.\n\n• $\\lim_{x\\to -\\infty} f(x)=-\\infty$\n\n• $\\lim_{x\\to +\\infty} f(x)=+\\infty$\nend{list} \n\nDonc, d'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x) = 0$ admet une solution unique dans $\\mathbb{R}$.\n \n \n• \nOn appelle $\\alpha$ la solution de l'équation $f(x) = 0$.\n\n$\\left .\n\nf(-1)\\approx -2,36<0\n\nf(0)=0,5>0\nend{array}\n\\right \\}\n\\text{ donc } \\alpha\\in \\left [-1 ; 0\\strut\\right ]$\n \n$\\left .\n\nf("
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-septembre-ex3",
    "title": "Polynésie 2023 (Septembre) — Exercice 3",
    "year": 2023,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session Septembre 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-septembre-ex3-u1",
        "exerciseId": "generic-2023-polynesie-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} 5 points \n Thème: suites, algorithmique}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par \n\n\\[f(x) = \\frac34 x^2 - 2x + 3.\\]\n\n• Dresser le tableau de variations de $f$ sur $\\mathbb{R}$.\n\n• En déduire, que pour tout $x$ appartenant à l'intervalle $\\left[\\frac43 ; 2\\right]$, $f(x)$ appartient à l'intervalle $\\left[\\frac43 ; 2\\right]$.\n\n• Démontrer que pour tout $x$ réel, $x \\leqslant f(x)$.\n\nPour cela, on pourra démontrer que pour tout réel $x$ :\n\n\\[f(x) - x = \\frac34(x - 2)^2.\\]\n\nend{enumerate}\n\nOn considère la suite $\\left(u_n\\right)$ définie par un réel $u_0$ et pour tout entier naturel $n$ :\n\\[u_{n+1} = f\\left(u_n\\right).\\]\n\nOn a donc, pour tout entier naturel $n$,\n\n\\[u_{n+1} = \\frac34 u_n^2 - 2u_n + 3.\\]\n\n• Étude du cas: $\\frac43 \\leqslant u_0 \\leqslant 2$.\n \n\n \n• Démontrer par récurrence que, pour tout entier naturel $n$,\n\\[u_n \\leqslant u_{n+1} \\leqslant 2.\\]\n\n \n• En déduire que la suite $\\left(u_n\\right)$ est convergente.\n \n• Prouver que la limite de la suite est égale à 2.\n end{enumerate}\n\n• Étude du cas particulier : $u_0 = 3$.\n\nOn admet que dans ce cas la suite $\\left(u_n\\right)$ tend vers $+\\infty$.\n\nRecopier et compléter la fonction « \\texttt{seuil} » suivante écrite en Python, afin qu'elle renvoie la plus petite valeur de $n$ telle que $u_n$ soit supérieur ou égal à 100.\n\n\\texttt{\n\n \ndef seuil() :\n\n u = 3\n\n n = 0\n\n while \\ldots\n\n u = \\ldots\n\n n = \\ldots\n\n return n\n \nend{tabular}}\nend{center}\n\n• Étude du cas : $u_0 > 2$.\n\nÀ l'aide d'un raisonnement par l'absurde, montrer que $\\left(u_n\\right)$ n'est pas convergente.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_seuil_algo",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points \n Thème: suites, algorithmique}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par \n$f(x) = \\frac34 x^2 - 2x + 3.$\n\n• \n$f'(x)=\\frac{3}{2}x -2 = \\frac{3}{2}\\left (x-\\frac{4}{3}\\right )$, donc $f'(x)$ est du signe de $x-\\frac{4}{3}$ donc s'annule et change de signe pour $x=\\frac{4}{3}$.\n\n$f$ est une fonction polynôme donc:\n\n$\\lim_{x\\to -\\infty} f(x) = \\lim_{x\\to -\\infty} \\frac{3}{4}x^2 = +\\infty$\net\n$\\lim_{x\\to +\\infty} f(x) = \\lim_{x\\to +\\infty} \\frac{3}{4}x^2 = +\\infty$.\n\nDe plus, $f\\left(\\frac43\\right) = \\frac34 \\times \\frac43 \\times \\frac43 - 2\\times \\frac43 + 3 = \\frac43 - \\frac83 + \\frac93 = \\frac53$.\n\nOn établit le tableau des variations de $f$:\n\n{\\renewcommand{\\arraystretch}{1.3}\n\\psset{nodesep=3pt,arrowsize=2pt 3} \n\\defesp{\\hspace*{1.5cm}}\n\\def\\hauteur{0pt}\n$\n c|}\n \n x & -\\infty & esp & \\frac{4}{3} & esp & +\\infty \n\n \nx-\\frac{4}{3} & & \\pmb{-} & \\vline\\hspace{-2.7pt}0 & \\pmb{+} & \n\n \nf'(x) & & \\pmb{-} & \\vline\\hspace{-2.7pt}0 & \\pmb{+} & \n \n \n & \\mathbb{R}node{max1}{+\\infty} & & & & \\mathbb{R}node{max2}{+\\infty} \n\nf(x) & & & & & \\rule{0pt}{\\hauteur} \n\n & & & \\mathbb{R}node{min}{\\frac{5}{3}} & & \\rule{0pt}{\\hauteur}\n\\ncline{->}{max1}{min} \\ncline{->}{min}{max2}\n\n \nend{array}$\n}\nend{center}\n\n• \nD'après le résultat précédent la fonction $f$ est croissante sur l'intervalle $\\left[\\frac43 ; 2\\right]$.\n\nOn a donc : $\\frac43 \\leqslant x \\leqslant 2 \\Longrightarrow f\\left(\\frac43\\right) \\leqslant f(x) \\leqslant f(2)$.\n\nOr $f\\left(\\frac43\\right) = \\frac53$ et $f(2) = \\frac34 \\times 4 - 2 \\times 2 + 3 = 3 - 4 + 3 = 2$.\n\nDonc $\\frac53 \\leqslant f(x) \\leqslant 2$ et emph{a fortiori} : $\\frac43 \\leqslant f(x) \\leqslant 2$.\n\n• \n\n$f(x)-x = \\frac{3}{4} x^2 -2x+3-x = \\frac{3}{4}x^2 - 3x +3 = \\frac{3}{4}\\left ( x^2 -4x+4 \\right ) = \\frac{3}{4} \\left (x-2\\right )^2$ \n\nPour tout réel $x$, $(x-2)^2\\geqslant 0$ donc $f(x)-x \\geqslant 0$ donc $x\\leqslant f(x)$.\nend{enumerate}\n\nOn considère la suite $\\left(u_n\\right)$ définie par un réel $u_0$ et pour tout $n\\in\\mathbb{N}$ : $u_{n+1} = f\\left(u_n\\right).$\n\nOn a donc, pour tout entier naturel $n$,\n$u_{n+1} = \\frac34 u_n^2 - 2u_n + 3.$\n\n• Étude du cas: $\\frac43 \\leqslant u_0 \\leqslant 2$.\n \n\n \n• On va démontrer par récurrence que la propriété $u_n \\leqslant u_{n+1} \\leqslant 2$ est vraie pour tout entier naturel $n$.\n\n• **Initialisation**\n\nD'après la question précédente, pour $x\\in\\left [ \\frac{4}{3} ; 2\\right ]$, on a $x\\leqslant f(x)$. \n\nOr $u_0\\in\\left [ \\frac{4}{3} ; 2\\right ]$ donc $u_0\\leqslant f(u_0)$, ce qui revient à $u_0\\leqslant u_1$.\n\nDe plus, si $x\\in\\left [ \\frac{4}{3} ; 2\\right ]$, $f(x)\\i"
      },
      {
        "id": "generic-2023-polynesie-septembre-ex3-u-python",
        "exerciseId": "generic-2023-polynesie-septembre-ex3",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "On admet que dans ce cas la suite $\\left(u_n\\right)$ tend vers $+\\infty$.\n\nRecopier et compléter la fonction « \\texttt{seuil} » suivante écrite en Python, afin qu'elle renvoie la plus petite valeur de $n$ telle que $u_n$ soit supérieur ou égal à 100.\n\n\\texttt{\n\n \ndef seuil() :\n\n u = 3\n\n n = 0\n\n while \\ldots\n\n u = \\ldots",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} 5 points \n Thème: suites, algorithmique}\n\nOn considère la fonction $f$ définie sur $\\mathbb{R}$ par \n$f(x) = \\frac34 x^2 - 2x + 3.$\n\n• \n$f'(x)=\\frac{3}{2}x -2 = \\frac{3}{2}\\left (x-\\frac{4}{3}\\right )$, donc $f'(x)$ est du signe de $x-\\frac{4}{3}$ donc s'annule et change de signe pour $x=\\frac{4}{3}$.\n\n$f$ est une fonction polynôme donc:\n\n$\\lim_{x\\to -\\infty} f(x) = \\lim_{x\\to -\\infty} \\frac{3}{4}x^2 = +\\infty$"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-septembre-ex4",
    "title": "Polynésie 2023 (Septembre) — Exercice 4",
    "year": 2023,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 4,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session Septembre 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-septembre-ex4-u1",
        "exerciseId": "generic-2023-polynesie-septembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} 5 points \n Thème: géométrie dans l'espace}\n\nemph{Cet exercice est un questionnaire à choix multiples.\n Pour chacune des questions suivantes, une seule des quatre réponses proposées est exacte.\n Une réponse fausse, une réponse multiple ou l'absence de réponse à une question ne rapporte ni n'enlève de point \n Pour répondre, indiquer sur la copie le numéro de la question traitée et la lettre de la réponse choisie.\n Aucune justification n'est demandée.}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){} dans lequel on considère :\n\n• [$\\bullet$ ] les points A$(6 ; -6 ; 6)$, B$(-6 ; 0 ; 6)$ et C$(-2 ; -2 ; 11)$.\n\n• [$\\bullet$ ] la droite $(d)$ orthogonale aux deux droites sécantes (AB) et (BC) et passant par le point A ;\n\n• [$\\bullet$ ] la droite $\\left(d'\\right)$ de représentation paramétrique :\n\n\\[\\left\\{\n\nx &=& -6 - 8t\n\ny &=& \\phantom{-6 -}4t,\n\nz &=& \\phantom{-}6 + 5t\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}.\\]\nend{itemize}\n\n**Question 1**\n\nParmi les vecteurs suivants, lequel est un vecteur directeur de la droite $(d)$ ?\n\n}\n**a. ** $\\vec{u_1}\\begin{pmatrix}-6\n3\n0end{pmatrix}$&\n**b. ** $\\vec{u_2}\\begin{pmatrix}1\n2\n6end{pmatrix}$&\n**c. ** $\\vec{u_3}\\begin{pmatrix}1\n2\n0,2end{pmatrix}$&\n**d. ** $\\vec{u_4}\\begin{pmatrix}1\n2\n0end{pmatrix}$\nend{tabularx}\nend{center}\n\n**Question 2**\n\nParmi les équations suivantes, laquelle est une représentation paramétrique de la droite (AB) ?\n\n}\n**a. **$\\left\\{\n\nx &=& 2t + 6\n\ny &=&-6\n\nz&=&t+6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$&\n**b. **$\\left\\{\n\nx &=& 2t - 6\n\ny &=&- 6\n\nz&=&- t - 6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$\n\n**c. **$\\left\\{\n\nx &=& 2t + 6\n\ny &=&-t -6\n\nz&=&6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$&\n**d. **$\\left\\{\n\nx &=& 2t + 6\n\ny &=&t - 6\n\nz&=&6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$\nend{tabularx}\nend{center}\n\n**Question 3**\n\nUn vecteur directeur de la droite $\\left(d'\\right)$ est :\n\n}\n**a. ** $\\vec{v_1}\\begin{pmatrix}-6\n0\n6end{pmatrix}$&\n**b. ** $\\vec{v_2}\\begin{pmatrix}-14\n4\n11end{pmatrix}$&\n**c. ** $\\vec{v_3}\\begin{pmatrix}8\n-4\n-5end{pmatrix}$&\n**d. ** $\\vec{v_4}\\begin{pmatrix}8\n4\n5end{pmatrix}$\nend{tabularx}\nend{center}\n\n**Question 4**\n\nLequel des quatre points suivants appartient à la droite $\\left(d'\\right)$ ?\n\n}\n**a. **M$_1(50 ; -28 ; -29)$&**b. **M$_2(-14 ; -4 ; 1)$\n\n**c. **M$_3(2 ; -4 ; -1)$& **d. **M$_4 (-3 ; 0 ; 3)$\nend{tabularx}\nend{cent",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_droite_intersection",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points \n Thème: géométrie dans l'espace}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}){} dans lequel on considère :\n\n• [$\\bullet$ ] les points A$(6 ; -6 ; 6)$, B$(-6 ; 0 ; 6)$ et C$(-2 ; -2 ; 11)$.\n\n• [$\\bullet$ ] la droite $(d)$ orthogonale aux deux droites sécantes (AB) et (BC) et passant par le point A ;\n\n• [$\\bullet$ ] la droite $\\left(d'\\right)$ de représentation paramétrique :\n\n\\[\\left\\{\n r l}\nx & -6 - 8t\n\ny & 4t & \\text{avec } t \\in \\mathbb{R}.\n\nz & 6 + 5t\nend{array}\\right.\\]\nend{itemize}\n\n**Question 1**\n\nParmi les vecteurs suivants, lequel est un vecteur directeur de la droite $(d)$ ?\n\n}\n**a. ** $\\vec{u_1}\\begin{pmatrix}-6\n3\n0end{pmatrix}$&\n**b. ** $\\vec{u_2}\\begin{pmatrix}1\n2\n6end{pmatrix}$&\n**c. ** $\\vec{u_3}\\begin{pmatrix}1\n2\n0,2end{pmatrix}$&\n**d. ** $\\vec{u_4}\\begin{pmatrix}1\n2\n0end{pmatrix}$\nend{tabularx}\nend{center}\n\n} | p{0.92\\linewidth}}\nIl faut déterminer quel vecteur est orthogonal à la fois à $\\vec{AB}$ et à $\\vec{BC}$.\n\n$\\vec{AB} \\begin{pmatrix} -12\n6\n0 end{pmatrix}$ et\n$\\vec{BC} \\begin{pmatrix} 4\n-2\n5 end{pmatrix}$\n\n$\\vec{u_4}\\cdot\\vec{AB}=1\\times (-12)+2\\times 6 + 0\\times 0=0$ donc $\\vec{u_4}\\perp \\vec{AB}$\n\n$\\vec{u_4}\\cdot\\vec{BC}=1\\times 4+2\\times (-2) + 0\\times 5=0$ donc $\\vec{u_4}\\perp \\vec{BC}$\n\n**Réponse d.**\nend{tabular}\n\n**Question 2**\n\nParmi les équations suivantes, laquelle est une représentation paramétrique de la droite (AB) ?\n\n}\n**a. **$\\left\\{\n r}\nx & 2t + 6\n\ny &-6\n\nz& t+6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$&\n**b. **$\\left\\{\n r}\nx & 2t - 6\n\ny &- 6\n\nz&- t - 6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$\n\n**c. **$\\left\\{\n r}\nx & 2t + 6\n\ny &-t -6\n\nz& 6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$&\n**d. **$\\left\\{\n r}\nx & 2t + 6\n\ny & t - 6\n\nz& 6\nend{array}\\right. \\text{avec } t \\in \\mathbb{R}$\nend{tabularx}\nend{center}\n\n} | p{0.92\\linewidth}}\nLa droite (AB) a pour vecteur directeur $\\vec{AB}$ et parmi les quatre propositions, le seul vecteur colinéaire à $\\vec{AB}$ est celui de coordonnées $(2 ; -1 ; 0)$ correspondant à la réponse c.\n\n**Réponse c.**\nend{tabular}\n\n**Question 3**\n\nUn vecteur directeur de la droite $\\left(d'\\right)$ est :\n\n}\n**a. ** $\\vec{v_1}\\begin{pmatrix}-6\n0\n6end{pmatrix}$&\n**b. ** $\\vec{v_2}\\begin{pmatrix}-14\n4\n11end{pmatrix}$&\n**c. ** $\\vec{v_3}\\begin{pmatrix}8\n-4\n-5end{pmatrix}$&\n**d. ** $\\vec{v_4}\\begin{pmatrix}8\n4\n5end{pmatrix}$\nend{tabularx}\nend{center}\n\n} | p{0.92\\linewidth}}\nUn vecteur directeur de la droite $\\left(d'\\right)$ est \n$\\vec{v} \\begin{pmatrix} -8\n4\n5 end{pmatrix}$ qui est l'opposé du vecteur $\\vec{v_3}$.\n\n**Réponse c.**\nend{tabular}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-juin-ex1",
    "title": "Polynésie 2023 (Juin) — Exercice 1",
    "year": 2023,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session Juin 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-juin-ex1-u1",
        "exerciseId": "generic-2023-polynesie-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} 4 points \n Thème: probabilités}\n\nemph{Les parties {\\rm A} et {\\rm B} peuvent être traitées indépendamment}\n\nLes utilisateurs de vélo d'une ville sont classés en deux catégories disjointes:\n\n• [$\\bullet $]ceux qui utilisent le vélo dans leurs déplacements professionnels ;\n\n• [$\\bullet $]ceux qui utilisent le vélo uniquement pour leurs loisirs.\nend{itemize}\n\nUn sondage donne les résultats suivants:\n\n• [$\\bullet $]21 \\% des utilisateurs ont moins de 35 ans.\n\nParmi eux, 68 \\% utilisent leur vélo uniquement pour leurs loisirs alors que les autres l'utilisent dans leurs déplacements professionnels ;\n\n• [$\\bullet $]parmi les 35 ans ou plus, seuls 20 \\% utilisent leur vélo dans leurs déplacements professionnels, les autres l'utilisent uniquement pour leurs loisirs.\nend{itemize}\n\nOn interroge au hasard un utilisateur de vélo de cette ville.\n\nDans tout l'exercice on considère les évènements suivants:\n\n• [$\\bullet $]$J$ : « la personne interrogée a moins de 35 ans » ;\n\n• [$\\bullet $]$T$ : « la personne interrogée utilise le vélo dans ses déplacements professionnels » ;\n\n• [$\\bullet $]$\\overline{J}$ et $\\overline{T}$ sont les évènements contraires de $J$ et $T$.\nend{itemize}\n\n**Partie A**\n\n• Calculer la probabilité que la personne interrogée ait moins de $35$ ans et utilise son vélo dans ses déplacements professionnels.\n\nemph{On pourra s'appuyer sur un arbre pondéré.}\n\n• Calculer la valeur exacte de la probabilité de $T$.\n\n• On considère à présent un habitant qui utilise son vélo dans ses déplacements professionnels.\n\nDémontrer que la probabilité qu'il ait moins de 35 ans est $0,30$ à $10^{-2}$ près.\nend{enumerate}\n\n**Partie B**\n\nDans cette partie, on s'intéresse uniquement aux personnes utilisant leur vélo dans leurs déplacements professionnels.\n\nOn admet que 30 \\% d'entre elles ont moins de $35$ ans.\n\nOn sélectionne au hasard parmi elles un échantillon de $120$ personnes auxquelles on va soumettre un questionnaire supplémentaire. \n\nOn assimile la sélection de cet échantillon à un tirage aléatoire avec remise.\n\nOn demande à chaque individu de cet échantillon son âge.\n\nX représente le nombre de personnes de l'échantillon ayant moins de $35$ ans.\n\nemph{Dans cette partie, les résultats seront arrondis à $10^{-3}$ près.}\n\n• Déterminer la nature et les paramètres de la loi de probabilité suivie par $X$.\n\n• Calculer la probabilité qu'au moins $50$ utilisateurs de vélo parm",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 4 points \n Thème: probabilités}\n\n**Partie A**\n\nLa situation peut se traduire par l'arbre pondéré suivant :\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 1cm,levelsep=2.5cm]{\\TR{}}\n{\\pstree{\\TR{$J$ }\\taput{0,21}}\n {\\TR{$T$}\\taput{0,32}\n \\TR{$\\overline{T}$}\\tbput{0,68}\n }\n\\pstree{\\TR{$\\overline{J}$ }\\tbput{0,79}}\n {\\TR{$T$}\\taput{0,20}\n \\TR{$\\overline{T}$}\\tbput{0,80}\n }\n}\nend{center}\n\n• On calcule : $p(J \\cap T) = p(J) \\times p_J(T) = 0,21 \\times 0,32 = 0,0672$.\n\n• On a de même $p\\left(\\overline{J} \\cap T \\right) = p\\left(\\overline{J}\\right) \\times p_{\\overline{J}}(T) = 0,79 \\times 0,20 = 0,158$.\n\nD'après la loi des probabilités totales :\n\n$p(T) = p(J \\cap T) + p\\left(\\overline{J} \\cap T \\right) = 0,0672 + 0,158 = 0,2252$.\n\n• Il faut trouver la probabilité conditionnelle :\n\n$p_T(J) = \\frac{p(T \\cap J)}{p(T)} = \\frac{p(J \\cap T)}{p(T)} = \\frac{0,0672}{00,2252} \\approx 0,298$, soit 0,30 au centième près.\nend{enumerate}\n\n**Partie B**\n\n• On suppose que la population de la ville est assez importante pour que la sélection de 120 personnes puisse être assimilé à un tirage avec remise de 120 personnes chacune d'elles ayant une probabilité d'avoir moins de 35 ans de 0,30.\n\nLa loi de probabilité de $X$ suit donc une loi binomiale $\\mathcal{B}(120 ; 0,30)$.\n\n• La calculatrice donne $p(X \\geqslant 50) = 1 - p(X \\leqslant 49) \\approx 0,0044$.\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-juin-ex2",
    "title": "Polynésie 2023 (Juin) — Exercice 2",
    "year": 2023,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session Juin 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-juin-ex2-u1",
        "exerciseId": "generic-2023-polynesie-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} 5 points \n Thème: géométrie dans l'espace}\n\nL'espace est muni d'un repère orthonormée (O; \\vec{i}, \\vec{j}, \\vec{k}).\n\nOn considère:\n\n• [$\\bullet $]$d_1$ la droite passant par le point H(2 ; 3 ; 0) et de vecteur directeur $\\vec{u}\\begin{pmatrix}1\n-1\n1end{pmatrix}$ ;\n\n• [$\\bullet $]$d_2$ la droite de représentation paramétrique :\n\\[\\left\\{\n\nx &=& 2k - 3\n\ny &=&k\n\nz &=&5\nend{array}\\right. \\text{où } k \\text{décrit } \\mathbb{R}.\\]\nend{itemize}\n\nLe but de cet exercice est de déterminer une représentation paramétrique d'une droite $\\Delta$ qui soit perpendiculaire aux droites $d_1$ et $d_2$.\n\n• \n \n\n \n• Déterminer un vecteur directeur $\\vec{v}$ de la droite $d_2$. \n \n• Démontrer que les droites $d_1$ et $d_2$ ne sont pas parallèles. \n \n• Démontrer que les droites $d_1$ et $d_2$ ne sont pas sécantes. \n \n• Quelle est la position relative des droites $d_1$ et $d_2$ ?\n end{enumerate}\n\n• \n \n\n \n• Vérifier que le vecteur $\\vec{w}\\begin{pmatrix}-1\n2\n3end{pmatrix}$ est orthogonal à $\\vec{u}$ et à $\\vec{v}$.\n \n• On considère le plan $P$ passant par le point H et dirigé par les vecteurs $\\vec{u}$ et $\\vec{w}$.\n \nOn admet qu'une équation cartésienne de ce plan est :\n\\[5x + 4y - z - 22 = 0.\\]\n\nDémontrer que l'intersection du plan $P$ et de la droite $d_2$ est le point M(3 ; 3 ; 5).\n end{enumerate}\n\n• Soit $\\Delta$ la droite de vecteur directeur $\\vec{w}$ passant par le point M. \n\nUne représentation paramétrique de $\\Delta$ est donc donnée par:\n\n\\[\\left\\{\n\nx &=&- r + 3 \n\ny &= &2r + 3\n\nz &=& 3r + 5\nend{array}\\right. \\text{où } r \\text{décrit }\\mathbb{R}.\\]\n\n \n\n \n• Justifier que les droites $\\Delta$ et $d_1$ sont perpendiculaires\nen un point L dont on déterminera les coordonnées.\n \n• Expliquer pourquoi la droite $\\Delta$ est solution du problème posé.\n end{enumerate}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_droite_intersection",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points \n Thème: géométrie dans l'espace}\n\n• \n \n\n \n• L'équation paramétrique de $d_2$ montre qu'elle contient le point de coordonnées $(-3 ; 0 ; 5)$ et de vecteur directeur dont les composantes sont les coefficients de $k$ donc $\\vec{v}\\begin{pmatrix}2\n1\n0end{pmatrix}$.\n \n• Les vecteurs directeurs $\\vec{u}$ et $\\vec{v}$ ne sont manifestement pas colinéaires, donc les droites $d_1$ et $d_2$ ne sont pas parallèles.\n \n• Une représentation paramétrique de la droite $d_1$ est $\\left\\{\n\nx&=2 + t\n\ny&=&3 - t\n\nz&=&t\nend{array}\\right. , t \\in \\mathbb{R}$.\n\nS'il existe un point commun aux deux droites, il doit donc exister des réels $k$ et $t$ tels que :\n\n$\\left\\{\n\nx &=& 2 + t&=&2k - 3\n\ny&=&3 - t&=&k\n\nz&=&t&=&5\nend{array}\\right.$\n\nLa dernière équation donne $t = 5$, puis la deuxième $k = 3 - 5 = - 2$ et en remplaçant dans la première $2 + 5 = - 4 - 3$ : cette égalité est fausse, donc $d_1$ et $d_2$ ne sont pas sécantes.\n \n• Les droites n'étant ni sécantes ni parallèles elles ne sont pas coplanaires.\n end{enumerate}\n\n• \n \n\n \n• On a $\\vec{w}\\ \\cdot \\vec{u} = - 1 - 2 + 3 = 0$ ;\n \n de même $\\vec{w}\\ \\cdot \\vec{v} = - 2 + 2 + 0 = 0$, donc le vecteur $\\vec{w}$ est orthogonal aux vecteurs $\\vec{u}$ et $\\vec{v}$.\n \n• Un point commun au plan $P$ et à la droite $d_2$ a ses coordonnées qui vérifient le système :\n \n$\\left\\{\n\nx &=&2k - 3\n\ny &=&k\n\nz &=&5\n\n5x + 4y - z - 22 &=& 0\nend{array}\\right. , t \\in \\mathbb{R}$, d'où en remplaçant $x, y, z$ dans la dernière équation :\n\n$5(2k - 3) + 4(k) - 5 - 22 = 0\\iff 10k - 15 + 4k - 27 = 0\\iff 14k = 42 \\iff 7k = 21 \\iff k = 3$.\n\nLe point commun au plan $P$ et à la droite $d_2$ a pour coordonnées (6 - 3 ; 3 ; 5) soit M(3 ; 3 ; 5).\n end{enumerate}\n\n• \n \n\n \n• $\\Delta$ et $d_1$ ont leurs vecteurs directeurs $\\vec{w}$ et $\\vec{u}$ orthogonaux donc ces droites sont orthogonales.\n \nCes deux droites sont sécantes s'il existent des réels $t$ et $r$ tels que \n\n$\\left\\{\n\nx&=&2 + t&=&- r + 3\n\ny&=&3 - t&=&2r + 3\n\nz&=&t &=&3r + 5\nend{array}\\right. , t, r \\in \\mathbb{R}$.\n\nLa dernière équation $t = 3r + 5$ donne en remplaçant dans la deuxième : \n\n$3 - 3r - 5 = 2r + 3 \\iff - 5 = 5r \\iff r = - 1$, d'où $t = 5 - 3 = 2$ et en remplaçant dans la première équation on obtient $2 + 2 = 1 + 3$, égalité vraie.\n\n$\\Delta$ et $d_1$ sont sécantes au point L(4 ; 1 ; 2)\n \n• Conclusion : on a trouvé une droite $\\Delta$ perpendiculaire commune aux deux droites $d_1$ et $d_2$.\n end{enumerate}\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-juin-ex3",
    "title": "Polynésie 2023 (Juin) — Exercice 3",
    "year": 2023,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session Juin 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-juin-ex3-u1",
        "exerciseId": "generic-2023-polynesie-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} 5 points \n Thème: fonction exponentielle, algorithmique}\n\nPour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. \n\nChaque réponse doit être justifiée. \n\nUne réponse non justifiée ne rapporte aucun point.\n\n• **Affirmation :** La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = \\text{e}^x - x$ est convexe.\n\n• **Affirmation :** L'équation $\\left(2\\text{e}^x - 6\\right)\\left(\\text{e}^x + 2\\right) = 0$ admet $\\ln (3)$ comme unique solution dans $\\mathbb{R}$.\n\n• **Affirmation :**\n\\[\\lim_{x \\to + \\infty} \\frac{\\text{e}^{2x} - 1}{\\text{e}^x - x} = 0.\\]\n\n• Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = (6x + 5)\\text{e}^{3x}$ et $F$ la fonction définie sur $\\mathbb{R}$ par : \n\n$F(x) = (2x + 1)\\text{e}^{3x} + 4$.\n\n**Affirmation :** $F$ est la primitive de $f$ sur $\\mathbb{R}$ qui prend la valeur 5 quand $x = 0$.\n\n• On considère la fonction \\texttt{mystere} définie ci-dessous qui prend une liste L de nombres en paramètre.\n\nOn rappelle que \\texttt{len}(L) représente la longueur de la liste L.\n\n \n**def mystere(L)** :\n\n S $= 0$\n\n **for** i in range(\\texttt{len}(L)) :\n\n S = S + L[i]\n\n **return** S / \\texttt{len}(L)\n \n end{tabular}\nend{center}\n\n**Affirmation :** L'exécution de \\texttt{mystere}([1, 9, 9, 5, 0, 3, 6, 12, 0, 5]) renvoie $50$.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_primitives_integrales",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points \n Thème: fonction exponentielle, algorithmique}\n\n• **Affirmation :** La fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = \\text{e}^x - x$ est convexe.\n\n$f$ est définie et dérivable sur $\\mathbb{R}$ comme somme de fonctions dérivables sur $\\mathbb{R}$.\n\nOn a $f'(x) = \\text{e}^x - 1$, puis $f''(x) = \\text{e}^x$.\n\nOn sait que $\\text{e}^x > 0$ quel que soit $x$, donc $f$ est convexe sur $\\mathbb{R}$. l'affirmation est vraie.\n\n• **Affirmation :**L'équation $\\left(2\\text{e}^x - 6\\right)\\left(\\text{e}^x + 2\\right) = 0$ admet $\\ln (3)$ comme unique solution dans $\\mathbb{R}$.\n\nCette équation se traduit par :\n\n\\[\\left\\{\n\n2\\text{e}^x - 6&=&0 \\text{ou}\n\n\\text{e}^x + 2&=&0\nend{array}\\right.\\]\n\n$\\bullet $ On sait (voir ci-dessus) que $\\text{e}^x > 0 \\mathbb{R}ightarrow \\text{e}^x + 2 > 2 > 0 $. Donc la deuxième équation n'a pas de solution.\n\n$\\bullet $$2\\text{e}^x - 6=0 \\iff 2\\text{e}^x =6 \\iff \\text{e}^x = 3 \\iff x = \\ln 3$, par croissance de la fonction logarithme népérien : c'est la seule solution donc l'affirmation est vraie.\n\n• **Affirmation :**\\[\\lim_{x \\to + \\infty} \\frac{\\text{e}^{2x} - 1}{\\text{e}^x - x} = 0.\\]\n\nOn a $\\frac{\\text{e}^{2x} - 1}{\\text{e}^x - x} = \\frac{\\text{e}^{2x}\\left(1 - \\text{e}^{-2x} \\right)}{\\text{e}^{x}\\left(1 - x\\text{e}^{-x} \\right)} = \\text{e}^{x}\\frac{\\left(1 - \\text{e}^{-2x} \\right)}{\\left(1 - x\\text{e}^{-x} \\right)}$.\n\n$\\bullet $Au numérateur on sait que $\\lim_{x \\to + \\infty}\\text{e}^{-2x} = 0$, donc $\\lim_{x \\to + \\infty}1 - \\text{e}^{-2x} = 1$ ;\n\n$\\bullet $Au dénominateur $x\\text{e}^{-x} = \\frac{x}{\\text{e}^x}$ et l'on sait que $\\lim_{x \\to + \\infty}\\frac{x}{\\text{e}^x} = 0$, donc $\\lim_{x \\to + \\infty}1 - x\\text{e}^{-x} = 1$.\n\nLe quotient a pour limite 1 et comme $\\lim_{x \\to + \\infty}\\text{e}^{x} = + \\infty$, on a finalement $\\lim_{x \\to + \\infty} \\frac{\\text{e}^{2x} - 1}{\\text{e}^x - x} = +\\infty$ : l'affirmation est fausse.\n\n• La fonction $F$ est définie et dérivable sur $\\mathbb{R}$ et sur cet intervalle :\n\n$F'(x) = 2\\text{e}^{3x} + 3(2x + 1)\\text{e}^{3x} = \\text{e}^{3x}(2 + 6x + 3) = (6x + 5)\\text{e}^{3x} = f(x)$.\n\nD'autre part $F(0) = 1\\text{e}^{0} + 4 = 1 + 4 = 5$\n\n$F$ est donc la primitive de $f$ sur $\\mathbb{R}$ qui prend la valeur 5 quand $x = 0$, l'affirmation est vraie.\n\n• L'execution donne $\\frac{1 + 9 + \\ldots + 5}{10} = \\frac{50}{10} = 5$.\n\nL'affirmation est fausse.\nend{enumerate}\n\n****"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-juin-ex4",
    "title": "Polynésie 2023 (Juin) — Exercice 4",
    "year": 2023,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session Juin 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-juin-ex4-u1",
        "exerciseId": "generic-2023-polynesie-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} 6 points \n Thème: suites, fonctions}\n\nSoit $\\left(u_n\\right)$ la suite définie par $u_0 = - 1$ et, pour tout entier naturel $n$ :\n\\[u_{n+1} = 0,9u_n - 0,3.\\]\n\n• \n \n\n \n• Démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $u_n = 2 \\times 0,9^n - 3$.\n \n• En déduire que pour tout $n \\in \\mathbb{N}, - 3 < u_n \\leqslant - 1$.\n \n• Démontrer que la suite $\\left(u_n\\right)$ est strictement décroissante.\n \n• Démontrer que la suite $\\left(u_n\\right)$ converge et préciser sa limite.\n end{enumerate}\n\n• On se propose d'étudier la fonction $g$ définie sur $]-3 ; -1]$ par : \n\\[g(x) = \\ln (0,5 x + 1,5) - x.\\]\n\n \n\n \n• Justifier toutes les informations données par le tableau de variations de la fonction $g$ (limites, variations, image de $-1$)\n \n\n\\psset{unit=1cm,arrowsize=2pt 4}\n [Figure] \nend{center}\n \n• En déduire que l'équation $g(x) = 0$ a exactement une solution que l'on\nnotera $\\alpha$ et dont on donnera un encadrement d'amplitude $10^{-3}$.\n end{enumerate}\n\n• Dans la suite de l'exercice, on considère la suite $\\left(v_n\\right)$ définie pour tout $ \\in \\mathbb{N}$, par :\n\\[v_n = \\ln \\left(0,5 u_n + 1,5\\right).\\]\n \n\n \n• En utilisant la formule donnée à la question **1. a.**, démontrer que la suite v est arithmétique de raison $\\ln (0,9)$.\n \n• Soit $n$ un entier naturel.\n \nDémontrer que $u_n = v_n$ si, et seulement si $g\\left(u_n\\right) = 0$.\n \n• Démontrer qu'il n'existe aucun rang $k \\in \\mathbb{N}$ pour lequel $u_k = \\alpha$.\n \n• En déduire qu'il n'existe aucun rang $k \\in \\mathbb{N}$ pour lequel $v_k = u_k$.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_conv_monotone",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 6 points \n Thème: suites, fonctions}\n\nSoit $\\left(u_n\\right)$ la suite définie par $u_0 = - 1$ et, pour tout entier naturel $n$ :\n\\[u_{n+1} = 0,9u_n - 0,3.\\]\n\n• \n \n\n \n• Démonstration par récurrence :\n \nemph{Initialisation} : On a bien $u_0 = 2 \\times 0,9^0 - 3 = 2 - 3 = - 1$ : la relation est vraie au rang $0$ ;\n \nemph{Hérédité} : On suppose que pour $n \\in \\mathbb{N}$, $u_n = 2 \\times 0,9^n - 3$. \n\nAlors par définition de la suite $u_{n+1} = 0,9u_n - 0,3$ ou $u_{n+1} = 0,9\\left(2 \\times 0,9^n - 3\\right) - 0,3 = 2 \\times 0,9^{n+1} - 2,7 - 0,3 = 2 \\times 0,9^{n+1} - 3$.\n\nLa relation est vraie au rang $n + 1$.\n\nConclusion : la relation est vraie au rang 0 et si elle est vraie $n \\in \\mathbb{N}$ elle l'est aussi au rang $n + 1$.\n\nD'après le principe de récurrence :\n\\[u_n = 2 \\times 0,9^n - 3, n \\in \\mathbb{N}.\\]\n\n• On sait que $0 < 0,9 < 1$ implique que $0 < 0,9^n \\leqslant 1$ puis en multipliant par $2 > 0$,\n\n$0 < 2 \\times 0,9^n \\leqslant 2$ et enfin en ajoutant à chaque membre le nombre $- 3$ :\n\n$- 3 < 0,9^n - 3 \\leqslant - 1$, soit $- 3 < u_n \\leqslant - 1$.\n \n• Quel que soit $n \\in \\mathbb{N}$, $u_n+1 - u_n = 0,9u_n - 0,3 - u_n = - 0,1u_n - 0,3$.\n \nOr l'encadrement trouvé précédemment $- 3 < u_n < - 1$ donne par produit par $- 0,1$, \n \n$ 0,1 < - 0,1u_n < 0,3$ et en retranchant $0,3, -0,2 - 0,1u_n - 0,3 < 0$.\n \nConclusion : quel que soit le naturel $n$, $u_{n+1} - u_n < 0$ : la suite $\\left(u_n\\right)$ est donc décroissante.\n \n• La suite $\\left(u_n\\right)$ décroissante et minorée par $-3$ converge vers une limite $ell$, avec $ell\\geqslant - 3$.\n \nD'autre part de l'égalité $u_n = 2 \\times 0,9^n - 3$, sachant que $\\lim_{n \\to + \\infty} 0,9^n = 0$, on déduit que \n\n$\\lim_{n \\to + \\infty}u_n = -3$.\nLa suite $\\left(u_n\\right)$ converge vers $- 3$.\n end{enumerate}\n\n• On se propose d'étudier la fonction $g$ définie sur $]-3 ; -1]$ par :\n\\[g(x) = \\ln (0,5 x + 1,5) - x.\\]\n \n\n \n• Justifications:\n \n$\\bullet $ $- 3 < x \\leqslant - 1 \\mathbb{R}ightarrow - 1,5 < 0,5x \\leqslant - 0,5 \\mathbb{R}ightarrow 0 < 0,5x + 1,5 \\leqslant 1 $. Donc la fonction est définie sur $]- 3 ; - 1]$\n\n$\\bullet $ La fonction $g$ est dérivable sur $]- 3 ; - 1]$ et sur cet intervalle :\n\n$g'(x) = \\frac{0,5}{0,5x + 1,5} - 1 = \\frac{0,5 - 0,5x - 1,5}{0,5x + 1,5} = \\frac{-0,5x - 1}{0,5x + 1,5}$.\n\nOn a vu ci-dessus que $0,5x + 1,5 > 0$, le signe de $g'(x)$ est donc celui de $-0,5x - 1$ :\n\n• $g'(x) = 0 \\iff -0,5x - 1 = 0 \\iff - 1 = 0,5x \\iff - 2 = x$ ;\n\n• $g'(x) > 0 \\iff -0,5x - 1 > 0 \\iff - 1 > 0,5x \\iff - 2 > x$ ;\n\n• $g'(x) < 0 \\iff -0,5x - 1 < 0 \\iff - 1 <0,5x \\iff - 2 < x$ ;\nend{itemize}\n\nConcl"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-j2-ex1",
    "title": "Polynésie 2023 (J2) — Exercice 1",
    "year": 2023,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 1,
    "theme": "probabilites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 1 officiel de la session J2 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-j2-ex1-u1",
        "exerciseId": "generic-2023-polynesie-j2-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "} 5 points \n Thème: probabilités, suites}\n\nemph{Les parties {\\rm A} et {\\rm B} peuvent être traitées indépendamment}\n\n**Partie A**\n\nChaque jour, un athlète doit sauter une haie en fin d'entraînement. Son entraîneur estime, au vu de la saison précédente que\n\n• [$\\bullet $]si l'athlète franchit la haie un jour, alors il la franchira dans $90 \\%$ des cas le jour suivant ;\n\n• [$\\bullet $]si l'athlète ne franchit pas la haie un jour, alors dans $70 \\%$ des cas il ne la franchira pas non plus le lendemain.\nend{itemize}\n\nOn note pour tout entier naturel $n$ :\n\n• [$\\bullet $]$R_n$ l'évènement : « L'athlète réussit à franchir la haie lors de la $n$-ième séance »,\n\n• [$\\bullet $]$p_n$ la probabilité de l'évènement $R_n$. On considère que $p_0 = 0,6$.\nend{itemize}\n\n• Soit $n$ un entier naturel, recopier l'arbre pondéré ci-dessous et compléter les\npointillés.\n\n\\pstree[treemode=R,nodesepA=0pt,nodesepB=2.5pt,treesep = 1cm,levelsep=2.5cm]{\\TR{}}\n{\\pstree{\\TR{$R_n$ }\\taput{$p_n$}}\n{\\TR{$R_{n+1}$}\\taput{\\ldots}\n\\TR{$\\overline{R_{n+1}}$}\\tbput{\\ldots}\n}\n\\pstree{\\TR{$\\overline{R_n}$ }\\tbput{$1 - p_n$}}\n{\\TR{$R_{n+1}$}\\taput{\\ldots}\n\\TR{$\\overline{R_{n+1}}$}\\tbput{\\ldots}\n}\n}\nend{center}\n\n• Justifier en vous aidant de l'arbre que, pour tout entier naturel $n$, on a :\n\\[p_{n+1} = 0,6p_n + 0,3.\\]\n\n• On considère la suite $\\left(u_n\\right)$ définie, pour tout entier naturel $n$, par $u_n = p_n - 0,75$.\n\n \n\n \n• Démontrer que la suite $\\left(u_n\\right)$ est une suite géométrique dont on précisera la raison et le premier terme.\n \n• Démontrer que, pour tout entier $n$ naturel $n$ :\n \\[p_n = 0,75 - 0,15 \\times 0,6^n.\\]\n \n \n• En déduire que la suite $\\left(p_n\\right)$ est convergente et déterminer sa limite $ell$.\n \n• Interpréter la valeur de $ell$ dans le cadre de l'exercice.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nApres de nombreuses séances d'entraînement, l'entraineur estime maintenant que l'athlète franchit chaque haie avec une probabilité de $0,75$ et ce indépendamment d'avoir franchi ou non les haies précédentes.\n\nOn note $X$ la variable aléatoire qui donne le nombre de haies franchies par l'athlète à l'issue d'un $400$ mètres haies qui comporte $10$ haies,\n\n• Préciser la nature et les paramètres de la loi de probabilité suivie par $X$.\n\n• Déterminer, à $10^{-3}$ près, la probabilité que l'athlète franchisse les $10$ haies.\n\n• Calculer $p(X \\geqslant 9)$, à $10^{-3}$ près,",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "proba_binomiale",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n**Partie A**\n \n \n\n• \n\n \n \n \n [Figure] \n \n \n \n\n• Les évènements $R_n$ et $\\overline{R_n}$ partitionnent l'univers, la loi des probabilités totales donne :\n\n$p_{n+1} = P(R_{n+1}) = P\\Big(R_n \\cap R_{n+1}\\Big) + P\\Big(\\overline{R_n} \\cap R_{n+1} \\Big) = p_n \\times 0,9 + (1-p_n) \\times 0,3 = 0,9p_n + 0,3 - 0,3p_n $\n\nDonc on a bien $p_{n+1} = 0,6p_n + 0,3$ : on a donc bien établi la relation de récurrence annoncée.\n\n• \n\n• Établissons la relation de récurrence de la suite $(u_n)$. Soit $n$ un entier naturel :\n\n$\\aligned u_{n+1} &= p_{n+1} - 0,75 \\text{par définition de la suite } (u_n)\n\n &= (0,6p_n + 0,3) - 0,75 \\text{par la relation de récurrence de la suite } (p_n)\n\n &= 0,6p_n - 0,45\n\n &= 0,6(u_n + 0,75)-0,45 \\text{par définition de la suite } (u_n)\n\n &=0,6u_n+0,45-0,45\n\n &= 0,6u_n \n endaligned$\n\n La relation de récurrence de la suite $(u_n)$ est donc bien celle d'une suite géométrique, de raison $q = 0,6$. Le premier terme de la suite est $u_0 = p_0 - 0,75 = 0,6 - 0,75 = - 0,15$.\n\n• On peut donc donner la forme explicite du terme général de la suite géométrique :\n\n$\\forall n \\in \\mathbb{N}, u_n = u_0 \\times q^n = -0,15\\times 0,6^n$.\n\nOn en déduit : $u_n = p_n - 0,75 \\iff p_n = u_n + 0,75 = 0,75 - 0,15\\times 0,6^n.$\n\\[\\red p_n = 0,75 - 0,15\\times 0,6^n.\\]\n\n• La raison de la suite géométrique $u$ est comprise entre $-1$ et 1, strictement, donc la suite $u$ converge vers 0.\n\nPar limite de la somme, on en déduit que la suite $p$ converge vers $ell=0,75$.\n\n• En assimilant les probabilités à des proportions, au bout d'un certain temps, l'athlète franchira la barre dans 75 \\% des cas.\nend{enumerate}\n\nend{enumerate}\n\n**Partie B**\n\n• Ici, nous avons :\n\n• une expérience à deux issues dont le succès est « l'athlète franchit la haie » a une probabilité $p = 0,75$;\n\n• cette expérience est répétée dix fois (la course comporte 10 haies) d'une façon assimilable à une répétition identique et indépendante , donc $n=10$ répétitions;\n\n• dans ce schéma de Bernoulli de paramètres $n=10$ et $p=0,75$, on note $X$ la variable aléatoire qui compte le nombre de succès (le nombre de haies franchies pendant la course).\nend{itemize}\nAvec ces éléments, on peut dire que $X$ suit la loi binomiale $ \\mathcal{B}\\left(10 ; 0,75\\right) $.\n\n• La probabilité demandée est $P(X = 10)$. Par propriété, on a :\n\n$ P(X=10) = \\binom{10}{10} \\times 0,75^{10} \\times 0,25^0 = 0,75^{10}\\approx 0,056$.\n\nLa probabilité que l'athlète franchisse les dix haies est donc d'environ 0,056.\n\n• La probabilité demandée est $P(X \\geqslant 9)$.\n\nSelon le modèle de calculatrice, on peut obtenir une valeur app"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-j2-ex2",
    "title": "Polynésie 2023 (J2) — Exercice 2",
    "year": 2023,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 2,
    "theme": "espace",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 2 officiel de la session J2 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-j2-ex2-u1",
        "exerciseId": "generic-2023-polynesie-j2-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "} 5 points \n Thème: géométrie dans l'espace}\n\nL'espace est muni d'un repère orthonormé (O; \\vec{i}, \\vec{j}, \\vec{k}). \n\nOn considère :\n\n• [$\\bullet $]le point A$(1 ; -1 ; -1)$ ;\n\n• [$\\bullet $]le plan $\\mathcal{P}_1$, d'équation : $5x +2y + 4z= 17$ ;\n\n• [$\\bullet $]le plan $\\mathcal{P}_2$ d'équation : $10x+ 14y + 3z = 19$;\n\n• [$\\bullet $]la droite $\\mathcal{D}$ de représentation paramétrique :\n\\[\\left\\{\n\nx &=& 1+2t\n\ny &=& - t\n \nz&=&3-2t\nend{array}\\right. \\text{où } t \\text{décrit } \\mathbb{R}.\\]\nend{itemize}\n\n• Justifier que les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ ne sont pas parallèles.\n\n• Démontrer que $\\mathcal{D}$ est la droite d'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$.\n\n• \n \n\n \n• Vérifier que A n'appartient pas à $\\mathcal{P}_1$.\n \n• Justifier que A n'appartient pas à $\\mathcal{D}$.\n end{enumerate}\n\n• Pour tout réel $t$, on note $M$ le point de $\\mathcal{D}$ de coordonnées $(1 +2t ; -t ; 3 - 2t)$.\n\nOn considère alors la fonction $f$ qui à tout réel $t$ associe A$M^2$, soit $f(t) = \\text{A}M^2$.\n \n\n \n• Démontrer que pour tout réel $t$, on a: $f(t) = 9t^2 - 18t + 17$.\n \n• Démontrer que la distance AM est minimale lorsque $M$ a pour\ncoordonnées $(3 ; -1 ; 1)$.\n end{enumerate}\n\n• On note H le point de coordonnées $(3 ; -1 ; 1)$.\n\nDémontrer que la droite (AH) est perpendiculaire à $\\mathcal{D}$.\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "espace_projete_distance_volume",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n• Le plan $\\mathcal{P}_1$ a pour équation $5x+2y+4z=17$, un vecteur normal à $\\mathcal{P}_1$ est donc $\\vec{n_1}=\\begin{pmatrix} 5\n2\n4 end{pmatrix}$. \n\nDe même le plan $\\mathcal{P}_2$ a pour équation $10x+14y+3z=19$, un vecteur normal à $\\mathcal{P}_2$ est $\\vec{n_2}=\\begin{pmatrix} 10\n14\n3 end{pmatrix}$. \n\nIl n'existe pas de réel $\\lambda$ tel que $\\vec{n_2}=\\lambda \\vec{n_1} \\left(\\frac{10}{5}\\neq\\frac{14}{2}\\right)$ donc les vecteurs $\\vec{n_1}$ et $\\vec{n_2}$ ne sont pas colinéaires, d'où les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ ne sont pas parallèles.\n\n• Les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ ne sont pas parallèles, ils sont donc sécants.\n\nVérifions que la droite $\\mathcal{D}$ est l'intersection des plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$.\n\nSoit $t$ un réel quelconque et soit $M_t$ le point de paramètre $t$ de la droite $\\mathcal{D}$.\n\n$5x_{M_t}+2y_{M_t}+4z_{M_t}=5 (1+2t)+2\\times (-t) +4 (3 - 2t)= 5+10t-2t+12-8t=17$ donc $M_t$ est aussi un point du plan $\\mathcal{P}_1$.\n\n$10x_{M_t}+ 14y_{M_t}+ 3z_{M_t}=10 (1 + 2t)+14\\times (- t) +3 (3 - 2t)= 10+20t-14t+9-6t=19$ donc $M_t$ est aussi un point du plan $\\mathcal{P}_2$.\n\n$M_t$ appartient donc l'intersection de $\\mathcal{P}_1$ et $\\mathcal{P}_2$, la droite $\\mathcal{D}$ est donc bien l'intersection des plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$.\n\n• \n\n• $5x_{\\mathrm{A}}+2y_{\\mathrm{A}}+4z_{\\mathrm{A}}=5 \\times 1 +2\\times (-1) +4 \\times (-1)= 5-2-4=-1 \\neq 17$ donc le points A n'appartient pas au plan $\\mathcal{P}_1$.\n \n• A appartient à la droite $\\mathcal{D}$ si et seulement si il existe un réel $t$ tel que : \n \n$\\left\\{\nl} x_{\\mathrm{A}}=1+2t\ny_{\\mathrm{A}}=-t\nz_{\\mathrm{A}}=3-2tend{array}\\right. \n\\iff \\left\\{\nl} 1=1+2t\n-1=-t\n-1=3-2tend{array}\\right. \n\\iff \\left\\{\nl} 0=2t\n1=t\n2t=4end{array}\\right. \n\\iff \\left\\{\nl} t=0\nt=1\nt=2end{array}\\right. $\n\nCe système n'admet pas de solution donc le point A n'appartient donc pas à la droite $\\mathcal{D}$.\nend{enumerate}\n\n• \n \n\n \n• Soit $t$ un réel :\n\n$f(t)=\\mathrm{A}M^2= {(x_M - x_\\mathrm{A})^2+(y_M - y_\\mathrm{A})^2+(z_M - z_\\mathrm{A})^2} ={ (1+2t-1)^2+ (-t+1)^2+(3-2t+1)^2 }$\n\n$f(t) ={ (2t)^2+ (-t+1)^2+(4-2t)^2 } \n={ 4t^2+ t^2-2t+1+16-16t+4t^2 }= 9t^2-18t+17$ \n\n \n• La distance A$M$ est minimale si et seulement si la distance A$M^2$ est minimale c'est à dire $f(t)$ est minimale.\n\n $f$ est un polynôme du second degré avec un coefficient dominant (9) positif. $f$ admet donc un minimum pour $t=\\frac{-(-18)}{2\\times 9} = \\frac{18}{18}=1$.\n \n Le point de $\\mathcal{D}$ qui correspond au paramètre $t=1$ est le point $M$ de coordonnées $(1+2\\times 1 ;"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-j2-ex3",
    "title": "Polynésie 2023 (J2) — Exercice 3",
    "year": 2023,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 3,
    "theme": "analyse",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 3 officiel de la session J2 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-j2-ex3-u1",
        "exerciseId": "generic-2023-polynesie-j2-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "} 5 points \n Thème: étude de fonctions}\n\nemph{Les parties {\\rm A} et {\\rm B} peuvent être traitées indépendamment}\n\n**Partie A**\n\nLe plan est ramené à un repère orthogonal.\n\nOn a représenté ci-dessous la courbe d'une fonction $f$ définie et deux fois dérivable sur $\\mathbb{R}$, ainsi que celle de sa dérivée $f'$ et de sa dérivée seconde $f''$.\n\n\\psset{xunit=1.5cm,yunit=1.0cm,algebraic=true,dimen=middle,dotstyle=o,dotsize=5pt 0,linewidth=2.pt,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Déterminer, en justifiant votre choix, quelle courbe correspond à quelle fonction.\n\n• Déterminer, avec la précision permise par le graphique, le coefficient directeur de la tangente à la courbe $\\mathcal{C}_2$ au point d'abscisse 4.\n\n• Donner avec la précision permise par le graphique, l'abscisse de chaque point d'inflexion de la courbe $\\mathcal{C}_1$.\nend{enumerate}\n\n**Partie B**\n\nSoit un réel $k$ strictement positif.\n\nOn considère la fonction $g$ définie sur $\\mathbb{R}$ par:\n\\[g(x) = \\frac{4}{1 + \\text{e}^{- kx}}.\\]\n\n• Déterminer les limites de $g$ en $+ \\infty$ et en $-\\infty$,\n\n• Prouver que $g'(0) = k$.\n\n• En admettant le résultat ci-dessous obtenu avec un logiciel de calcul formel,\nprouver que la courbe de $g$ admet un point d'inflexion au point d'abscisse 0.\n\n \n\\multicolumn{2}{|l|}{$\\triangleright$ Calcul formel}\n \n&g(x) =4/(1 + e{}\\^{}(-kx))\n\n1&\n\n&$\\to g(x) = \\frac{4}{\\text{e}^{-kx} + 1}$\n \n&Simplifier$(g''(x))$\n\n2&\n\n&$\\to g''(x) = - 4\\text{e}^{kx}\\left(\\text{e}^{kx} - 1\\right)\\frac{k^2}{\\left(\\text{e}^{kx} + 1 \\right)^3}$\n \nend{tabular}\nend{center}\nend{enumerate}\n\n****",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "analyse_convexite",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n**Partie A**\n\n• La fonction dont la courbe représentative est la courbe $\\mathcal{C}_2$ est strictement positive sur $\\mathbb{R}$, si c'était la dérivée d'une fonction, cette fonction serait strictement croissante or aucune des deux autres fonctions n'est strictement croissante. Cette fonction ne peut pas être la dérivée d'une des deux autres, c'est donc la fonction $f$.\n\n$f$ étant strictement croissante, sa dérivée est une fonction strictement positive sur $\\mathbb{R}$, sa dérivée est donc la fonction dont la courbe représentative est la courbe $\\mathcal{C}_3$\n\nEt par élimination, $\\mathcal{C}_1$ est la courbe représentative de la fonction $f''$ \n(On vérifie que $f'$ est croissante sur $]-\\infty ; 4]$ et décroissante sur $[4 ; +\\infty[$ ce qui coïncide avec le signe de $f''(x)$ qui est positive sur $]-\\infty ; 4]$ et négative sur $[4 ; +\\infty[$.\n\n$\\mathcal{C}_1$ est la courbe représentative de la fonction $f''$.\n\n$\\mathcal{C}_2$ est la courbe représentative de la fonction $f$.\n\n$\\mathcal{C}_3$ est la courbe représentative de la fonction $f'$.\n\n• Le coefficient directeur de la tangente à la courbe $\\mathcal{C}_2$, courbe représentative de la fonction $f$, au point d'abscisse 4 est égal à $f'(4)$ soit 3 par lecture graphique.\n\n• Les abscisses des points d'inflexion de la courbe $\\mathcal{C}_1$ sont environ 3 , 4 et 5.\nend{enumerate}\n\n**Partie B**\n\n• $\\lim\\limits_{x \\to -\\infty}{-kx}=+\\infty$ car $k>0$ et $\\lim\\limits_{X\\to +\\infty}{\\mathrm{e}^X}=+\\infty$, donc, par composition, $\\lim\\limits_{x\\to -\\infty}{ \\mathrm{e}^{-kx}}= +\\infty$\n\nd'où, par somme, $\\lim\\limits_{x\\to -\\infty} 1+ \\mathrm{e}^{-kx}=+\\infty$\n\net donc, par quotient $\\lim\\limits_{x\\to -\\infty}\\frac{4}{1+\\mathrm{e}^{-kx}}=0$ \n{donc $\\lim\\limits_{x\\to -\\infty}g(x)=0$}\n\n$\\lim\\limits_{x \\to +\\infty}{-kx}=-\\infty$ car $k>0$ et $\\lim\\limits_{X\\to -\\infty}{\\mathrm{e}^X}=0$, donc, par composition, $\\lim\\limits_{x\\to +\\infty}{ \\mathrm{e}^{-kx}}=0$\n\n d'où, par somme, $\\lim\\limits_{x\\to +\\infty} 1+ \\mathrm{e}^{-kx}=1$\n\n et donc, par quotient $\\lim\\limits_{x\\to +\\infty}\\frac{4}{1+\\mathrm{e}^{-kx}}=4$ \n donc $\\lim\\limits_{x\\to +\\infty}g(x)=4$\n\n• $g$ est dérivable sur $\\mathbb{R}$ comme composée de fonctions dérivables sur ce même intervalle. \n\n$g$ est de la forme$4\\times \\frac{1}{u}$ avec $u(x)=1+\\mathrm{e}^{-kx}$. On a $u'(x)=-k \\mathrm{e}^{-kx}$.\n\n$g'=4\\times \\frac{-u'}{u^2}$ donc, pour tout réel $x$, $g'(x)=4\\times \\frac{k \\mathrm{e}^{-kx}}{{\\left(1+ \\mathrm{e}^{-kx}\\right)} ^2}$ \n\nOn a donc : $g'(0)=\\frac{4k\\mathrm{e} ^0}{{\\left( 1+ \\mathrm{e}^{-k0}\\right)} ^2} =\\frac{4k}{2^2}=k$ \n\n• La"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "generic-2023-polynesie-j2-ex4",
    "title": "Polynésie 2023 (J2) — Exercice 4",
    "year": 2023,
    "center": "Polynésie",
    "day": "J2",
    "exerciseNumber": 4,
    "theme": "suites",
    "totalPoints": 5,
    "recommendedMinutes": 22,
    "genericSourceLabel": "Source : APMEP — Baccalauréat Spécialité Maths (Polynésie, J2 2023)",
    "genericUrl": "https://www.apmep.fr/-Annee-2023-",
    "context": "Exercice 4 officiel de la session J2 2023 (Polynésie).",
    "units": [
      {
        "id": "generic-2023-polynesie-j2-ex4-u1",
        "exerciseId": "generic-2023-polynesie-j2-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "} 5 points \n Thème: suites, fonction logarithme, algorithmique}\n\nemph{Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque\nréponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point :}\n\n• **Affirmation :** La suite $u$ définie pour tout entier naturel $n$ par $u_n = \\frac{(- 1)^n}{n + 1}$ est bornée.\n\n• **Affirmation :** Toute suite bornée est convergente.\n\n• **Affirmation :** Toute suite croissante tend vers $+\\infty$.\n\n• Soit la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = \\ln \\left(x^2 + 2x + 2\\right)$.\n\n**Affirmation :** La fonction $f$ est convexe sur l'intervalle $[-3 ; 1]$.\n\n• On considère la fonction {\\ttfamily **mystere**} définie ci-dessous qui prend une liste L de nombres en paramètre. \n\nOn rappelle que \\texttt{len}(L) renvoie la longueur, c'est-à-dire\nle nombre d'éléments de la liste L.\n\nl|} \n def **mystere**(L) :\n\n M = L[0]\n\n \\# emph{On initialise M avec le premier élément de la liste }L\n\n for i in range(len(L)) : \n\n if L[i] > M :\n\n M = L[i]\n\n return M \n \nend{tabular}\nend{center}\n\n**Affirmation :** L'exécution de {\\ttfamily **mystere**( [2, 3, 7,0 ,6, 3, 2, 0, 5])} renvoie 7.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "suites_rec_type3",
        "maxPoints": 5,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "} 5 points}\n\n• Affirmation 1 : Vraie\n\nPour tout entier naturel $n$ : $n\\geqslant 0 \\Longrightarrow n+1 \\geqslant 1 \\Longrightarrow \\frac{1}{n+1} \\leqslant 1$ et $-\\frac{1}{n+1} \\geqslant -1$.\n\nDe plus, pour tout entier naturel $n$, $-1 \\leqslant (-1)^n \\leqslant 1 $.\n\nD'où $ \\frac{-1}{n+1} \\leqslant \\frac{(-1)^n}{n+1} \\leqslant \\frac{1}{n+1}$ car $n+1 >0$\n\nfinalement on a : $-1 \\leqslant \\frac{-1}{n+1} \\leqslant \\frac{(-1)^n}{n+1} \\leqslant \\frac{1}{n+1}\\leqslant 1$.\n\nLa suite $u$ est bornée par -1 et 1.\n\n• Affirmation 2 : Fausse\n\nPour montrer qu'une affirmation est fausse, il suffit de donner un contre-exemple :\n\nConsidérons la suite $u$ définie sur $\\mathbb{N}$ par $u_n= (-1)^n$.\n\nCette suite est bornée par $-1$ et 1 mais elle n'est pas convergente.\n\n• Affirmation 3 : Fausse\n\nPour montrer qu'une affirmation est fausse, il suffit de donner un contre-exemple :\n\nConsidérons la suite $u$ définie sur $\\mathbb{N}$ par $u_n=-\\frac{1}{n}$.\n\nCette suite est croissante et converge vers 0.\n\n• Affirmation 4 : Fausse \n\nPour étudier la convexité d'une fonction, il faut déterminer le signe de sa dérivée seconde. \n\n$f$ est dérivable sur $\\mathbb{R}$ comme composée de fonctions dérivables.\n\n$f$ est de la forme $\\ln(u)$ avec $u(x)=x^2+2x+2$. On a $u'(x)=2x+2$.\n\n$f'=\\frac{u'}{u}$ donc, pour tout réel $x$, $f'(x)=\\frac{2x+2}{x^2+2x+2}$.\n\n$f'$ est de la forme $\\frac{v}{w}$ avec $v(x)=2x+2$ et $w(x)=x^2+2x+2$.\n\nOn a $v'(x)=2$ et $w'(x)=2x+2$.\n\n$f''= \\frac{v'\\times w - w'\\times v}{w^2}$ donc, pour tout réel $x$, $f''(x) =\\frac { 2\\times (x^2+2x+2)- (2x+2)\\times(2x+2) }{ {\\left( x^2+2x+2 \\right)}^2}$ \n\n$f''(x)=\\frac { 2x^2+4x+4-4x^2-8x-4 }{ {\\left( x^2+2x+2 \\right)}^2} =\\frac { -2x^2-4x }{ {\\left( x^2+2x+2 \\right)}^2} =\\frac{-2x(x+2)}{ {\\left( x^2+2x+2 \\right)}^2}$.\n\nUn carré est toujours strictement positif, $f''(x)$ est donc du signe de $-2x(x+2)$ qui est une fonction polynôme du second degré avec un coefficient dominant négatif (-2) et qui a pour racines 0 et -2.\n\nOn a donc le tableau de signe suivant :\n\n [Figure] \nend{center}\n\nOn a déduit que $f$ est concave sur $]-\\infty ; -2]$ et sur $[0 ; +\\infty[$, et elle est convexe sur $[-2 ; 0]$.\n\nElle n'est donc pas convexe sur $[-3 ; 1]$.\n\n• Affirmation 5 : vraie\n\nOn initialise $M$ avec le premier terme de la suite, puis l'algorithme va comparer chaque terme de la liste à $M$, si un terme est supérieur à $M$, il va remplacer $M$.\n\nCet algorithme donne donc la valeur maximale des termes de la suite, soit 7 dans notre cas.\nend{enumerate}"
      },
      {
        "id": "generic-2023-polynesie-j2-ex4-u-python",
        "exerciseId": "generic-2023-polynesie-j2-ex4",
        "orderIndex": 1,
        "label": "Question Python (algorithme sur la suite)",
        "prompt": "\\# emph{On initialise M avec le premier élément de la liste }L\n\n for i in range(len(L)) : \n\n if L[i] > M :\n\n M = L[i]\n\n return M \n \nend{tabular}\nend{center}\n\n**Affirmation :** L'exécution de {\\ttfamily **mystere**( [2, 3, 7,0 ,6, 3, 2, 0, 5])} renvoie 7.\nend{enumerate}",
        "admittedPrerequisites": "On utilise les relations de récurrence et valeurs initiales de la suite de l’exercice.",
        "primaryArchetypeId": "suites_python",
        "maxPoints": 1.5,
        "hints": [
          "Repère les variables initialisées avant la boucle (rang n et terme u).",
          "Vérifie le sens de l’inégalité dans la boucle while (condition de continuation) et l’ordre des affectations."
        ],
        "officialSolution": "} 5 points}\n\n• Affirmation 1 : Vraie\n\nPour tout entier naturel $n$ : $n\\geqslant 0 \\Longrightarrow n+1 \\geqslant 1 \\Longrightarrow \\frac{1}{n+1} \\leqslant 1$ et $-\\frac{1}{n+1} \\geqslant -1$.\n\nDe plus, pour tout entier naturel $n$, $-1 \\leqslant (-1)^n \\leqslant 1 $.\n\nD'où $ \\frac{-1}{n+1} \\leqslant \\frac{(-1)^n}{n+1} \\leqslant \\frac{1}{n+1}$ car $n+1 >0$\n\nfinalement on a : $-1 \\leqslant \\frac{-1}{n+1} \\leqslant \\frac{(-1)^n}{n+1} \\leqslant \\frac{1}{n+1}\\leqslant 1$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  }
];

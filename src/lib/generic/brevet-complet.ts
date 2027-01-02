import type { Exercise } from '@/domain/types';

export const BREVET_COMPLET: readonly Exercise[] = [
  {
    "id": "dnb-2026-sujet-zero-juin-ex1",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 1 officiel de la session Juin 2026 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2026-sujet-zero-juin-ex1-u1",
        "exerciseId": "dnb-2026-sujet-zero-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": ": \n 3 points}\n\nDans le cadre d’un projet de labellisation « Éducation au développement durable », un collège\nréalise deux enquêtes sur une période donnée.\n\n• La première enquête porte sur le gaspillage alimentaire à la cantine.\n\nPendant sept semaines, on relève la masse totale, en kilogramme, d'aliments jetés chaque\nsemaine :\n\nX|}} \nSemaine & 1 &2 &3 &4 &5 &6 &7\n \nMasse (kg) &62 &59 &74 &68 &55 &61 &71\n \nend{tabularx}\nend{center}\n\nCe collège s'est donné comme objectif que la moyenne, par semaine, de déchets\nalimentaires sur les 7 semaines ne dépasse pas 65 kg.\n\nMontrer que ce collège a atteint son objectif.\n\n• La seconde enquête porte sur les déplacements des élèves à vélo entre le domicile et le\ncollège.\n\nLe diagramme ci-dessous représente, pour chaque distance, l'effectif des élèves qui\nparcourent cette distance en vélo pour aller au collège. (Les élèves qui n’utilisent pas le vélo\npour se rendre au collège parcourent 0 km à vélo.)\n\n\\psset{xunit=1cm,yunit=0.15cm}\n [Figure] \nend{center}\n\n \n\n \n• Déterminer l'effectif total d'élèves de ce collège.\n \n• Pour ce collège, l'affirmation « Plus de 30 \\% des élèves ont parcouru au moins 5 km à vélo\npour se rendre au collège » est-elle vraie ?\n\n**Justifier la réponse en précisant la démarche.**\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 3 points}\n\n• \n\nMoyenne des déchets sur la semaine : \n\n$\\frac{62 + 59 + + 74 + 68 + 55 + 61 + 71}{7} = \\frac{450}{7} \\approx 64,3 < 65.$\n\n• \n\n \n\n \n• \n L'effectif total du collège est égal à :\n \n $33 + 32 + 42 + + 30 + 36 + + 28 + 24 + 22 + 14 = 243$.\n \n• \n\nOnt parcouru 5 km ou plus à vélo : \n\n$28 + 24 + 22 + 14 = 88$ élèves.\n\nD'autre part 30 \\% des 243 élèves représentent : $\\frac{30}{100} \\times 243 = 72,3$.\n\nLe premier entier supérieur à ce nombre est 73,et comme $88 > 73$, l'affirmation est vraie.\n\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-sujet-zero-juin-ex2",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 2 officiel de la session Juin 2026 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2026-sujet-zero-juin-ex2-u1",
        "exerciseId": "dnb-2026-sujet-zero-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": ": \n3 points}\n\nOn donne un programme de calcul :\n\n [Figure] \nend{center}\n\n• Lorsque le nombre choisi est 4, vérifier le programme affiche 55, en précisant chacune des\nétapes de calcul.\n\n• On appelle $x$ le nombre choisi au départ.\n \n\n \n• Écrire, en fonction de $x$, le résultat obtenu par le programme.\n \n• Parmi les quatre expressions suivantes, laquelle correspond au résultat obtenu par le\nprogramme ?\n end{enumerate}\n\n}\n$A = 55$ &$B= (2x +3)^2$ &$C= (2x - 3)(2x +3)$ &$D = (2x - 3)^2$\n\nend{tabularx}\nend{center}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_proportionnalite_vitesse",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n3 points}\n\n• \n\nOn a successivement : $4 \\longmapsto 8 \\longmapsto 64 \\longmapsto 55$.\n\n• On appelle $x$ le nombre choisi au départ.\n \n\n \n• \n En partant de $x$, on obtient successivement :\n \n $x \\longmapsto 2x \\longmapsto (2x)^2 = 2^2 \\times x^2 = 4x^2 \\longmapsto 4x^2 - 9$.\n \n• \n\n end{enumerate}\n\nOn reconnait en $4x^2 - 9$ une différence de deux carrés qui peut se factoriser :\n\n$4x^2 - 9 = (2x)^2 - 3^2 = (2x + 3)(2x - 3) = (2x - 3)(2x + 3)$ : c'est l'expression $C$.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-sujet-zero-juin-ex3",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 3 officiel de la session Juin 2026 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2026-sujet-zero-juin-ex3-u1",
        "exerciseId": "dnb-2026-sujet-zero-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": ": \n 3 points}\n\nOn considère les fonctions $f$ et $g$ suivantes :\n\n\\[\n\nf : &x \\longmapsto 4x + 3\n\ng :&x \\longmapsto 6x\nend{array}\\]\n\nLeurs représentations graphiques $(d_1)$ et $(d_2)$ sont tracées ci-dessous :\n\n• Parmi ces deux fonctions, laquelle représente une situation de proportionnalité ?\n\n• Calculer l'image de 0 par la fonction $g$.\n\n• Déterminer l’antécédent de $0$ par la fonction $f$.\n\n\\psset{xunit=1.7cm,yunit=0.325cm,arrowsize=2pt 3,comma}\n [Figure] \nend{center}\n\n• Associer à chaque droite la fonction qu'elle représente. Justifier la réponse.\n\n• Déterminer graphiquement les coordonnées du point d’intersection des droites $(d_1)$ et $(d_2)$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_affines_tableur",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 3 points}\n\n• \nC'est l'application linéaire $x \\longmapsto g(x) = 6x$ qui représente une situation de proportionnalité.\n\n• \nL'image de 0 par $g$ est $g(0) = 6 \\times 0 = 0$ : la droite $(d_1)$ contient l'origine.\n\n• L'antécédent de $0$ par la fonction $f$ est le nombre $x$ tel que $f(x) = 0$, soit $4x + 3 = 0$ ou $4x = -3$ et $x = -3 \\times \\frac14 = - \\frac34$.\n\n\\psset{xunit=1.7cm,yunit=0.325cm,arrowsize=2pt 3,comma}\n [Figure] \nend{center}\n\n• \nLa droite $d_1$représente l'application linéaire donc la droit $d_2$ représente l'application affine $f$.\n\n• \nGraphiquement on lit les coordonnées du point commun aux deux droites : (1,5 ; 9).\n\nCeci signifie que $f(1,5) = 4 \\times 1,5 +3 = 6 + 3 = 9$ et que $g(1,5) = 6 \\times 1,5 = 9$ : les images par $f$ et par $g$ de 1,5 dnt égales à 9.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-sujet-zero-juin-ex4",
    "title": "Sujet Zéro 2026 (Juin) — Exercice 4",
    "year": 2026,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 4 officiel de la session Juin 2026 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2026-sujet-zero-juin-ex4-u1",
        "exerciseId": "dnb-2026-sujet-zero-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": ":\n 3 points}\n\nSur la figure ci-contre :\n\n• ABCD est un carré de côté 9 cm; \n\n• les segments de même longueur sont codés.\nend{itemize}\n\n• \n \n\n \n• Le polygone IJKLMNOP est-il régulier, c'est-à-dire a-t-il\ntous ses côtés de même longueur ?\n\n**Justifier la réponse.**\n \n• Justifier que l’aire de la surface IJKLMNOP grisée sur\nla figure ci-contre est égale à 63 cm$^2$.\n end{enumerate}\nend{enumerate}\nend{minipage}\n\n\\psset{unit=0.9cm}\n [Figure] \nend{minipage}\n\n• Les diagonales du carré ABCD se coupent en S.\n\nOn a tracé le cercle de centre S et de diamètre 9 cm.\n \n\n \n• Déterminer l'aire du disque de centre S et de\ndiamètre 9 cm.\n \n• Montrer que la différence entre l'aire du polygone\nIJKLMNOP et l'aire du disque représente moins de\n1 \\% de l’aire du disque.\n end{enumerate}\nend{enumerate}\nend{minipage}\n\n\\psset{unit=0.9cm}\n [Figure] \nend{minipage}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_pourcentages",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ":\n 3 points}\n\n• \n \n\n \n• \n\nLes côtés obliques du polygone (c'est un octogone) IJKLMNOP sont tous les hypoténuses respectives de triangles rectangles isocèles dont les côtés de l'angle droit mesurent $\\frac93 = 3$ (cm).\n\nPar exemple dans le triangle rectangle en A, AIP, on a \n\n\\[\\text{AI}^2 + \\text{AP}^2 = \\text{IP}^2 \\text{ou } 3^2 + 3^2 = \\text{IP}^2\\]\n\nOn a donc IP$^2 = 9 + 9 = 18$ ; on en déduit que \n\nIP $ = \\sqrt{18} = \\sqrt{9 \\times 2} = \\sqrt{9} \\times \\sqrt 2 = 3\\sqrt 2\\ne 3$.\n\nL'octogone a 4 côtés de longueurs 3 et 4 côtés de longueur $3\\sqrt{2} \\approx 4,24$. : il n'estpas régulier\n\n**Justifier la réponse.**\n \n• \n\nl'aire grisée est égale à différence entre l'aire du carré ABCD et les quatre triangles rectangles isocèles en blanc :\n\n$\\bullet $ aire du carré ABCD : $9^2 = 81$ (cm$^2$)\n\n$\\bullet $ aire des quatre triangles : $4 \\times \\frac{3 \\times 3}{2} = 2 \\times 9 = 18$ (cm$^2$).\n\nL'aire cherchée est égale à :\n\n\\[81 - 18 = 63 (\\text{cm}^2.\\]\n\n end{enumerate}\n\n• \n\n \n\n \n• \n\nLe disque a un rayon de $\\frac92 = 4,5$ ; son aire est donc égale à $\\pi R^2 = \\pi \\times 4,5^2 = 20,25\\pi$.\n \n• \n\nComme (calculette) $20,25\\pi \\approx 63,62$ (cm$^2$) c'est le disque qui a la plus grande aire.\n\nOn calcule le pourcentage de la différence entre l'aire du polygone\n-IJKLMNOP et l'aire du disque par rapport à l'aire du disque en calculant:\n\n$\\frac{\\text{aire du disque} - \\text{aire du polygone}}{\\text{aire du disque}}\\times 100$, soit \n\n$\\frac{20,25\\pi - 63}{20,25\\pi} \\times 100 \\approx 0,97 < 1$.\n\nCe pourcentage est bien inférieur à 1.\n end{enumerate}\nend{enumerate}\n\nemph{Remarque} : quand on ne connaissait pas la formule donnant l'aire du disque on cherchait à approcher cette aire par celle d'un polygone dont le contour voisinait le cercle.\n\nOn voit avec cet exercice que l'octogone ci-dessus donne une aire (63) du disque avec une erreur inférieure à $1 \\%$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-centres-etrangers-juin-ex3",
    "title": "Centres étrangers 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 3 officiel de la session Juin 2026 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2026-centres-etrangers-juin-ex3-u1",
        "exerciseId": "dnb-2026-centres-etrangers-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "4,5 points}\n\nVoici deux programmes de calcul :\n\n \n\n \\centering **Programme A**\n\n \n\n \n \\usetikzlibrary{positioning}\n [Figure] \n \n\n end{center}\n end{minipage}\n \n\n \n\n \\centering **Programme B**\n[0.3em]\n \\begin{flushleft}\n \\textbullet \\ Choisir un nombre.\n\n \\textbullet \\ Calculer le carré de ce nombre.\n\n \\textbullet \\ Soustraire 9.\n end{flushleft}\n end{minipage}\nend{center}\n\n \n• On choisit 1 comme nombre de départ. Vérifier que le résultat obtenu avec le programme A est $- 21$.\n \n• On choisit 10 comme nombre de départ. Calculer le résultat obtenu avec le programme B.\n \n• Donner tous les nombres de départ possibles qui permettent d'obtenir 16 avec le programme B.\n \n• \n\n **(Question algorithmique)**\n\n Le programme ci-contre a été conçu avec le logiciel Scratch.\n\n Recopier et compléter sur la copie les lignes 3, 4 et 5 pour qu'il affiche le résultat obtenu avec le programme A lorsqu'un nombre de départ est saisi.\n\n emph{Aucune justification n'est attendue.}\n end{minipage}\n\n [Figure] \n \n \n \n \n \n \n \n \n \n \n \n \n\n \n• On choisit $x$ comme nombre de départ. Montrer que le résultat obtenu avec le programme A est $x^2 + 2x - 24$.\n \n• On cherche quel nombre de départ choisir pour que les programmes A et B donnent le même résultat. Écrire une équation permettant d'obtenir ce nombre de départ, puis la résoudre.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_completer",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(4.5 points)}\n\n \n• On choisit $1$ comme nombre de départ : \n [Figure] \n\n Si on choisit $1$, on obtient effectivement $-21$ avec le programme A.\n\n \n• {$10\\xrightarrow{\\text{élever au carré}}10^2=100$ puis $100 \\xrightarrow{\\text{soustraire }9}100-9=91$}\n\n Avec le programme B, on obtient $91$ lorsque le nombre de départ est $10$.\n\n \n• Si on choisit $x$ comme nombre de départ, le programme B calcule {$x^2-9$}.\n\n On cherche donc pour quelle(s) valeur(s) de $x$ on obtient $16$,\n\n autrement dit $x^2-9=16$, soit $x^2-25=0$.\n\n On remarque que $25=5^2$, donc on peut factoriser une identité remarquable et l'équation à résoudre devient $(x-5)(x+5)=0$.\n\n Un produit est nul si et seulement si un des facteurs est nul ; donc il y a deux solutions qui sont $-5$ et $5$.\n\n Si on choisit un de ces deux nombres, on obtiendra $16$ avec le programme B.\n\n \n• \n Ligne 3, on ajoute 6, ligne 4, on soustrait 4 et enfin, ligne 5, on fait le produit des 2 résultats intermédiaires.\n end{minipage}\n \n [Figure] \n \n \n• On choisit $x$ comme nombre de départ dans le programme A :\n\n \n\n [Figure] \n end{center}\n\n On développe : {$(x+6)(x-4)=x^2-4x+6x-24=x^2+2x-24$}.\n\n Avec le programme A, on calcule {$x^2+2x-24$}.\n\n \n• On sait que le programme A calcule {$x^2+2x-24$} et le programme B {$x^2-9$}.\n\n Les deux programmes donnent le même résultat si et seulement si {$x^2+2x-24=x^2-9$}.\n\n Cette équation peut se simplifier en ajoutant les mêmes quantités à chaque membre ou en multipliant par le même nombre non-nul.\n\n $\n \n\n x^2+2x-24 & = & x^2-9 & \n\n 2x-24 & = & -9 & \\text{on a soustrait } x^2 \n\n 2x & = & 15 & \\text{on a ajouté } 24 \n\n x & = & \\frac{15}{2} & \\text{on a divisé par } 2 \n\n end{array}\n $ \n\n Les deux programmes donnent le même résultat si on choisit comme nombre de départ {$\\frac{15}{2}=7.5$} et ce résultat est 47.25.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-polynesie-juin-ex1",
    "title": "Polynésie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 1 officiel de la session Juin 2026 (Polynésie).",
    "units": [
      {
        "id": "dnb-2026-polynesie-juin-ex1-u1",
        "exerciseId": "dnb-2026-polynesie-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "4 points}\n\nDans cet exercice. $x$ représente un nombre supérieur ou égal à 5.\n\nVoici, ci-dessous, deux figures géométriques : un rectangle ABCD et un triangle isocèle\nIJK.\n\n\\vspace{0mm}\n \\begin{adjustbox}{max width=1\\linewidth,max totalheight=255mm}\n [Figure] \n end{adjustbox}\nend{minipage}\\hspace{0.05\\linewidth}\n\\vspace{0mm}\n \\begin{adjustbox}{max width=1\\linewidth,max totalheight=255mm}\n [Figure] \n end{adjustbox}\nend{minipage}\n\nend{center}\n\n\\subsection*{Partie A}\n\n• \nCalculer la longueur AB pour $x = 10$.\n\nJustifier que le périmètre du rectangle ABCD vaut $78$ pour $x = 10$.\n\n• Montrer que le périmètre du rectangle ABCD, en fonction de $x$, est $8x - 2$.\nend{enumerate}\n\n\\subsection*{Partie B}\n\nNour a exprimé, en fonction de $x$, le périmètre du triangle isocèle IJK et a obtenu $6x + 9$.\n\nNour souhaite trouver pour quelle valeur de $x$ le périmètre du rectangle ABCD et le périmètre du triangle IJK sont égaux.\n\nPour cela, Nour a créé le programme Scratch ci-après qui permet de tester, pour une valeur donnée de $x$, si les périmètres sont égaux :\n\n [Figure] \nend{center}\n\n• **Question algorithmique**\n\nQue renvoie le programme si Nour saisit $7$ ?\n\n• Avec le programme précédent, Nour n'a pas réussi à trouver une valeur exacte de $x$ pour laquelle le périmètre du rectangle et le périmètre du triangle sont égaux.\n\nNour décide d'utiliser un tableur et les formules trouvées précédemment :\n\n• $8x - 2$ pour le périmètre du rectangle ABCD ;\n\n• $6x + 9$ pour le périmètre du triangle isocèle IJK.\nend{itemize}\n\nVoici ci-dessous un extrait de la feuille de calcul dans laquelle Nour a fait afficher le périmètre du rectangle et le périmètre du triangle pour différentes valeurs de $x$.\n\n={lightgray},\n vline{1-Z}={lightgray},\n columns={cmd={\\sffamily},wd=27mm},\n column{2-Z}={r},\n row{1}={c,rowsep=0pt,ht=7mm, bg=gray9,cmd={\\sffamily \\bfseries}},\n row{2}={c},\n row{3-Z}={rowsep=1pt,m},\n column{1}={colsep=0pt,wd=7mm,bg=gray9,cmd={\\sffamily \\bfseries},c},\n cell{1}{1}={gray9},\n }\n\n\\SetCell{halign=r,valign=b}\\tikz[baseline={(0,0.15)}]{\\clip(0,0) rectangle (0.6,0.5) ;\\fill[gray!50] (0,0)--(0.5,0.5)--(0.5,0);}\n& A & B & C \n\n1 & $x$ & Périmètre de ABCD & Périmètre de IJK \n\n2 & 5 & 38 & 39 \n\n3 & 6 & 46 & 45 \n\n4 & 7 & 54 & 51 \n\n5 & 8 & 62 & 57 \n\n6 & 9 & 70 & 63 \n\n7 & 10 & 78 & 69 \n\n8 & 11 & 86 & 75 \n\n9 & 12 & 94 & 81 \n\n10 & 13 & 102 & 87 \n\nend{tblr}\nend{center}\n\n \n\n \n• Recopier sur la cop",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_conditions",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(4 points)}\n\n• T, A et M sont alignés dans cet ordre donc \n\n$\\text{TA} + \\text{AM} = \\text{TM}$ d'où $\\text{AM} = \\text{TM} - \\text{TA} = 7,7 - 2,2 = 5,5$ donc $\\text{AM} = \\np[m]{5,5}$.\n\n• Le triangle BAM est rectangle en A ; on lui applique le théorème de Pythagore.\n\n$\\text{MB}^2 = \\text{AM}^2+\\text{AB}^2$ donc $7,3^2 = \\text{AB}^2 + \\text{AM}^2 $ d'où $\\text{AB}^2 = 7,3^2 - 5,5^2 = 53,29 - 30,25 = 23,04$.\n\n$\\text{AB}>0$ donc $\\text{AB} = \\sqrt{23,04} = \\np[m]{4,8}$.\n\nemph{Remarque} : on pouvait voir que $a^2 - b^2 = (a + b)(a - b)$ et donc que \n$7,3^2 - 5,5^2 = (7,3 + 5,5)(7,3 - 5,5) = 12,8 \\times 1,8 = 6,4 \\times 2 \\times 1,8 = 6,4\\times 3,6 = 64 \\times 36 \\times 0,01 = 8^2 \\times 6^2 \\times 0,1^2= (8 \\times 6 \\times 0,1)^2 = 4,8^2$. On retrouve $\\text{AB}= \\np[m]{4,8}$.\n\n• On sait que dans le triangle BAM rectangle en A on a par définition :\n\n$\\cos\\left(\\widehat{\\text{ABM}}\\right) = \\frac{\\text{longueur du côté adjacent}}{\\text{longueur de l'hypoténuse}} = \\frac{\\text{AB}}{\\text{MB}} = \\frac{4,8}{7,3} \\approx 0,6575$.\n\nLa calculatrice donne : $\\widehat{\\text{ABM}}\\approx 48,9\\degre$ (soit environ 49^\\circ{} au degré près).\n\n \n• \n\n \n• E, A et B sont alignés dans cet ordre ;\n \n• T, A et M sont alignés dans cet ordre ;\n \n• $\\frac{\\text{AE}}{\\text{AB}} = \\frac{1,92}{4,8} = \\frac{192}{480} = \\frac{48}{120} = \\frac{4}{10} = \\frac25$ et $\\frac{\\text{AT}}{\\text{AM}} = \\frac{2,2}{5,5} = \\frac{22}{55} = \\frac25$.\n end{itemize}\n\nOn a donc $\\frac{\\text{AE}}{\\text{AB}} = \\frac{\\text{AT}}{\\text{AM}}$ et d'après \n la réciproque du théorème de Thalès, les droites (TE) et (BM) sont parallèles.\n \n• Si le triangle ABM est l'image du triangle AET par une homothétie de centre A, alors le côté homologue de [AT] (dans le triangle de départ) est [AM] ( dans le triangle après l'homothétie). Le rapport de l'homothétie est donc 2,5 ou $- 2,5$ car $\\frac{\\text{AM}}{\\text{AT}} = \\frac{5,5}{2,2} = \\frac{55}{22} = \\frac52 = 2$, et comme A (centre de l'homothétie est situé entre A et M le rapport est $- 2,5$.\n\nBonne réponse : **Proposition 3**.\nend{enumerate}\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-polynesie-juin-ex2",
    "title": "Polynésie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "nombres",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 2 officiel de la session Juin 2026 (Polynésie).",
    "units": [
      {
        "id": "dnb-2026-polynesie-juin-ex2-u1",
        "exerciseId": "dnb-2026-polynesie-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "4 points}\n\nOn donne la figure ci-contre.\n\nBGF est un triangle rectangle en G.\n\nVoici les informations dont on dispose :\n\nAC $= 5$\\ \\text{cm} BC$ = 4$\\ \\text{cm}\n\nAB $= 3$\\ \\text{cm} BG $= 2$\\ \\text{cm}\n\n$\\widehat{\\text{BCF}} = 74^\\circ$\nend{minipage}\n\n\\begin{adjustbox}{max width=0.5\\linewidth,max totalheight=255mm}\n [Figure] \nend{adjustbox} \n \n\nLe but de cet exercice est de déterminer si les points A, B et G sont alignés ou non.\n\n• On se place dans le triangle CBF.\n\n• Justifier que l'angle $\\widehat{\\text{CFB}}$ mesure $74^\\circ$.\n\n• Calculer la mesure de l'angle $\\widehat{\\text{CBF}}$.\nend{enumerate}\n\n• Démontrer que le triangle ABC est un triangle rectangle.\n\n• Dans le triangle rectangle BGF, calculer la mesure de l'angle $\\widehat{\\text{FBG}}$.\n\n• Les points A, B et G sont-ils alignés ? Justifier la réponse. **Argumenter la réponse en précisant la démarche.**\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "nombres_fractions_relatifs",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(4 points)}\n\n \n• On obtient successivement :\n \n\n \n• $1- 2 = -1$;\n\n \n• $(-1)\\times 5 = -5$;\n\n \n• $-5+3\\times 1 = -5 + 3 = {-2}$.\n end{itemize}\n Le résultat est $- 2$.\n\n \n• On note $x$ le nombre choisi au départ.\n\n On obtient successivement :\n \n\n \n• $x - 2$ ;\n\n \n• $5(x - 2) = 5x - 10$;\n\n \n• $5x-10+3x = 8x - 10$;\n end{itemize}\n Le résultat final est $8x-10$.\n\n \n• On résout l'équation : $8x-10 = 0$ qui entraine $8x = 10$ d'où $x = \\frac{10}{8} = \\frac{5}{4} = 1,25$.\n\n Pour que le résultat soit égal à 0, le nombre de départ doit être 1,25.\n\n \n\n \n• En partant de 1, on obtient successivement :\n \n\n• $4\\times 1 = 4$;\n\n• $4 - 5 = -1$;\n\n• $2\\times (- 1) = -2$;\n end{itemize}\n \n Le résultat est -2.\n \n• On applique le programme à un nombre $x$ quelconque.\n \n On obtient successivement :\n\n• $4\\times x = 4x$;\n\n• $4x-5$;\n\n• $(4x-5)\\times 2 = 8x - 10$;\n end{itemize}\nOn obtient donc le même résultat qu'avec le programme A.\n end{enumerate}\nend{enumerate}\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-polynesie-juin-ex3",
    "title": "Polynésie 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 3 officiel de la session Juin 2026 (Polynésie).",
    "units": [
      {
        "id": "dnb-2026-polynesie-juin-ex3-u1",
        "exerciseId": "dnb-2026-polynesie-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "4 points}\n\nLes Jeux Olympiques d'été 2024 se sont déroulés en France. Toutes les épreuves ont eu lieu en métropole sauf l'épreuve de surf qui a eu lieu à Tahiti, en Polynésie française. Camille, qui aime le surf, a eu la chance de se rendre à Tahiti pour assister aux épreuves. L'organisation du voyage lui a permis de mieux connaître les caractéristiques de cette destination lointaine.\n\n• Sur la carte ci-dessous, les coordonnées géographiques approximatives de Los Angeles sont $(118^\\circ\\text{O}\\ ;\\ 35^\\circ\\text{N})$.\n\nÉcrire sur la copie, de la même façon et avec la précision permise par la carte, les coordonnées géographiques approximatives de Tahiti.\n\n [Figure] \n\n• Camille s'est rendu à Tahiti en avion. Son trajet s'est déroulé en trois étapes :\n\n• Vol n°1 : Paris – Los Angeles.\n\n• Un temps d'attente dans l'aéroport.\n\n• Vol n°2 : Los Angeles – Tahiti.\nend{itemize}\nLa totalité du trajet a duré $22\\ \\text{h}\\ 10\\ \\text{min}$ en comptant le temps d'attente de $2\\ \\text{h}\\ 20\\ \\text{min}$ à Los Angeles.\n\nCalculer la durée, en heure et minute, nécessaire pour effectuer les deux vols, sans prendre en compte le temps d'attente à Los Angeles.\n\n\\needspace{10\\baselineskip}\n\n• Le surfeur australien Jack ROBINSON a gagné la médaille d'argent aux Jeux Olympiques de 2024. Camille s'interroge sur la masse d'argent contenue dans la médaille.\n\nVoici, ci-dessous, des informations récoltées au sujet de la conception des médailles olympiques.\n\n,hlines, vline{1,3}={solid},vline{2}={2}{solid},cell{1}{2}={c}}\n**Document 1 :**\n\nUne médaille olympique peut être modélisée par un cylindre de hauteur 0{,}92\\ \\text{cm} et de diamètre 8{,}5\\ cm. &\n [Figure] \n\n**Document 2** :\n\nL'argent est un métal qui a une masse volumique de 10,5 g/cm$^3$. &**Document 3**\n\nVolume d'un cylindre : $ \\pi \\times R^2 \\times h$\n\noù $R$ est le rayon du cylindre et $h$ est la hauteur du cylindre.\n\nend{tblr}\n\n \n\n \n• Montrer que le volume de la médaille, arrondi au dixième, est d'environ 52,2 cm$^3$.\n \n• Calculer la masse d'argent, en gramme (g), de la médaille de Jack ROBINSON aux Jeux Olympiques 2024. Donner l'arrondi à l'unité.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(4 points)}\n\n \n• Avec le tarif B, le prix payé pour douze demi-journées est : $15 + 3,50\\times 12 = 15 + 42 = \\np[€]{57}$.\n \n• \n\n \n• $f$ correspond au tarif B :\n\nChaque demi-journée $x$ coûte 3,50 €, donc un total de $3,5x$ €, auxquels on ajoute l'abonnement de 15 €. Prix pour $x$ demi-journées au tarif B : $f(x)=3,5x+15$.\n\n \n• $g$ correspond au tarif C :\n\nLe tarif est constant, égal à 64 €, quel que soit le nombre de demi-journées. Prix pour $x$ demi-journées au tarif C : $g(x) = 64$.\n\n \n• $h$ correspond au tarif A :\n\nChaque demi-journée $x$ coûte 5,50 €, donc un total de $5,5x$ € pour $x$ demi-journées. Prix pour $x$ demi-journées au tarif A : $h(x)=5,5x$.\n end{itemize}\n\n \n• \n\n \n• $d_1$ est une droite dont l'ordonnée à l'origine est 15, donc est la représentation graphique de la fonction affine $f$.\n \n• $d_2$ est parallèle à l'axe des abscisses, donc représente la fonction constante $g$.\n \n• $d_3$ est une droite contenant l'origine ; elle représente la fonction linéaire $h$.\n end{itemize}\n \n• La droite ($d_1$) ne représente pas une situation de proportionnalité, puisque la fonction associée n'est pas linéaire. Visuellement, la droite ne passe pas par l'origine du repère. $(f(0) \\ne 0$).\n \n• On cherche à quel moment le tarif B, représenté par des points de la droite $(d_1)$ devient plus avantageux que le tarif A (représenté par des points de la droite $(d_3)$).\n\nPlus avantageux, cela veut dire que cela coûte moins cher, pour le même nombre de demi-journées. On cherche donc à partir de quel antécédent les points de la droite $(d_1)$ sont en-dessous des points de la droite $(d_3)$.\n\nC'est à partir de 8 demi-journées que le tarif B est plus avantageux.\n\nemph{Vérification} :\n\n• $f(7 ) = 3,5 \\times 7 + 15 = 24,5 + 15 = 39,50$ et $h(7) = 5,5 \\times 7 = 38,50$, donc $f(7) > h(7)$.\n\n• $f(8 ) = 3,5 \\times 8 + 15 = 28 + 15 = 43$ et $h(8) = 5,5 \\times 8 = 44$, donc $f(8) < h(8)$.\nend{itemize}\n\n \n\n \n [Figure] \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n \n end{center}\n\n \n• \n\n \n• On veut traduire la fonction $f$ pour le tableur. $f(x) = 15 + 3,5x$\n\n On peut procéder par élimination :\n \n\n \n• {\\helvbx = 15+3,5*$x$} ne convient pas, car le tableur ne connait pas $x$, il faut lui expliquer dans quelle cellule il trouvera la valeur $x$ correspondante à ce que l'on veut afficher;\n \n• {\\helvbx = 15+3,5*1} ne convient pas. Le résultat affiché dans la cellule {\\helvbx B3} serait correct, **mais**, on veut que la formule soit correcte emph{étirée vers la droite}. Si on étire cette formule vers la droite, le calcul sera toujours le même, le 1 ne sera pas remplacé par 2, 3 et ainsi de suite;"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-antilles-guyane-juin-ex1",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Antilles-Guyane, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 1 officiel de la session Juin 2026 (Antilles-Guyane).",
    "units": [
      {
        "id": "dnb-2026-antilles-guyane-juin-ex1-u1",
        "exerciseId": "dnb-2026-antilles-guyane-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "(4 points)}\n\n Sur la figure ci-contre, qui n'est pas représentée en vraie grandeur :\n \n\n \n• A est le point d'intersection des droites (BE) et (TM);\n \n• le triangle ABM est rectangle en A ;\n \n• AT = 2,2 m; MT = 7,7 m;\n \n• AE = 1,92m et MB = 7,3 m.\n end{itemize}\nend{minipage}\n \n\n [Figure] \n\n \n• Justifier que AM = 5,5 m.\n\n \n• Montrer que la longueur AB est égale à 4,8 m.\n\n \n• Calculer la mesure de l'angle $\\widehat{\\text{ABM}}$. Donner la valeur arrondie au degré.\n\n \n• Montrer que les droites (TE) et (BM) sont parallèles.\n\n Détailler la réponse en précisant la démarche.\n\n \n• Le triangle ABM est l'image du triangle AET par une homothétie de centre A.\n\n Choisir le rapport de cette homothétie parmi les propositions suivantes. Aucune justification n'est demandée.\n\n \n\n \n\n \n **Proposition 1** & **Proposition 2** & **Proposition 3** \n\n \n 2,5 & $-0,4$ & $-2,5$ \n\n \n end{tabular}\n end{center}\nend{enumerate}\n\n\\needspace{15\\baselineskip}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_trigonometrie",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(3 points)}\n\n \n• Les Pays-Bas ont obtenu 27 médailles d'or.\n \n• $63-17-28=18$.\n\nL'Australie a obtenu 18 médailles d'or.\n \n• La Grande-Bretagne a obtenu 31 médailles de bronze, sur un total de 124.\n\n \n\n &en nombre &en \\% \n \nmédailles de bronze & 31 &$x$ \n \ntoutes les médailles&124&100\n\n end{tabular}\n\n $x=\\frac{31\\times100}{124}=25$: le pourcentage de médailles de bronze est 25 \\%, donc l'affirmation est vraie.\n \n• \n\n \n• Classons ces nombres par ordre croissant :\n\n $56 < 63 < 71 < 75 < \\textcolor{red}{82} < 89 < 105 < 124 < 220$\n\n La médiane est la valeur « centrale », c'est-à-dire la 5e : 82 médailles.\n \n• Au moins la moitié de ces neuf pays ont eu 82 médailles ou moins de 82 médailles et au moins la moitié ont eu 82 médailles ou plus de 82 médailles.\n end{enumerate}\n \n• 20 médailles représentent nos 100\\% de départ.\n\n \\(\n\n 20 \\text{ médailles}& \\to & 100\\%\n\n 26 \\text{ médailles}& \\to & ?\n end{array}\\)\n\n $?=\\frac{100\\times 26 }{20}=130$.\n\n $130-100=30$\n\n Le nombre de médailles obtenues par le Brésil a augmenté de 30 \\%.\nend{enumerate}\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-antilles-guyane-juin-ex2",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Antilles-Guyane, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 2 officiel de la session Juin 2026 (Antilles-Guyane).",
    "units": [
      {
        "id": "dnb-2026-antilles-guyane-juin-ex2-u1",
        "exerciseId": "dnb-2026-antilles-guyane-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "(4 points)}\n\nOn considère le programme de calcul ci-dessous.\n\n \n \n\n \\centering **Programme A**\n \n\n \n• Choisir un nombre\n \n• Soustraire 2\n \n• Multiplier par 5\n \n• Ajouter le triple du nombre de départ\n end{itemize}\n end{minipage}\n \nend{center}\n\n \n• Vérifier qu'en choisissant 1 comme nombre de départ, on obtient $-2$ avec ce programme de calcul.\n\n \n• On note $x$ le nombre choisi au départ.\n \n\n \n• Montrer que le résultat du programme est $8x - 10$.\n\n \n• Quel nombre de départ faut-il choisir pour que le résultat du programme soit égal à 0 ?\n end{enumerate}\n\n \n• emph{Question d'algorithmique}\n \n\n \n• On considère ci-dessous le programme de calcul B, réalisé avec le logiciel « Scratch ».\n\n \n\n \n \n \\centering **Programme B**\n[6pt]\n\n [Figure] \n \n \n end{center}\n\n En appliquant ce programme de calcul au nombre 1, quel résultat final obtient-on ?\n\n \n• Montrer que le résultat du programme A est toujours le même que celui du programme B quel que soit le nombre choisi au départ.\n end{enumerate}\nend{enumerate}\n\n\\needspace{10\\baselineskip}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_boucles",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(4 points)}\n\n \n• \n\n \n• Le côté le plus long est [BC] et $\\text{BC}^2=8^2=64$.\n \n• D'autre part : $\\text{AC}^2+\\text{AB}^2=4,8^2+6,4^2=64$.\n end{itemize}\n Donc $\\text{BC}^2=\\text{AC}^2+\\text{AB}^2$.\n\n D'après la réciproque du théorème de Pythagore, on conclut que le triangle ABC est rectangle en A.\n \n• On sait que :\n \n\n \n• Les points C, A et E d'une part et B, A et D d'autre part, sont alignés dans le même ordre.\n \n• (BC) et (DE) sont parallèles;\n end{itemize}\n D'après le théorème de Thalès, on a :\n\n \\(\n\n \\frac{\\text{CA}}{\\text{AE}}&=&\\frac{\\text{BA}}{\\text{AD}}&=&\\frac{\\text{BC}}{\\text{DE}}\n\n & & & & \n\n \\frac{4,8}{\\text{AE}}&=&\\frac{6,4}{4,8}&=&\\frac{8}{\\text{DE}}\n\n end{array}\\)\n\n Donc $\\text{DE}=\\frac{8\\times 4,8}{6,4}=6$ cm,\n\n et $\\text{AE}=\\frac{4,8\\times 4,8}{6,4}=3,6$ cm.\n \n• Les droites (BC) et (DE) sont parallèles et sont coupées par une sécante (DB), donc les angles alternes-internes formés sont égaux. Ainsi $\\widehat{\\text{ABC}}=\\widehat{\\text{ADE}}$.\n \n• On sait que $\\widehat{\\text{ABC}}=\\widehat{\\text{ADE}}$ et que $\\widehat{\\text{BAC}}=\\widehat{\\text{DAE}}$ (ce sont des angles droits).\n\n Donc $\\widehat{\\text{ACB}}=\\widehat{\\text{AED}}$.\n\n Ainsi les triangles ABC et ADE ont leurs angles deux à deux de même mesure, les triangles sont donc semblables.\n \n• \n L'aire du quadrilatère est la somme des aires des quatre triangles.\n\n $\\mathcal{A}_{\\text{BCDE}}=\\mathcal{A}_{\\text{ABC}}+\\mathcal{A}_{\\text{ABE}}+\\mathcal{A}_{\\text{ADE}}+\\mathcal{A}_{\\text{ADC}}$.\n\n Ce sont des triangles rectangles, donc l'aire est la moitié du produit des longueurs des côtés de l'angle droit.\n\n \n\n \n• $\\frac{4,8\\times 6,4}{2}=15,36$ donc $\\mathcal{A}_{\\text{ABC}}=\\np[cm^2]{15,36}$.\n \n• $\\frac{3,6\\times 6,4}{2}=11,52$ donc $\\mathcal{A}_{\\text{ABE}}=\\np[cm^2]{11,52}$.\n \n• $\\frac{4,8\\times 3,6}{2}=8,64$ donc $\\mathcal{A}_{\\text{ADE}}= \\np[cm^2]{8,64}$.\n \n• $\\frac{4,8\\times 4,8}{2}=11,52$ donc $\\mathcal{A}_{\\text{ADC}}= \\np[cm^2]{11,52}$.\n end{itemize}\n\n Ainsi $15,36+11,52+8,64+11,52=47,04$ donc $\\mathcal{A}_{\\text{BCDE}}=\\np[cm^2]{47,04}$.\nend{enumerate}\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-antilles-guyane-juin-ex3",
    "title": "Antilles-Guyane 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Antilles-Guyane",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Antilles-Guyane, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 3 officiel de la session Juin 2026 (Antilles-Guyane).",
    "units": [
      {
        "id": "dnb-2026-antilles-guyane-juin-ex3-u1",
        "exerciseId": "dnb-2026-antilles-guyane-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "(4 points)}\n\nUn centre de loisirs organise pour les jeunes d'une commune des activités pendant les vacances.\n\nPour s'inscrire dans ce centre de loisirs, plusieurs tarifs sont proposés :\n\n \n• Tarif A : on paie 5,50 € par demi-journée passée dans le centre de loisirs ;\n \n• Tarif B : on paie un abonnement annuel de 15 € puis 3,50 € pour chaque demi-journée passée dans le centre ;\n \n• Tarif C : on paie un forfait annuel de 64 € donnant accès à autant de demi-journées que l'on veut.\nend{itemize}\n\n \n• Quel est le prix pour 12 demi-journées avec le tarif B ?\n \n• On désigne par $x$ le nombre de demi-journées passées dans le centre de loisirs.\n On considère les trois fonctions $f, g$, et $h$ suivantes :\n\n \\[f : x \\longmapsto 15 + 3,5x g : x \\longmapsto 64 h : x \\longmapsto 5,5x\\]\n\n Sans justifier, associer chacune de ces fonctions au tarif qu'elle représente.\n\n \n• Le graphique ci-dessous représente les fonctions $f, g$, et $h$.\n Sans justifier, associer à chaque représentation graphique ($d_1$), ($d_2$) et ($d_3$) la fonction $f$, $g$ ou $h$ correspondante.\n\n \n\n \n [Figure] \n \n\n \n end{center}\n\n \n• La droite ($d_1$) représente-t-elle une situation de proportionnalité ?\n\n Détailler la réponse en précisant la démarche.\n\n \n• Lire graphiquement le nombre de demi-journées à partir duquel le tarif B devient plus avantageux que le tarif A. Aucune justification n'est demandée.\n\n \\needspace{10\\lineskip}\n \n• On a réalisé dans un tableur le tableau de valeurs correspondant au tarif B suivant le nombre de demi-journées de présence.\n\n \n},\n columns={c,font=\\sffamily}, rows={m},\n cell{2-Z}{2-Z}={font=\\small \\sffamily},\n row{1}={rowsep=0pt,ht=7mm, bg=gray9},\n column{1}={colsep=0pt,7mm,bg=gray9},\n column{2}={2.8cm},\n cell{1}{1}={gray9,halign=r,valign=b,cmd={\\tikz[baseline={(0,0.15)}]{\\clip(0,0) rectangle (0.6,0.5) ;\\fill[gray!50] (0,0)--(0.5,0.5)--(0.5,0);}}}\n }\n & A & B & C & D & E & F & G & H & I & J & K & L & M & N & O & P & Q \n\n 1 & Nombre de demi-journées d'activités & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 & 11 & 12 & 13 & 14 & 15 & 16 \n\n 2 & Tarif B en € & 18,50 & 22 & 25,50 & 29 & 32,50 & 36 & 39,50 & 43 & 46,50 & 50 & 53,50 & 57 & 60,50 & 64 & 67,50 & 71\n end{tblr}\n\n \n\n \n• Parmi les trois formules proposées ci-dessous, recopier celle qui a été saisie dans la cellule \\textsf{B2}, puis étirée vers la droite pour compléter le tableau.\n\n \n\n \n},hlines, vlines}\n =15+3,5*$x$ & =15+3,",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(3 points)}\n\n \\subsection*{Partie A}\n\n \n• On lit sur le graphique que l'image de $3,6$ par cette fonction est environ 200.\n \n• On lit sur le graphique que l'antécédent de 660 par cette fonction est environ $5,4$ donc une boule de volume \\np[cm^3]{660} a un rayon d'environ $5,4$ cm.\nend{enumerate}\nend{minipage}\n\n \n [Figure] \n\n\\needspace{10\\baselineskip}\n\n\\subsection*{Partie B}\n\n \n• $\\mathcal{V}=\\frac{4}{3}\\times \\pi\\times 2,5^3\\approx \\np[]{65.45}$: le volume d'une boule, arrondi à l'unité, est d'environ \\np[ cm^3]{65}.\n \n• $\\frac{1000}{65}\\approx 15,4$\n\n Donc on peut fabriquer au maximum 15 boules avec \\np[ cm^3]{1000} de plastique.\n \n• On construit un tableau de proportionnalité :\n \n \n\n masse en g& 0.9 &$x$ \n \n volume en cm\\up{3}& 1 &65 \n\nend{tabular}\n\n $0,9\\times 65= 58,5$ g.\n\n Donc la masse d'une boule est d'environ \\np[ g]{59}. \nend{enumerate}\n\n\\needspace{10\\baselineskip}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-polynesie-juin-ex4",
    "title": "Polynésie 2026 (Juin) — Exercice 4",
    "year": 2026,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 4 officiel de la session Juin 2026 (Polynésie).",
    "units": [
      {
        "id": "dnb-2026-polynesie-juin-ex4-u1",
        "exerciseId": "dnb-2026-polynesie-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "1,5 points}\n\nPour ses vacances, Riley se rend à Madrid en voiture et empruntera des autoroutes à péages.\n\n \n• Le GPS lui indique un temps de trajet de 10 heures en voiture et une distance de 950 km entre son domicile et Madrid. Calculer la vitesse moyenne du trajet.\n \n• Voici 6 panneaux que Riley a aperçu sur le trajet. Indiquer sur la copie les numéros des panneaux possédant un centre de symétrie.\n\n\\definecolor{rougepanneau}{RGB}{226,25,32}\n\\definecolor{bleupanneau}{RGB}{0,100,175}\n\\definecolor{jaunepanneau}{RGB}{255,204,0}\n\n\\newcommand{\\voiturepanneau}[1]{\n \n \\fill[#1] (-0.225,-0.21) rectangle (-0.145,-0.06);\n \\fill[#1] ( 0.145,-0.21) rectangle ( 0.225,-0.06);\n \n \\fill[#1,rounded corners=2pt] (-0.26,-0.14) rectangle (0.26,0.09);\n \n \\fill[#1,rounded corners=2pt] (-0.22,0.06) -- (-0.16,0.26) -- (0.16,0.26) -- (0.22,0.06) -- cycle;\n \n \\fill[white] (-0.16,0.10) -- (-0.12,0.22) -- (0.12,0.22) -- (0.16,0.10) -- cycle;\n \n \\fill[white] (-0.16,-0.025) circle (0.04);\n \\fill[white] ( 0.16,-0.025) circle (0.04);}\n\n\\newcommand{\\panneauInterditArret}[1][2.5]{\n [Figure] }\n\n\\newcommand{\\panneauInterditDangereux}[1][2.5]{\n [Figure] }\n\n\\newcommand{\\panneauInterditDoubler}[1][2.5]{\n [Figure] }\n\n\\newcommand{\\panneauPrioriteDroite}[1][2.5]{\n [Figure] }\n\n\\newcommand{\\panneauRoutePrioritaire}[1][2.5]{\n [Figure] }\n\n\\newcommand{\\panneauSensInterdit}[1][2.5]{\n [Figure] }\n\n|},row{2}={rowsep=5pt}}\n \n Panneau 1 & Panneau 2 & Panneau 3 & Panneau 4 & Panneau 5 & Panneau 6 \n\n \n \\panneauSensInterdit[1]&\\panneauInterditDangereux[1]&\\panneauInterditDoubler[1]&\\panneauPrioriteDroite[1]&\\panneauInterditArret[1]&\\panneauRoutePrioritaire[1] \n \nend{tblr}\n\n \\small{Source : \\url{https://fr.wikipedia.org/wiki/Panneau_de_signalisation_routi\\`ere_en_France}}\nn°rmalsize\n\n \n• Riley s'interroge sur le budget nécessaire au trajet aller-retour. Voici les informations récoltées :\n\n \n\n \n **Information 1** & **Information 2** \n\n Distance parcourue en km (Domicile - Madrid) : 950 km \\newline Carburant utilisé : Diesel & Dire qu'une voiture consomme 5,5 L/100 km signifie que pour parcourir 100 km elle a besoin de 5,5 litres (L) de carburant. \n\n \n **Information 3** & **Information 4** \n\n Carburant : Diesel \\newline Prix moyen : $1{,}70$ €/L \\newline Consommation moyenne : 5,5 L/100 km & Le coût du péage pour une voiture est de $65$ € dans le sens aller, et de $65$ € dans le sens retour. \n\n \n end{tblr}\n\n \n\n \n• C",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "(1,5 point)}\n\n \n• $v = \\frac{d}{t}=\\frac{950}{10}= 95$.\n\n La vitesse moyenne du trajet est de 95 km/h.\n\n \n• Les panneaux possédant un centre de symétrie sont les panneaux 1, 5 et 6.\n\n \n \\definecolor{rougepanneau}{RGB}{226,25,32}\n \\definecolor{bleupanneau}{RGB}{0,100,175}\n \\definecolor{jaunepanneau}{RGB}{255,204,0}\n \n \\newcommand{\\voiturepanneau}[1]{\n \n \\fill[#1] (-0.225,-0.21) rectangle (-0.145,-0.06);\n \\fill[#1] ( 0.145,-0.21) rectangle ( 0.225,-0.06);\n \n \\fill[#1,rounded corners=2pt] (-0.26,-0.14) rectangle (0.26,0.09);\n \n \\fill[#1,rounded corners=2pt] (-0.22,0.06) -- (-0.16,0.26) -- (0.16,0.26) -- (0.22,0.06) -- cycle;\n \n \\fill[white] (-0.16,0.10) -- (-0.12,0.22) -- (0.12,0.22) -- (0.16,0.10) -- cycle;\n \n \\fill[white] (-0.16,-0.025) circle (0.04);\n \\fill[white] ( 0.16,-0.025) circle (0.04);}\n \n \\newcommand{\\panneauInterditArret}[1][2.5]{\n [Figure] }\n \n \\newcommand{\\panneauInterditDangereux}[1][2.5]{\n [Figure] }\n \n \\newcommand{\\panneauInterditDoubler}[1][2.5]{\n [Figure] }\n \n \\newcommand{\\panneauPrioriteDroite}[1][2.5]{\n [Figure] }\n \n \\newcommand{\\panneauRoutePrioritaire}[1][2.5]{\n [Figure] }\n \n \\newcommand{\\panneauSensInterdit}[1][2.5]{\n [Figure] }\n\n \n|},row{2}={rowsep=5pt}}\n \n Panneau 1 & Panneau 2 & Panneau 3 & Panneau 4 & Panneau 5 & Panneau 6 \n\n \n \\panneauSensInterdit[1]&\\panneauInterditDangereux[1]&\\panneauInterditDoubler[1]&\\panneauPrioriteDroite[1]&\\panneauInterditArret[1]&\\panneauRoutePrioritaire[1] \n \n oui & non & non & non & oui & oui\n \n end{tblr}\n\n \n• \n \n\n \n• $2\\times 950 = 1900$.\n\nLa distance totale parcourue est de 1900 km.\n\n \n• Carburant consommé : $\\frac{1900}{100}\\times 5,5 = 19\\times 5,5 = 104,5$ L.\n\nCoût du carburant : $104,5 \\times 1,70 = 177,65$ €.\n\nCoût des péages : $65 + 65 = 130$ €.\n\nCoût total : $177,65 + 130 = 307,65$ €\n\net $307,65 < 311$.\n\nLe budget de 311 € est suffisant.\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-nouvelle-caledonie-juin-ex1",
    "title": "Nouvelle-Calédonie 2026 (Juin) — Exercice 1",
    "year": 2026,
    "center": "Nouvelle-Calédonie",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "nombres",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 1 officiel de la session Juin 2026 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2026-nouvelle-caledonie-juin-ex1-u1",
        "exerciseId": "dnb-2026-nouvelle-caledonie-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "3 points}\n\nAlfonse souhaite refaire la voile de sa pirogue, représentée par le triangle ABC rectangle en\nB ci-dessous (la figure n’est pas à l’échelle) :\n\n [Figure] \nend{minipage}\n\nX|} \nOn donne \n\n$\\widehat{\\text{ABC}} = 90^\\circ$\n\nAB = 6 m\n\nBC = 4 m\n \nend{tabularx}\nend{minipage}\n\n• Calculer la longueur AC. Arrondir le résultat en mètres.\n\nRédiger la réponse en faisant apparaître les différentes étapes.\n\n• Justifier que l’aire de cette voile est de $12 \\text{m}^2$.\n\nOn souhaite fabriquer une toile pour remplacer entièrement la voile.\n\n• Sachant que la toile coûte 2000 francs par m$^2$, calculer le coût total de la toile.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "nombres_equations",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 3 points}\n\n• \n\nDans tout triangle la somme des mesures en degrés des trois angles est égale à 180.\n\nDonc dans le triangle ABC on a $36 + 108 + x = 180$, ou $144 + x = 180$ et $x = 180 - 144 = 36.(^\\circ)$.\n\nemph{Remarque }: on voit tout de suite que le triangle ABC est isocèle en A.\n\n• \n \n\n \n• \n\n \n• \n\nLes droites (BA) et (EC) sont parallèles et les droites (EB) et (EC) sont perpendiculaires : si deux droites sont parallèles toute perpendiculaire à l'une est perpendiculaire à l'autre : l'angle $\\widehat{\\text{ABE}}$ est donc droit, de mesure $90 ^\\circ$, donc finalement :\n\n$y = \\widehat{\\text{CBE}} = 90 - 36 = 54(^\\circ)$\n end{enumerate}\n\n• \n\n$\\bullet $$\\widehat{\\text{DAC}}$ est le supplément (à $180^\\circ$) de l'angle $\\widehat{\\text{BAC}}$ car B, A et D sont alignés donc $\\widehat{\\text{BAD}}$ est un angle plat de mesure $180^\\circ$.\n\nOn a donc $\\widehat{\\text{CAD}} = 180 - 108 = 72(^\\circ)$.\n\n$\\bullet $On repère sur la figure le codage DA = DC ; le triangle ACD est donc isocèle en D et $\\widehat{\\text{CAD}} = \\widehat{\\text{DAC}} = 72^\\circ$.\n\nEnfin dans le triangle DAC, $z$ est le supplément à 180 des deux angles à la base qui mesurent chacun 72^\\circ :\n\n$z = 180 - (72 + 72) = 180 - 144 = 36(^\\circ)$\n\nemph{Remarque} : le triangle BCD est isocèle en C !\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-nouvelle-caledonie-juin-ex2",
    "title": "Nouvelle-Calédonie 2026 (Juin) — Exercice 2",
    "year": 2026,
    "center": "Nouvelle-Calédonie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 2 officiel de la session Juin 2026 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2026-nouvelle-caledonie-juin-ex2-u1",
        "exerciseId": "dnb-2026-nouvelle-caledonie-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "3 points}\n\nÀ Fidji, un taxi applique le tarif suivant :\n\nOn paye 5 dollars pour monter dans le taxi et puis on paye 2 dollars par kilomètre parcouru.\n\n• \n \n\n \n• Justifier que le prix à payer pour un trajet de 2 km est de 9 dollars.\n \n• Calculer le prix à payer pour un trajet de 4 km.\n \n• Le prix à payer en dollars est-il proportionnel à la distance parcourue en kilomètres ?\n\n**Justifier la réponse.**\n end{enumerate}\nend{enumerate}\n\nOn note $x$ la distance parcourue en kilomètres.\n\nSoit $f$ la fonction définie par $f(x) = 2x + 5$.\n\nLa fonction $f$ représente le prix à payer en dollars en fonction de la distance parcourue en\nkilomètres.\n\n• \n \n\n \n• Calculer $f(0)$.\n \n• Calculer $f(3)$.\n \n• Compléter le tableau donné en annexe 1.\n \n• Tracer la droite représentant la fonction $f$ sur l’annexe 2.\n end{enumerate} \n\n• Combien de kilomètres pourra-t-on parcourir si l’on paie $10$ dollars ?\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_proportionnalite_vitesse",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 2 points}\n\n• \nIl y a trois chances de succès sur 21 sorties différentes, donc $p(A) = \\frac{3}{21} = \\frac{3 \\times 1}{3 \\times 7} = \\frac17$.\n\n• \n \n\n \n• \n\nOn a $24 = 1\\times 24 = 2 \\times 12 = 3 \\times 8 = 4 \\times 6$.\n\nLes diviseurs de 24 sont donc dans l'ordre croissant : 1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 12 ; 24.\n\nLes jetons de l'unité qui portent un nombre diviseur de 24 sont donc :\n\n1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 12\n \n• \n Il y a ici 7 possibilités de gagner, donc $p(B) = \\frac{7}{21} = \\frac{7 \\times 1}{7 \\times 3} = \\frac13$.\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-nouvelle-caledonie-juin-ex3",
    "title": "Nouvelle-Calédonie 2026 (Juin) — Exercice 3",
    "year": 2026,
    "center": "Nouvelle-Calédonie",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 3 officiel de la session Juin 2026 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2026-nouvelle-caledonie-juin-ex3-u1",
        "exerciseId": "dnb-2026-nouvelle-caledonie-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "3,5 points}\n\nDans un skate-park, une grande rampe permet d’accéder à une plateforme.\n\nOn souhaite calculer la hauteur CE de cette plateforme.\n\nPour cela, on effectue des mesures comme indiqué sur la figure ci-dessous :\n\n\\psset{unit=0.75cm,arrowsize=2pt 3}\n [Figure] \nend{minipage}\n\n \nOn donne\n\nAB = 2,4 m\n\nAC = 6 m\n\nDB = 1 m\n\n$\\widehat{\\text{ABD}} = 90^\\circ$\n\n$\\widehat{\\text{ACE}} = 90^\\circ$\n\nLes points A, B et C \nsont alignés.\n\nLes points A, D et E\nsont alignés.\n \nend{tabular}\nend{minipage}\n\n• Montrer que les droites (BD) et (CE) sont parallèles.\n\n• Calculer la longueur CE (hauteur de la plateforme).\n\nRédiger la réponse en faisant apparaître les différentes étapes.\nend{enumerate}\n\nOn considère le triangle ABD rectangle en B.\n\n• \n \n\n \n• Calculer la mesure de l’angle $\\widehat{\\text{DAB}}$. Arrondir le résultat au degré près.\n \nRédiger la réponse en faisant apparaître les différentes étapes.\n \n• Pour les débutants, il faut que l’angle $\\widehat{\\text{DAB}}$ de la rampe soit inférieur à $25^\\circ$.\n \nLa rampe est-elle adaptée aux débutants ? Justifier la réponse.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 4,5 points}\n\n• \nOn passe d'un volume de lessive en cm$^3$ à son poids en grammes en multipliant par 1,5, donc 600 cm$^3$ de lessive ont une masse de $600 \\times 1,5 = 900$ (g).\n\nEn ajoutant la masse du paquet vide on arrive à une masse de $900 + 200 = 1100$ (g) ou 1,1 (kg).\n\n• \n \n\n \n• \nOn a vu que le produit par 1,5 fait passer d'un volume de lessive à sa masse ; ensuite l'ajout de 200 correspond au poids du paquet vide ; donc $f(x) = 1,5x + 200$ représente la masse d'un paquet de lessive contenant $x$ cm$^3$ de lessive.\n \n• \n\n\\psset{unit=0.005cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n end{enumerate}\n\n• \n \n\n \n• \n \n• \nIl faut trouver le volume $x$ tel que $f(x) = 1,5x + 200 = 2300$ soit en ajoutant $- 200$ à chaque membre :\n\n$1,5x = 2100$ et enfin $x = \\frac{2100}{1,5} = 1400$ (g) ou encore 1,4 kg de lessive.\n \n• \n\nLe volume d'un pavé s'obtient en calculant le produit des trois nombres correspondant à la longueur, la largeur et la hauteur, ici :\n\n$V = 12 \\times 8 \\times15 = 96 \\times 15 = 1440$ (cm$^3$).\n\nComme $1440 > 1400$ ce paquet pourra contenir la lessive.\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2026-nouvelle-caledonie-juin-ex4",
    "title": "Nouvelle-Calédonie 2026 (Juin) — Exercice 4",
    "year": 2026,
    "center": "Nouvelle-Calédonie",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Juin 2026)",
    "genericUrl": "https://www.apmep.fr/Brevets-2026",
    "context": "Exercice 4 officiel de la session Juin 2026 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2026-nouvelle-caledonie-juin-ex4-u1",
        "exerciseId": "dnb-2026-nouvelle-caledonie-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "2,5 points}\n\nOn considère le programme Scratch suivant :\n\n [Figure] \nend{center}\n\n• Justifier que si l’utilisateur choisit le nombre 2, le programme affichera 22.\n\n• Si l’utilisateur choisit le nombre $-3$, quel nombre le programme affichera-t-il ?\n\nDétailler les calculs.\nend{enumerate}\nOn note $x$ le nombre choisi au départ.\n\n• Donner, en fonction de $x$, l’expression qui permet de calculer le nombre obtenu à la fin du programme.\n\n• Développer et réduire l’expression obtenue.\n\n• Quel nombre faut-il choisir au départ pour que le programme affiche 40 ?\n\n**Expliquer la démarche.**\nend{enumerate}\n\n**ANNEXE À RENDRE AVEC LA COPIE** end{center}\n\n**Annexe 1 - Exercice 2 Question 2. c.** Compléter le tableau :\n\nX}}\n$x$ &0 &1 &2 &3\n \n$f(x)$ & & & &\n\nend{tabularx}\nend{center}\n\n**Annexe 2 - Exercice 2 Question 2. d.** Tracer la droite représentant la fonction $f$ :\n\n\\psset{xunit=1.8cm,yunit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_completer",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 2,5 points}\n\n• \n$91 = 7 \\times 13$ ;\n\n$77 = 7 \\times 11$\n\n• \n\nLes deux nombres sont des multiples de 7 ; on pourra constituer 7 groupes au maximum.\n\n• \nChacun des groupes comportera 13 garçons et 11 filles.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-metropole-juin-ex4",
    "title": "Métropole 2025 (Juin) — Exercice 4",
    "year": 2025,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Juin 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 4 officiel de la session Juin 2025 (Métropole).",
    "units": [
      {
        "id": "dnb-2025-metropole-juin-ex4-u1",
        "exerciseId": "dnb-2025-metropole-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": ": \n 20 points}\n\nÀ l'approche d'une course organisée par son collège, Malo s'entraîne sur un parcours de $13,5$ km.\n\nLa courbe ci-dessous représente la distance parcourue par Malo (en kilomètres) en fonction du temps écoulé (en minutes).\n\n\\psset{xunit=0.125cm,yunit=0.6cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Le temps et la distance parcourue par Malo sont-ils proportionnels ?\n\n• Quelle distance Malo a-t-il parcourue au bout de 20 minutes ?\n\nAucune justification n'est attendue.\n\n• Combien de temps a-t-il mis pour faire les 9 premiers kilomètres ?\n\nAucune justification n'est attendue.\n\n• Quelle est la vitesse moyenne de Malo lors de cette course? Exprimer le résultat au dixième de km/h près.\n\n• Louise et Hillal ont couru sur le même parcours de $13,5$ km. Louise à une vitesse régulière égale à $12$ km/h et Hillal a une vitesse régulière égale à $10$ km/h\n \n\n \n• Sachant que Louise et Hillal sont partis en même temps, qui a été le premier à\nfranchir la ligne d'arrivée?\n \n• Quelle distance sépare Louise et Hillal, lorsque le premier des deux franchit la ligne d'arrivée ?\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "20 points}}\n\n**Partie A :** Le programme de Zoé\n\n \n$\\bullet $Choisir un nombre\n\n$\\bullet $Soustraire 4\n\n$\\bullet $Multiplier par 2\n\n$\\bullet $Ajouter 8.\n \nend{tabular}\nend{center}\n\n• $10 \\longmapsto 6 \\longmapsto 12 \\longmapsto 20$.\n\n• De même en partant de $- 7$ : $- 7 \\longmapsto -11 \\longmapsto -22 \\longmapsto - 14$.\n\n• En partant du nombre $a$ : $a \\longmapsto a - 4 \\longmapsto 2(a - 4) = 2a - 8 \\longmapsto 2a$ : on obtient effectivement le double du nombre de départ.\nend{enumerate}\n\n**Partie B : Le programme de Fred**\n\n• \nOn obtient $x \\longmapsto 4x \\longmapsto 4x + 10 \\longmapsto 5(4x + 10) = 5 \\times 4x + 5 \\times 10 = 20x + 50$.\n\n• Il faut trouver $x$ tel que $20x + 50 = 75$, soit en ajoutant $- 50$ à chaque membre : $20x = 25$ et en multipliant chaque membre par $\\frac{1}{20}$, d'où $x = 25 \\times \\frac{1}{20} = \\frac{25}{20} = \\frac{5}{4} = 1,25$.\n\n• Il faut écrire \n [Figure] .\nend{enumerate}\n\n{\\large"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-metropole-juin-ex5",
    "title": "Métropole 2025 (Juin) — Exercice 5",
    "year": 2025,
    "center": "Métropole",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Juin 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 5 officiel de la session Juin 2025 (Métropole).",
    "units": [
      {
        "id": "dnb-2025-metropole-juin-ex5-u1",
        "exerciseId": "dnb-2025-metropole-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": ": \n 20 points}\n\nemph{Dans cet exercice, aucune justification n'est attendue}\n\n**Partie 1 : les motifs**\n\nX|}} \nScript 1&Script 2&Script 3\n \n&&\n\n [Figure] &\n [Figure] &\n [Figure] \n \n&&\n \nend{tabularx}\n\\rput(4.9,2.5){\n\\psellipse[fillstyle=solid,fillcolor=lightgray,linecolor=lightgray](-0.5,0)(1.6,0.8)\n\\psellipse[fillstyle=solid,fillcolor=lightgray,linecolor=lightgray](0.5,0)(1.6,0.8)}\n\\rput(4.9,2.5){\n\\parbox{3cm}{\\centering{}Partie du\nscript effacée\n(voir question 2)}}\nend{center}\n\n• Les scripts 1 et 2 permettent chacun d'obtenir un des dessins ci-dessous. Associer chacun des scripts à son dessin.\n\nX|}} \nDessin 1&Dessin 2\n \n\\psset{unit=0.9cm}\n [Figure] &\n\\psset{unit=1cm}\n [Figure] \n \nend{tabularx}\nend{center}\n\n• Le script 3 permet d'obtenir le losange ci-contre.\n\nLa partie du script effacée contient les 3 instructions A, B et C ci-dessous.\n\nSur votre copie, recopier dans le bon ordre les instructions cachées.\n\n**Chaque instruction ne doit être utilisée qu'une seule fois.**\nend{minipage}\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{minipage}\n\n \nInstruction A &Instruction B& Instruction C\n\n \n &&\n\n [Figure] \n&\n [Figure] \n&\n [Figure] \n\n&&\n\n \nend{tabular}\n\nend{center}\nend{enumerate}\n\n**Partie 2 : le script principal**\n\n [Figure] \n\n• Quelles sont les coordonnées du point de départ du lutin ?\n\n• Parmi les 5 captures d'écran proposées ci-dessous, seules deux sont possibles. Lesquelles?\n\n\\small\n\n|}\n \nCapture d'écran n°1&\\psset{unit=0.8cm}\n\\def\\losan{\\pspolygon(0,0)(1,0)(0.5,0.866)(-0.5,0.866)}\n [Figure] \n\n \nCapture d'écran n°2&\\psset{unit=0.8cm}\n\\def\\losan{\\pspolygon(0,0)(1,0)(0.5,0.866)(-0.5,0.866)}\n [Figure] \n\n \nCapture d'écran n°3&\\psset{unit=0.8cm}\n\\def\\losan{\\pspolygon(0,0)(1,0)(0.5,0.866)(-0.5,0.866)}\n [Figure] \n\n \nCapture d'écran n°4&\\psset{unit=0.8cm}\n\\def\\losan{\\pspolygon(0,0)(1,0)(0.5,0.866)(-0.5,0.866)}\n [Figure] \n\n \nCapture d'écran n°5&\\psset{unit=0.8cm}\n\\def\\losan{\\pspolygon(1,0)(0.5,0.866)(-0.5,0.866)(0,0)}\n [Figure] \n\n \nend{tabular}\n\nend{center}\n\n• On clique sur le drapeau vert, et on observe le message affiché.\n\nQuelle est la probabilité que le message affiché soit « Voici le dessin! » ?\n\n• On lance de nouveau le programme 100 fois et on regroupe les résultats obtenus dans le tableau suivant:\n\nX|}} \nMessage du lutin&« Voici le dessin! »& « Perdu! »\n \nEffectif&40&60\n \nend{tabularx}\nend{center}\n\n \n\n \n• Calculer la fréquence de l'affichage « Voici le d",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_boucles",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "19 points}}\n\n**Partie A**\n\n• 22400 € pour le prix d'achat plus le coût de l'assurance pendant 12 mois soit $12 \\times 75 = 900$ €, soit un total de\n\n$22400 + 900 = 23300$ €.end{center}\n\n• De la même façon l'option emph{Achat } reviendra à : $22400 + 36 \\times 75= 22400 +2700$, soit un total de $22400 + 2700 = 25100$ €.\n\nL'option emph{Location} reviendra à $36 \\times 425 = 15300$ €\n\nDonc, sur une durée de 36 mois, la location coûtera : $25100 - 15300 = 9800$ € de moins que l'achat.\n\n• \n\nDans la cellule, il faut écrire : =425 *B1.\nend{enumerate}\n\n**Partie B**\n\n\\[g(x) = 425x.\\]\n\n• Au bout de $x$ mois, on aura dépensé 22400 € et $x \\times 75 = 75x$ € pour l'assurance obligatoire, soit un total de :\n\n\\[f(x) = 22400 + 75x.\\]\n\n• Lecture graphique :\n\n\\psset{xunit=0.1cm,yunit=0.0002cm,arrowsize=2pt 3}\n\n [Figure] \nend{center}\n\nOn lit sur le graphique que les deux droites sont sécantes au point d'abscisse 64 : donc à partir de \n65 mois il est préférable, financièrement de choisir l'option emph{Achat}.\nend{enumerate}\n\nemph{Remarque }: on peut s'interroger sur la pertinence de cette comparaison entre achat et location :\n\n$\\bullet $ tout d'abord on laisse entendre qu'une voiture louée ne coûte rien en assurance, alors que celle-ci est obligatoire, mais que les assurances proposées par les loueurs sont souvent insuffisantes ;\n\n$\\bullet $le concepteur du sujet semble ignorer que la plupart des locations sont proposées sur 3 et plus souvent 4 ans ;\n\n$\\bullet $nulle part n'est signalé qu'à la fin de la location, le locataire n'a fait que payer et se retrouve sans rien ;\n\n$\\bullet $enfin la même chose arrive en cas de vol ou d'accident grave du véhicule.\n\nEn conclusion, il est très difficile de comparer location et achat."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-metropole-septembre-ex5",
    "title": "Métropole 2025 (Septembre) — Exercice 5",
    "year": 2025,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 5,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Septembre 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 5 officiel de la session Septembre 2025 (Métropole).",
    "units": [
      {
        "id": "dnb-2025-metropole-septembre-ex5-u1",
        "exerciseId": "dnb-2025-metropole-septembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "20 points}\n\nLe dessus d'une table carrée, de côté 80 cm, est composé de quatre plaques rectangulaires en bois identiques et d'une plaque carrée en verre au centre. Chaque plaque en bois a pour longueur $60$ cm et pour largeur $20$ cm.\n\nVoici la vue du dessus de la table :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Montrer que l'aire du dessus de la table est égale à\n6400 cm$^2$.\n\n• Montrer que l'aire de la plaque en verre représente 25 \\% de l'aire totale du dessus de la table.\n\n• Quel est le nom de la transformation géométrique permettant de passer du rectangle n°1 au rectangle n°2 ? Aucune justification n'est demandée.\n\n• On souhaite réaliser un dessin du dessus de cette table avec le logiciel Scratch.\n\nLe lutin est orienté vers la droite.\n\nOn a créé le bloc ci-dessous permettant de dessiner le rectangle n°1 de la figure précédente, dans lequel 1 pas correspond à 1 cm.\n \n\n \n• Recopier et compléter les lignes 3, 5 et 6 du bloc.\n\n [Figure] \n \n• Parmi les trois programmes ci-dessous, lequel permet de tracer la vue du dessus de la table ?\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nX|}} \nProgramme A&Programme B&Programme C\n \n [Figure] \n&\n [Figure] \n&\n [Figure] \n\n \nend{tabularx}\nend{center}\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_completer",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "20 points}\n\n• \nL'aire d'un carré de côté $a$ est $a^2$, donc l'aire de la table est : $(60 + 20)^2 = 80^2 = 6400 \\text{cm}^2$.\n\n• \nLa mesure des côtés de la plaque en verre est égale à $60 - 20 = 40$ cm. Son aire est donc égale à $40^2 = 1600 \\text{cm}^2$.\n\nOr, $\\frac{1600}{6400} = \\frac{1600\\times 1}{1600\\times 4} = \\frac14 = \\frac{1 \\times 25}{4 \\times 25} = \\frac{25}{100} = 25 \\%$.\n\n• \nOn passe de la plaque 1 à la plaque 2 par une rotation de 90 degrés autour du centre de la table dans le sens inverse des aiguilles d'une montre (sens anti-horaire).\n\n• \n\n \n\n \n• \n \n [Figure] \n \n• \n\nC'est le programme C qui permet de dessiner la table.\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-sujet-zero-juin-ex1",
    "title": "Sujet Zéro 2025 (Juin) — Exercice 1",
    "year": 2025,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 1 officiel de la session Juin 2025 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2025-sujet-zero-juin-ex1-u1",
        "exerciseId": "dnb-2025-sujet-zero-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": ": \n 3 points}\n\nDans le cadre d’un projet de labellisation « Éducation au développement durable », un collège\nréalise deux enquêtes sur une période donnée.\n\n• La première enquête porte sur le gaspillage alimentaire à la cantine.\n\nPendant sept semaines, on relève la masse totale, en kilogramme, d'aliments jetés chaque\nsemaine :\n\nX|}} \nSemaine & 1 &2 &3 &4 &5 &6 &7\n \nMasse (kg) &62 &59 &74 &68 &55 &61 &71\n \nend{tabularx}\nend{center}\n\nCe collège s'est donné comme objectif que la moyenne, par semaine, de déchets\nalimentaires sur les 7 semaines ne dépasse pas 65 kg.\n\nMontrer que ce collège a atteint son objectif.\n\n• La seconde enquête porte sur les déplacements des élèves à vélo entre le domicile et le\ncollège.\n\nLe diagramme ci-dessous représente, pour chaque distance, l'effectif des élèves qui\nparcourent cette distance en vélo pour aller au collège. (Les élèves qui n’utilisent pas le vélo\npour se rendre au collège parcourent 0 km à vélo.)\n\n\\psset{xunit=1cm,yunit=0.15cm}\n [Figure] \nend{center}\n\n \n\n \n• Déterminer l'effectif total d'élèves de ce collège.\n \n• Pour ce collège, l'affirmation « Plus de 30 \\% des élèves ont parcouru au moins 5 km à vélo\npour se rendre au collège » est-elle vraie ?\n\n**Justifier la réponse en précisant la démarche.**\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 3 points}\n\n• \n\nMoyenne des déchets sur la semaine : \n\n$\\frac{62 + 59 + + 74 + 68 + 55 + 61 + 71}{7} = \\frac{450}{7} \\approx 64,3 < 65.$\n\n• \n\n \n\n \n• \n L'effectif total du collège est égal à :\n \n $33 + 32 + 42 + + 30 + 36 + + 28 + 24 + 22 + 14 = 243$.\n \n• \n\nOnt parcouru 5 km ou plus à vélo : \n\n$28 + 24 + 22 + 14 = 88$ élèves.\n\nD'autre part 30 \\% des 243 élèves représentent : $\\frac{30}{100} \\times 243 = 72,3$.\n\nLe premier entier supérieur à ce nombre est 73,et comme $88 > 73$, l'affirmation est vraie.\n\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-sujet-zero-juin-ex2",
    "title": "Sujet Zéro 2025 (Juin) — Exercice 2",
    "year": 2025,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 2 officiel de la session Juin 2025 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2025-sujet-zero-juin-ex2-u1",
        "exerciseId": "dnb-2025-sujet-zero-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": ": \n3 points}\n\nOn donne un programme de calcul :\n\n [Figure] \nend{center}\n\n• Lorsque le nombre choisi est 4, vérifier le programme affiche 55, en précisant chacune des\nétapes de calcul.\n\n• On appelle $x$ le nombre choisi au départ.\n \n\n \n• Écrire, en fonction de $x$, le résultat obtenu par le programme.\n \n• Parmi les quatre expressions suivantes, laquelle correspond au résultat obtenu par le\nprogramme ?\n end{enumerate}\n\n}\n$A = 55$ &$B= (2x +3)^2$ &$C= (2x - 3)(2x +3)$ &$D = (2x - 3)^2$\n\nend{tabularx}\nend{center}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_proportionnalite_vitesse",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n3 points}\n\n• \n\nOn a successivement : $4 \\longmapsto 8 \\longmapsto 64 \\longmapsto 55$.\n\n• On appelle $x$ le nombre choisi au départ.\n \n\n \n• \n En partant de $x$, on obtient successivement :\n \n $x \\longmapsto 2x \\longmapsto (2x)^2 = 2^2 \\times x^2 = 4x^2 \\longmapsto 4x^2 - 9$.\n \n• \n\n end{enumerate}\n\nOn reconnait en $4x^2 - 9$ une différence de deux carrés qui peut se factoriser :\n\n$4x^2 - 9 = (2x)^2 - 3^2 = (2x + 3)(2x - 3) = (2x - 3)(2x + 3)$ : c'est l'expression $C$.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-sujet-zero-juin-ex3",
    "title": "Sujet Zéro 2025 (Juin) — Exercice 3",
    "year": 2025,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 3 officiel de la session Juin 2025 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2025-sujet-zero-juin-ex3-u1",
        "exerciseId": "dnb-2025-sujet-zero-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": ": \n 3 points}\n\nOn considère les fonctions $f$ et $g$ suivantes :\n\n\\[\n\nf : &x \\longmapsto 4x + 3\n\ng :&x \\longmapsto 6x\nend{array}\\]\n\nLeurs représentations graphiques $(d_1)$ et $(d_2)$ sont tracées ci-dessous :\n\n• Parmi ces deux fonctions, laquelle représente une situation de proportionnalité ?\n\n• Calculer l'image de 0 par la fonction $g$.\n\n• Déterminer l’antécédent de $0$ par la fonction $f$.\n\n\\psset{xunit=1.7cm,yunit=0.325cm,arrowsize=2pt 3,comma}\n [Figure] \nend{center}\n\n• Associer à chaque droite la fonction qu'elle représente. Justifier la réponse.\n\n• Déterminer graphiquement les coordonnées du point d’intersection des droites $(d_1)$ et $(d_2)$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_affines_tableur",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 3 points}\n\n• \nC'est l'application linéaire $x \\longmapsto g(x) = 6x$ qui représente une situation de proportionnalité.\n\n• \nL'image de 0 par $g$ est $g(0) = 6 \\times 0 = 0$ : la droite $(d_1)$ contient l'origine.\n\n• L'antécédent de $0$ par la fonction $f$ est le nombre $x$ tel que $f(x) = 0$, soit $4x + 3 = 0$ ou $4x = -3$ et $x = -3 \\times \\frac14 = - \\frac34$.\n\n\\psset{xunit=1.7cm,yunit=0.325cm,arrowsize=2pt 3,comma}\n [Figure] \nend{center}\n\n• \nLa droite $d_1$représente l'application linéaire donc la droit $d_2$ représente l'application affine $f$.\n\n• \nGraphiquement on lit les coordonnées du point commun aux deux droites : (1,5 ; 9).\n\nCeci signifie que $f(1,5) = 4 \\times 1,5 +3 = 6 + 3 = 9$ et que $g(1,5) = 6 \\times 1,5 = 9$ : les images par $f$ et par $g$ de 1,5 dnt égales à 9.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-sujet-zero-juin-ex4",
    "title": "Sujet Zéro 2025 (Juin) — Exercice 4",
    "year": 2025,
    "center": "Sujet Zéro",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Sujet Zéro, Juin 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 4 officiel de la session Juin 2025 (Sujet Zéro).",
    "units": [
      {
        "id": "dnb-2025-sujet-zero-juin-ex4-u1",
        "exerciseId": "dnb-2025-sujet-zero-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": ":\n 3 points}\n\nSur la figure ci-contre :\n\n• ABCD est un carré de côté 9 cm; \n\n• les segments de même longueur sont codés.\nend{itemize}\n\n• \n \n\n \n• Le polygone IJKLMNOP est-il régulier, c'est-à-dire a-t-il\ntous ses côtés de même longueur ?\n\n**Justifier la réponse.**\n \n• Justifier que l’aire de la surface IJKLMNOP grisée sur\nla figure ci-contre est égale à 63 cm$^2$.\n end{enumerate}\nend{enumerate}\nend{minipage}\n\n\\psset{unit=0.9cm}\n [Figure] \nend{minipage}\n\n• Les diagonales du carré ABCD se coupent en S.\n\nOn a tracé le cercle de centre S et de diamètre 9 cm.\n \n\n \n• Déterminer l'aire du disque de centre S et de\ndiamètre 9 cm.\n \n• Montrer que la différence entre l'aire du polygone\nIJKLMNOP et l'aire du disque représente moins de\n1 \\% de l’aire du disque.\n end{enumerate}\nend{enumerate}\nend{minipage}\n\n\\psset{unit=0.9cm}\n [Figure] \nend{minipage}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_pourcentages",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ":\n 3 points}\n\n• \n \n\n \n• \n\nLes côtés obliques du polygone (c'est un octogone) IJKLMNOP sont tous les hypoténuses respectives de triangles rectangles isocèles dont les côtés de l'angle droit mesurent $\\frac93 = 3$ (cm).\n\nPar exemple dans le triangle rectangle en A, AIP, on a \n\n\\[\\text{AI}^2 + \\text{AP}^2 = \\text{IP}^2 \\text{ou } 3^2 + 3^2 = \\text{IP}^2\\]\n\nOn a donc IP$^2 = 9 + 9 = 18$ ; on en déduit que \n\nIP $ = \\sqrt{18} = \\sqrt{9 \\times 2} = \\sqrt{9} \\times \\sqrt 2 = 3\\sqrt 2\\ne 3$.\n\nL'octogone a 4 côtés de longueurs 3 et 4 côtés de longueur $3\\sqrt{2} \\approx 4,24$. : il n'estpas régulier\n\n**Justifier la réponse.**\n \n• \n\nl'aire grisée est égale à différence entre l'aire du carré ABCD et les quatre triangles rectangles isocèles en blanc :\n\n$\\bullet $ aire du carré ABCD : $9^2 = 81$ (cm$^2$)\n\n$\\bullet $ aire des quatre triangles : $4 \\times \\frac{3 \\times 3}{2} = 2 \\times 9 = 18$ (cm$^2$).\n\nL'aire cherchée est égale à :\n\n\\[81 - 18 = 63 (\\text{cm}^2.\\]\n\n end{enumerate}\n\n• \n\n \n\n \n• \n\nLe disque a un rayon de $\\frac92 = 4,5$ ; son aire est donc égale à $\\pi R^2 = \\pi \\times 4,5^2 = 20,25\\pi$.\n \n• \n\nComme (calculette) $20,25\\pi \\approx 63,62$ (cm$^2$) c'est le disque qui a la plus grande aire.\n\nOn calcule le pourcentage de la différence entre l'aire du polygone\n-IJKLMNOP et l'aire du disque par rapport à l'aire du disque en calculant:\n\n$\\frac{\\text{aire du disque} - \\text{aire du polygone}}{\\text{aire du disque}}\\times 100$, soit \n\n$\\frac{20,25\\pi - 63}{20,25\\pi} \\times 100 \\approx 0,97 < 1$.\n\nCe pourcentage est bien inférieur à 1.\n end{enumerate}\nend{enumerate}\n\nemph{Remarque} : quand on ne connaissait pas la formule donnant l'aire du disque on cherchait à approcher cette aire par celle d'un polygone dont le contour voisinait le cercle.\n\nOn voit avec cet exercice que l'octogone ci-dessus donne une aire (63) du disque avec une erreur inférieure à $1 \\%$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-nouvelle-caledonie-novembre-ex5",
    "title": "Nouvelle-Calédonie 2025 (Novembre) — Exercice 5",
    "year": 2025,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 5 officiel de la session Novembre 2025 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2025-nouvelle-caledonie-novembre-ex5-u1",
        "exerciseId": "dnb-2025-nouvelle-caledonie-novembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": ": Géométrie \n 20 points}\n\nLa figure ci-dessous n'est pas à l'échelle.\n\n \nOn donne :\n\n \n \nAE = 6 cm \n\nAD = 15 cm\n\nBE = 4 cm\n\n$\\widehat{\\text{BEA}} = \\widehat{\\text{CDA}} = 110^\\circ$\n\nLes points A, B et C sont alignés\n\nLes points A, E et D sont alignés\n \nend{tabular}\nend{minipage}\n\n\\psset{unit=0.72cm,arrowsize=2pt 3}\n [Figure] \nend{minipage}\n\n• Prouver que les droites (BE) et (CD) sont parallèles. \n\n• Calculer CD.\n\n**Rédiger la réponse en faisant apparaitre les différentes étapes.**\n\n• L'aire du triangle ABE, arrondie au dixième, est égale à $11,3$ cm$^2$.\nEn déduire l'aire du triangle ACD arrondie au dixième.\n\n• Construire cette figure en vraie grandeur sur l'annexe 1.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Géométrie \n 20 points}\n\n• \nLes angles $\\widehat{\\text{AEB}}$ et $\\widehat{\\text{EDC}}$ sont des angles correspondants de même mesure $110^\\circ$, donc les droites (EB) et (DC) sont parallèles.\n\n• \nLes points A, B et C sont alignés, les points A, E et D sont alignés et les droites (EB) et (DC) sont parallèles : on a donc une configuration de Thalès : les mesures des côtés des triangles AEB et ADC sont proportionnelles : en particulier\n\n$\\frac{\\text{AE}}{\\text{AD}} = \\frac{\\text{EB}}{\\text{DC}}$ soit $\\frac{6}{15} = \\frac{4}{\\text{DC}}$.\n\nComme $\\frac{6}{15} = \\frac{2 \\times 3}{5 \\times 3} = \\frac25$.\n\nDonc $\\frac25 = \\frac{4}{\\text{DC}}$ : on en déduit par proportionnalité que DC = 10 cm.\n\n• \n\nLe rapport de proportionnalité des longueurs des côtés des triangles AEB et ADC est égale à $\\frac25 = \\frac{4}{10}$, donc le rapport de proportionnalité des longueurs des côtés des triangles ADC et AEB est égale à $\\frac52 = 2,5$.\n\nComme le calcul de l'aire d'un triangle fait intervenir le produit de la mesure de deux longueurs, l'aire du triangle ADC est égale à celle du triangle AEB multipliée par \n\n$\\left(\\frac52\\right)^2 = \\frac{25}{4} = 2,5^2 = 6,25$.\n\nDonc $\\mathcal{A}(\\text{ADC}) = 11,3 \\times 6,25 = 70,625 \\approx 70,6$ cm$^2$.\n\n• Construire cette figure en vraie grandeur sur l'annexe 1.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2025-nouvelle-caledonie-novembre-ex6",
    "title": "Nouvelle-Calédonie 2025 (Novembre) — Exercice 6",
    "year": 2025,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 6,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2025)",
    "genericUrl": "https://www.apmep.fr/Brevets-2025",
    "context": "Exercice 6 officiel de la session Novembre 2025 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2025-nouvelle-caledonie-novembre-ex6-u1",
        "exerciseId": "dnb-2025-nouvelle-caledonie-novembre-ex6",
        "orderIndex": 0,
        "label": "Exercice 6 complet",
        "prompt": ": Scratch\n (16 points}\n\n• \nAssocier à chaque script ci-dessous la figure qui lui correspond.\n\n**Sur la copie, indiquer le numéro du script et la figure correspondante.**\n\nX|}} \n**SCRIPT 1**&**SCRIPT 2**&**SCRIPT 3**\n \n [Figure] \n&\n [Figure] \n&\n [Figure] \n\n&&\n\n \n&&\n\nFIGURE A&FIGURE B&FIGURE C\n \n\\psset{unit=1cm}\n [Figure] &\n\\psset{unit=1.414cm}\n [Figure] \n&\\psset{unit=1cm}\n [Figure] \n \nend{tabularx}\nend{center}\n\nLe script ci-dessous commande la construction de la figure D.\n\np{2cm}X}\n [Figure] \n&\n\\psset{unit=0.009cm}\n [Figure] \n&\n\\psset{unit=0.9cm}\n [Figure] \n\nend{tabularx}\nend{center}\n\n• \nCompleter le script sur l'annexe 2 qui commande la construction de la figure E.\nend{enumerate}\n\n**ANNEXE À RENDRE AVEC LA COPIE **\nend{center}\n\n**Annexe 1 - Exercice 5 : Questions 4.**\n\nConstruire la figure en vraie grandeur\n\n\\vspace{6cm}\n\n**ANNEXE À RENDRE AVEC LA COPIE **\nend{center}\n\n**Annexe 2 - Exercice 6 : Questions 2.**\n\n [Figure] \nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_boucles",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Scratch\n (16 points}\n\n• \n\nScript 1 : Figure C ; Script 2 : Figure A ; Script 3 : Figure B.\n\n• \nVoir l'annexe\nend{enumerate}\n\n**ANNEXE À RENDRE AVEC LA COPIE **\nend{center}\n\n**Annexe 1 - Exercice 5 : Questions 4.**\n\nConstruire la figure en vraie grandeur\n\n\\psset{unit=0.68cm}\n [Figure] \n\n**ANNEXE À RENDRE AVEC LA COPIE **\nend{center}\n\n**Annexe 2 - Exercice 6 : Questions 2.**\n\n [Figure]"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-asie-juin-ex5",
    "title": "Asie 2024 (Juin) — Exercice 5",
    "year": 2024,
    "center": "Asie",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Asie, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 5 officiel de la session Juin 2024 (Asie).",
    "units": [
      {
        "id": "dnb-2024-asie-juin-ex5-u1",
        "exerciseId": "dnb-2024-asie-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": ": \n 16 points}\n\nOn donne le programme suivant.\n\n**Rappel**\n\n [Figure] : On s'oriente vers\nla droite.\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \n\nX|}} \nScript principal& Motif\n\n [Figure] \n&\n [Figure] \n\n \nend{tabularx}\nend{center}\n\n**Dans cet exercice, aucune justification n'est attendue.**\n\n• À quelles coordonnées le lutin se positionne-t-il juste après avoir cliqué sur le drapeau vert ? \n\n• En prenant 1 cm pour 20 pas, dessiner en vraie grandeur la figure obtenue en exécutant le script principal.\n\n• On modifie le script principal de trois façons différentes. Associer chaque script à la figure qui lui correspond.\n\nX|c|} \n [Figure] &\n [Figure] &\n [Figure] \n \nFigure A&Figure B &Figure C\n \n [Figure] &\n\\psset{unit=0.8cm}\n [Figure] &\n [Figure] \n \nend{tabularx}\nend{center}\n\n• Dans cette question on s'intéresse au script n°2.\n \n\n \n• Combien de fois le bloc « motif » est-il exécuté ?\n \n• Quelle est la valeur de la variable « côté » à la fin de ce script ?\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_variables",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": \n 16 points}\n\nemph{Dans tout l'exercice, on n'attendait pas de justification, on en donne quelques unes dans ce corrigé quand même.}\n\n• Le bloc [Figure] indique que le lutin se positionne aux coordonnées $ (-100 ; 0) $.\n\n• \n\n Voici la figure obtenue, en prenant 1 cm pour 20 pas :\n\n \n\n En effet, le script donne :\n \n\n \n• on place le lutin au point $ (-100,0) $;\n \n• le lutin regarde vers la droite;\n \n• la variable « côté » prend la valeur 80;\n \n• on avance de 80 pas (donc 4 cm, ici);\n \n• le lutin tourne dans le sens anti horaire de 120\\degre, donc le prochain segment fera un angle de :\n\n$ 180 - 120 = 60 $\\degre avec le segment précédent;\n \n• on recommence deux autres fois, en traçant des segments de 4 cm, formant un angle de 60\\degre avec le segment précédent : on trace donc un triangle équilatéral de côté 4cm.\n\n end{itemize}\nend{minipage} \n\n\\begin{tikz}[baseline={(current bounding box.north)}]\n \\draw (0,0)--(0:4cm)--(60:4cm)--(0,0)--(-60:4)--(0:4);\nend{tikz}\n\n \n• après cette première boucle, on est donc revenu au point de départ (on a bouclé le triangle équilatéral) et on a tourné 3 fois de 120\\degre, donc on a fait un tour complet ($3\\times 120 = 360$\\degre), on regarde donc dans le même sens qu'au début;\n \n• la boucle suivante refait tracer un triangle équilatéral, avec le premier côté en commun, mais cette fois, on tourne dans l'autre sens.\nend{itemize}\n\n• Le script n°1 trace le motif une première fois, se décale de 100 pas vers la droite (et donc est 20 pas à droite de la droite du motif précédent), trace à nouveau le motif, puis recommence une troisième fois : c'est la figure B.\n\nLe script n°2 trace le motif une première fois avec un côté de 80, puis, sans se déplacer, le trace une deuxième fois, avec un côté multiplié par 1,2 (soit 96 pas), puis une troisième fois avec un côté à nouveau multiplié par 1,2 (pour arriver à 115,2 pas de côté) : c'est la figure A.\n\nLe script n°3 est donc associé à la figure C, par élimination.\n\n On peut aussi le comprendre : on trace le motif une première fois, puis une deuxième fois, mais après avoir fait une rotation de 120\\degre{} dont le centre est le point de départ, puis une troisième fois après une autre rotation.\n\nOn obtient la figure ci dessous, où le premier motif est en trait fin, le second en trait plus épais et le troisième encore plus épais :\nend{minipage}\n\n [Figure] \n\n• Dans cette question on s'intéresse au script n°2.\n \n\n \n• Le bloc « motif » est exécuté trois fois.\n \n• À la fin de ce script, la variable côté a été multipliée trois fois par 1,2 donc sa valeur est : $80 \\times 1,2^3 = 138,24$.\n\nCependant,"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-centres-etrangers-juin-ex2",
    "title": "Centres étrangers 2024 (Juin) — Exercice 2",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "nombres",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 2 officiel de la session Juin 2024 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2024-centres-etrangers-juin-ex2-u1",
        "exerciseId": "dnb-2024-centres-etrangers-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "20 points}\n\nUn entraîneur de sport prépare deux circuits d'entraînement contenant plusieurs exercices de cardio et de renforcement musculaire :\n\n \n• un circuit commence à l'exercice 1 et se termine en revenant à l'exercice 1;\n \n• le circuit 1 contient cinq exercices. Chaque exercice dure 40 secondes et doit être suivi de 16 secondes de repos permettant de se rendre à l'exercice suivant;\n \n• le circuit 2 contient dix exercices. Chaque exercice dure 30 secondes et doit être suivi de 5 secondes de repos permettant de se rendre à l'exercice suivant.\nend{itemize}\n\n [Figure] \n\nend{center}\n\n• Montrer que le circuit 1 s'effectue en 280 secondes et que le circuit 2 s'effectue en 350 secondes.\n\n• Donner la décomposition en produit de facteurs premiers de $280$ et de $350$.\n\n• Une séance d'entraînement est constituée de plusieurs tours du même circuit.\n\nAu coup de sifflet de l'entraîneur, Camille commence une séance d'entraînement sur le circuit 1 et Dominique sur le circuit 2.\n\n \n\n \n• Expliquer pourquoi, lorsque 2800 secondes se sont écoulées à partir du coup de sifflet, Camille se trouve de nouveau au départ du circuit 1.\n\n Préciser où se trouve Dominique sur le circuit 2 lorsque 2800 secondes se sont écoulées.\n\n \n• Après le coup de sifflet, combien de temps faut-il à Camille et Dominique pour se retrouver en même temps pour la première fois au départ de leur circuit ? Exprimer cette durée en minute et seconde.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "nombres_arithmetique_pgcd",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "20 points}\n\n• Le circuit 1, c'est quand on enchaîne cinq fois de suite 40 secondes d'exercice et 16 secondes de repos, soit 5 fois $40 + 16 = 56$ secondes.\n\nOn a donc bien besoin de : $5 \\times 56 = 280$ secondes pour effectuer le circuit 1.\n\nPour le circuit 2 : même principe, on enchaîne dix fois 30 secondes d'exercice et 5 secondes de repos :\n\n$10 \\times (30 + 5 ) = 10\\times 35 = 350$\n\nIl faut bien 350 secondes pour effectuer le circuit 2.\n\n• Donnons la décomposition en produit de facteurs premiers de $280$ et de $350$.\n\n$\\aligned[t] 280 &= 4 \\times 7 \\times 10\n\n&= 2 \\times 2 \\times 7 \\times 2 \\times 5\n\n&= 2^3 \\times 5 \\times 7 \nendaligned$\n\n$\\aligned[t] 350 &= 5 \\times 7 \\times 10\n\n&= 5 \\times 7 \\times 2 \\times 5\n\n&= 2 \\times 5^2 \\times 7 \nendaligned$\nend{multicols}\n\nLa décomposition de 280 en produit de facteurs premiers est : $280= 2^3 \\times 5 \\times 7$.\n\nCelle de 350 est :\\phantom{sition de 280 en produit de facteurs premiers} $350= 2 \\times 5^2 \\times 7$\n\n• \n\n \n• Lorsque 2800 secondes se sont écoulées à partir du coup de sifflet, Camille se trouve de nouveau au départ du circuit 1 car $2800 = 10 \\times 280$, donc comme 10 est un nombre entier, cela signifie que Camille a effectué 10 fois le circuit 1 complètement, et n'a pas encore commencé la 11e répétition : Camille est donc à nouveau au départ du circuit 1.\n\nOn a : $\\frac{2800}{350 } = 8$.\n\nemph{Rem. } Ou encore $2800 = 7 \\times 4 \\times 100 = 7 \\times 4 \\times 10 \\times 10 = 7 \\times 2^2 \\times 2^2 \\times 5^2 = 2^4 \\times 5^2 \\times 7 = 2^3 \\times {\\red(2 \\times 5^2 \\times 7)} = 8 \\times 350$.\n\nAu bout de ces 2800, Dominique a donc parcouru exactement 8 parcours 2 : elle est donc au départ.\n \n• Après le coup de sifflet, la première fois où Camille et Dominique se retrouvent en même temps au départ de leur circuit est pour un nombre de secondes qui est le multiple commun à 280 et à 350 le plus petit possible.\n\nLes facteurs premiers de 280 et de 350 sont les mêmes : 2, 5 et 7.\n\nPour qu'un nombre soit divisible par 280, il faut au moins trois facteurs 2, au moins un facteur 5 et au moins une fois le facteur 7 au moins une fois.\n\nPour qu'un nombre soit divisible par 350, il faut au moins un facteur 2, au moins deux facteurs 5 et au moins une fois le facteur 7.\n\nEn réunissant ces critères, il faut donc $2^3 \\times 5^2 \\times 7 = 1400$ secondes pour que Camille et Dominique se retrouvent pour la première en même temps au départ de leur circuit.\n\nComme $1400 = 1200 + 200 = 20 \\times 60 + 180 = 20 \\times 60 + 3 \\times 60 + 20 = 23 \\times ,60 + 20$, on a 1400(s) = 23 (min 20 (s).\n\n(C'est logique : apr"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-centres-etrangers-juin-ex4",
    "title": "Centres étrangers 2024 (Juin) — Exercice 4",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 4 officiel de la session Juin 2024 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2024-centres-etrangers-juin-ex4-u1",
        "exerciseId": "dnb-2024-centres-etrangers-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "16 points}\n\nSur la figure ci-contre :\n\n• les points E, A et F sont alignés;\n\n• les points E, B et D sont alignés;\n\n• les droites (FD) et (AB) sont parallèles;\n\n• $\\mathrm{AE}=\\np[cm]{4,4}$; $\\mathrm{EB} =\\np[cm]{3,3}$; $\\mathrm{AB} = \\np[cm]{5,5}$ et $\\mathrm{BD} = \\np[cm]{6,6}$.\nend{itemize}\n\n\\vspace{1cm}\n\n• Démontrer que le triangle ABE est rectangle.\n\n• Calculer la mesure de l'angle $\\widehat{\\mathrm{ABE}}$, arrondie au degré.\n\n• Calculer la longueur FD.\nend{enumerate}\n\nend{minipage}\n\n [Figure] \n\n• Une homothétie de centre E transforme le triangle EAB en le triangle EFD.\n\nQuel est le rapport de cette homothétie ? Aucune justification n'est attendue.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "16 points}\n\n \n• Dans le triangle ABE, le côté le plus long est [AB].\n\nOn a, d'une part : $\\mathrm{AB}^2 = 5,5^2 = 30,25$.\n\nD'autre part : $\\mathrm{AE}^2 + \\mathrm{EB}^2 = 4,4^2 + 3,3^2 = 19,36 + 10,89 = 30,25$.\n\nOn constate que : $\\mathrm{AB}^2 = \\mathrm{AE}^2 + \\mathrm{EB}^2$.\n\nD'après la réciproque du théorème de Pythagore, on en déduit que le triangle AEB est rectangle en E, [AB] étant l'hypoténuse.\n\n \n• Dans le triangle AEB, rectangle en E, on a : $\\cos\\left(\\widehat{\\mathrm{ABE}}\\right) = \\frac{\\mathrm{EB}}{\\mathrm{AB}} = \\frac{3,3}{5,5} = \\frac{33}{55} = \\frac{11 \\times 3}{11 \\times 5} = \\frac35 = \\frac{6}{10} = 0,6$.\n\nOn en déduit : $\\widehat{\\mathrm{ABE}} \\approx53,1$^\\circ{} (obtenu à la calculatrice).\n\nLa mesure de l'angle $\\widehat{\\mathrm{ABE}}$, arrondie au degré est donc de 53 \\degre.\n\n \n• Puisque les points E, A et F sont alignés, dans cet ordre, que les points E, B et D sont alignés dans le même ordre et que les droites (AB) et (FD) sont parallèles, d'après le théorème de Thalès, on sait que : $\\frac{\\mathrm{EB}}{\\mathrm{ED}} = \\frac{\\mathrm{EA}}{\\mathrm{EF}} = \\frac{\\mathrm{AB}}{\\mathrm{FD}}$.\n\n En particulier : $\\frac{\\mathrm{EB}}{\\mathrm{ED}} = \\frac{\\mathrm{AB}}{\\mathrm{FD}}$.\n\n En remplaçant les longueurs connues : $\\frac{3,3}{3,3 + 6,6} = \\frac{5,5}{\\mathrm{FD}}$\n\n Avec un produit en croix : $\\mathrm{FD} = \\frac{5,5 \\times (3,3+6,6)}{3,3} = \\frac{5,5\\times 9,9}{3,3} = 5,5 \\times 3 = 16,5$.\n\n La longueur FD est donc de \\np[cm]{16,5}.\n\n \n• Une homothétie de centre E transformant le triangle EAB en le triangle EFD transforme notamment le segment [EB] en [ED], comme les points B et D sont sur la même demi-droite d'extrémité E, le rapport de l'homothétie est positif, et il vaut :\n\n $\\frac{\\mathrm{ED}}{\\mathrm{EB}}=\\frac{9,9}{3,3} = 3$.\n\n Le rapport de cette homothétie est donc 3.\n end{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-centres-etrangers-juin-ex5",
    "title": "Centres étrangers 2024 (Juin) — Exercice 5",
    "year": 2024,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 5 officiel de la session Juin 2024 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2024-centres-etrangers-juin-ex5-u1",
        "exerciseId": "dnb-2024-centres-etrangers-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "24 points}\n\n**emph{Les deux parties sont indépendantes.}**\n\n**Partie A**\n\nLéo veut fabriquer un chapeau en forme de cône pour se déguiser en sorcier lors de la fête d'Halloween.\n\nVoici la représentation de ce chapeau en perspective cavalière.\n\nLe rayon OM de la base de ce cône mesure \\np[cm]{9} et la hauteur OS mesure \\np[cm]{30}.\n\nend{minipage}\n\n [Figure] \n\n• Démontrer que la longueur MS, arrondie au dixième de centimètre, est \\np[cm]{31,3}.\n\n• Léo souhaite vérifier que le chapeau sera adapté à son tour de tête qui mesure \\np[cm]{56}.\n\nLes dimensions choisies pour concevoir le chapeau sont-elles adaptées au tour de tête de Léo ?\n\n \n• \n\n Léo a représenté ci-contre le patron de son chapeau.\n\n Il a reporté dessus les mesures des longueurs qu'il connaît et nommé $\\wideparen{\\mathrm{M}'\\mathrm{M}}$ l'arc de cercle de longueur \\np[cm]{56,5}.\n\n \n\n \n• Démontrer que la longueur du cercle de centre S et de rayon SM, arrondie au dixième de centimètre, est égale à \\np[cm]{196,7}.\n end{enumerate}\n end{minipage}\n\n [Figure] \nend{enumerate}\n\nPour dessiner en grandeur réelle son chapeau, il a besoin de calculer la mesure de l'angle $\\widehat{\\mathrm{M}'\\mathrm{SM}}$ qui est proportionnelle à la longueur de l'arc de cercle $\\wideparen{\\mathrm{M}'\\mathrm{M}}$.\n\nIl décide de représenter cette situation par le tableau de proportionnalité donné en ANNEXE.\n\n \n• [ ]\n\n \n• Placer la valeur 196,7 obtenue à la question précédente dans le tableau donné en ANNEXE à rendre avec la copie.\n \n• Calculer la mesure de l'angle $\\widehat{\\mathrm{M}'\\mathrm{SM}}$ correspondant à une longueur d'arc de \\np[cm]{56,5} qui permettra à Léo de tracer le patron de son chapeau. Donner le résultat arrondi au degré.\n end{enumerate}\nend{enumerate}\n\n**Partie B**\n\nOn rappelle que la hauteur du chapeau mesure $30 \\mathrm{ cm}$.\n\n• \n\nMontrer que le volume total du chapeau, \\linebreak arrondi au cm\\up{3}, est de \\np[cm^3]{2545}.\n\n \nOn rappelle que la formule du volume d'un cône de rayon $R$ et de hauteur $h$ est :\n\n\\[V=\\frac{1}{3} \\times\\left(\\pi \\times R^{2}\\right) \\times h \\]\n\n \nend{tabularx}\nend{center}\nend{minipage}\n\n [Figure] \n\n• Léo décide d'utiliser son chapeau pour transporter les bonbons qu'il a récoltés pendant la fête d'Halloween. En arrivant chez lui, il constate que les bonbons atteignent le milieu de la hauteur de son chapeau. Il estime que sa récolte de bonbons n'a pas été bonne car il pense que l",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "24 points}\n\n**Partie A**\n\n• Le triangle SOM est un triangle rectangle en O, et donc, d'après le théorème de Pythagore, on a :\n\n$\\mathrm{SM}^2 = \\mathrm{SO}^2 + \\mathrm{OM}^2 = 30^2 + 9^2 = 900 + 81 = 981$.\n\nComme la longueur MS est positive, on en déduit : $\\mathrm{SM} = \\sqrt{981} \\approx 31,32$.\n\nEn arrondissant au dixième de centimètre, on a bien MS = \\np[cm]{31,3}.\n\n• La base du cône est un cercle de rayon \\np[cm]{9}, donc de circonférence :\n\n$\\mathcal{C} = 2\\times \\pi \\times 9 = 18\\pi \\approx \\np[cm]{56,55}$.\n\nPuisque son tour de tête mesure \\np[cm]{56}, les dimensions choisies sont adaptées : la circonférence du cône est à peine plus grande que le tour de tête de Léo, donc le chapeau sera assez grand, mais pas trop grand.\n\n• \n\n \n• Puisque le cercle de rayon SM a un rayon de $31,3$, sa circonférence est de :\n\n $2\\pi\\times 31,3 \\approx 196,66$.\n\n En arrondissant au dixième de centimètre, la longueur du cercle de centre S et de rayon SM, est bien égale à \\np[cm]{196,7}.\n\n \n• Voici le tableau donné en ANNEXE complété :\n\n \n\n \\renewcommand\\arraystretch{2}\n \n|*{2}{>{\\centering \\arraybackslash}X|}} \n Mesure de l'angle $\\widehat{\\text{M}'\\text{SM}}$ (en degré) &360& 103\n \n Longueur de l'arc $\\widearc{\\text{M}'\\text{M}}$ (en centimètre) (Valeur arrondie au dixième de centimètre)&196,7 & 56,5\n \n end{tabularx}\n end{center}\n\n \n• Calculons la mesure de l'angle, en utilisant le tableau de proportionnalité et un produit en croix :\n\n $\\widehat{\\mathrm{M}'\\mathrm{SM}} = \\frac{360 \\times 56,5}{196,7} =\\frac{20340}{196,7} \\approx 103,4$ \\degre{}.\n\n Au degré près, l'angle correspondant à une longueur d'arc de \\np[cm]{56,5} permettant à Léo de tracer le patron de son chapeau est de 103 \\degre{}.\nend{enumerate}\nend{enumerate}\n\n**Partie B**\n\n• Le volume total du chapeau est donné par : $V_\\mathrm{chapeau} = \\frac{1}{3} \\times \\pi\\times 9^2 \\times 30 = 810\\pi \\approx 2544,7$.\n\nEn arrondissant au $\\mathrm{cm}^3$, on a donc bien un volume total d'environ \\np[cm^3]{2545}.\n\n• Si les bonbons atteignent le milieu de la hauteur de son chapeau, cela signifie que la partie remplie de bonbons (celle qui est grisée sur la figure) est l'image du chapeau complet par une homothétie de rapport $\\frac{1}{2}$, et de centre S, le sommet du chapeau.\n\nUne homothétie de rapport $\\frac{1}{2}$ multiplie toutes les longueurs par $\\frac{1}{2}$ et les volumes par $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{2^3}=\\frac{1}{8}=0,125 $.\n\nSi le volume de bonbons est obtenu en multipliant le volume du chapeau par 0,125; cela signifie que le volume de bonbons est de 12,5 \\% du volume total de chapeau.\n\nOr $12,5"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-polynesie-juin-ex4",
    "title": "Polynésie 2024 (Juin) — Exercice 4",
    "year": 2024,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "nombres",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 4 officiel de la session Juin 2024 (Polynésie).",
    "units": [
      {
        "id": "dnb-2024-polynesie-juin-ex4-u1",
        "exerciseId": "dnb-2024-polynesie-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": ", question 1.}\n\nX|}} \n\\diagbox{1\\up{er} tirage}{2e tirage}&3&5\n \n5 & & \n \n2 & &10\n \n3 & & \n \nend{tabularx}\nend{minipage}\n\n [Figure] \nend{minipage}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "nombres_equations",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ", question 1.}\n\nX|}} \n\\diagbox{1\\up{er} tirage}{2e tirage}&3&5\n \n5 &15 &25 \n \n2 &6 &10\n \n3 &9 &15 \n \nend{tabularx}\nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-metropole-novembre-ex5",
    "title": "Métropole 2024 (Novembre) — Exercice 5",
    "year": 2024,
    "center": "Métropole",
    "day": "Novembre",
    "exerciseNumber": 5,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Novembre 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 5 officiel de la session Novembre 2024 (Métropole).",
    "units": [
      {
        "id": "dnb-2024-metropole-novembre-ex5-u1",
        "exerciseId": "dnb-2024-metropole-novembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "14 points}\n\nDans cet exercice, aucune justification n'est attendue pour les réponses apportées aux questions 1. et 2.\n\nÀ l'aide d'un logiciel de programmation, on définit un bloc « Losange » pour construire un losange.\n\nX|}} \n**Bloc « Losange » **\\rule{0pt}{15pt}&**Losange obtenu**\n\n&\n\n\\parbox{5cm}{\n [Figure] \n}\n&\n\\parbox{5cm}{\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \n}\n\n \n&\n\n \nend{tabularx}\nend{center}\n\n• Dans le bloc « Losange », par quelles valeurs faut-il remplacer $a$ et $b$ pour obtenir le losange ci-dessus ?\n\n• On définit ensuite un nouveau bloc nommé « Motif A » :\n\n [Figure] \nend{center}\n\nParmi les figures suivantes, quelle est celle qui est obtenue en exécutant le bloc « Motif A » ?\n\nX|}} \nFigure 1& Figure 2& Figure 3\n \n\\psset{unit=1cm}\n [Figure] &\n\\psset{unit=1cm}\n [Figure] &\\psset{unit=1cm}\n [Figure] \n \nend{tabularx}\nend{center}\n\n• On a défini un nouveau bloc nommé « Motif B ». En l'exécutant, on a obtenu la figure ci-dessous:\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nÉcrire un script du bloc « Motif B ».\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_boucles",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "14 points}\n\n• \n$\\bullet $ Les quatre côtés d'un losange ont la même longueur, il faut donc avancer de $a = 20$ ;\n\n$\\bullet $ On a tourné de $60^\\circ$, donc pour revenir en arrière il faut tourner de $180 - 60 = 120(^\\circ)$\n\n• \n\nOn obtient la figure 3.\n\n• On a défini un nouveau bloc nommé « Motif B ». En l'exécutant, on a obtenu la figure ci-dessous:\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nOn écrit un script du bloc « Motif B ».\n\n [Figure] \nend{center}\n\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2024-polynesie-juin-ex2",
    "title": "Polynésie 2024 (Juin) — Exercice 2",
    "year": 2024,
    "center": "Polynésie",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Juin 2024)",
    "genericUrl": "https://www.apmep.fr/Brevets-2024",
    "context": "Exercice 2 officiel de la session Juin 2024 (Polynésie).",
    "units": [
      {
        "id": "dnb-2024-polynesie-juin-ex2-u1",
        "exerciseId": "dnb-2024-polynesie-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "26 points}\n\nComme chaque dimanche, Maui se rend au marché de Papeete pour faire quelques achats.\n\n l !{\\textbullet} l}\nIl achète& une pièce de « Pua'a roti » à 1760 F le morceau,\n\n& deux paquets de « Firi-firi » à 500 F le paquet,\n\n& deux poissons perroquet à 1200 F l'unité,\n\n& un paquet de « Taro » à 800 F le Paquet,\n\n& un tas de « Fe'i » à 400 F le tas,\n\n& une bouteille de « Miti haari » à 500 F la bouteille.\nend{tabular}\n\nLa facture incomplète des achats de Maui au marché de Papeete est réalisée sur un tableur.\n\n• Compléter cette facture en ANNEXE 1.\n\n• Recopier sur la copie la formule à insérer dans la cellule D3, parmi celles proposées\nci-dessous:\n\n{\\ttfamily\\Large\n\n | c | p{3cm} | c | p{3cm} |}\n \\cline{3-3} \\cline{5-5} \n= 1 * 500 & & = B3 * C3 & & = B3 + C3\n\n \\cline{3-3} \\cline{5-5}\nend{tabular} }\nend{center}\nend{enumerate}\n\nOn admet que le montant total de la facture s'élève à 6860 F{}.\n\nUne remise de 15 \\% est accordée à Maui.\n\n• Calculer le montant de cette remise. Exprimer le résultat en F{}.\n\n• Calculer le prix payé par Maui. Exprimer le résultat en F{}.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_affines_tableur",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "26 points}\n\nComme chaque dimanche, Maui se rend au marché de Papeete pour faire quelques achats.\n\n l !{\\textbullet} l}\nIl achète& une pièce de « Pua'a roti » à 1760 F le morceau,\n\n& deux paquets de « Firi-firi » à 500 F le paquet,\n\n& deux poissons perroquet à 1200 F l'unité,\n\n& un paquet de « Taro » à 800 F le Paquet,\n\n& un tas de « Fe'i » à 400 F le tas,\n\n& une bouteille de « Miti haari » à 500 F la bouteille.\nend{tabular}\n\nLa facture incomplète des achats de Maui au marché de Papeete est réalisée sur un tableur.\n\n• On complète la facture.\n\n\\renewcommand{\\arraystretch}{1.3}\n\n} c | *4{c|}}\n \n\\rowcolor{lightgray} & A & B & C & D\n\n \n1 & **Aliment** & **Quantité** & **Prix unitaire en F** & **Prix en F**\n\n \n2 & Pièce de Pua'a roti & 1 & $\\blue 1760$ & $\\blue 1760$ \n\n \n3 & Paquet de Fri fri & $\\blue 2$ & 500 & $\\blue 1000$ \n\n \n4 & Poisson perroquet & $\\blue 2$ & 1200 & $\\blue 2400$ \n\n \n5 & Paquet de Taro & $\\blue 1$ & 800 & $\\blue 800$ \n\n \n6 & Tas de Fe'i & 1 & $\\blue 400$ & $\\blue 400$ \n\n \n7 & Bouteille de « Miti haari » & 1 & $\\blue 500$ & $\\blue 500$ \n\n \n8 & \\multicolumn{2}{c|}{ } & **PRIX TOTAL en F** & $\\blue 6860$ \n\n \nend{tabular}\nend{center}\n\n• La formule à insérer dans la cellule D3, parmi celles proposées ci-dessous, est celle du milieu.\n\n{\\ttfamily\\Large\n\n | c | p{3cm} | c | p{3cm} |}\n \\cline{3-3} \\cline{5-5} \n= 1 * 500 & & \\textcolor{blue}{= B3 * C3} & & = B3 + C3\n\n \\cline{3-3} \\cline{5-5}\nend{tabular} }\nend{center}\nend{enumerate}\n\nOn admet que le montant total de la facture s'élève à 6860 F{}.\n\nUne remise de 15 \\% est accordée à Maui.\n\n• \n$6860\\times \\frac{15}{100}= 1029$\n\nLa remise est de \\np[F]{1029}.\n\n• \n$6860 - 1029 = 5831$\n\nLe prix payé par Maui est de \\np[F]{5831}.\n\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-nouvelle-caledonie-novembre-ex1",
    "title": "Nouvelle-Calédonie 2023 (Novembre) — Exercice 1",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 1 officiel de la session Novembre 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2023-nouvelle-caledonie-novembre-ex1-u1",
        "exerciseId": "dnb-2023-nouvelle-caledonie-novembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": ": Q. C. M.\n 15 points}\n\nCet exercice est un questionnaire à choix multiples (QCM).\n\nPour chaque question, une seule des trois réponses proposées est exacte.\n\n**Sur la copie, indiquer le numéro de la question et la réponse A, B ou C choisie.\n\nAucune justification n'est demandée.**\n\nAucun point ne sera enlevé en cas de mauvaise réponse.\n\n|*{3}{>{\\centering \\arraybackslash}X|}} \n&**Questions**&**Réponse A**&**Réponse B**&**Réponse C**\n \n1 &D'après des chercheurs, la probabilité qu'une personne subisse une attaque mortelle par un requin au cours de sa vie, est de ...&$2,7 \\times 10^{-7}$&$2,7\\times 10^0$&$2,7 \\times 10^7$\n \n2&$\\frac35 - \\frac25 \\times \\frac74$\\rule[-4mm]{0mm}{10mm}&$- \\frac{1}{10}$&$\\frac{2}{10}$&$\\frac{7}{20}$\\rule[-4mm]{0mm}{10mm}\n \n3&Sur un site, un pantalon est vendu 60 € au lieu de 80 €.\n\nLe pourcentage de réduction est ...&20 \\%&25 \\%&75 \\%\n \n4&ABCD est un parallélogramme de centre E.\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nL'homothétie de centre A qui transforme B en F ...&a pour rapport 2.&trans\\-forme G en D.&trans\\-forme C en E.\n \n5&La médiane de la série ci-dessous est ...\n\\[11-17-8-14-3-20-5-10-12\\]&3&5&11\n \nend{tabularx}\nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_automatismes_calcul",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Q. C. M.\n 15 points}\n\n• Réponse A : c'est la seule inférieure à 1.\n\n• $\\frac35 - \\frac25 \\times \\frac74 = \\frac35 - \\frac{7}{10} = \\frac{6}{10} - \\frac{7}{10} = - \\frac{1}{10}.$ Réponse A.\n\n• La réduction est de 20 € sur un prix initial de 80 €, soit $\\frac{20}{80} = \\frac{1 \\times 20}{4 \\times 20} = \\frac14 = \\frac{1 \\times 25}{4 \\times 25} = \\frac{25}{100}$, c'est-à-dire 25 \\% : réponse B.\n\n• On sait que ABCD est un parallélogramme donc E est le milieu de la diagonale [AC] : AE $= \\frac12$ AC, donc l'homothétie de centre A qui transforme B en F transforme C en E puisque F est le milieu de [AB]. Réponse C.\n\n• Il y a 9 valeurs donc la 5e (de la suite ordonnée 3 - 5 - 8 - 10 - {\\red 11}, etc.) partage la série de notes en deux groupes de même importance. Réponse C.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-nouvelle-caledonie-novembre-ex2",
    "title": "Nouvelle-Calédonie 2023 (Novembre) — Exercice 2",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "nombres",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 2 officiel de la session Novembre 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2023-nouvelle-caledonie-novembre-ex2-u1",
        "exerciseId": "dnb-2023-nouvelle-caledonie-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": ": Paniers de légumes\n 18 points}\n\nJosé, un agriculteur vivant dans la commune du Mont-Dore, veut préparer des paniers de légumes bio pour ses clients.\n\nIl a déjà récolté 39 salades, 78 carottes et 51 aubergines.\n\nIl veut que tous les paniers aient la même composition et utiliser tous les légumes.\n\nLa décomposition de 39 en produit de facteurs premiers est : $3 \\times 13$.\n\n• \n \n\n \n• Décomposer en facteurs premiers les nombres 78 et 51.\n \n• En déduire le nombre de paniers maximum que José peut préparer.\n \n• Combien de salades, de carottes et d'aubergines y aurait-il dans chaque panier?\n end{enumerate}\nend{enumerate}\n\nFinalement, José décide de préparer 13 paniers.\n\n• \n \n\n \n• Combien d'aubergines ne seront pas utilisées? Justifier votre réponse.\n \n• Combien doit-il cueillir au minimum d'aubergines supplémentaires pour pouvoir toutes les utiliser ?\n end{enumerate}\nend{enumerate}\n\nJosé souhaite que ses 13 paniers contiennent également des tomates.\n\nIl estime qu'il en a entre $110$ et $125$ prêtes à être récoltées.\n\n• Combien doit-il en cueillir au maximum pour éviter les pertes et pour que chaque panier ait toujours la même composition ?\n\n**Toute trace de recherche, même non aboutie, sera prise en compte.**\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "nombres_arithmetique_pgcd",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Paniers de légumes\n 18 points}\n\n• \n \n\n \n• \n$\\bullet $De même que $39 = 3 \\times 13$, on a $78 = 60 + 18 = 6 \\times 10 + 6 \\times 3 = 6 \\times (10 + 3) = 6 \\times 13 = 2 \\times 3 \\times 13$ ;\n \n$\\bullet $$51 = 30 + 21 = 3 \\times 10 + 3 \\times7 = 3\\times(10 + 7) = 3 \\times 17$.\n \n• \nOn a donc $\\left\\{\n\n39&=&3 \\times 13\n\n78 &=& 3 \\times 26\n\n51&=&3 \\times 17\nend{array}\\right.$\n\nOn peut donc faire 3 paniers identiques\n \n• \n Il suffit de relever les seconds facteurs de chaque produit pour trouver que chacun des 3 paniers sera composé de 13 salades, 26 carottes et 17 aubergines.\n end{enumerate}\nend{enumerate}\n\nFinalement, José décide de préparer 13 paniers.\n\n• \n \n\n \n• \n On a :\n$\\left\\{\n\n39&=&13 \\times 3\n\n78 &=& 13 \\times 6\n\n51&=&13 \\times 3 + {\\red 12}\nend{array}\\right.$\n\nChacun des 13 paniers aura 3 salades, 6 carottes et 3 aubergines. Resterons 12 aubergines\n \n• \nAvec 1 aubergine de plus on aura $52 = 13 \\times 4$ : chacun des 13 paniers aura 4 aubergines.\n end{enumerate}\nend{enumerate}\n\n• \nOn écrit les multiples de 13 aux environs de 110 et 125 :\n\n$110 < {\\red 117 = 13 \\times 9}< 125 < {\\red 130 = 13 \\times 10}$ : le seul multiple de 13 entre 110 et 125 est $117 = 13 \\times 9$ ; si l'on récolte 117 tomates on pourra en mettre exactement 9 dans chacun des 13 paniers.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-nouvelle-caledonie-novembre-ex3",
    "title": "Nouvelle-Calédonie 2023 (Novembre) — Exercice 3",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 3 officiel de la session Novembre 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2023-nouvelle-caledonie-novembre-ex3-u1",
        "exerciseId": "dnb-2023-nouvelle-caledonie-novembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": ": Isolation \n 18 points}\n\nMatthieu souhaite isoler la toiture de sa maison.\n\nIl compte utiliser de la laine de roche pour le toit de sa terrasse et de la ouate de cellulose pour le toit de la partie habitable.\n\nPour savoir quelles quantités de matériaux acheter, il doit effectuer des calculs.\n\nIl a noté sur un plan de sa maison ci-dessous (vue de profil), toutes les mesures qu'il connait :\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n**On donne :**\n\nAC = 2,5 m AB = 8 m BD = 4,3 m $\\widehat{\\text{EFD}} = 30^\\circ$\n\nLes points D, E, B ainsi que les points A, B, G sont alignés.\n\n• Justifier que DE $= 1,8$ m.\n\n• Montrer que la longueur DF du toit de la terrasse est égale à 3,6 m.\n\n**Rédiger la réponse en faisant apparaître les différentes étapes.**\nend{enumerate}\n\nOn considère que :\n\n• le toit de la terrasse est un rectangle de longueur $12$ m et de largeur $3,6$ m ; \n\n• un rouleau de laine de roche couvre 6 m$^2$.\nend{itemize}\n\n• Déterminer le nombre de rouleaux de laine de roche qu'il doit acheter pour le toit de sa terrasse.\n\n• Montrer que la longueur CD du toit de la partie habitable est égale à $8,2$ m.\n\n**Rédiger la réponse en faisant apparaître les différentes étapes.**\nend{enumerate}\n\nOn considère que :\n\n• le toit de la partie habitable est un rectangle de longueur $12$ m et de largeur $8,2$ m ;\n\n• Matthieu souhaite installer de la ouate de cellulose sur une épaisseur de $10$ cm ; \n\n• la densité de la ouate de cellulose est de $40$ kg/m$^3$.\nend{itemize}\n\n• Déterminer la masse, en kg, de ouate de cellulose qu'il doit acheter pour le toit de la partie habitable.\n\n**Toute trace de recherche, même non aboutie, sera prise en compte.**\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Isolation \n 18 points}\n\n• \nOn a DE = BD $-$ BE = BD $-$ AC = 4,3 $-$ 2,5 = 1,8 (m).\n\n• \n\n$\\bullet $ Méthode 1 : dans le triangle DEF rectangle en E, on a $\\sin 30^\\circ = \\frac{\\text{DE}}{\\text{DF}}$, soit $\\frac12 = \\frac{1,8}{\\text{DF}}$, d'où DF $= 2 \\times 1,8 = 3,6$ (m).\n\n$\\bullet $ Méthode 2 : si on considère le symétrique H de D autour de E, on a (FE) qui est la médiatrice du segment [DH] et comme $\\widehat{\\text{EDF}} = 180 - 90 - 30 = 60(^\\circ)$ et que FD = FH, le triangle DFH est équilatéral, donc DF = DH = $2 \\times 1,8 = 3,6$ (m).\nend{enumerate}\n\n• \nL'aire du toit de la terrasse est :\n\n$12 \\times 3,6 = 43,2 \\left(\\text{m}^2\\right)$. Comme $\\frac{43,2}{6} = 7,2$, il faudra acheter 8 rouleaux.\n\n• \n\nLe triangle CDE est rectangle en E, donc d'après le théorème de Pythagore :\n\nDC$^2 = \\text{DE}^2 + \\text{EC}^2 = 1,8^2 + 8^2 = 3,24 + 64 = 67,24 = 8,2^2$, donc DC $= 8,2$ (m)\nend{enumerate}\n\n• \n\nL'aire du toit de la partie habitable est égale à :\n\n$12 \\times 8,2$. Le volume du pavé obtenu en mettant sur ce toit 10 cm de ouate sera égal à :\n\n$12 \\times 8,2 \\times 0,1 = 1,2 \\times 8,2 = 9,84$ (m$^3$).\n\nChaque mètre cube ayant une masse de 40 kg, la masse de la ouate sur le toit sera égale à \n $9,84 \\times 40 = 393,6$ (kg).\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-nouvelle-caledonie-novembre-ex4",
    "title": "Nouvelle-Calédonie 2023 (Novembre) — Exercice 4",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 4 officiel de la session Novembre 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2023-nouvelle-caledonie-novembre-ex4-u1",
        "exerciseId": "dnb-2023-nouvelle-caledonie-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": ": Les roches de la Ouaïème \n 13 points}\n\nÀ quelques kilomètres au nord du village de Hienghène, se trouve une des plus belles\nrandonnées de Nouvelle-Calédonie appelée « les roches de la Ouaïème ».\n\nLe départ se situe au niveau de la mer près d'une plage de sable blanc.\n\nLe sentier grimpe le long d'un versant de montagne et atteint un point de vue imprenable sur le Mont Panié et le lagon.\n\nVoici quelques informations pratiques sur cette randonnée:\n\n|X|} \nDurée estimée (Aller simple)&2 h 30 min\n\nDistance (Aller simple)&3,8 km\n \nAltitude&minimale : 0 m / maximale : 741 m\n \nend{tabularx}\nend{center}\n\nOn considère que la pente de la montagne est rectiligne.\n\nOn a schématisé le parcours [DV] de la randonnée par la figure ci-dessous:\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nFabienne s'est engagée sur ce parcours en partant du point D.\n\nAu bout de 2 heures, elle arrive au panneau P indiquant qu'elle a déjà parcouru $3$ km.\n\n• Justifier que les droites (PN) et (VM) sont parallèles.\n\n• Déterminer à quelle altitude PN se trouve Fabienne lorsqu'elle se situe au panneau P.\n\n**Rédiger la réponse en faisant apparaître les différentes étapes.**\n\n• À quelle vitesse moyenne, en km/h, a-t-elle parcouru le trajet [DP] \n?\n\nSur la fin du parcours [PV], Fabienne marche à une vitesse moyenne de 1,2 km/h.\n\nOn rappelle que la durée de l'aller simple est estimée à 2 h 30 min.\n\n• A-t-elle dépassé cette durée ?\n\n**Justifier en faisant apparaître les différentes étapes.**\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Les roches de la Ouaïème \n 13 points}\n\n• \nLes droites (PN) et (VM) sont perpendiculaires à la même droite DM) : elles sont donc parallèles\n\n• \nD'après le résultat précédent on a une configuration de Thalès, les triangles DNP et DMV sont semblables ; leurs côtés ont donc des mesure proportionnelles ; en particulier :\n\n$\\frac{\\text{DP}}{\\text{DV}} = \\frac{\\text{NP}}{\\text{MV}}$, soit $\\frac{3}{3,8} = \\frac{\\text{NP}}{741}$, d'où $741 \\times 3 = \\text{NP} \\times 3,8$, puis NP $= \\frac{741 \\times 3}{3,8} = 585$.\n\nLe panneau est à l'altitude 585 m.\n\n• \nFabienne a parcouru 3 km en 2 heures : sa vitesse moyenne a donc été égale à \n\n$\\frac{3}{2} = 1,5$ (km/h).\n\n• \n\n$\\bullet $Méthode 1\n\nFabienne doit encore faire 0,8 km à la vitesse de 1,2 km/h : elle va donc mettre \n\n$\\frac{0,8}{1,2} = \\frac{0,8 \\times 5}{1,2 \\times 5} = \\frac46 = \\frac{40}{60}$ (h).\n\nOr $\\frac{40}{60} = 40 \\times \\frac{1}{60}$ (h) ou $40 \\times 1$ min soit 40 minutes.\n\nFabienne va donc monter en 2 h 40 min soit 10 min de plus que la durée estimée.\n\n$\\bullet $Méthode 2\n\nÀ la vitesse de 1,2 km/h Fabienne va monter de 0,6 km en une demi-heure soit 30 minutes : donc en 2 h 30 min elle n'aura monté que de $3 + 0,6 = 3,6$ km soit moins que la distance totale de 3,8 km. Fabienne va donc dépasser les 2 h 30 min de monrée.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-nouvelle-caledonie-novembre-ex5",
    "title": "Nouvelle-Calédonie 2023 (Novembre) — Exercice 5",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 5,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 5 officiel de la session Novembre 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2023-nouvelle-caledonie-novembre-ex5-u1",
        "exerciseId": "dnb-2023-nouvelle-caledonie-novembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": ": Fonctions \n 20 points}\n\n• \n \n\n \n• La fonction $f$, dont la représentation graphique est en annexe est-elle une fonction affine ? Justifier votre réponse.\n \n• À l'aide de ce graphique, compléter le tableau de valeurs de la fonction $f$ sur l'annexe.\n end{enumerate}\n\nParmi les trois formules suivantes, l'une correspond à l'expression de la fonction $f$.\n\nElle a été saisie dans la cellule B2 puis étendue dans la cellule C2 du tableau de l'annexe.\n\nX|}} \n=B1 + 3 &=(B1 + 3)$*$(B1 $-$ 1)& =SOMME(B1 : G1) \n \nend{tabularx}\nend{center}\n\n \n \n• Noter la bonne formule sur votre copie.\n end{enumerate}\n\n• On considère la fonction affine $g$ définie par $g(x) = 2x + 1$. \n \n\n \n• Calculer l'image de $-2$ par la fonction $g$.\n \n• Calculer $g(3)$.\n \n• Déterminer l'antécédent de $2$ par la fonction $g$.\n \n• Tracer, sur le graphique de l'annexe, la représentation graphique de la fonction $g$.\n end{enumerate}\n\n• L'expression de la fonction $f$ ci-dessus est $f(x) = (x + 3)(x - 1)$.\n \n\n \n• Développer et réduire l'expression $(x + 3)(x - 1)$.\n \n• Pour quelle(s) valeur(s) de $x$, a-t-on $f(x) = g(x)$ ?\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Question 1. b.}\n\nX|}} \n &A &B &C &D &E &F &G\n \n1 &$x$ &$-3$ & $-2$ & $-1$ &0 &1 &2\n \\vspace{-0.2cm}\n\n{\\black 2} &\\vspace{-0.2cm}{\\black $f(x)$} &\\vspace{-0.2cm} {\\black 0} &\\vspace{-0.2cm}{\\black $-3$} &\\vspace{-0.2cm}{\\red - 4}&\\vspace{-0.2cm}{\\red -3}&\\vspace{-0.2cm}{\\red 0}&\\vspace{-0.2cm}{\\red 5}\n \nend{tabularx}\nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-nouvelle-caledonie-novembre-ex6",
    "title": "Nouvelle-Calédonie 2023 (Novembre) — Exercice 6",
    "year": 2023,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 6,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 6 officiel de la session Novembre 2023 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2023-nouvelle-caledonie-novembre-ex6-u1",
        "exerciseId": "dnb-2023-nouvelle-caledonie-novembre-ex6",
        "orderIndex": 0,
        "label": "Exercice 6 complet",
        "prompt": ": Hexagone régulier \n 16 points}\n\nUn hexagone régulier est un polygone à 6 côtés de même longueur et dont tous les angles mesurent $120^\\circ$.\n\n Les hexagones réguliers se retrouvent fréquemment dans la nature, notamment dans les ruches\nd'abeilles.\nend{minipage}\n\n\\psset{unit=1cm}\n [Figure] \nend{minipage}\n\n• \n \n\n \n• Calculer la mesure de l'angle $\\widehat{\\text{XBC}}$ dans la figure ci-dessous. :\n \n\n\\psset{unit=1cm}\n [Figure] \nend{minipage}\n\nLes points A, B et X sont alignés.\nend{minipage}\n\n \n• Sur l'annexe, compléter les deux informations manquantes du bloc Hexagone pour qu'il trace un hexagone régulier.\n end{enumerate}\n \nRappel : emph{s'orienter à $90^\\circ$ permet au lutin de se déplacer vers la droite.}\n\n• On considère le script ci-contre qui utilise le\nbloc Hexagone de l'annexe : \n \n\n \n• Combien d'hexagones réguliers ce\nscript trace-t-il ?\n \n• Quelle est la longueur des côtés du 1\\up{er} hexagone régulier tracé?\n \n• Quelle est la longueur des côtés du 2e hexagone régulier tracé?\n \n• Parmi les dessins ci-dessous, lequel correspond à ce script ?\n end{enumerate}\nend{minipage}\n\n [Figure] \nend{minipage}\nend{enumerate}\n\nX|}} \n**Dessin 1**&**Dessin 2**&**Dessin 3**\n \n\\psset{unit=1cm}\n [Figure] &\n\\psset{unit=0.85cm}\n [Figure] &\n\\psset{unit=1cm}\n [Figure] \n \nend{tabularx}\nend{center}\n\n**ANNEXE À RENDRE AVEC LA COPIE**\nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_completer",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Question 1. b.}\n\n**Bloc Hexagone**\n\n [Figure] \nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-centres-etrangers-juin-ex1",
    "title": "Centres étrangers 2023 (Juin) — Exercice 1",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 1,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 1 officiel de la session Juin 2023 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2023-centres-etrangers-juin-ex1-u1",
        "exerciseId": "dnb-2023-centres-etrangers-juin-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "18 points}\n\nCet exercice, en deux parties, est un questionnaire à choix multiples (QCM). Pour chaque question, parmi les réponses proposées, une seule est exacte. Recopier le numéro de la question et indiquer la réponse choisie. \n\n**Aucune justification n'est attendue ici**\n\n**Partie A**\n\nDans cette partie, on s'intéresse au programme ci-dessous, composé d'un bloc « triangle équilatéral » et d'un script principal:\n\n|m{6.5cm}}\nBloc « triangle équilatéral » &Script principal\n\n [Figure] & [Figure] \n\n&On rappelle que l'instruction « s'orienter à 90 » signifie s'orienter vers la droite.\n\nend{tabular}\n\n|*{3}{>{\\centering \\arraybackslash}X|}} \nQuestions&Réponse A&Réponse B&Réponse C\n \n**1.** On souhaite construire le triangle équilatéral ci-dessous. \n\nLe stylo est orienté à $90^\\circ$ au départ comme ci-dessous.\n\nDépart [Figure] \n\nCompléter le script du bloc « triangle équilatéral » avec la valeur qui convient.&$60^\\circ$&$100^\\circ$&$120^\\circ$\n \n**2.** Parmi les trois figures, laquelle est obtenue avec le script principal ?&\\psset{unit=1cm}\n [Figure] & \\psset{unit=1cm}\n [Figure] &\\psset{unit=1cm}\n [Figure] \n \n**3.** Quel polygone obtient-on si on remplace dans le script principal, la boucle « répéter 2 fois » par une boucle « répéter 6 fois » ?&Un parallélogramme\n&Un hexagone\n&Un losange\n \nend{tabularx}\nend{center}\n\n**Partie B**\n\n|*{3}{>{\\centering \\arraybackslash}X|}} \nQuestions&Réponse A&Réponse B&Réponse C\n \n**1.** $\\left(\\frac23 - \\frac13 \\times\\frac75\\right) \\div \\frac 43 = $&$\\frac{3}{15} \\times \\frac43$&$\\left(\\frac13 \\times \\frac75 \\right) \\div \\frac43$&$\\frac{3}{15} \\times \\frac34$\n \n**2.** L'écriture scientifique de $302,4 \\times 10^{18}$ est:&$3,024 \\times 10^{16}$&$3,024 \\times 10^{20}$&$0,3024 \\times 10^{21}$\n \n**3.** On donne ci-dessous la masse de 8 biscuits différents:\n\n12 g ; 10 g ; 18 g ; 8 g ; 12 g ; 15 g ; 11 g ; 13 g\n\nSuite à une erreur de mesure, le biscuit pesant $18$ g pèse en fait $16$ g.\n\nUne fois cette erreur corrigée, la valeur de la médiane sera :&Plus petite.&La même.&Plus grande.\n \nend{tabularx}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_qcm_multi_themes",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "18 points}\n\n**Partie A**\n\n• Réponse C\n\n• Réponse C\n\n• Réponse B\nend{enumerate}\n\n**Partie B**\n\n• Réponse C\n\n• Réponse B\n\n• Réponse B\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-centres-etrangers-juin-ex2",
    "title": "Centres étrangers 2023 (Juin) — Exercice 2",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 2 officiel de la session Juin 2023 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2023-centres-etrangers-juin-ex2-u1",
        "exerciseId": "dnb-2023-centres-etrangers-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "24 points}\n\nemph{Les trois parties de cet exercice sont indépendantes et peuvent être traitées séparément.}\n\nUne famille souhaite installer dans son jardin une cabane.\n\nLa partie inférieure de cette cabane est modélisée par le rectangle BCDF:\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nOn précise que:\n\n X}\n$\\bullet $AB = 1,3 m ;&$\\bullet $DE = 2,04 m ;\n\n$\\bullet $AC = 0,5 m ;&$\\bullet $Les triangles ABC, BMN et FDE sont rectangles.\n\n$\\bullet $BC = DF = 1,2 m ;&\n \nend{tabularx}\nend{center}\n\n**Partie A: Étude du toboggan**\n\n• Pour que le toboggan soit sécurisé, il faut que l'angle $\\widehat{\\text{DEF}}$ mesure $30^\\circ$, au degré près.\n\nLe toboggan de cette cabane est-il sécurisé ?\n\n• Montrer que la rampe du toboggan, EF, mesure environ $2,37$ m.\nend{enumerate}\n\n**Partie B : Étude de l'échelle**\n\nPour consolider l'échelle, on souhaite ajouter une poutre supplémentaire [MN], comme indiqué sur le modèle.\n\n• Démontrer que les droites (AC) et (MN) sont parallèles.\n\n• On positionne cette poutre [MN] telle que BN = 0,84 m. Calculer sa longueur MN.\nend{enumerate}\n\n**Partie C : Étude du bac à sable**\n\nUn bac à sable est installé sous la cabane. Il s'agit d'un pavé droit dont les dimensions sont :\n\n$\\bullet $Longueur : $200$ cm\n\n$\\bullet $Largeur : $180$ cm\n\n$\\bullet $Hauteur : $20$ cm\n\n• Calculer le volume de ce bac à sable en cm$^3$.\n\n• On admet que le volume du bac à sable est de $0,72$ m$^3$.\n\nOn remplit entièrement ce bac avec un mélange de sable à maçonner et de sable fin dans le ratio 3 : 2.\n\nVérifier que le volume nécessaire de sable à maçonner est de $0,432$ m$^3$ et que celui de sable fin est de $0,288$ m$^3$.\n\n• Un magasin propose à l'achat le sable à maçonner et le sable fin, vendus en sac.D'après les indications ci-dessous, quel est le coût total du sable nécessaire pour remplir entièrement ce bac à sable sachant qu'on ne peut acheter que des sacs entiers ?\n\nUn sac de sable à maçonner:& Un sac de sable fin:\n\nPoids : 35 kg&Poids : 25 kg\n\nVolume : 0,022 m$^3$&Volume : 0,016 m$^3$\n\nPrix : 2,95 €&Prix : 5,95 €\n\nend{tabular}\nend{center}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "24 points}\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nOn précise que:\n\n X}\n$\\bullet $AB = 1,3 m ;&$\\bullet $DE = 2,04 m ;\n\n$\\bullet $AC = 0,5 m ;&$\\bullet $Les triangles ABC, BMN et FDE sont rectangles.\n\n$\\bullet $BC = DF = 1,2 m ;&\n \nend{tabularx}\nend{center}\n\n**Partie A: Étude du toboggan**\n\n• \n\nOn a $\\tan \\widehat{\\text{DEF}} = \\frac{\\text{DF}}{\\text{DE}} = \\frac{1,2}{2,04} \\approx 0,588$.\n\nLa calculatrice donne $\\widehat{\\text{DEF}} \\approx 30,4$, soit 30 ^\\circ{} à l'unité près : le toboggan est sécurisé.\n\n• \nDans le triangle DEF rectangle en D le théorème de Pythagore donne :\n\nEF$^2 = \\text{ED}^2 + \\text{DF}^2 = 1,2^2 + 2,04^2 = 5,6016$, d'où :\n\nEF $= \\sqrt{5,6016} \\approx 2,366 \\approx 2,37$ au centième près.\nend{enumerate}\n\n**Partie B : Étude de l'échelle**\n\n• \nOn sait que (MN) et (AC) sont perpendiculaires à (BC), or, lorsque deux droites sont perpendiculaires à une même droite, elles sont parallèles, on en déduit que (MN) et (AC) sont parallèles.\n\n• \nD'après le théorème de Thalès : $\\frac{\\text{BN}}{\\text{BC}} = \\frac{\\text{MN}}{\\text{AC}}$, soit $\\frac{0,84}{1,2} = \\frac{\\text{MN}}{0,5}$, d'où MN $ = 0,5 \\times \\frac{0,84}{1,2} : \\frac{0,42}{1,2} = 0,35$ (m).\nend{enumerate}\n\n**Partie C : Étude du bac à sable**\n\nUn bac à sable est installé sous la cabane. Il s'agit d'un pavé droit dont les dimensions sont :\n\n$\\bullet $Longueur : 200 cm\n\n$\\bullet $Largeur : 180 cm\n\n$\\bullet $Hauteur : 20 cm\n\n• \nOn a $V = 200 \\times 180 \\times 20 = 720000$ (cm$^3$)\n\n• \n\nEn divisant le volume en 5 parties le sable à maçonner en occupe 3, soit :\n\n$0,72 \\times \\frac35 = 0,72 \\times 0,6 = 0,432$ (m$^3$).\n\nPar différence ou en calculant les $\\frac25$ du volume total, le volume du sable fin est :\n\n$0,72 - 0,432 = 0,72 \\times \\frac25 = 0,72 \\times 0,4 = 0,288$ (m$^3$).\n\n• \nOn a $\\frac{0,432}{0,022} \\approx 19,6$ : il faut donc acheter 20 sacs de sable à maçonner et comme \n\n$\\frac{0,288}{0,016} = 18$ : il faut donc acheter 18 sacs de sable fin.\n\nLe coût d'achat du sable est donc :\n\n$20 \\times 2,95 + 18 \\times 5,95 = 59 + 107,10 = 166,10 $(€).\n\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-centres-etrangers-juin-ex3",
    "title": "Centres étrangers 2023 (Juin) — Exercice 3",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 3,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 3 officiel de la session Juin 2023 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2023-centres-etrangers-juin-ex3-u1",
        "exerciseId": "dnb-2023-centres-etrangers-juin-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "15 points}\n\nAmir et Sonia ont chacun inventé un programme de calcul.\n\nProgramme d'Amir&Programme de Sonia\n\n$\\bullet $Choisir un nombre &$\\bullet $Choisir un nombre \n\n$\\bullet $Soustraire 5&$\\bullet $Ajouter 3\n\n$\\bullet $Prendre le double du résultat&$\\bullet $ Multiplier le résultat par le nombre choisi\n\n &$\\bullet $ Soustraire 16\nend{tabularx}\nend{center}\n\n• Montrer que si le nombre choisi au départ est 6 alors on obtient 2 avec le programme d'Amir et on obtient 38 avec celui de Sonia.\n\n• Amir et Sonia souhaitent savoir s'il existe des nombres choisis au départ pour lesquels les deux programmes renvoient le même résultat.\n\nPour cela, ils complètent la feuille de calcul ci-dessous :\n\nX|}} \n&A&B &C&D &E &F &G &H\n \n1&Nombre choisi&$-2$&$-1$&0&1&2&3&4\n \n2&Programme d'Amir&$-14$& $-12$& $-10$& $-8$& $-6$& $-4$& $-2$\n \n3&Programme de Sonia& $-18$ &$-18$ &$-16$ &$-12$ &$-6$ &$2$ &$12$\n \nend{tabularx}\nend{center}\n\nemph{Aucune justification n'est attendue pour les deux questions ci-dessous.}\n\n \n\n \n• Parmi les trois propositions suivantes, recopier sur votre copie la formule qui a été saisie dans la cellule B2 avant d'être étirée vers la droite.\n\nX|}>{\\centering \\arraybackslash}X}\n=(B1 $- 5)* 2$ &=($- 2- 5)*2$ &=B1 $- 5*2$\nend{tabularx}\nend{center}\n\n \n• En vous aidant de la feuille de calcul, quel nombre doivent-ils choisir pour obtenir des résultats égaux avec les deux programmes ?\n end{enumerate}\n\n• Sonia et Amir souhaitent vérifier s'il existe d'autres nombres permettant d'obtenir des résultats égaux avec les deux programmes.\n\nPour cela, ils décident d'appeler $x$ le nombre choisi au départ de chacun des programmes.\n \n\n \n• Montrer que le résultat obtenu avec le programme de Sonia est donné par \n \n$x^2 + 3x - 16$.\n \n• On admet que les programmes donnent le même résultat si on choisit comme nombre de départ les solutions de l'équation $(x - 2)(x + 3) = 0$.\n \nRésoudre cette équation et en déduire les valeurs pour lesquelles les deux programmes de calcul\nrenvoient le même résultat.\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_affines_tableur",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "15 points}\n\n• \nSi le nombre choisi au départ est 6 alors avec le programme d'Amir on obtient: \n\n$(6 - 5) \\times 2 = 2$.\n\nAvec le programme de Sonia, on obtient : $(6 + 3) \\times 6 - 16 = 54 - 16 = 38$.\n\n• \n\nemph{Aucune justification n'est attendue pour les deux questions ci-dessous.}\n\n \n\n \n• \n\nLa formule qui a été saisie dans la cellule B2 avant d'être étirée vers la droite est : \n\n=(B1 $- 5) *$ 2\n \n• \nD'après la feuille de calcul, le nombre qu'ils doivent choisir pour obtenir des résultats égaux avec les deux programmes est $2$ puisque l'on obtient $- 6$ avec les deux programmes.\n end{enumerate}\n\n• Sonia et Amir souhaitent vérifier s'il existe d'autres nombres permettant d'obtenir des résultats égaux avec les deux programmes.\n\nPour cela, ils décident d'appeler $x$ le nombre choisi au départ de chacun des programmes.\n \n\n \n• \nLe résultat obtenu avec le programme de Sonia est donné par $(x+3)\\times x - 16 = x^2 + 3x - 16$.\n \n• \n \n\nLes programmes donnent le même résultat si\n\n$(x - 5) \\times 2 = x^2 + 3x - 16$, c'est-à-dire $2x - 10 = x^2 + 3x - 16$, d'où $x^2 +x - 6 = 0$ et en factorisant on obtient bien $(x-2)(x+3)= 0$.\n\nLes solutions de cette équation-produit nul sont $x - 2 =0$ ou $x + 3 = 0$ c'est-à-dire $x = 2$ (on retrouve la solution donnée par le tableur) ou $x = -3$.\n\nDonc les deux programmes de calcul renvoient le même résultat si on choisit au départ $- 3$ ou $2$.\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-centres-etrangers-juin-ex4",
    "title": "Centres étrangers 2023 (Juin) — Exercice 4",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 4,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 4 officiel de la session Juin 2023 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2023-centres-etrangers-juin-ex4-u1",
        "exerciseId": "dnb-2023-centres-etrangers-juin-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "22 points}\n\nDes élèves organisent, pour leur classe, un jeu au cours duquel il est possible de gagner des lots. Pour cela, ils placent dans une urne trois boules noires numérotées de 1 à 3, et quatre boules rouges numérotées de 1 à 4, toutes indiscernables au toucher.\n\n**Partie A : étude du jeu**\n\n• On pioche au hasard une boule dans l'urne.\n \n\n \n• Quelle est la probabilité de tirer une boule rouge ?\n \n• Quelle est la probabilité de tirer une boule dont le numéro est un nombre pair ?\n end{enumerate} \n\n• Le jeu consiste à piocher, dans l'urne, une première boule, la remettre dans l'urne puis en piocher une seconde.\n\nPour chacune des boules tirées, on note la couleur ainsi que le numéro.\n\nPour gagner un lot, il faut tirer la boule rouge numérotée 1 et une boule noire.\n\nQuelle est la probabilité de gagner ?\nend{enumerate}\n\n**Partie B : constitution des lots**\n\nPour constituer les lots, on dispose de 195 figurines et 234 autocollants.\n\nChaque lot sera composé de figurines ainsi que d'autocollants.\n\nTous les lots sont identiques.\n\nToutes les figurines et tous les autocollants doivent être utilisés.\n\n• Peut-on faire 3 lots ?\n\n• Décomposer 195 en produit de facteurs premiers.\n\n• Sachant que la décomposition en produit de facteurs premiers de $234$ est $2 \\times 3^2 \\times 13$ :\n \n\n \n• Combien de lots peut-on constituer au maximum ?\n \n• De combien de figurines et d'autocollants sera alors composé chaque lot ?\n end{enumerate}\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_pythagore_direct",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "22 points}\n\nDes élèves organisent, pour leur classe, un jeu au cours duquel il est possible de gagner des lots. Pour cela, ils placent dans une urne trois boules noires numérotées de 1 à 3, et quatre boules rouges numérotées de 1 à 4, toutes indiscernables au toucher.\n\n**Partie A : étude du jeu**\n\n• On pioche au hasard une boule dans l'urne.\n \n\n \n• \nIl y a en tout 7 boules dont 4 sont rouge, la probabilité de tirer une boule rouge est donc de \n$\\frac47$.\n \n• \nLes nombres pairs sont 2 et 4, ils sont présents sur 3 boules différentes donc la probabilité de tirer une boule dont le numéro est un nombre pair est de $\\frac37$.\n end{enumerate} \n\n• \n\n• On construit un tableau à double entrée donnant toutes les issues\n\\[\n|*{7}{c|}} \n\\diagbox{\\footnotesize 1\\up{er}tirage}{\\footnotesize 2\\up{nd} tirage}&N1&N2&N3&\\red R1&\\red R2&\\red R3&\\red R4\n \nN1&&&&$\\bullet$&&&\n \nN2&&&&$\\bullet$&&&\n \nN3&&&&$\\bullet$&&&\n \n\\red R1&$\\bullet$&$\\bullet$&$\\bullet$&&&&\n \n\\red R2&&&&&&&\n \n\\red R3&&&&&&&\n \n\\red R4&&&&&&&\n \nend{tabular}\\]\n\nIl y a 6 issues favorables donc la probabilité de gagner est de $\\frac{6}{49}$.\nend{enumerate}\n\n**Partie B : constitution des lots**\n\n• \nOn peut faire 3 lots puisque $\\frac{195}{3} =65$ et $\\frac{234}{3} = 78$ donc les 3 lots seront constitués de $65$ figurines et $78$ autocollants.\n\n• \n$195 = 5 \\times 39 = 5 \\times 3 \\times 13 = 3 \\times 5 \\times 13$.\n\n• Sachant que la décomposition en produit de facteurs premiers de $234$ est $2 \\times 3^2 \\times 13$ :\n \n\n \n• \nOn peut donc diviser 195 et 234 par $3 \\times 13 = 39$ au maximum. On pourra donc constituer au maximum $39$ lots.\n \n• \nChaque lot sera alors composé de $\\frac{195}{39} = 5$ figurines et $\\frac{234}{39} = 6$ autocollants.\n end{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-centres-etrangers-juin-ex5",
    "title": "Centres étrangers 2023 (Juin) — Exercice 5",
    "year": 2023,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 5 officiel de la session Juin 2023 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2023-centres-etrangers-juin-ex5-u1",
        "exerciseId": "dnb-2023-centres-etrangers-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "21 points}\n\nPour se promener le long d'un canal, deux sociétés proposent une location de bateaux électriques.\n\nLes bateaux se louent pour un nombre entier d'heures.\n\n• **Étude du tarif proposé par la société A**\n\nPour la société A, le prix à payer en fonction de la durée de location en heure est donné par le graphique en ANNEXE.\n\nRépondre aux questions ci-dessous à l'aide du graphique.\n\nAucune justification n'est attendue pour les questions a. et b.\n \n\n \n• Quel prix va-t-on payer en louant un bateau pour 2 heures ?\n \n• On dispose d'un budget de $100$ €, combien d'heures entières peut-on louer un bateau ?\n \n• Expliquer pourquoi le prix est proportionnel à la durée de location.\n \n• En déduire à l'aide d'un calcul, le prix à payer pour une durée de location de $10$ heures.\n end{enumerate}\n\n• **Étude du tarif proposé par la société B**\n\nLa société B propose le tarif suivant : $60$ € de frais de dossier plus $15$ € par heure de location.\n \n\n \n• Montrer qu'en louant un bateau pour une durée de 2 heures, le prix à payer sera de $90$ €.\n \n• On désigne par $x$ le nombre d'heures de location. On appelle $f$ la fonction qui, au nombre d'heures de location, associe le prix, en euro, avec le tarif proposé par la société B.\n\nOn admet que $f$ est définie par : $f(x) = 15x + 60$.\n\nSur le graphique donné en ANNEXE à rendre avec la copie, tracer la courbe représentative de la fonction $f$.\n \n• Le prix payé est-il proportionnel à la durée de location ?\n end{enumerate}\n\n• **Comparaison des deux tarifs**\n \n\n \n• On souhaite louer un bateau pour une durée de 3 heures.\n\nQuelle société doit-on choisir pour avoir le tarif le moins cher ?\n\nQuel prix va-t-on payer dans ce cas ?\n \n• Pour quelle durée de location le prix payé est-il identique pour les deux sociétés ?\n end{enumerate}\nend{enumerate}\n\n**\\Large ANNEXE**\n\n**À compléter et à rendre avec la copie**\nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_lecture",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}\n\n**Prix payé pour la location d'un bateau en fonction de la durée de la location**\n\n\\psset{xunit=1.4cm,yunit=0.028cm,arrowsize=2pt 3}\n [Figure] \nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-metropole-septembre-ex5",
    "title": "Métropole 2023 (Septembre) — Exercice 5",
    "year": 2023,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 5 officiel de la session Septembre 2023 (Métropole).",
    "units": [
      {
        "id": "dnb-2023-metropole-septembre-ex5-u1",
        "exerciseId": "dnb-2023-metropole-septembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "}} \n 24 points}\n\nemph{La figure ci-dessous n'est pas à l'échelle}\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nDans le triangle ABC ci-dessus, M est un point du côté [AB], N est un point du côté [AC], et H est un point du côté [BC] ; les droites (MN) et (BC) sont parallèles.\n\nOn donne :\n\n• [$\\bullet$ ] AC $ = 8,5$ cm ;\n\n• [$\\bullet$ ] AM $ = 2,7$ cm ;\n\n• [$\\bullet$ ] MB $ = 2,5$ cm ;\n\n• [$\\bullet$ ] BH $ = 2$ cm.\nend{itemize}\n\nOn rappelle que toutes les réponses doivent être justifiées.\n\n• Calculer AB.\n\n• Montrer que la longueur AH est égale à $4,8$ cm.\n\n• Calculer la mesure de l'angle $\\widehat{\\text{ACH}}$. Arrondir au degré près.\n\n• Calculer la longueur HC. Arrondir au cm près.\n\n• Un élève affirme que: « AN est inférieure à $4$ cm ». A-t-il raison ? \n\n• Calculer l'aire du triangle AHC.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 24 points}\n\nemph{La figure ci-dessous n'est pas à l'échelle}\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\nDans le triangle ABC ci-dessus, M est un point du côté [AB], N est un point du côté [AC], et H est un point du côté [BC] ; les droites (MN) et (BC) sont parallèles.\n\nOn donne :\n\n• [$\\bullet$ ] AC $= 8,5$ cm ;\n\n• [$\\bullet$ ] AM $= 2,7$ cm;\n\n• [$\\bullet$ ] MB $= 2,5$ cm;\n\n• [$\\bullet$ ] BH $= 2$ cm.\nend{itemize}\n\nOn rappelle que toutes les réponses doivent être justifiées.\n\n• Calculons AB.\n\nAB = AM + MB donc AB = 2,7+2,5=5,2.\n\nLa longueur AB est égale à \\np[cm]{5.2}.\n\n• Montrons que la longueur AH est égale à $4,8$ cm.\n\nDans le triangle rectangle AHB, appliquons le théorème de Pythagore.\n\n$\\text{AH}^2+\\text{BH}^2=\\text{AB}^2$ $\\text{AH}^2=5,2^2-2^2=27,04-4=23,04$ d'où $\\text{AH}=4,8$\n\nla longueur AH est égale à $4,8$ cm.\n\n• Calculons la mesure de l'angle $\\widehat{\\text{ACH}}$. Arrondir au degré près.\n\nPour ce faire, nous savons que $\\sin\\widehat{\\text{ACH}}=\\frac{\\text{AH}}{\\text{AC}}$\n \n$\\sin\\widehat{\\text{ACH}}=\\frac{4,8}{8,5}\\approx 0,5647$.\n\n Une mesure de $\\widehat{\\text{ACH}}$ est d'environ $\\ang{34}$\n\n• Calculons la longueur HC. Arrondir au cm près.\n\nDans le triangle ACH rectangle en H, $\\cos\\widehat{\\text{ACH}}=\\frac{\\text{CH}}{\\text{AC}}$\n\n$\\cos \\widehat{\\text{ACH}} \\times \\text{AC}=\\text{CH} $ d'où $\\text{CH}=8,5 \\times \\cos (34)\\approx 7,04$.\n\nLa longueur HC est au centimètre près de \\np[cm]{7}.\n\n• Un élève affirme que: « AN est inférieure à $4$ cm. ». A-t-il raison ? \n\n Pour le savoir utilisons le théorème de Thalès.\n \n \nLes droites (MN) et (BC) sont parallèles, M appartient au segment [AB] et N au segment [AC]. Nous pouvons donc écrire \n\n$\\frac{\\text{AM}}{\\text{AB}}=\\frac{\\text{AN}}{\\text{AC}}$ soit $\\frac{2,7}{5,2}=\\frac{\\text{AN}}{8,5}$\n\nNous avons alors $\\text{AN}=\\frac{2,7\\times 8,5}{5,2} \\approx 4,4$.\n\nL'élève n'a donc pas raison.\n\n• Calculons l'aire du triangle AHC.\n\n$ \\mathcal{A}_{\\text{AHC}}=\\frac{\\text{AH}\\times \\text{HC}}{2}$ \n\n$\\mathcal{A}_{\\text{AHC}}=\\frac{4,8\\times 7}{2}=16,8$ \n\nL'aire du triangle AHC est d'environ $\\np[cm^2]{16.8}$\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2023-polynesie-septembre-ex5",
    "title": "Polynésie 2023 (Septembre) — Exercice 5",
    "year": 2023,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Septembre 2023)",
    "genericUrl": "https://www.apmep.fr/Brevet-2023",
    "context": "Exercice 5 officiel de la session Septembre 2023 (Polynésie).",
    "units": [
      {
        "id": "dnb-2023-polynesie-septembre-ex5-u1",
        "exerciseId": "dnb-2023-polynesie-septembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "23 points}\n\n\\vspace{0.25cm}\n\nemph{Les calculs seront détaillés sur la copie.}\n\nPour limiter les bouteilles en plastique, une association souhaite offrir une gourde en métal à chaque élève de sixième.\n\nVoici les prix que propose un commerçant.\n\nFacture\n\n\\renewcommand{\\arraystretch}{1.4}\n\n} c |c|c|>{\\raggedleft\\arraybackslash} m{3.5cm}|>{\\raggedleft\\arraybackslash} m{3cm}|}\n \n\\rowcolor{lightgray} & A & B & \\centering C & \\centering\\arraybackslash D\n\n \n1 & Articles & Quantités & \\centering Prix unitaire en F (prix d'une gourde) & \\centering\\arraybackslash Montant total \\newline{} (en F)\n\n \n2 & Gourdes vertes & 45 & 1500,00 & 67500,00\n\n \n3 & Gourdes bleues & 29 & 1200,00 & 34800,00\n\n \n4 & Gourdes rouges & 36 & 1300,00 & \n\n \n5 & Gourdes grises & & 1125,00 & \n\n \n6 & \\multicolumn{2}{c|}{ } & \\centering Total HT & 227850,00\n\n \\cline{4-5} \n7 & \\multicolumn{2}{|c|}{ } & \\centering TVA 13 \\% & \n\n \\cline{4-5} \n8 & \\multicolumn{2}{|c|}{ } & \\centering Total TTC & \n\n \\cline{4-5} \nend{tabular}\nend{center}\n\n\\begin{flushleft}\n**Partie A**\nend{flushleft}\n\n• **Justifier** par un calcul le montant total pour les gourdes vertes.\n\n• **Compléter** le tableau en **ANNEXE** page \\pageref{Annex}. **Détailler** les calculs sur la copie.\n\n• **Recopier** la formule que l'on doit choisir dans la cellule D8 parmi les 3 propositions suivantes :\n\n \\texttt{= SOMME(D2:D5)} \n \\texttt{= D6 + D7} \n \\texttt{= D6 + 13}\n \n\nend{enumerate}\n\n\\begin{flushleft}\n**Partie B**\nend{flushleft}\n\nLes gourdes sont toutes distribuées aux élèves. Parmi les 180 élèves de sixième, on choisit un élève au hasard.\n\n• **Calculer** la probabilité qu'il ait une gourde rouge.\n\n• **Déduire** la probabilité qu'il ait une gourde d'une autre couleur.\nend{enumerate}\n\n**ANNEXE**\nend{center}\n\\label{Annex}\n\n**\\red Exercice 3**\n\n{\\psset{xunit=0.7cm,yunit=1.2cm}\n [Figure] }\n\n \n\n**\\red Exercice 4**\n\n**Question 3**\n\nDessin obtenu\n\n\\psset{unit=0.4cm,arrowsize=2pt 1}\n [Figure] \nend{center}\n\n**Question 4**\n\nScript principal\n\n \n\n\\scalebox{0.9}{ [Figure] }\nend{center}\nend{multicols}\n\n**\\red Exercice 5**\n\n\\renewcommand{\\arraystretch}{1.2}\n\n} c |c|c|>{\\raggedleft\\arraybackslash} m{3.5cm}|>{\\raggedleft\\arraybackslash} m{3cm}|}\n \n\\rowcolor{lightgray} & A & B & \\centering C & \\centering\\arraybackslash D\n\n \n1 & Articles & Quantités & \\centering Prix unitaire en F (prix d'une gourde) & \\centering\\arraybackslash Montant total \\newline{} (en F)",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "19 points}\n\n\\vspace{0.25cm}\n\nOn considère la figure suivante.\n\n\\psset{xunit=1.6cm,yunit=1.6cm,arrowsize=3pt 2,radius=0pt}\n [Figure] \nend{center}\n\n• \n$\\text{BD} = 35 - 14 = 20$\n\n• \n$\\text{OC} = 50 -10 - 22 = 18$\n\n• \n\n• Dans le triangle (ODB) les droites (AC) et (BD) sont parallèles\n\n• Les points O, A et B sont alignés\n\n• Les points O, C et D sont alignés\nend{list}\n\n• C'est l'égalité $\\frac{\\text{OC}}{\\text{OD}} = \\frac{\\text{AC}}{\\text{BD}}$ qui correspond au théorème de Thalès appliqué à la figure ci-dessus.\n\n• \n$\\frac{\\text{OC}}{\\text{OD}} = \\frac{\\text{AC}}{\\text{BD}}$\n\nOr $\\text{OC}=18$, $\\text{OD}=50-10=40$ et $\\text{BD}=20$,\ndonc $\\frac{18}{40} = \\frac{\\text{AC}}{20}$\n\nDonc $40\\times \\text{AC} = 20\\times 18$ et donc $\\text{AC}=9$ m.\n\nend{enumerate}\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-amerique-du-nord-juin-ex2",
    "title": "Amérique du Nord 2022 (Juin) — Exercice 2",
    "year": 2022,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Amérique du Nord, Juin 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 2 officiel de la session Juin 2022 (Amérique du Nord).",
    "units": [
      {
        "id": "dnb-2022-amerique-du-nord-juin-ex2-u1",
        "exerciseId": "dnb-2022-amerique-du-nord-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "}} \n 15 points}\n\nemph{Dans cet exercice, aucune justification n'est attendue.}\n\nCet exercice est un questionnaire à choix multiple. Pour chaque question, une seule des quatre réponses est exacte.\n\n**Sur la copie**, écrire le numéro de la question et la réponse choisie.\n\n|*{4}{>{\\centering \\arraybackslash}X|}} \n&&**Réponse A** &**Réponse B** &**Réponse C** &**Réponse D**\n \n1&On lance un dé équilibré à 20 faces numérotées de 1 à 20. La probabilité pour que le numéro tiré soit inférieur ou égal à 5 est \\ldots&$\\frac{1}{20}$&$\\frac{1}{4}$&$\\frac{1}{5}$&$\\frac{5}{6}$\n \n2&Une boisson est composée de sirop et d'eau dans la proportion d'un volume de sirop pour sept volumes d'eau (c'est-à-dire dans le ratio 1 : 7).\n\nLa quantité d'eau nécessaire pour préparer $560$ mL de cette boisson est \\ldots&70 mL\n&80 mL&400 mL&490 mL\n \n3&La fonction linéaire $f$ telle\nque $f\\left(\\frac45\\right) = 1$ est \\ldots&$f(x) = x + \\frac15$&$f(x) = \\frac45 x$&$f(x) = \\frac54 x$&$f(x) = x - \\frac15$\n \n4&La décomposition en produit de facteurs premiers de $195$ est \\ldots&$5\\times 39$&$3 \\times 5 \\times 13$&\\footnotesize $1 \\times 100 + 9 \\times 10 + 5$&$3 \\times 65$\n \n5&\\psset{unit=1cm}\n [Figure] \n\nLe volume de ce prisme droit est \\ldots&40 cm$^3$&60 cm$^3$&64 cm$^3$&120 cm$^3$\n \nend{tabularx}\nend{center}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 15 points}\n\nemph{Dans cet exercice, aucune justification n'est attendue. On en donne quand même dans ce corrigé.}\n\n• **Réponse B**\n\nPuisque le dé est équilibré et à 20 faces, on a un univers avec 20 issues possibles, et on est en situation d'équiprobabilité. Il y a 5 issues favorables à l'événement décrit (1; 2; 3; 4 et 5).\n\nLa probabilité de l'événement est donc : $ \\frac{5}{20} = \\frac{1}{4}$.\n\n• **Réponse D**\n\nLa boisson est composée de huit volumes : un volume de sirop et sept volumes d'eau. Pour arriver à \\np[mL]{560}, un volume doit donc être de $560 \\div 8 = \\np[mL]{70}$.\n\nLes sept volumes d'eau totalisent donc un volume de $7 \\times 70 = \\np[mL]{490}$.\n\n• **Réponse C**\n\nSi $f$ est linéaire, alors il existe un nombre $a$ tel que l'expression de $f$ est $f(x) = ax$, cela élimine les propositions **A** et **D**.\n\nPour avoir $f\\left(\\frac{4}{5}\\right) = 1$, il faut donc : $a\\times \\frac{4}{5} = 1 \\iff a = 1 \\times \\frac{5}{4} = \\frac{5}{4}$.\n\nRemarque : on peut aussi calculer l'image de $ \\frac{4}{5} $ par la proposition **B**, trouver $ \\frac{16}{25} $ et donc éliminer aussi cette proposition.\n\n• **Réponse B**\n\nOn peut vérifier que la proposition **B** est correcte : $3 \\times 5 \\times 13 = 195$, et les trois facteurs : 3, 5 et 13 sont bien des nombres premiers.\n\nOn peut aussi procéder par élimination : $5 \\times 39 = 195$, mais 39 est un nombre composé : $39 = 3\\times 13$.\n\n$1 \\times 100 + 9\\times 10 + 5$ est bien une décomposition de 195, mais pas sous la forme d'un produit, c'est une somme (dont les termes ne sont pas tous premiers, qui plus est).\n\nEnfin pour $3\\times 65 = 195$, le problème est encore que 65 est un nombre composé : $65 = 5 \\times 13$.\n\n• **Réponse B**\n\nLe volume d'un prisme est le produit de l'aire de la base par la hauteur. Ici, il s'agit d'un prisme à base triangulaire.\n\nL'aire de la base est donc : $\\mathcal{A}_\\mathrm{base} = \\frac{5 \\times 3}{2} = \\np[cm^2]{7,5}$\n\nLa hauteur du prisme est $h =\\np[cm]{8}$, donc le volume du prisme est :\n\n$\\mathcal{V}_\\mathrm{prisme} = \\mathcal{A}_\\mathrm{base} \\times h = 7,5 \\times 8 = \\np[cm^3]{60}$.\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-amerique-du-nord-juin-ex5",
    "title": "Amérique du Nord 2022 (Juin) — Exercice 5",
    "year": 2022,
    "center": "Amérique du Nord",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Amérique du Nord, Juin 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Juin 2022 (Amérique du Nord).",
    "units": [
      {
        "id": "dnb-2022-amerique-du-nord-juin-ex5-u1",
        "exerciseId": "dnb-2022-amerique-du-nord-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "}} \n 22 points}\n\nOn considère le programme de calcul suivant, appliqué à des nombres entiers:\nend{minipage}\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\nend{minipage}\n\n**PARTIE A**\nend{center}\n\n• Vérifier que si le nombre de départ est 15, alors le nombre obtenu à l'arrivée est 240.\nend{enumerate}\n\n• Voici un tableau de valeurs réalisé à l'aide d'un tableur:\n\nIl donne les résultats obtenus par le programme de calcul en fonction de quelques valeurs du nombre choisi au départ.\n\nQuelle formule a pu être saisie dans la cellule B2 avant d'être étirée vers le bas ?\n\nemph{Aucune justification n'est attendue}.\n\n• On note $x$ le nombre de départ.\n\nÉcrire, en fonction de $x$, une expression du résultat obtenu avec ce programme de calcul.\nend{enumerate}\nend{minipage}\n\nX|}} \n&A&B\n \n1&Nombre choisi au départ&Nombre obtenu à l'arrivée\n \n2&0&0 \n \n3&1&2\n \n4&2&6\n \n5& 3& 12\n \n6& 4& 20\n \n7& 5& 30\n \n8& 6& 42\n \n9& 7& 56\n \n10& 8& 72\n \n11&9& 90\n \n12&10& 110\n \nend{tabularx}\nend{minipage}\n\n**PARTIE B**\nend{center}\n\nOn considère l'affirmation suivante:\n\n« Pour obtenir le résultat du programme de calcul, il suffit de multiplier le nombre de départ par le nombre entier qui suit. »\n\n• Vérifier que cette affirmation est vraie lorsque le nombre entier choisi au départ est 9.\n\n• Démontrer que cette affirmation est vraie quel que soit le nombre entier choisi au départ.\n\n• Démontrer que le nombre obtenu à l'arrivée par le programme de calcul est un nombre pair quel que soit le nombre entier choisi au départ.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_affines_tableur",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 22 points}\n\n**PARTIE A**\nend{center}\n\n• Si le nombre de départ est 15, le programme de calcul donne :\n\n \n• $15^2 = 225$\n \n• $225 + 15 = 240$\nend{itemize}\nLe nombre obtenu à l'arrivée est bien 240.\n\n• Dans la cellule B2, on veut afficher le nombre obtenu à l'arrivée quand le nombre choisi au départ est celui qui se lit dans la cellule A2.\n\nOn doit saisir la formule : « =A2\\^{}2 + A2 ».\n\n• Si le nombre de départ est $x$, le programme de calcul donne :\n\n \n• $x^2$\n \n• $x^2 + x$\nend{itemize}\nL'expression, en fonction de $x$, du nombre obtenu à l'arrivée est $x^2 + x$.\n\nend{enumerate}\n\n**PARTIE B**\nend{center}\n\nOn considère l'affirmation suivante:\n\n« Pour obtenir le résultat du programme de calcul, il suffit de multiplier le nombre de départ par le nombre entier qui suit. »\n\n• Quand le nombre entier choisi au départ est 9, le nombre que l'on obtient est 90 (voir cellule B11 du tableau).\n\nSi on multiplie 9 par le nombre entier qui suit (10), on obtient bien aussi : $9\\times 10 = 90$.\n\nL'affirmation est correcte pour un nombre choisi égal à 9.\n\n• En général, si $x$ est le nombre entier choisi au départ, on a établi à la question **A. 3** que le nombre obtenu à l'arrivée est $x^2 + x$.\n\nEn, factorisant $x$ dans cette expression, il vient : $x^2 + x = x (x + 1)$.\n\nLe nombre obtenu est donc bien, dans tous les cas le produit du nombre choisi au départ ($x$) par le nombre entier suivant ($x+1$). L'affirmation est donc bien vraie quel que soit le nombre entier choisi au départ.\n\n• Rappelons que le produit d'un nombre entier pair par un nombre entier quelconque est toujours pair.\n\nIl y a deux cas de figure possibles :\n\n \n• si le nombre de départ $x$ est pair, alors le nombre d'arrivée est pair, car c'est le produit d'un nombre pair ($x$) par un nombre entier ($x+1$).\n \n• si le nombre de départ $x$ est un entier impair, alors l'entier suivant ($x+1$) est pair et donc le nombre d'arrivée est encore pair.\nend{itemize}\n\nDans tous les cas de figure, le nombre d'arrivée est bien un nombre pair, quel que soit le nombre entier choisi au départ.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-amerique-du-sud-novembre-ex2",
    "title": "Amérique du Sud 2022 (Novembre) — Exercice 2",
    "year": 2022,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Amérique du Sud, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 2 officiel de la session Novembre 2022 (Amérique du Sud).",
    "units": [
      {
        "id": "dnb-2022-amerique-du-sud-novembre-ex2-u1",
        "exerciseId": "dnb-2022-amerique-du-sud-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "20 points}\n\nLe diagramme ci-dessous représente la production d'énergie solaire photovoltaïque en TWh (Térawattheure) des cinq plus gros producteurs dans l'Union européenne qui compte vingt-huit pays en 2019.\n\n\\psset{xunit=1.15cm,yunit=0.167cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Avec la précision permise par le graphique, donner approximativement la production photovoltaïque enTWh du pays E.\n\n• La production photovoltaïque totale des $28$ pays de l'Union européenne en 2019 est de $131,8$ TWh.\n \n\n \n• Montrer que les pays A et B totalisent à eux seuls environ 54 \\% de la production européenne.\n \n• La production photovoltaïque totale des $28$ pays de l'Union européenne était de $122,3$ TWh en 2018.\n\nQuel est le pourcentage d'augmentation de la production photovoltaïque totale entre 2018 et 2019 ?\n\nArrondir le résultat au dixième.\n end{enumerate}\n\n• On veut étudier dans le pays D l'évolution de la production électrique par type d'énergie de 2017 à 2019. On utilise alors le tableur pour réaliser le tableau suivant.\n\n|*{3}{>{\\centering \\arraybackslash}X|}} \n&A&B&C&D\n \n1&Type d'énergie&\\multicolumn{3}{c|}{Production électrique (en TWh)}\n \\cline{3-5}\n2& &en 2017 &en 2018&en 2019\n \n3&Nucléaire &379,1 &393,2 &379,5\n \n4&Thermique (gaz, fioul, charbon) &53,9&39,4&42,6\n \n5&Hydraulique &53,5 &68,3 &60\n \n6&Éolien &24,1 &27,8 &34,1\n \n7&Solaire &9,2 &10,2 &11,6\n \n8&Bioénergies &9,5 &9,7 &9,9\n \n9&Total &529,3 &548,6 &537,7\n \nend{tabularx}\nend{center}\n\n \n\n \n• Citer les types d'énergie dont la production a augmenté chaque année de 2017 à 2019.\n \n• Quelle formule a-t-on pu saisir dans la cellule B9 avant de l'étirer jusqu'à la cellule D9 ?\n end{enumerate} \nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 15 points}\n\nemph{Dans cet exercice, aucune justification n'est attendue. On en donne quand même dans ce corrigé.}\n\n• **Réponse B**\n\nPuisque le dé est équilibré et à 20 faces, on a un univers avec 20 issues possibles, et on est en situation d'équiprobabilité. Il y a 5 issues favorables à l'événement décrit (1; 2; 3; 4 et 5).\n\nLa probabilité de l'événement est donc : $ \\frac{5}{20} = \\frac{1}{4}$.\n\n• **Réponse D**\n\nLa boisson est composée de huit volumes : un volume de sirop et sept volumes d'eau. Pour arriver à \\np[mL]{560}, un volume doit donc être de $560 \\div 8 = \\np[mL]{70}$.\n\nLes sept volumes d'eau totalisent donc un volume de $7 \\times 70 = \\np[mL]{490}$.\n\n• **Réponse C**\n\nSi $f$ est linéaire, alors il existe un nombre $a$ tel que l'expression de $f$ est $f(x) = ax$, cela élimine les propositions **A** et **D**.\n\nPour avoir $f\\left(\\frac{4}{5}\\right) = 1$, il faut donc : $a\\times \\frac{4}{5} = 1 \\iff a = 1 \\times \\frac{5}{4} = \\frac{5}{4}$.\n\nRemarque : on peut aussi calculer l'image de $ \\frac{4}{5} $ par la proposition **B**, trouver $ \\frac{16}{25} $ et donc éliminer aussi cette proposition.\n\n• **Réponse B**\n\nOn peut vérifier que la proposition **B** est correcte : $3 \\times 5 \\times 13 = 195$, et les trois facteurs : 3, 5 et 13 sont bien des nombres premiers.\n\nOn peut aussi procéder par élimination : $5 \\times 39 = 195$, mais 39 est un nombre composé : $39 = 3\\times 13$.\n\n$1 \\times 100 + 9\\times 10 + 5$ est bien une décomposition de 195, mais pas sous la forme d'un produit, c'est une somme (dont les termes ne sont pas tous premiers, qui plus est).\n\nEnfin pour $3\\times 65 = 195$, le problème est encore que 65 est un nombre composé : $65 = 5 \\times 13$.\n\n• **Réponse B**\n\nLe volume d'un prisme est le produit de l'aire de la base par la hauteur. Ici, il s'agit d'un prisme à base triangulaire.\n\nL'aire de la base est donc : $\\mathcal{A}_\\mathrm{base} = \\frac{5 \\times 3}{2} = \\np[cm^2]{7,5}$\n\nLa hauteur du prisme est $h =\\np[cm]{8}$, donc le volume du prisme est :\n\n$\\mathcal{V}_\\mathrm{prisme} = \\mathcal{A}_\\mathrm{base} \\times h = 7,5 \\times 8 = \\np[cm^3]{60}$.\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-amerique-du-sud-novembre-ex4",
    "title": "Amérique du Sud 2022 (Novembre) — Exercice 4",
    "year": 2022,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Amérique du Sud, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 4 officiel de la session Novembre 2022 (Amérique du Sud).",
    "units": [
      {
        "id": "dnb-2022-amerique-du-sud-novembre-ex4-u1",
        "exerciseId": "dnb-2022-amerique-du-sud-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "18 points}\n\nemph{Dans cet exercice. aucune justification n'est attendue}\n\nOn souhaite réaliser le logo ci-dessous avec le logiciel Scratch à partir du script incomplet ci-dessous.\n\n \n\\multicolumn{1}{|c|}{**Logo**}&\\multicolumn{1}{|c|}{**Script principal**}\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] end{center}& [Figure] \n \nend{tabularx}\n\n \nOn rappelle que l'instruction [Figure] consiste à orienter le lutin et le stylo horizontalement vers la droite.\n \nLe bloc [Figure] permet de réaliser la figure ci-contre : \n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \n \nend{tabularx}\nend{center}\n\n• En mathématiques, comment appelle-t-on la transformation géométrique qui permet de\npasser d'un motif du logo au suivant ?\n\n• Ici, le stylo est orienté horizontalement vers la droite au départ.\n\nParmi les trois propositions suivantes, quelle est celle qui permet d'obtenir le motif souhaité ?\n\n \nProposition 1 &Proposition 2& Proposition 3\n \n{\\small [Figure] }&{\\small [Figure] }&{\\small [Figure] }\n \nend{tabularx}\nend{center}\n\n• Compléter le script principal en recopiant sur la copie uniquement la boucle « répéter» (c'est-à-dire les instructions 4, 5, 6 et 7).\n\n• On veut placer l'instruction [Figure] de façon à changer de couleur à chaque motif.\n\nSur la copie, indiquer un numéro d'instruction du script principal **après laquelle** on peut placer cette instruction.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_completer",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 21 points}\n\n• \n\nLe rectangle fait 60 pas horizontalement (le lutin est orienté horizontalement vers la droite au début), donc 3 cm de large et 80 pas verticalement, donc 4 cm de haut. On doit donc représenter le rectangle ci-contre.\nend{minipage} \n\n\\psset{unit=1cm}\n [Figure] \n\n• En analysant le bloc rectangle, on a compris qu'il faisait 60 pas de large. À la fin de l'exécution, le lutin est revenu à son point de départ (le coin en bas à gauche du rectangle), avec son orientation de départ (orienté horizontalement vers la droite), et dans le programme principal (ligne 9), on voit que le lutin avance de 100 pas avant de recommencer à tracer, soit un rectangle, soit une croix.\n\nLa distance entre deux motifs est donc $d = 100 - 60 = 40$ pas.\n\n• Le premier motif dessiné par le lutin est une croix si le nombre aléatoire entre 1 et 2 est 2.\n\nOn a donc une probabilité de $ \\frac{1}{2} =0,5 $ que cela arrive.\n\n• On obtient les huit possibilités suivantes :\n\n\\psset{unit=2mm}\n\nX|}} \n1&2&3&4\n\n [Figure] &\n [Figure] &\n [Figure] &\n [Figure] \n \n5&6&7&8\n\n [Figure] &\n [Figure] &\n [Figure] &\n [Figure] \n \nend{tabularx}\n\n• Si les 8 affichages ont la même probabilité d'apparaître, sachant que deux affichages correspondent à la victoire (les affichages 1 et 8), la probabilité que le joueur gagne est donc de $ \\frac{2}{8} = \\frac{1}{4} = 0,25 $.\n\n• Pour qu'il y ait deux fois plus de chances d'obtenir un rectangle qu'une croix, il faut que les probabilités d'apparaître soient $ \\frac{2}{3} $ pour le rectangle et $ \\frac{1}{3} $ pour la croix.\n\nPour cela, il faut modifier l'instruction dans la ligne 5 en :\n\n\\booloperator{\\ovaloperator{nombre aléatoire entre \\ovalnum{1} et \\ovalnum{3}} = \\ovalnum{1}}\nend{center}\n\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-amerique-du-sud-novembre-ex5",
    "title": "Amérique du Sud 2022 (Novembre) — Exercice 5",
    "year": 2022,
    "center": "Amérique du Sud",
    "day": "Novembre",
    "exerciseNumber": 5,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Amérique du Sud, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Novembre 2022 (Amérique du Sud).",
    "units": [
      {
        "id": "dnb-2022-amerique-du-sud-novembre-ex5-u1",
        "exerciseId": "dnb-2022-amerique-du-sud-novembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "17 points}\n\nOn souhaite construire un carré potager en utilisant des planches en bois et en suivant le montage ci-dessous.\n\nLe carré potager souhaité n'a pas de fond et il a la forme d'un pavé droit de base carrée et de hauteur $30$ cm.\n\n \n**Vue de dessus** &**Plan et indications pour le montage**\n\nPrévoir dans chaque angle une équerre à visser avec $8$ vis pour assembler les $4$ planches formant l'angle.\n\n\\psset{unit=1cm}\n [Figure] &\\psset{unit=0.9cm}\n [Figure] \n \nend{tabularx}\n\nX|}} \n\\multicolumn{4}{|c|}{**Prix**}\n \nÉquerre à 8 trous &Planche en bois&Vis&Sac de terre végétale\n\n&{\\small 250 cm $\\times$ 15 cm $\\times$ 2 cm}&Lot de 100&40 L\n\n2,90 € la pièce&5,60 € la pièce&5,70 € le lot&6,90 € le sac\n \nend{tabularx}\nend{center}\n\n• À l'achat, les planches en bois mesurent $2,50$ m de longueur.\n \n\n \n• Combien de planches devra-t-on acheter ?\n \n• Déterminer le budget nécessaire (hors coût de la terre) pour réaliser ce carré potager.\n end{enumerate}\nend{enumerate}\n\nOn remplit le carré potager de terre végétale au minimum jusqu'aux deux tiers de sa hauteur.\n\nOn dispose la terre afin qu'elle forme un pavé droit dont la longueur du côté de la base carrée est de $118$ cm.\n\n• Sept sacs de terre végétale seront-ils suffisants pour compléter au minimum le carré potager ?\n\nOn rappelle que : 1 L = 1 dm$^3$.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_proportionnalite_vitesse",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 22 points}\n\n**PARTIE A**\nend{center}\n\n• Si le nombre de départ est 15, le programme de calcul donne :\n\n \n• $15^2 = 225$\n \n• $225 + 15 = 240$\nend{itemize}\nLe nombre obtenu à l'arrivée est bien 240.\n\n• Dans la cellule B2, on veut afficher le nombre obtenu à l'arrivée quand le nombre choisi au départ est celui qui se lit dans la cellule A2.\n\nOn doit saisir la formule : « =A2\\^{}2 + A2 ».\n\n• Si le nombre de départ est $x$, le programme de calcul donne :\n\n \n• $x^2$\n \n• $x^2 + x$\nend{itemize}\nL'expression, en fonction de $x$, du nombre obtenu à l'arrivée est $x^2 + x$.\n\nend{enumerate}\n\n**PARTIE B**\nend{center}\n\nOn considère l'affirmation suivante:\n\n« Pour obtenir le résultat du programme de calcul, il suffit de multiplier le nombre de départ par le nombre entier qui suit. »\n\n• Quand le nombre entier choisi au départ est 9, le nombre que l'on obtient est 90 (voir cellule B11 du tableau).\n\nSi on multiplie 9 par le nombre entier qui suit (10), on obtient bien aussi : $9\\times 10 = 90$.\n\nL'affirmation est correcte pour un nombre choisi égal à 9.\n\n• En général, si $x$ est le nombre entier choisi au départ, on a établi à la question **A. 3** que le nombre obtenu à l'arrivée est $x^2 + x$.\n\nEn, factorisant $x$ dans cette expression, il vient : $x^2 + x = x (x + 1)$.\n\nLe nombre obtenu est donc bien, dans tous les cas le produit du nombre choisi au départ ($x$) par le nombre entier suivant ($x+1$). L'affirmation est donc bien vraie quel que soit le nombre entier choisi au départ.\n\n• Rappelons que le produit d'un nombre entier pair par un nombre entier quelconque est toujours pair.\n\nIl y a deux cas de figure possibles :\n\n \n• si le nombre de départ $x$ est pair, alors le nombre d'arrivée est pair, car c'est le produit d'un nombre pair ($x$) par un nombre entier ($x+1$).\n \n• si le nombre de départ $x$ est un entier impair, alors l'entier suivant ($x+1$) est pair et donc le nombre d'arrivée est encore pair.\nend{itemize}\n\nDans tous les cas de figure, le nombre d'arrivée est bien un nombre pair, quel que soit le nombre entier choisi au départ.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-nouvelle-caledonie-novembre-ex1",
    "title": "Nouvelle-Calédonie 2022 (Novembre) — Exercice 1",
    "year": 2022,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 1,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 1 officiel de la session Novembre 2022 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2022-nouvelle-caledonie-novembre-ex1-u1",
        "exerciseId": "dnb-2022-nouvelle-caledonie-novembre-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": ": Vrai ou Faux\n 18 points}\n\nPour chacune des trois affirmations ci-dessous, indiquer si elle est vraie ou fausse en justifiant la réponse.\n\n**Affirmation n°1 :** La vitesse d'un avion qui vole à 1200 km/h est supérieure à la vitesse du son qui est $340,29$ m/s.\n\n**Affirmation n°2 :** Pour tout nombre $x$, on a $4(4x - 4) + 16 = 16 x^2$.\n\n**Affirmation n°3 :** $33 \\times 13$ est la décomposition en produit de facteurs premiers de $429$.",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_proportionnalite_vitesse",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Vrai ou Faux\n 18 points}\n\n**Affirmation n°1 :** \n1200 km/h soit $1200000$ m en 3600 s soit $\\frac{1200000}{3600} \\approx 333,33$ mètres en une seconde. Affirmation fausse.\n\n**Affirmation n°2 :** \n\n$4(4x - 4) + 16 = 16x - 16 + 16 = 16x$. Affirmation fausse.\n\n**Affirmation n°3 :** \n$33 = 3 \\times 11$ n'est pas un nombre premier. Affirmation fausse."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-nouvelle-caledonie-novembre-ex2",
    "title": "Nouvelle-Calédonie 2022 (Novembre) — Exercice 2",
    "year": 2022,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 2,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 2 officiel de la session Novembre 2022 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2022-nouvelle-caledonie-novembre-ex2-u1",
        "exerciseId": "dnb-2022-nouvelle-caledonie-novembre-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": ": QCM\n 12 points}\n\nCet exercice est un questionnaire à choix multiples (QCM).\n\nPour chaque question, **une seule** des trois réponses proposées est exacte.\n\n**Sur la copie, indiquer le numéro de la question et la réponse A, B ou C choisie.**\n\n**Aucune justification n'est demandée.**\n\nAucun point ne sera enlevé en cas de mauvaise réponse.\n\n|*{3}{>{\\centering \\arraybackslash}X|}} \n\\multicolumn{2}{c|}{Questions}&Réponse A&Réponse B&Réponse C\n \n1&Dans un tableur, quelle formule faut-il saisir dans la cellule D1 pour afficher la somme des nombres des cellules A1, B1 et C1 ?\n\n} \n &A&B&C&D\n \n1 &3&5&4&\n \nend{tabular}&=somme(A1: C1)&=(A1: C1)&somme(A1*C1)\n \n2&Soit la série de nombres:\n\n15 ; 10 ; 13 ; 9 ; 10 ; $x$.end{center}\n\nLa moyenne de la série est 11 pour $x$\négal à \\ldots&9&10&11\n \n3&Sur la Terre, l'équateur est:&un méridien&un demi-cercle&un parallèle\n \n4&Le volume exact, en cm$^3$, d'une boule de $6$ cm de diamètre est :\n\n{\\footnotesize On rappelle le volume $V$ d'une boule de rayon $R$\n: $V = \\frac{4\\pi R^3}{3}$}\\rule[-3mm]{0mm}{9mm}&$36\\pi$&113,0973355&$288\\pi$\n \nend{tabularx}\nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_qcm_multi_themes",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": QCM\n 12 points}\n\n**Question 1** : =somme(A1: C1)\n\n**Question 2** : la moyenne est égale à $\\frac{15 + 10 + 13 + 9 + 10 + x}{6} = \\frac{57 + x}{6}$.\n\nOn a $\\frac{57 + x}{6} = 11$ si $57 + x = 66$ ou $x = 9$.\n\n**Question 3** : L'Équateur est un parallèle.\n\n**Question 4** : On a $V = \\frac{4 \\times \\pi \\times 3^3}{3} = 4 \\times \\pi \\times 3^2 = 36\\pi$."
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-nouvelle-caledonie-novembre-ex3",
    "title": "Nouvelle-Calédonie 2022 (Novembre) — Exercice 3",
    "year": 2022,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 3,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 3 officiel de la session Novembre 2022 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2022-nouvelle-caledonie-novembre-ex3-u1",
        "exerciseId": "dnb-2022-nouvelle-caledonie-novembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": ": Le vent\n 12 points}\n\nOn a relevé la vitesse du vent à 13 heures du 1\\up{er} au 15 novembre sur une plage de Nouvelle- Calédonie. \n\nLes vitesses approchées sont données, en nœuds, dans le tableau ci-dessous :\n\n|*{15}{>{\\centering \\arraybackslash}X|}} \nJours du 1\\up{er} au 15 novembre&1 &2 &3 &4 &5 &6 &7 &8 &9 &10 &11 &12 &13 &14 &15\n \nVitesse du vent en nœuds& 10 &15 &20 &20 &15 &10 &10 &20 &15 &25 &25 &25 &20 &15 &15\n \nend{tabularx}\nend{center}\n\n• À partir des données ci-dessus, compléter le tableau figurant sur l'annexe.\n\n• Calculer le pourcentage de jours où la vitesse de vent est supérieure ou égale à 15 nœuds sur la plage, entre le 1\\up{er} et le 15 novembre.\n\n• Déterminer la vitesse médiane du vent sur la plage durant cette période.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": question 1}\n\n|*{4}{>{\\centering \\arraybackslash}X|}} \nVitesse du vent (en nœuds) &\\black 10 &\\black 15 &\\black 20 &\\black 25\n \nNombre de jours &\\black 3 &\\red 5 &\\red 4 &\\black 3\n \nFréquence en \\% arrondie \nà l'unité &\\red 20 &\\black 33 &\\red 27&\\red 20\n \nend{tabularx}\nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-nouvelle-caledonie-novembre-ex4",
    "title": "Nouvelle-Calédonie 2022 (Novembre) — Exercice 4",
    "year": 2022,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 4,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 4 officiel de la session Novembre 2022 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2022-nouvelle-caledonie-novembre-ex4-u1",
        "exerciseId": "dnb-2022-nouvelle-caledonie-novembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": ": Construction\n 20 points}\n\nUn triangle MWB est tel que MB $= 7,5$cm; WB $= 4,5$ cm et MW $= 6$ cm.\n\n• Sur la copie, construire le triangle MWB.\n\n• Montrer que le triangle MWB est rectangle en W.\n\n**Rédiger la réponse en faisant apparaître les différentes étapes.**\n\n• Calculer la mesure de l'angle $\\widehat{\\text{BMW}}$. Arrondir le résultat au degré près.\n\n• \n \n\n \n• Placer le point F sur le segment [WB] tel que WF $= 3$ cm.\n \n• Tracer la parallèle à (MB) passant par F. Elle coupe (MW) en E. Placer le point E.\n \n• Calculer WE.\n\n**Rédiger la réponse en faisant apparaître les différentes étapes.**\n end{enumerate}\n\n• \n \n\n \n• Placer le point T sur la demi-droite [MW) de la figure précédente tel que MT $= 10$ cm.\n \n• Tracer le segment [TB].\n end{enumerate}\n\n• Calculer la longueur TE.\n\n**Faire apparaître les différentes étapes du calcul.**\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Construction\n 20 points}\n\n• \n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\n• \n\nOn a MB$^2 = 7,5^2 = 56,25$ ;\n\nD'autre part $\\text{MW}^2 + \\text{WB}^2 = 6^2 + 4,5^2 = 36 + 20,25 = 56,25$.\n\nOr $56,25 = 36 + 20,25$ ou encore $\\text{MB}^2 = \\text{MW}^2 + \\text{WB}^2$ qui montre par réciproque du théorème de Pythagore que le triangle MWB est rectangle en W.\n\n• \nDans le triangle rectangle en W, MWB, on a $\\cos \\widehat{\\text{BMW}} = \\frac{\\text{MW}}{\\text{MB}} = \\frac{6}{7,5} = \\frac{2}{2,5} = \\frac{4}{5} = 0,8$.\n\nLa calculatrice donne $\\widehat{\\text{BMW}} \\approx 36,87 \\approx 37(^\\circ)$.\n\n• \n \n\n \n• \nVoir la figure.\n \n• \nVoir la figure.\n \n• \n Les droites (EF) et (BM) sont parallèles : on a donc une configuration de Thalès et on peut donc écrire :\n \n$\\frac{\\text{WE}}{\\text{WM}} = \\frac{\\text{WF}}{\\text{WB}}$, ou encore $\\frac{\\text{WE}}{6} = \\frac{3}{4,5}$, d'où WE $= 6 \\times \\frac{3}{4,5} = \\frac{18}{4,5} = \\frac{36}{9} = 4$ (cm).\n\n end{enumerate}\n\n• \n \n\n \n• \nVoir la figure.\n \n• \nVoir la figure.\n end{enumerate}\n\n• \nOn a MT $= 10 = \\text{MW} + \\text{WT} = 6 + \\text{WT}$, d'où $\\text{WT} = 10 - 6 = 4$.\n\nOr WE $ = 4$, donc TE $ = \\text{TW} + \\text{WE} = 4 + 4 = 8$.\n\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-nouvelle-caledonie-novembre-ex5",
    "title": "Nouvelle-Calédonie 2022 (Novembre) — Exercice 5",
    "year": 2022,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 5,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Novembre 2022 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2022-nouvelle-caledonie-novembre-ex5-u1",
        "exerciseId": "dnb-2022-nouvelle-caledonie-novembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": ": Le club \n 20 points}\n\nJuliette désire apprendre la planche à voile, elle prend des renseignements auprès d'un club qui propose trois tarifs mensuels.\n\n• [$\\bullet $] **Le tarif découverte** à 1600 F par heure de cours.\n\n• [$\\bullet $] **Le tarif personnalisé** qui comprend une carte d'adhérent à 4800 F et un prix fixe de $600$ F par heure de cours.\n\n• [$\\bullet $] **Le tarif renforcé** à 9600 F pour un nombre illimité d'heures de cours.\nend{itemize}\n\n• Calculer le prix à payer pour $4$ heures de cours avec le tarif découverte.\n\n• \n \n\n \n• Montrer que $4$ heures de cours avec le tarif personnalisé coûtent 7200 F.\n \n• Calculer le prix à payer pour $10$ heures de cours avec le tarif personnalisé.\n\nOn désigne par $x$ le nombre d'heures de cours. On note $P(x)$ le prix à payer en francs avec le tarif personnalisé.\n \n• Exprimer $P(x)$ en fonction de $x$.\n end{enumerate}\nend{enumerate}\n\nLes fonctions donnant les prix à payer avec les tarifs découverte et renforcé sont représentées sur l'annexe.\n\n• \n \n\n \n• Pour combien d'heures de cours ces deux tarifs sont-ils égaux ?\n \n• Tracer la représentation graphique de la fonction $P$ définie par $P(x) = 600x + 4800$ sur l'annexe.\n \n• Quel est le tarif le plus économique pour Juliette si elle décide de prendre $7$ heures de cours ? Justifier la réponse.\n end{enumerate}\n\n• Pour combien d'heures de cours Juliette paie-t-elle le même prix avec le tarif personnalisé et le tarif renforcé ?\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_fonctions_lecture",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": question 3}\n\n\\psset{xunit=0.8cm,yunit=0.0005cm,arrowsize=2pt 3}\n [Figure] \nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-nouvelle-caledonie-novembre-ex6",
    "title": "Nouvelle-Calédonie 2022 (Novembre) — Exercice 6",
    "year": 2022,
    "center": "Nouvelle-Calédonie",
    "day": "Novembre",
    "exerciseNumber": 6,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Nouvelle-Calédonie, Novembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 6 officiel de la session Novembre 2022 (Nouvelle-Calédonie).",
    "units": [
      {
        "id": "dnb-2022-nouvelle-caledonie-novembre-ex6-u1",
        "exerciseId": "dnb-2022-nouvelle-caledonie-novembre-ex6",
        "orderIndex": 0,
        "label": "Exercice 6 complet",
        "prompt": ": Les dés\n 13 points}\n\nGabriel lance deux fois de suite un dé équilibré à quatre faces numérotées de 1 à 4 et il relève le numéro qui figure sur la face cachée du dé.\n\nSi Gabriel obtient 2 au premier lancer puis 4 au second, il note (2 ; 4).\nend{minipage}\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\nend{minipage}\n\n• Gabriel a noté (3 ; 2).\n \n\n \n• Quel numéro a-t-il obtenu au premier lancer ?\n \n• Quel numéro a-t-il obtenu au second lancer ?\n end{enumerate}\n\n• Quelles sont les $16$ issues possibles de ce jeu ?\n\n• Que dire de l'évènement $A$ : « Obtenir 1 en additionnant les deux numéros obtenus » ?\n\nL'évènement $B$ : « Obtenir 7 en additionnant les deux numéros obtenus » peut être réalisé avec l'issue (3 ; 4) ou avec l'issue (4 ; 3).\n\n• Donner les quatre issues possibles qui réalisent l'évènement $C$ : « Obtenir 5 en additionnant les deux numéros obtenus ».\n\n• Quelle est la probabilité que l'évènement $C$ se réalise?\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_probabilites_deux_epreuves",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": ": Les dés\n 13 points}\n\n• Gabriel a noté (3 ; 2).\n \n\n \n• \nGabriel a obtenu 3 au premier lancer.\n \n• \nGabriel a obtenu 2 au second lancer.\n end{enumerate}\n\n• \n(1 ; 1) (1 ; 2) (1 ; 3) (1 ; 4) (2 ; 1) (2 ; 2) (2 ; 3) (2 ; 4) (3 ; 1) (3 ; 2) (3 ; 3) (3 ; 4) (4 ; 1) (4 ; 2) (4 ; 3) (4 ; 4).\n\n• \nL'évènement $A$ est impossible : la plus petite somme est 2.\n\n• \n(1 ; 4), (2 ; 3), (3 ; 2), (4 ; 1).\n\n• \nIl y a 4 issues favorables sur les 16 possibles, donc $p(C) = \\frac{4}{16} = \\frac14 = 0,25$.\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-secours-ex1",
    "title": "Métropole 2022 (Secours) — Exercice 1",
    "year": 2022,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 1,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Secours 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 1 officiel de la session Secours 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-secours-ex1-u1",
        "exerciseId": "dnb-2022-metropole-secours-ex1",
        "orderIndex": 0,
        "label": "Exercice 1 complet",
        "prompt": "}} \n 20 points}\n\nVoici cinq affirmations. Pour chacune d'entre elles, dire si elle est vraie ou fausse. Chaque réponse doit être justifiée.\\index{Vrai-Faux}\n\n• Lors d'une fête foraine, un stand propose de faire tourner une roue pour gagner un lot (porte-clés, ballon ou peluche). Les 8 secteurs angulaires sont de même mesure.\\index{probabilité}\n\n**Affirmation 1 :** La probabilité de l'évènement « gagner une peluche » est égale à $\\frac12$.\nend{enumerate}\nend{minipage}\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\nend{minipage}\n\n• **Affirmation 2 :** Le triangle ABC ci-dessous est un triangle rectangle.\\index{Pythagore}\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\n• Pour son anniversaire, Chloé invite deux de ses amis, Hakim et Manon.\\index{probabilité}\n\nQuand arrive l'heure du gâteau, les trois enfants indiquent:\n\n$\\bullet $Hakim : « Je souhaite en manger les $\\frac37$ » ;\n\n$\\bullet $Manon: « Cela me fait plaisir d'en manger les $\\frac25$ » ;\n\n$\\bullet $Chloé: « $\\frac17$ du gâteau me convient parfaitement ».\n\n**Affirmation 3 :** Les trois amis ont mangé la totalité du gâteau.\n\n• **Affirmation 4 :**\\index{développement}\n\n\\[(2x + 3)(5x - 4) - 5(3x - 2) = 10x^2 - 8x - 2\\]\n\n• Les angles d'un triangle DEF sont tels que :\n\n$\\bullet $$\\widehat{\\text{DFE}} = 30^\\circ$\n\n$\\bullet $La mesure de l'angle $\\widehat{\\text{DEF}}$ est le quadruple de celle de l'angle $\\widehat{\\text{FDE}}$.\n\n**Affirmation 5 :** Le triangle DEF est un triangle isocèle.\\index{calcul d'angle}\nend{enumerate}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_boucles",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 20 points}\n\n• Lors d'une fête foraine, un stand propose de faire tourner une roue pour gagner un lot (porte-clés, ballon ou peluche). Les 8 secteurs angulaires sont de même mesure.\\index{probabilité}\n\n**Affirmation 1 :** La probabilité de l'évènement « gagner une peluche » est égale à $\\frac12$.\n\nIl y a 8 secteurs identiques dont 4 correspondent à « gagner une peluche »; donc la probabilité de l'évènement « gagner une peluche » est égale à $\\frac{4}{8}$ soit $\\frac12$. \n\n**\\blue{}Affirmation 1 vraie**\nend{enumerate}\nend{minipage}\n\n\\psset{unit=1cm}\n{\\scriptsize\n [Figure] \n}\nend{center}\nend{minipage}\n\n• **Affirmation 2 :** Le triangle ABC ci-dessous est un triangle rectangle.\\index{Pythagore}\n\n\\scalebox{0.8}{\n\\psset{unit=1cm}\n [Figure] \n}\nend{center}\n\n$7,5^2=56,25$ et $6^2+4,5^2=36+20,25=56,25$ donc\n$\\text{BC}^2 = \\text{AC}^2 + \\text{AB}^2$ donc, d'après la réciproque du théorème de Pythagore, le triangle ABC est rectangle en A.\n\n**\\blue{}Affirmation 2 vraie**\n\n• Pour son anniversaire, Chloé invite deux de ses amis, Hakim et Manon.\n\nQuand arrive l'heure du gâteau, les trois enfants indiquent:\n\n$\\bullet $Hakim : « Je souhaite en manger les $\\frac37$ » ;\n\n$\\bullet $Manon: « Cela me fait plaisir d'en manger les $\\frac25$ » ;\n\n$\\bullet $Chloé: « $\\frac17$ du gâteau me convient parfaitement ».\n\n**Affirmation 3 :** Les trois amis ont mangé la totalité du gâteau.\n\n$\\frac{3}{7}+\\frac{2}{5}+\\frac{1}{7}=\\frac{15}{35}+\\frac{14}{35}+\\frac{5}{35}=\\frac{34}{35}\\neq 1$\n\n **\\blue{}Affirmation 3 fausse**\n\n• **Affirmation 4 :**\n$(2x + 3)(5x - 4) - 5(3x - 2) = 10x^2 - 8x - 2$\n\n$(2x + 3)(5x - 4) - 5(3x - 2)\n= (10x^2 - 8x + 15x -12) - (15x -10)\n= 10x^2 +7x -12 - 15x +10\n\n\\phantom{(2x + 3)(5x - 4) - 5(3x - 2)}\n= 10x^2 -8x -2$\n\n **\\blue{}Affirmation 4 vraie**\n\n• Les angles d'un triangle DEF sont tels que :\n\n$\\bullet $ $\\widehat{\\text{DFE}} = 30^\\circ$\n\n$\\bullet $ La mesure de l'angle $\\widehat{\\text{DEF}}$ est le quadruple de celle de l'angle $\\widehat{\\text{FDE}}$.\n\n**Affirmation 5 :** Le triangle DEF est un triangle isocèle.\\index{calcul d'angle}\n\n• La somme des angles d'un triangle vaut 180^\\circ;\ndonc $\\widehat{\\text{DFE}} + \\widehat{\\text{DEF}} + \\widehat{\\text{FDE}} = 180$.\n\nOr $\\widehat{\\text{DFE}} = 30$ donc $\\widehat{\\text{DEF}} + \\widehat{\\text{FDE}} = 150$.\n\n• La mesure de l'angle $\\widehat{\\text{DEF}}$ est le quadruple de celle de l'angle $\\widehat{\\text{FDE}}$ donc $\\widehat{\\text{DEF}} = 4\\widehat{\\text{FDE}}$.\nend{list}\n\nOn déduit donc que $4\\widehat{\\text{FDE}} + \\widehat{\\text{FDE}} = 150$ donc $5\\widehat{\\text{FDE}} = 150$ et donc $\\widehat{\\text{FDE}} = 3"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-secours-ex2",
    "title": "Métropole 2022 (Secours) — Exercice 2",
    "year": 2022,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 2,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Secours 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 2 officiel de la session Secours 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-secours-ex2-u1",
        "exerciseId": "dnb-2022-metropole-secours-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "}} \n 20 points}\n\nL'artiste français Jean Lurçat a produit dix tapisseries de surfaces différentes, exposées dans la ville d'Angers.\n\nLa surface approximative de chacune de ces tapisseries a été saisie dans la feuille de calcul ci-dessous. (source: https://musees.angers.fr)\n\nX|} \n1&**Nom de la tapisserie** &**Surface (en m$^2$)**\n \n2&La Grande Menace &39,2\n \n3&L'homme d'Hiroshima &12,8\n \n4&Le Grand charnier &32,4\n \n5&La Fin de tout &10,2\n \n6&L'Homme en gloire dans la paix&57,5\n \n7&L'eau et le feu &27,2\n \n8&Champagne &30,9\n \n9&La Conquête de l'espace &45,9\n \n10&La Poésie &45,4\n \n11&Ornamentos sagrados &45,4\n \n12&**Total** &\n \nend{tabularx}\nend{center}\n\n• Quelle tapisserie a la surface maximale ? On ne demande pas de justifier.\n\n• Vérifier que la surface médiane de ces tapisseries est égale à 35,8 m$^2$.\\index{médiane}\n\n• Quelle formule peut-on saisir dans la cellule B12 afin de calculer la surface totale de ces\ndix tapisseries ?\\index{tableur}\n\nOn ne demande pas de justifier.\n\n• Calculer la surface moyenne de ces tapisseries.\\index{moyenne}\n\n• Sara affirme: « 40\\% de ces tapisseries ont une surface supérieure à 45 m$^2$ ».\\index{pourcentage}\n\nSara a-t-elle raison ? Justifier.\nend{enumerate}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 20 points}\n\nL'artiste français Jean Lurçat a produit dix tapisseries de surfaces différentes, exposées dans la ville d'Angers.\nLa surface approximative de chacune de ces tapisseries a été saisie dans la feuille de calcul ci-dessous. (source: https://musees.angers.fr)\n\nX|}\n \n & A & B\n \n1&**Nom de la tapisserie** &**Surface (en m$^2$)**\n \n2&La Grande Menace &$39,2$\n \n3&L'homme d'Hiroshima &$12,8$\n \n4&Le Grand charnier &$32,4$\n \n5&La Fin de tout &$10,2$\n \n6&L'Homme en gloire dans la paix&$57,5$\n \n7&L'eau et le feu &$27,2$\n \n8&Champagne &$30,9$\n \n9&La Conquête de l'espace &$45,9$\n \n10&La Poésie &$45,4$\n \n11&Ornamentos sagrados &$45,4$\n \n12&**Total** &\n \nend{tabularx}\nend{center}\n\n• La tapisserie qui a la surface maximale est « L'Homme en gloire dans la paix » ($57,5$ m$^2$).\n\n• \nOn range les 10 surfaces en ordre croissant:\n\nX|}}\n \n$10,2$& $12,8$& $27,2$& $30,9$& $\\blue 32,4$& $\\blue 39,2$& $45,4$& $45,4$& $45,9$& $57,5$\n\n \nend{tabularx}\n\nIl y a 10 valeurs donc la médiane est la moyenne arithmétique des 5e et 6e valeurs donc \n\n$\\frac{32,4+39,2}{2}= \\frac{71,6}{2}=35,8$.\n\n• Pour calculer la surface totale de ces dix tapisseries, la formule à saisir dans la cellule \\texttt{B12} est : \\texttt{= SOMME(B2 : B11)} \n\n• \n$\\frac{10,2+12,8+27,2+30,9+32,4+39,2+45,4+45,4+45,9+57,5}{10} = \\frac{346,9}{10} = 34,69$\n\nLa surface moyenne de ces tapisseries est de $34,69$ m$^2$.\n\n• Sara affirme: « 40\\% de ces tapisseries ont une surface supérieure à 45 m$^2$ ».\n\nIl y a 4 tapisseries sur 10 qui ont une surface supérieure à 45 m$^2$, soit 40 \\%, donc Sara a raison.\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-secours-ex3",
    "title": "Métropole 2022 (Secours) — Exercice 3",
    "year": 2022,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 3,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Secours 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 3 officiel de la session Secours 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-secours-ex3-u1",
        "exerciseId": "dnb-2022-metropole-secours-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "}} \n 20 points}\n\nUn club de sport propose une nouvelle formule annuelle pour ses adhérents :\n\n« Achat d'une carte d'adhésion à 32 € donnant droit à un tarif de 4,50 € par séance ».\n\n• Déterminer le coût à payer pour dix séances dans l'année avec cette formule.\n\n• Noé a un budget annuel de $95$ € pour se rendre dans cette salle de sport.\n\nCombien de séances pourrait-il effectuer ?\n\n• On note $p$ la fonction qui, au nombre $x$ de séances pratiquées, associe le prix à payer pour $x$ séances pratiquées dans l'année.\\index{fonction affine}\n \n\n \n• Donner l'expression de $p(x)$.\n \n• Vérifier que $p(27) = 153,5$.\\index{antécédent}\\index{image}\n \n• Interpréter par une phrase l'égalité précédente.\nend{enumerate}\n\n• On s'intéresse au programme qui permet de donner le prix à payer en fonction du nombre de séances pratiquées dans cette salle de sport.\\index{scratch}\n\n [Figure] \nend{center}\n\nCompléter sur l'ANNEXE les lignes 4 et 5 pour que ce script corresponde au programme souhaité.\nend{enumerate}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_completer",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 20 points}\n\nUn club de sport propose une nouvelle formule annuelle pour ses adhérents :\n\n« Achat d'une carte d'adhésion à 32 € donnant droit à un tarif de 4,50 € par séance ».\n\n• $4,50\\times 10+32= 77$ donc le coût à payer pour dix séances dans l'année est de 77 €.\n\n• Noé a un budget annuel de $95$ € pour se rendre dans cette salle de sport.\n\nLe nombre $n$ de séances que Noé peut effectuer vérifie $4,50n+32=95$ soit $n=\\frac{95-32}{4,50}=14$.\n\nAvec 95 €, Noé pourra effectuer 14 séances.\n\n• On note $p$ la fonction qui, au nombre $x$ de séances pratiquées, associe le prix à payer pour $x$ séances pratiquées dans l'année.\n\n \n\n \n• $p(x) = 4,5x+32$\n \n• $p(27) = 4,5\\times 27+32 = 121,5+32 = 153,5$\n \n• Le coût de 27 séances est de $153,50$ €.\nend{enumerate}\n\n• On s'intéresse au programme qui permet de donner le prix à payer en fonction du nombre de séances pratiquées dans cette salle de sport.\n\nOn complète les lignes 4 et 5 pour que ce script corresponde au programme souhaité.\n\n [Figure] \nend{center}\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-secours-ex4",
    "title": "Métropole 2022 (Secours) — Exercice 4",
    "year": 2022,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 4,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Secours 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 4 officiel de la session Secours 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-secours-ex4-u1",
        "exerciseId": "dnb-2022-metropole-secours-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "}} \n 18 points}\n\nLe Tour de France 2021 est une compétition de cyclisme s'étant déroulée du 26 juin au 18 juillet 2021.\n\nL'étape 5 était un contre-la-montre individuel de $27,2$ km. Le graphique ci-dessous indique le temps effectué par Tadej Pogacar en fonction de la distance parcourue sur son trajet (source : https://www.letour.fr).\n\nOn répondra aux questions suivantes à l'aide de ce graphique reproduit en annexe.\n\nOn laissera les traits de construction éventuels sur le graphique de l'annexe.\n\n\\psset{xunit=0.175cm,yunit=0.175cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n• Quelle distance approximative Tadej POGACAR a-t-il parcouru en 20 minutes ?\\index{lecture graphique}\n\n• En combien de temps environ Tadej POGACAR a-t-il effectué les $27,2$ km du parcours ?\n\n• Le cycliste Bryan Coquard a lui aussi effectué ce contre-la-montre.\n\nLe temps, en minutes, mis par Bryan Coquard pour parcourir la distance $x$, exprimée en km, peut être représenté par la fonction linéaire $f$ d'expression algébrique:\n\n\\[f(x) = 1,4x.\\]\\index{fonction linéaire}\n\n \n\n \n• Représenter la fonction $f$ sur le graphique en annexe.\n \n• Lequel de ces deux coureurs a été classé avant l'autre ?\n end{enumerate} \n\n• Est-il vrai que la vitesse moyenne de Tadej Pogacar sur l'ensemble du parcours est\nsupérieure à $50$ km/h ? Justifier.\\index{moyenne}\nend{enumerate}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 18 points}\n\nLe Tour de France 2021 est une compétition de cyclisme s'étant déroulée du 26 juin au 18 juillet 2021.\nL'étape 5 était un contre-la-montre individuel de $27,2$ km. Le graphique ci-dessous indique le temps effectué par Tadej Pogacar en fonction de la distance parcourue sur son trajet (source : https://www.letour.fr).\n\n\\begin{figure}[t!]\n\\centering\n\\psset{xunit=0.3cm,yunit=0.2cm,arrowsize=3pt 3}\n [Figure] \nend{figure}\n\n• En 20 minutes, Tadej POGACAR a parcouru environ 17 kilomètres.\n\n• Tadej POGACAR a effectué les $27,2$ km du parcours en environ 32 minutes.\n\n• Le cycliste Bryan Coquard a lui aussi effectué ce contre-la-montre.\n\nLe temps, en minutes, mis par Bryan Coquard pour parcourir la distance $x$, exprimée en km, peut être représenté par la fonction linéaire $f$ d'expression algébrique: $f(x) = 1,4x.$\n\n \n\n \n• Pour représenter la fonction $f$, on détermine deux points.\n \n\nX|}}\n \n$x$ & $0$ & $20$\n\n \n$f(x)$ & $0$ & $28$\n\n \nPoint & $(0 ; 0)$ & $(20 ; 28)$\n\n \nend{tabularx}\nend{center}\n\nLa représentation graphique de $f$ est la droite $\\mathcal{D}_f$.\n\n \n• Pogacar a mis 32 min, et Coquard plus de 35 min; donc Pogacar a été classé avant Coquard.\n end{enumerate} \n\n• \nPogacar parcourt 17 kilomètres en 20 minutes, ce qui fait une moyenne, en multipliant par 3, de 51 kilomètres en 60 minutes, soit 51 km/h.\n\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-secours-ex5",
    "title": "Métropole 2022 (Secours) — Exercice 5",
    "year": 2022,
    "center": "Métropole",
    "day": "Secours",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Secours 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Secours 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-secours-ex5-u1",
        "exerciseId": "dnb-2022-metropole-secours-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "}} \n 22 points}\n\nLa tour de la Vade est un monument de Carcassonne.\n\nReprésentation schématique de la tour de la Vade (sans le toit).\nend{minipage}\n\n \n\n\\psset{unit=1cm}\n [Figure] \nend{center}\nend{minipage}\n\n• Afin de déterminer la hauteur de cette tour, Romane et Maël se sont positionnés comme indiqué sur la figure ci-dessous, et ont effectué plusieurs mesures.\n\nL'oeil de Maël est au point M ; le segment [FG] représente Romane.\n\nLa figure n'est pas à l'échelle.\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nLes points M, F et A ainsi que les points M, G et B sont alignés.\n\nRomane et Maël ont mesuré : MG $= 3$ m\n\n\\phantom{Romane et Maël ont mesuré : }FG $= 1,4$ m\n\n\\phantom{Romane et Maël ont mesuré : }GB $= 51$ m\n\n \n\n \n• Montrer que les droites (FG) et (AB) sont parallèles.\\index{Thalès}\n \n• Vérifier que la hauteur AB de la tour est de $25,2$ m.\n end{enumerate} \n\n• La tour de la Vade a une base circulaire de diamètre proche de $14$ m.\n\nMontrer que son volume est d'environ 3880 m$^3$.\\index{volume}\n\n• Romane a acheté une maquette de cette tour à l'échelle $\\frac{1}{20}$.\\index{échelle}\n\nQuel est le volume de cette maquette, réduction de la tour de la Vade ?\\index{volume}\n\n• La tour doit être entretenue ; il faut passer un traitement contre la moisissure sur toute sa\nsurface. Le coût du traitement est de $39$ € par m$^2$.\n\nCombien va coûter le traitement de la tour ?\n\nOn rappelle que :\n\n \nAire latérale d'un cylindre $= 2 \\times \\pi \\times \\text{rayon} \\times \\text{hauteur}$\n\nVolume d'un cylindre $= \\text{aire de la base} \\times \\text{hauteur}$\n \nend{tabular}\nend{enumerate}\n\n**ANNEXE à rendre avec la copie**\nend{center}\n\n**Annexe de l'exercice 3**\n\n [Figure] \n\n**Annexe de l'exercice 4**\n\n\\psset{xunit=0.3cm,yunit=0.3cm,arrowsize=2pt 3}\n [Figure] \nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 22 points}\n\nLa tour de la Vade est un monument de Carcassonne de forme cylindrique.\n\n• Afin de déterminer la hauteur de cette tour, Romane et Maël se sont positionnés comme indiqué sur la figure ci-dessous, et ont effectué plusieurs mesures.\n \nL'\\oe il de Maël est au point M ; le segment [FG] représente Romane.\n\nLa figure n'est pas à l'échelle.\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nLes points M, F et A ainsi que les points M, G et B sont alignés.\n\nRomane et Maël ont mesuré : MG $= 3$ m, FG $= 1,4$ m et GB $= 51$ m.\n\n \n\n \n• Les droites (FG) et (AB) sont toutes deux perpendiculaires à une même droite (MC), donc elles sont parallèles.\n \n• \n$\\text{MB} = \\text{MG} + \\text{GB} = 3+51=54$\n \nOn applique le théorème de Thalès dans les triangles MGF et MBA:\n\n$\\frac{\\text{MG}}{\\text{MB}} = \\frac{\\text{FG}}{\\text{AB}}$ donc\n$\\frac{3}{54} = \\frac{1,4}{\\text{AB}}$ et donc\n$\\text{AB} = \\frac{54\\times 1,4}{3}= 25,2$\n\nLa hauteur AB de la tour est donc de $25,2$ m.\n \n \n end{enumerate} \n\n• La tour de la Vade a une base circulaire de diamètre proche de $14$ m donc son rayon est d'environ $R= 7$ m.\n\nVolume d'un cylindre $= \\text{aire de la base} \\times \\text{hauteur}$ donc\n$V=\\pi\\times R^2\\times \\text{AB} = \\pi\\times 7^2\\times 25,2 \\approx 3879,24$\n\nDonc son volume est d'environ 3880 m$^3$.\n\n• Romane a acheté une maquette de cette tour à l'échelle $\\frac{1}{20}$.\n\nChaque longueur est divisée par 20, donc le volume est divisé par $20\\times 20\\times 20=8000$.\n\n$\\frac{3880}{8000}=0,485$\n\nLe volume de cette maquette, réduction de la tour de la Vade, est donc de $0,485$ m$^3$.\n\n• La tour doit être entretenue ; il faut passer un traitement contre la moisissure sur toute sa surface. Le coût du traitement est de $39$ € par m$^2$.\n\nLa surface latérale est un rectangle de longueur $2\\pi R = 2\\times \\pi \\times 7 \\approx 44$ et de largeur $25,2$; son aire est de $44\\times 25,2$ soit environ 1109 m$^2$.\n\n$39\\times 1109= 43251$ donc le traitement de la tour va coûter 43251 €.\n\n**emph{Remarque du correcteur}**\n\nLe sujet ne précise pas si la tour est fermée en haut; si c'est le cas, il faut prendre en compte le disque supérieur.\n\n• Aire du toit\n\nLe toit est un disque de rayon $R=7$ m donc son aire vaut $\\pi R^2$ soit environ 154 m$^2$.\n\n• Surface latérale\n\nLa surface latérale est un rectangle de longueur $2\\pi R = 2\\times \\pi \\times 7 \\approx 44$ et de largeur $25,2$; son aire est de $44\\times 25,2$ soit environ 1109 m$^2$.\n\n• Aire totale\n\n$154+1109=1263$ donc l'aire totale à traiter est de 1263 m$^2$.\n\nend{list}\n\n$39\\times 1263= 49257$ donc le traitement de la tour va coûter 49257"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-polynesie-septembre-ex5",
    "title": "Polynésie 2022 (Septembre) — Exercice 5",
    "year": 2022,
    "center": "Polynésie",
    "day": "Septembre",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Polynésie, Septembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Septembre 2022 (Polynésie).",
    "units": [
      {
        "id": "dnb-2022-polynesie-septembre-ex5-u1",
        "exerciseId": "dnb-2022-polynesie-septembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "}} \n 19 points}\n\nUne urne contient 20 boules rouges, 10 boules vertes, 5 boules bleues et 1 boule noire.\n\nUn jeu consiste à tirer une boule au hasard dans l'urne.\n\nLorsqu'un joueur tire une boule noire, il gagne 10 points.\n\nLorsqu'il tire une boule bleue, il gagne 5 points.\n\nLorsqu'il tire une boule verte, il gagne 2 points.\n\nLorsqu'il tire une boule rouge, il gagne 1 point.\n\n• Un joueur tire au hasard une boule dans l'urne.\n \n\n \n• Quelle est la probabilité qu'il gagne $10$ points?\n \n• Quelle est la probabilité qu'il gagne plus de $3$ points?\n \n• A-t-il plus de chance de gagner $2$ points ou de gagner $5$ points ?\n end{enumerate} \n\n• \n\n \nLe tableau ci-contre récapitule les scores obtenus par 15 joueurs:\n \n\n \n• Quelle est la moyenne des scores obtenus par ces joueurs ?\n \n• Quelle est la médiane des scores ?\n \n• Déterminer la fréquence du score « 10 points ».\n end{enumerate}\nend{minipage} \n\nX|}} \n**JOUEUR**&**SCORE**\n \nJOUEUR A&2 points\n \nJOUEUR B& 1 point\n \nJOUEUR C&1 point\n \nJOUEUR D&5 points \n \nJOUEUR E&10 points\n \nJOUEUR F&2 points\n \nJOUEUR G&2 points\n \nJOUEUR H&5 points\n \nJOUEUR I&1 point\n \nJOUEUR J&2 points\n \nJOUEUR K&5 points\n \nJOUEUR L&10 points\n \nJOUEUR M&1 point\n \nJOUEUR N&1 point\n \nJOUEUR O&2 points\n \nend{tabularx}\nend{minipage}\n\n• Mille joueurs ont participé au jeu. Peut-on estimer le nombre de joueurs ayant obtenu le score de $10$ points ?\n\nLa réponse, affirmative ou négative, devra être argumentée.\nend{enumerate}\n\n**\\large ANNEXE à compléter et à rendre avec la copie **\nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_pythagore_direct",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 19 points}\n\nUne urne contient 20 boules rouges, 10 boules vertes, 5 boules bleues et 1 boule noire.\n\nUn jeu consiste à tirer une boule au hasard dans l'urne.\n\nLorsqu'un joueur tire une boule noire, il gagne 10 points.\n\nLorsqu'il tire une boule bleue, il gagne 5 points.\n\nLorsqu'il tire une boule verte, il gagne 2 points.\n\nLorsqu'il tire une boule rouge, il gagne 1 point.\n\n• Un joueur tire au hasard une boule dans l'urne.\n \n\n \n• \nIl gagne 10 points s'il tire une boule noire ; il y a 1 boule noire sur un total de $20 + 10 + + 5 + 1 = 36$ : la probabilité est égale à $\\frac{1}{36}$.\n \n• \n Il gagnera plus de 3 points s'il tire une boule noire (1 seule) ou une boule bleue (5 boules bleues) : la probabilité est égale à $\\frac{6}{36} = \\frac{6 \\times 1}{6 \\times 6} = \\frac16$.\n \n• \nIl y a plus de boules vertes que de boules bleues : Il a plus de chance de gagner $2$ points que de gagner $5$ points.\n end{enumerate} \n\n• \n\n \n\n \n• \nLa moyenne des scores est : $\\frac{2 + 1 + 1 + \\ldots + 2}{15} = \\frac{50}{15} = \\frac{5 \\times 10}{5 \\times 3} = \\frac{10}{3} = 3,333$ (points).\n \n• \nLes scores sont dans l'ordre croissant :\n \n1 1 1 1 1 2 2 2 2 2 \\ldots : la médiane est entre la 7e et la 8e valeur soit 2.\n \n• \nLa fréquence du score 10 est $\\frac{2}{15}$.\n end{enumerate}\n\n• Mille joueurs ont participé au jeu. Peut-on estimer le nombre de joueurs ayant obtenu le score de $10$ points ?\n\nLa réponse, affirmative ou négative, devra être argumentée.\n\nOn a vu à la question **1. a.** que la probabilité du score 10 points est égale à $\\frac{1}{36}$.\n\nDonc pour 1000 joueurs il y aura à peu près :\n\n$1000 \\times \\frac{1}{36} = \\frac{1000}{36} = \\frac{250}{9} \\approx 27,7$\n\nEnviron 28 joueurs auront un score de 10 points.\nend{enumerate}\n\n**\\large ANNEXE à compléter et à rendre avec la copie **\nend{center}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-centres-etrangers-juin-ex2",
    "title": "Centres étrangers 2022 (Juin) — Exercice 2",
    "year": 2022,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 2,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 2 officiel de la session Juin 2022 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2022-centres-etrangers-juin-ex2-u1",
        "exerciseId": "dnb-2022-centres-etrangers-juin-ex2",
        "orderIndex": 0,
        "label": "Exercice 2 complet",
        "prompt": "20 points}\n\nParis-Nice est une course cycliste qui se déroule chaque année et qui mène les coureurs de la région parisienne à la région niçoise. L'édition 2021 s'est déroulée en 7 étapes décrites ci-dessous:\n\nX|c|} \n**Étape** &**Date**&**Profil**&**Parcours**&**Distance**\n\n \n1&Dimanche 7 mars&Accidenté&\\footnotesize Saint-Cyr-l'École$\\to$Saint-Cyr-l'École&166 km\n \n2&Lundi 8 mars&Plat&Oinville-sur-Montcient$\\to$Amilly&188 km\n \n3&Mercredi 10 mars&Accidenté& Chalon-sur-Saône$\\to$Chiroubles&187,5 km\n \n4&Jeudi 11 mars &Plat&Vienne$\\to$Bollène&200 km\n \n5&Vendredi 12 mars&Accidenté&Brignoles$\\to$Biot&202,5 km\n \n6&Samedi 13 mars&Montagneux&Le Broc$\\to$Valdeblore La Colmiane&119,5 km\n \n7&Dimanche 14 mars&Accidenté& Le Plan-du-Var$\\to$Levens&93 km\n \nend{tabularx}\nend{center}\n\n• On étudie la série des distances parcourues par étape.\n \n\n \n• Calculer la distance moyenne parcourue par étape, arrondie au dixième de km. \n \n• Calculer la médiane des distances parcourues par étape.\n \n• Calculer l'étendue de la série formée par les distances parcourues par étape.\n end{enumerate} \n\n• Un journaliste affirme: « Environ 57 \\% du nombre total d'étapes de cette édition se sont déroulées sur un parcours accidenté. » \n\nA-t-il raison ? Expliquer votre réponse.\n\n• L'Allemand Maximilian SCHACHMANN a remporté la course en 28 h 50 min.\n\nLe dernier au classement général a effectué l'ensemble du parcours en 30 h 12 min.\n\nCombien de retard le dernier au classement a-t-il accumulé par rapport au vainqueur ?\n\n• L'Irlandais Sam BENNETI a remporté la première étape en 3 h 51 min. \n\nDéterminer sa vitesse moyenne en km/h, arrondie à l'unité, lors de cette étape.\nend{enumerate}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "20 points}\n\nParis-Nice est une course cycliste qui se déroule chaque année et qui mène les coureurs de la région parisienne à la région niçoise. L'édition 2021 s'est déroulée en 7 étapes décrites ci-dessous:\n\nX|c|} \n**Étape** &**Date**&**Profil**&**Parcours**&**Distance**\n\n \n1&Dimanche 7 mars&Accidenté&\\footnotesize Saint-Cyr-l'École$\\to$Saint-Cyr-l'École&166 km\n \n2&Lundi 8 mars&Plat&Oinville-sur-Montcient$\\to$Amilly&188 km\n \n3&Mercredi 10 mars&Accidenté& Chalon-sur-Saône$\\to$Chiroubles&187,5 km\n \n4&Jeudi 11 mars &Plat&Vienne$\\to$Bollène&200 km\n \n5&Vendredi 12 mars&Accidenté&Brignoles$\\to$Biot&202,5 km\n \n6&Samedi 13 mars&Montagneux&Le Broc$\\to$Valdeblore La Colmiane&119,5 km\n \n7&Dimanche 14 mars&Accidenté& Le Plan-du-Var$\\to$Levens&93 km\n \nend{tabularx}\nend{center}\n\n• On étudie la série des distances parcourues par étape.\n \n\n \n• La distance moyenne parcourue par étape est en km:\n \n$\\frac{166+188+187,5+200+202,5+119,5+93}{7}=\\frac{1156,5}{7} \\approx 165,2$.\n \n \n• Pour calculer la médiane des distances parcourues par étape, on commence par ranger les distances en ordre croissant:\n \n93 -- $119,5$ -- 166 -- $187,5$ -- 188 -- 200 -- $202,5$\n\nIl y a un nombre impair de distances donc la médiane est la distance située « au milieu » donc la 4e, c'est-à-dire $187,5$ km.\n \n \n• L'étendue de la série formée par les distances parcourues par étape est égale à $202,5-93$ soit $109,5$ km.\n end{enumerate} \n \n\n• Un journaliste affirme: « Environ 57 \\% du nombre total d'étapes de cette édition se sont déroulées sur un parcours accidenté. » \n\nIl y a en tout 4 étapes sur 7 en profil accidenté soit un pourcentage de \n\n$\\frac{4}{7} \\times 100 \\approx 0,571 \\times 100$, soit environ $57 \\%$ : le journaliste a raison.\n\n• L'allemand Maximilian SCHACHMANN a remporté la course en 28 h 50 min.\n\nLe dernier au classement général a effectué l'ensemble du parcours en 30 h 12 min.\n\nDe 28 h 50 min à 29 h, il y a 10 min, et de 29 h à 30 h 12 min, il y a 1 h 12 min; donc de 28 h 50 min à 30 h 12 min, il y a 1 h 22 min.\n\nLe dernier au classement a donc accumulé 1 heure et 22 minutes de retard par rapport au vainqueur.\n\n• L'Irlandais Sam BENNETI a remporté la première étape en 3 h 51 min, soit $3\\times 60+51=231$ min.\nSa vitesse moyenne en km/h répond à la question: il a parcouru 166 kilomètres en 231 minutes, combien de kilomètres a-t-il parcourus en 60 minutes?\n\n$\\frac{166}{231}\\times 60 \\approx 43$ donc la vitesse moyenne du vainqueur est de 43 km/h.\n\nend{enumerate}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-centres-etrangers-juin-ex5",
    "title": "Centres étrangers 2022 (Juin) — Exercice 5",
    "year": 2022,
    "center": "Centres étrangers",
    "day": "Juin",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Centres étrangers, Juin 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Juin 2022 (Centres étrangers).",
    "units": [
      {
        "id": "dnb-2022-centres-etrangers-juin-ex5-u1",
        "exerciseId": "dnb-2022-centres-etrangers-juin-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "25 points}\n\nPour fêter les 25 ans de sa boutique, un chocolatier souhaite offrir aux premiers clients de la journée une boîte contenant des truffes au chocolat.\n\n• Il a confectionné $300$ truffes: $125$ truffes parfumées au café et $175$ truffes enrobées de noix de coco. Il souhaite fabriquer ces boîtes de sorte que:\n\n\\setlength\\parindent{1cm}\n\n• [$\\bullet $] Le nombre de truffes parfumées au café soit le même dans chaque boîte;\n\n• [$\\bullet $] Le nombre de truffes enrobées de noix de coco soit le même dans chaque boîte;\n\n• [$\\bullet $] Toutes les truffes soient utilisées.\nend{itemize}\n\\setlength\\parindent{0cm}\n\n \n\n \n• Décomposer $125$ et $175$ en produit de facteurs premiers.\n \n• En déduire la liste des diviseurs communs à $125$ et $175$.\n \n• Quel nombre maximal de boîtes pourra-t-il réaliser ?\n \n• Dans ce cas, combien y aura-t-il de truffes de chaque sorte dans chaque boîte?\n end{enumerate} \n\n• Le chocolatier souhaite fabriquer des boîtes contenant $12$ truffes. Pour cela, il a le choix entre deux types de boites qui peuvent contenir les $12$ truffes, et dont les caractéristiques sont données ci-dessous:\n\nX|}} \n**Type A**&**Type B**\n\n\\psset{unit=1cm}\n [Figure] &\n\\psset{unit=1cm}\n [Figure] \n \nPyramide à base carrée&Pavé droit\n\nde côté 4,8 cm&de longueur 5 cm,\n\net de hauteur 5 cm& de largeur 3,5 cm\n\n&et de hauteur 3,5 cm\n \nend{tabularx}\nend{center}\n\nDans cette question, chacune des $12$ truffes est assimilée à une boule de diamètre $1,5$ cm.\n\nÀ l'intérieur d'une boîte, pour que les truffes ne s'abîment pas pendant le transport, le volume occupé par les truffes doit être supérieur au volume non occupé par les truffes.\n\nQuel(s) type(s) de boîte le chocolatier doit-il choisir pour que cette condition soit respectée?\nend{enumerate}\n\n\\renewcommand\\arraystretch{2}\n\n \n**Rappels :**\n\nLe volume d'une boule de rayon $r$ est: $\\frac43 \\times \\pi \\times r^3$\n \nLe volume d'une pyramide est : $\\frac{\\text{aire de la base} \\times \\text{hauteur}}{3}$\n\nLe volume d'un pavé droit est : longueur $\\times$ largeur $\\times$ hauteur\n \nend{tabularx}\nend{center}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_aires_volumes_agrandissement",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "25 points}\n\nPour fêter les 25 ans de sa boutique, un chocolatier souhaite offrir aux premiers clients de la journée une boîte contenant des truffes au chocolat.\n\n• Il a confectionné $300$ truffes: $125$ truffes parfumées au café et $175$ truffes enrobées de noix de coco. Il souhaite fabriquer ces boîtes de sorte que:\n\n\\setlength\\parindent{1cm}\n\n• [$\\bullet $] Le nombre de truffes parfumées au café soit le même dans chaque boîte;\n\n• [$\\bullet $] Le nombre de truffes enrobées de noix de coco soit le même dans chaque boîte;\n\n• [$\\bullet $] Toutes les truffes soient utilisées.\nend{itemize}\n\\setlength\\parindent{0cm}\n\n \n\n \n• $125=5\\times 5\\times 5 = 5^3$ et $175=5\\times 5\\times 7 = 5^2\\times 7$\n \n \n• \nOn cherche le plus grand diviseur commun à 125 et 175.\n\n X|}}\n \n125 & 5 & 5 & 5 & \n\n \n175 & & 5 & 5 & 7 \n\n \nDiv. commun & & 5 & 5 & \n\n \nend{tabularx} \nend{center} \n \nDonc le plus grand diviseur commun à 125 et 175 est $5\\times 5=25$, donc les diviseurs communs de 125 et 175 sont ceux de 25, c'est-à-dire: 1, 5 et 25.\n \n \n• \nLe chocolatier pourra donc réaliser un maximum de 25 boîtes.\n \n \n• $\\frac{125}{25}=5$ donc il y aura 5 truffes parfumées au café dans chacune des 25 boîtes.\n \n$\\frac{175}{25}=7$ donc il y aura 7 truffes enrobées de noix de coco dans chacune des 25 boîtes.\n \n\n end{enumerate} \n\n• Le chocolatier souhaite fabriquer des boîtes contenant $12$ truffes. Pour cela, il a le choix entre deux types de boites qui peuvent contenir les $12$ truffes, et dont les caractéristiques sont données ci-dessous.\n\n\\begin{figure}[!t]\n\\centering\n\nX|}} \n**Type A**&**Type B**\n\n\\psset{unit=1cm}\n [Figure] &\n\\psset{unit=1cm}\n [Figure] \n \nPyramide à base carrée&Pavé droit\n\nde côté 4,8 cm&de longueur 5 cm,\n\net de hauteur 5 cm& de largeur 3,5 cm\n\n&et de hauteur 3,5 cm\n \nend{tabularx}\nend{figure}\n\nChacune des $12$ truffes est assimilée à une boule de diamètre $1,5$ cm.\n\nÀ l'intérieur d'une boîte, pour que les truffes ne s'abîment pas pendant le transport, le volume occupé par les truffes doit être supérieur au volume non occupé par les truffes.\n\n• **Les truffes**\n\nLa truffe est assimilée à une boule de diamètre $1,5$ cm, donc de rayon $0,75$ cm; son volume est donc, en cm$^3$:\n$\\frac{4}{3}\\times \\pi\\times 0,75^3$.\n\nLe volume occupé par 12 truffes est donc de $12\\times \\frac{4}{3}\\times \\pi\\times 0,75^3=6,75\\pi$ soit environ $21,2$ cm$^3$.\n\n• **La pyramide**\n\nLa pyramide a une base carrée de côté $4,8$ cm; l'aire de sa base est donc, en cm$^2$:\n$4,8\\times 4,8 = 23,04$.\n\nSon volume est, en cm$^3$:\n$\\frac{\\text{aire de la base} \\times \\text{hauteur}}{3}\n= \\frac{23,04\\times 5}{3}=38,4$.\n\nLe volume de la pyramide est de $38,4$ cm$^3$"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-septembre-ex3",
    "title": "Métropole 2022 (Septembre) — Exercice 3",
    "year": 2022,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 3,
    "theme": "algo",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Septembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 3 officiel de la session Septembre 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-septembre-ex3-u1",
        "exerciseId": "dnb-2022-metropole-septembre-ex3",
        "orderIndex": 0,
        "label": "Exercice 3 complet",
        "prompt": "}} \n 20 points}\n\nLa figure ci-dessous est un pavage constitué de cerfs-volants.\n\nLes triangles SLP et PLA ainsi formés sont des triangles équilatéraux.\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\n**PARTIE A :**\n\n• Déterminer la mesure de l'angle $\\widehat{\\text{PSL}}$.\n\n• Quelle est l'image du cerf-volant 2 par la symétrie d'axe (PL)? On ne demande pas de\njustification.\n\n• Déterminer par quelle transformation du plan le cerf-volant 1 devient le cerf-volant 6 ? \n\nOn ne demande pas de justification.\nend{enumerate}\n\n**PARTIE B :**\n\nDans cette partie, on se propose de construire le cerf-volant ci-dessous.\n\nEssya, Nicolas et Tiago souhaitent construire cette figure à l'aide d'un logiciel de programmation.\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nIls écrivent tous un programme « Cerf-volant » différent.\n\nX|}} \nProgramme de Essya&Programme de Nicolas&Programme de Tyago\n \n [Figure] & [Figure] & [Figure] \n \nend{tabularx}\nend{center}\n\n• Tracer le programme « Cerf-Volant » de Nicolas, en prenant $1$ cm pour $100$ pas.\n\n• Un élève a écrit le script correct. Donner le nom de cet élève en justifiant la réponse.\nend{enumerate}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "algo_scratch_boucles",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 20 points}\n\n**PARTIE A :**\n\n• \nTous les angles d'un triangle équilatéral ont pour mesure $\\frac{180}{3} = 60^\\circ$ C.\n\n• \n\nL'image du cerf-volant 2 par la symétrie d'axe (PL) est le cerf-volant 5.\n\n• \n\nLe cerf-volant 1 devient le cerf-volant 6 par la symétrie de centre J.\nend{enumerate}\n\n**PARTIE B :**\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\nX|}} \nProgramme de Essya&Programme de Nicolas&Programme de Tyago\n \n [Figure] & [Figure] & [Figure] \n \nend{tabularx}\nend{center}\n\n• Le programme de Nicolas permet de dessiner un triangle équilatéral de côté 300 pas.\n\n• Le programme de Tyago ne convient pas car après avoir dessiné un petit côté et tourner de $60^\\circ$ on avance de 300 pas au lieu de 173 pas à nouveau.\n\nSi on part du petit côté supérieur il faut ensuite tourner à gauche de $90^\\circ$ et non de $60^\\circ$.\n\nCe n'est pas le programme de Nicolas : il ne reste plus que le programme d'Essya.\n\n\\psset{unit=1cm}\n [Figure] \nend{center}\n\n• \nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-septembre-ex4",
    "title": "Métropole 2022 (Septembre) — Exercice 4",
    "year": 2022,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 4,
    "theme": "donnees_fonctions",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Septembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 4 officiel de la session Septembre 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-septembre-ex4-u1",
        "exerciseId": "dnb-2022-metropole-septembre-ex4",
        "orderIndex": 0,
        "label": "Exercice 4 complet",
        "prompt": "}} \n 20 points}\n\nVoici le nombre de passages de véhicules au péage du pont de l'île de Ré au cours de l'année 2020, reporté dans une feuille de calcul :\n\nX|}} \n &A &B\n \n1 &Mois &Nombre de passages\n \n2 &Janvier&210320\n \n3 &Février&218464\n \n4 &Mars &138395\n \n5 &Avril &62930\n \n6 &Mai &179699\n \n7 &Juin &295333\n \n8 &Juillet&389250\n \n9 &Août &376551\n \n10 &Septembre&313552\n \n11 &Octobre &267864\n \n12 &Novembre&142152\n \n13 &Décembre&206662\n \n14 &Total&2801172\n \nend{tabularx}\nend{center}\n\n• Quelle formule a-t-on saisi dans la cellule B14 pour obtenir le nombre total de passages en 2020?\n\n• Calculer le nombre moyen de passages par mois.\n\n• Donner l'étendue de la série.\n\n• Afin d'étudier les effets du confinement de 2020, on souhaite comparer le nombre de\npassages de véhicules sur le pont de l'île de Ré du mois de mai 2020 avec celui du mois de mai 2021.\n\nEn mai 2021, 305214 véhicules ont passé le péage du pont.\n\nCalculer le pourcentage d'augmentation du nombre de passages de véhicules entre mai 2020 et mai 2021. Arrondir à l'unité.\n\n• Sachant que le pont a une longueur de 3000 mètres, quelle est la vitesse moyenne, exprimée en km/h, d'un cycliste qui le traverse en $10$ minutes ?\nend{enumerate}\n\n**{\\larg**",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "donnees_statistiques",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 20 points}\n\nVoici le nombre de passages de véhicules au péage du pont de l'île de Ré au cours de l'année 2020, reporté dans une feuille de calcul :\n\nX|}c|} \n &A &B\n \n1 &Mois &Nombre de passages\n \n2 &Janvier&210320\n \n3 &Février&218464\n \n4 &Mars &138395\n \n5 &Avril &62930\n \n6 &Mai &179699\n \n7 &Juin &295333\n \n8 &Juillet&389250\n \n9 &Août &376551\n \n10 &Septembre&313552\n \n11 &Octobre &267864\n \n12 &Novembre&142152\n \n13 &Décembre&206662\n \n14 &Total &2801172\n \nend{tabularx}\nend{center}\n\n• \nOn saisit en B14 =somme(B2:B13).\n\n• \nIl y a eu en moyenne $\\frac{2801172}{12} = 233431$ passages par mois en 2020.\n\n• \nL'étendue de la série est $389250 - 62930 = 326320$.\n\n• \n\nL'augmentation du nombre de passages de véhicules entre mai 2020 et mai 2021 est en pourcentage :\n\n$\\frac{305214 - 179699}{179699} \\times 100 = \\frac{125515}{179699} \\times 100 \\approx 69,8$, soit 70 \\% à 1 \\% près.\n\n• \nLe cycliste parcourt 3000 m en 10 min soit $6 \\times 3000 = 18000$ m ou 18 km en $6 \\times 10 = 60$ soit une heure : sa vitesse moyenne est donc égale à 18 km/h.\nend{enumerate}\n\n**{\\larg**"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  },
  {
    "id": "dnb-2022-metropole-septembre-ex5",
    "title": "Métropole 2022 (Septembre) — Exercice 5",
    "year": 2022,
    "center": "Métropole",
    "day": "Septembre",
    "exerciseNumber": 5,
    "theme": "geometrie",
    "totalPoints": 20,
    "recommendedMinutes": 18,
    "genericSourceLabel": "Source : APMEP — DNB Série générale (Métropole, Septembre 2022)",
    "genericUrl": "https://www.apmep.fr/Brevet-2022",
    "context": "Exercice 5 officiel de la session Septembre 2022 (Métropole).",
    "units": [
      {
        "id": "dnb-2022-metropole-septembre-ex5-u1",
        "exerciseId": "dnb-2022-metropole-septembre-ex5",
        "orderIndex": 0,
        "label": "Exercice 5 complet",
        "prompt": "}} \n 20 points}\n\nLya passe la journée dans un parc aquatique. \n\nElle y trouve une cabane dans un chêne d'où part une tyrolienne qui mène au-dessus d'une piscine.\n\nLe câble de la tyrolienne relie la cabane et le pied du peuplier situé juste derrière la piscine.\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n**Document 2 :** La réglementation exige que l'angle formé par le câble de la tyrolienne et l'horizontale ait une mesure inférieure à $30^\\circ$.\n\n**Document 3 :** La piscine a la forme d'un parallélépipède rectangle de longueur\n$6$ m, largeur $6$ m et profondeur $1,60$ m.\n\n**Document 4 :** Lorsque Lya est suspendue à la tyrolienne, corps et bras tendus, elle mesure exactement $1,50$ m.\n\n• Vérifier par un calcul que BC $= 20$ m.\n\n• Le positionnement de la tyrolienne est-il conforme à la réglementation en vigueur ?\n\n• Déterminer la longueur AC, en mètres, de câble nécessaire. Arrondir à l'unité.\n\n• Lya est suspendue à la tyrolienne verticalement. À quelle distance DC du peuplier,\nen mètres, les pieds de Lya toucheront-ils l'eau de la piscine ? Arrondir au centième.\n\n• Calculer le volume de la piscine, en m$^3$ ?\n\nemph{Rappel: Le volume d'un parallélépipède rectangle est } $V = \\text{Longueur} \\times \\text{largeur} \\times \\text{hauteur}$.\nend{enumerate}\n\n\\begin{landscape}\n\\psset{xunit=0.0325cm,yunit=0.05cm}\n\n [Figure] \nend{center}\nend{landscape}",
        "admittedPrerequisites": "Données et notations de l'énoncé officiel APMEP.",
        "primaryArchetypeId": "geom_thales_reciproque",
        "maxPoints": 20,
        "hints": [
          "Identifie d'abord les données clés et la méthode de l'archétype associé.",
          "Rédige chaque étape en citant précisément les théorèmes ou formules utilisés."
        ],
        "officialSolution": "}} \n 20 points}\n\n\\psset{unit=1cm,arrowsize=2pt 3}\n [Figure] \nend{center}\n\n**Document 2 :** La réglementation exige que l'angle formé par le câble de la tyrolienne et l'horizontale ait une mesure inférieure à $30^\\circ$.\n\n**Document 3 :** La piscine a la forme d'un parallélépipède rectangle de longueur\n$6$ m, largeur $6$ m et profondeur $1,60$ m.\n\n**Document 4 :** Lorsque Lya est suspendue à la tyrolienne, corps et bras tendus, elle mesure exactement $1,50$ m.\n\n• \nLa piscine a une longueur de 6 m, donc BC $= 12,20 + 6 + 1,80 = 20$ (m).\n\n• \nLe triangle ABC est rectangle en B, donc $\\tan \\widehat{\\text{BCA}} = \\frac{\\text{AB}}{\\text{BC}} = \\frac{5,5}{20} = 0,275$.\n\nLa calculatrice donne $\\widehat{\\text{BCA}} \\approx 15,37^\\circ$. C'est une mesure inférieure à $30^\\circ$ : la tyrolienne est réglementaire.\n\n• \nDans le triane ABC rectangle en B, le théorème de Pythagore s'écrit :\n\n$\\text{AB}^2 + \\text{BC}^2 = \\text{AC}^2 = 2,5^2 + 20^2 = 30,25 + 400 = 430,25$.\n\nDonc AC $= \\sqrt{430,25} \\approx 20,7$ soit 21 m à l'unité près.\n\n• \n\nLes droites (AB) et (ED) sont toutes deux perpendiculaires à la droite (BC) : elles sont donc parallèles ; le théorème de Thalès donne en particulier :\n\n$\\frac{\\text{ED}}{\\text{AB}} = \\frac{\\text{DC}}{\\text{BC}}$ soit $\\frac{1,5}{5,5} = \\frac{\\text{DC}}{20}$; d'où en multipliant par 20 chaque membre :\n\n$\\text{DC} = \\frac{15}{55} \\times 20 = \\frac{3}{11} \\times 20 = \\frac{60}{11} \\approx 5,454$, soit 5,45 (m) au centième près. \n\n• \n\n$V_{\\text{piscine}} = 6 \\times 6 \\times 1,6 = 36 \\times 1,6 = 57,6 \\left(\\text{m}^3\\right)$.\nend{enumerate}\n\n\\begin{landscape}\n\\psset{xunit=0.0325cm,yunit=0.05cm,arrowsize=2pt 3}\n\n [Figure] \nend{center}\nend{landscape}"
      }
    ],
    "createdAt": "2026-12-31T21:50:00.000Z",
    "updatedAt": "2026-12-31T21:50:00.000Z"
  }
];

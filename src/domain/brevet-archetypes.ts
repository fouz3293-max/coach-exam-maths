import type { Archetype } from './types';

export const BREVET_ARCHETYPES: readonly Archetype[] = [
  // ===================== 1. NOMBRES & CALCULS (7) =====================
  {
    id: 'nombres_arithmetique_pgcd',
    theme: 'nombres',
    title: 'Arithmétique : Facteurs premiers & diviseurs communs (partage maximal)',
    shortTitle: 'Facteurs premiers & diviseurs',
    typicalPoints: 4,
    description:
      'Décomposer un entier en produit de facteurs premiers, tester la divisibilité et trouver le plus grand diviseur commun pour un partage maximal équitable.',
    scaffoldTemplate:
      "1) Décomposition en facteurs premiers : ... = ...\n2) Le nombre maximal de lots est le plus grand diviseur commun à ... et ..., soit ...\n3) Composition de chaque lot : ... ÷ ... = ... et ... ÷ ... = ...",
    criteria: [
      { id: 'c1', label: 'Décomposition en produit de facteurs premiers exacte', weight: 30, blocking: true },
      { id: 'c2', label: 'Identification du plus grand diviseur commun', weight: 35, blocking: true },
      { id: 'c3', label: 'Calcul exact de la composition de chaque lot', weight: 25, blocking: false },
      { id: 'c4', label: 'Phrase de conclusion contextualisée', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'ARITH_NON_PRIME', label: 'Facteur non premier dans la décomposition', reminder: 'Tous les facteurs doivent être des nombres premiers (2, 3, 5, 7, 11, 13...) : remplace 4 par 2² ou 9 par 3².' },
      { code: 'ARITH_WRONG_PGCD', label: 'Plus grand diviseur commun inexact', reminder: 'Pour trouver le plus grand diviseur commun, prends les facteurs premiers COMMUNS avec le PLUS PETIT exposant.' },
      { code: 'ARITH_NO_COMPOSITION', label: 'Composition du lot oubliée', reminder: 'N’oublie pas de diviser chaque quantité initiale par le nombre de lots pour donner le contenu d’un lot.' },
    ],
  },
  {
    id: 'nombres_fractions_relatifs',
    theme: 'nombres',
    title: 'Fractions, nombres relatifs et priorités opératoires',
    shortTitle: 'Fractions & relatifs',
    typicalPoints: 3,
    description:
      'Enchaîner des calculs avec des nombres relatifs et des fractions (mise au même dénominateur, multiplication, division par l’inverse, simplification).',
    scaffoldTemplate:
      "On respecte les priorités opératoires (parenthèses, puis multiplications/divisions, puis additions/soustractions) :\nA = ...\nA = ... (forme irréductible)",
    criteria: [
      { id: 'c1', label: 'Respect des priorités opératoires', weight: 30, blocking: true },
      { id: 'c2', label: 'Gestion exacte des signes (relatifs)', weight: 25, blocking: true },
      { id: 'c3', label: 'Mise au même dénominateur / division par l’inverse exacte', weight: 30, blocking: true },
      { id: 'c4', label: 'Résultat simplifié sous forme irréductible', weight: 15, blocking: false },
    ],
    errorCodes: [
      { code: 'FRAC_ADD_DENOM', label: 'Addition des dénominateurs entre eux', reminder: 'Pour additionner deux fractions, on les met au même dénominateur et on n’additionne QUE les numérateurs.' },
      { code: 'FRAC_PRIORITY', label: 'Erreur de priorité opératoire', reminder: 'La multiplication et la division sont toujours prioritaires sur l’addition et la soustraction.' },
      { code: 'REL_SIGN', label: 'Erreur de règle des signes', reminder: 'Le produit/quotient de deux nombres de même signe est positif, de signes contraires est négatif.' },
    ],
  },
  {
    id: 'nombres_puissances_sci',
    theme: 'nombres',
    title: 'Puissances de 10, notation scientifique & préfixes',
    shortTitle: 'Puissances & notation sci.',
    typicalPoints: 3,
    description:
      'Calculer avec des puissances, convertir en notation scientifique a × 10^n (1 ≤ a < 10) et manipuler les préfixes (kilo, méga, giga, milli, micro).',
    scaffoldTemplate:
      "En notation scientifique : N = a × 10^n avec 1 ≤ a < 10.\nIci : ... = ... × 10^{...}",
    criteria: [
      { id: 'c1', label: 'Règles de calcul sur les puissances appliquées correctement', weight: 35, blocking: true },
      { id: 'c2', label: 'Mantisse a vérifiant 1 ≤ a < 10', weight: 40, blocking: true },
      { id: 'c3', label: 'Exposant n exact (signe + ou - vérifié)', weight: 25, blocking: true },
    ],
    errorCodes: [
      { code: 'SCI_MANTISSE', label: 'Mantisse non comprise entre 1 et 10 exclu', reminder: 'En notation scientifique, le nombre devant 10^n doit avoir un seul chiffre non nul avant la virgule.' },
      { code: 'SCI_SIGN_EXP', label: 'Erreur de signe sur l’exposant de 10', reminder: 'Un petit nombre (0,0045) a un exposant NÉGATIF ; un grand nombre (4500) a un exposant POSITIF.' },
      { code: 'POW_NEG_SIGN', label: 'Confusion (-a)² et -a²', reminder: '(-3)² = (-3)×(-3) = 9 alors que -3² = -(3×3) = -9.' },
    ],
  },
  {
    id: 'nombres_prog_calcul',
    theme: 'nombres',
    title: 'Programme de calcul → expression littérale & preuve',
    shortTitle: 'Programme de calcul',
    typicalPoints: 5,
    description:
      'Tester un programme de calcul sur des exemples, traduire le programme par une expression algébrique en x et démontrer une conjecture.',
    scaffoldTemplate:
      "Soit x le nombre choisi au départ :\n• Étape 1 : ...\n• Étape 2 : ...\nExpression obtenue : ...\nEn développant et réduisant : ..., ce qui prouve l'affirmation.",
    criteria: [
      { id: 'c1', label: 'Vérification numérique exacte sur les exemples demandés', weight: 20, blocking: false },
      { id: 'c2', label: 'Traduction exacte du programme en fonction de x (avec parenthèses)', weight: 35, blocking: true },
      { id: 'c3', label: 'Développement et réduction algébrique exacts', weight: 35, blocking: true },
      { id: 'c4', label: 'Conclusion claire validant ou réfutant la conjecture', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'PROG_NO_X', label: 'Preuve faite sur 2 ou 3 nombres au lieu de x', reminder: 'Des exemples ne prouvent jamais qu’une propriété est toujours vraie : il faut obligatoirement poser x.' },
      { code: 'PROG_MISSING_PARENS', label: 'Parenthèses oubliées lors de la traduction', reminder: 'Quand on multiplie ou divise le résultat précédent, mets tout le bloc entre parenthèses !' },
    ],
  },
  {
    id: 'nombres_dev_facto',
    theme: 'nombres',
    title: 'Développer, réduire et factoriser (identités remarquables)',
    shortTitle: 'Développer & factoriser',
    typicalPoints: 4,
    description:
      'Utiliser la distributivité simple/double et l’identité remarquable (a + b)(a − b) = a² − b² pour développer ou factoriser une expression.',
    scaffoldTemplate:
      "Développement : (a + b)(c + d) = ac + ad + bc + bd.\nFactorisation : repérer un facteur commun k ou la forme a² − b² = (a − b)(a + b).",
    criteria: [
      { id: 'c1', label: 'Distributivité complète sans oubli de terme', weight: 35, blocking: true },
      { id: 'c2', label: 'Gestion correcte du signe − devant une parenthèse', weight: 30, blocking: true },
      { id: 'c3', label: 'Réduction finale (regroupement x², x et constantes)', weight: 20, blocking: false },
      { id: 'c4', label: 'Factorisation exacte (facteur commun ou a² − b²)', weight: 15, blocking: false },
    ],
    errorCodes: [
      { code: 'DEV_MINUS_PARENS', label: 'Signe − devant parenthèse mal distribué', reminder: '−(a + b) = −a − b et −(a − b) = −a + b : change TOUS les signes à l’intérieur.' },
      { code: 'DEV_ID_REM', label: 'Oubli du double produit ou erreur sur (a+b)(a−b)', reminder: '(a + b)(a − b) = a² − b².' },
    ],
  },
  {
    id: 'nombres_equations',
    theme: 'nombres',
    title: 'Équations du 1er degré et équations produit nul',
    shortTitle: 'Équations & produit nul',
    typicalPoints: 4,
    description:
      'Résoudre une équation ax + b = cx + d ou une équation produit nul (ax + b)(cx + d) = 0 et vérifier les solutions.',
    scaffoldTemplate:
      "Un produit de facteurs est nul si et seulement si au moins un de ses facteurs est nul :\nSoit ... = 0, soit ... = 0.\nLes solutions de l'équation sont ... et ...",
    criteria: [
      { id: 'c1', label: 'Isolation correcte de x (changement de signe à chaque passage)', weight: 35, blocking: true },
      { id: 'c2', label: 'Règle du produit nul citée et appliquée aux deux facteurs', weight: 40, blocking: true },
      { id: 'c3', label: 'Résolution exacte et phrase de conclusion avec les solutions', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'EQ_SIGN_MOVE', label: 'Oubli de changer le signe en transposant un terme', reminder: 'Ajouter/soustraire la même quantité des deux côtés inverse le signe du terme déplacé.' },
      { code: 'EQ_PROD_ONE_SOL', label: 'Une seule équation résolue dans un produit nul', reminder: 'Une équation (ax+b)(cx+d)=0 possède en général DEUX solutions : il faut résoudre ax+b=0 ET cx+d=0.' },
    ],
  },
  {
    id: 'nombres_inequations_problemes',
    theme: 'nombres',
    title: 'Mise en équation / inéquation d’un problème concret',
    shortTitle: 'Mise en équation',
    typicalPoints: 4,
    description:
      'Choisir l’inconnue x, traduire les contraintes d’un problème (tarifs, âges, géométrie) en équation ou inéquation et conclure.',
    scaffoldTemplate:
      "Soit x ... .\nD'après l'énoncé, on a l'équation : ...\nRésolution : ...\nConclusion : ...",
    criteria: [
      { id: 'c1', label: 'Choix explicite de l’inconnue x (avec unité)', weight: 20, blocking: false },
      { id: 'c2', label: 'Mise en équation / inéquation fidèle à l’énoncé', weight: 35, blocking: true },
      { id: 'c3', label: 'Résolution algébrique exacte (sens d’inégalité conservé/inversé)', weight: 30, blocking: true },
      { id: 'c4', label: 'Réponse interprétée dans le contexte du problème', weight: 15, blocking: false },
    ],
    errorCodes: [
      { code: 'INEQ_DIV_NEG', label: 'Sens de l’inégalité non inversé lors d’une division par un négatif', reminder: 'Diviser ou multiplier une inéquation par un nombre NÉGATIF inverse le sens de l’inégalité.' },
      { code: 'PROB_NO_INTERPRET', label: 'Résultat brut sans réponse au problème posé', reminder: 'Relis la question finale pour répondre avec une phrase complète et la bonne unité.' },
    ],
  },

  // ===================== 2. DONNÉES, PROBAS & FONCTIONS (7) =====================
  {
    id: 'donnees_proportionnalite_vitesse',
    theme: 'donnees_fonctions',
    title: 'Proportionnalité, vitesse moyenne (v = d/t) & conversions',
    shortTitle: 'Proportionnalité & vitesse',
    typicalPoints: 4,
    description:
      'Reconnaître une situation de proportionnalité, utiliser le produit en croix, calculer une vitesse/distance/durée (v = d/t) et convertir h/min/s ou m/s ↔ km/h.',
    scaffoldTemplate:
      "On utilise la formule v = d / t (ou d = v × t, t = d / v) en convertissant les unités :\nDurée : ... min = ... h (ou ... s).\nCalcul : ...",
    criteria: [
      { id: 'c1', label: 'Conversions d’unités exactes (minutes en heures décimales, km ↔ m)', weight: 35, blocking: true },
      { id: 'c2', label: 'Formule v = d / t ou produit en croix bien appliqué', weight: 40, blocking: true },
      { id: 'c3', label: 'Arrondi et conclusion contextualisée (avec unité)', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'VIT_MIN_DECIMAL', label: 'Conversion erronée des minutes en heures décimales (ex: 1h30 = 1,30 h)', reminder: '1 h = 60 min : donc 30 min = 30/60 = 0,5 h (et 15 min = 0,25 h), jamais 0,30 h !' },
      { code: 'PROP_NOT_ALIGNED', label: 'Vérification incomplète de la non-proportionnalité', reminder: 'Pour prouver qu’un tableau n’est pas proportionnel, un seul contre-exemple de quotients différents suffit.' },
    ],
  },
  {
    id: 'donnees_pourcentages',
    theme: 'donnees_fonctions',
    title: 'Pourcentages, augmentations, réductions & taux d’évolution',
    shortTitle: 'Pourcentages & évolutions',
    typicalPoints: 3.5,
    description:
      'Calculer une part en %, appliquer une hausse (+t%) ou une baisse (−t%) via le coefficient multiplicateur, ou retrouver le pourcentage d’évolution.',
    scaffoldTemplate:
      "• Augmenter de t % revient à multiplier par (1 + t/100).\n• Diminuer de t % revient à multiplier par (1 − t/100).\n• Taux d'évolution : (Valeur finale − Valeur initiale) / Valeur initiale × 100.",
    criteria: [
      { id: 'c1', label: 'Méthode exacte pour hausse/baisse ou part en pourcentage', weight: 40, blocking: true },
      { id: 'c2', label: 'Calcul numérique exact et sans confusion sur la valeur de référence', weight: 40, blocking: true },
      { id: 'c3', label: 'Réponse claire et contextualisée', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'PCT_SUCCESSIVE_ADD', label: 'Addition directe de deux pourcentages successifs', reminder: '+20 % puis −20 % ne revient pas au prix de départ : on multiplie les coefficients (1,2 × 0,8 = 0,96).' },
      { code: 'PCT_WRONG_BASE', label: 'Division par la valeur finale au lieu de la valeur initiale', reminder: 'Le taux d’évolution se divise toujours par la VALEUR INITIALE (celle d’avant).' },
    ],
  },
  {
    id: 'donnees_statistiques',
    theme: 'donnees_fonctions',
    title: 'Statistiques : Moyenne, médiane, étendue & lecture de tableau',
    shortTitle: 'Moyenne, médiane, étendue',
    typicalPoints: 4,
    description:
      'Calculer une moyenne pondérée par les effectifs, déterminer une médiane (effectif pair ou impair) et une étendue, et interpréter les résultats.',
    scaffoldTemplate:
      "1) Moyenne = (somme des valeurs × effectifs) / effectif total.\n2) Médiane : on classe les N valeurs dans l'ordre croissant ; la médiane est la valeur de rang ...\n3) Interprétation : au moins 50 % des données sont ≤ médiane.",
    criteria: [
      { id: 'c1', label: 'Moyenne pondérée exacte (prise en compte des effectifs)', weight: 30, blocking: true },
      { id: 'c2', label: 'Série ordonnée et rang exact de la médiane identifié', weight: 40, blocking: true },
      { id: 'c3', label: 'Étendue (Max − Min) et interprétation contextualisée exactes', weight: 30, blocking: false },
    ],
    errorCodes: [
      { code: 'STAT_UNORDERED', label: 'Médiane calculée sans trier la série par ordre croissant', reminder: 'La médiane exige impérativement de ranger toutes les valeurs de la plus petite à la plus grande !' },
      { code: 'STAT_NO_WEIGHT', label: 'Oubli des effectifs dans le calcul de la moyenne', reminder: 'Multiplie bien chaque valeur par son effectif et divise par l’effectif TOTAL.' },
    ],
  },
  {
    id: 'donnees_probabilites_simple',
    theme: 'donnees_fonctions',
    title: 'Probabilité simple, équiprobabilité & événement contraire',
    shortTitle: 'Probabilités (1 épreuve)',
    typicalPoints: 4,
    description:
      'Calculer la probabilité d’un événement en situation d’équiprobabilité (cas favorables / cas possibles), comparer des proportions et utiliser P(non A) = 1 − P(A).',
    scaffoldTemplate:
      "Les issues sont équiprobables.\nNombre total d'issues : ...\nNombre d'issues favorables à A : ...\nDonc P(A) = ... / ... = ...",
    criteria: [
      { id: 'c1', label: 'Dénombrement exact des issues totales et favorables', weight: 45, blocking: true },
      { id: 'c2', label: 'Probabilité comprise entre 0 et 1 (fraction simplifiée ou décimal)', weight: 35, blocking: true },
      { id: 'c3', label: 'Justification de comparaison ou utilisation de P(non A) = 1 − P(A)', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'PROB_GT_1', label: 'Probabilité supérieure à 1 ou négative', reminder: 'Une probabilité est TOUJOURS un nombre compris entre 0 et 1 (ou entre 0 % et 100 %).' },
      { code: 'PROB_WRONG_TOTAL', label: 'Erreur sur l’effectif total des issues', reminder: 'Additionne bien toutes les catégories (ex. rouges + vertes + bleues) pour le dénominateur.' },
    ],
  },
  {
    id: 'donnees_probabilites_deux_epreuves',
    theme: 'donnees_fonctions',
    title: 'Probabilités à deux épreuves (tableau à double entrée / arbre)',
    shortTitle: 'Probas (2 épreuves)',
    typicalPoints: 4.5,
    description:
      'Modéliser une expérience aléatoire à deux étapes (avec ou sans remise) à l’aide d’un tableau à double entrée ou d’un arbre, et calculer la probabilité d’un événement composé.',
    scaffoldTemplate:
      "On réalise un tableau à double entrée (ou un arbre des possibles) présentant les ... × ... = ... issues équiprobables.\nLes issues réalisant l'événement sont : ...\nDonc P = ...",
    criteria: [
      { id: 'c1', label: 'Tableau à double entrée ou arbre complet et lisible', weight: 35, blocking: true },
      { id: 'c2', label: 'Distinction avec ou sans remise respectée', weight: 25, blocking: true },
      { id: 'c3', label: 'Calcul exact de la probabilité finale', weight: 40, blocking: true },
    ],
    errorCodes: [
      { code: 'PROB2_NO_REPLACE', label: 'Oubli de retirer l’élément tiré lors d’un tirage sans remise', reminder: 'Sans remise, la diagonale (même boule tirée deux fois) est impossible : il y a n × (n−1) issues.' },
      { code: 'PROB2_MISSING_CASES', label: 'Issues oubliées dans le tableau ou l’arbre', reminder: 'Vérifie que le nombre total de cases de ton tableau correspond bien au produit des possibilités.' },
    ],
  },
  {
    id: 'donnees_fonctions_lecture',
    theme: 'donnees_fonctions',
    title: 'Fonctions : lecture graphique d’images et d’antécédents',
    shortTitle: 'Fonctions (graphique)',
    typicalPoints: 3.5,
    description:
      'Lire graphiquement l’image f(x) d’un nombre x (axe des abscisses → ordonnées) et les antécédents d’un nombre y (axe des ordonnées → abscisses).',
    scaffoldTemplate:
      "• Image de x_0 : on place x_0 sur l'axe des abscisses, on lit l'ordonnée du point de la courbe : f(x_0) ≈ ...\n• Antécédents de y_0 : on trace la droite horizontale y = y_0 et on lit les abscisses des points d'intersection.",
    criteria: [
      { id: 'c1', label: 'Lecture correcte de l’image (abscisse → ordonnée)', weight: 45, blocking: true },
      { id: 'c2', label: 'Lecture correcte des antécédents (ordonnée → abscisse)', weight: 45, blocking: true },
      { id: 'c3', label: 'Précision de lecture et unités respectées', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'FCT_SWAP_AXES', label: 'Confusion entre axe des abscisses (antécédents) et ordonnées (images)', reminder: 'L’image se lit sur l’axe VERTICAL (ordonnées), l’antécédent sur l’axe HORIZONTAL (abscisses).' },
      { code: 'FCT_MISSING_ANTECEDENT', label: 'Un seul antécédent donné alors que la courbe coupe plusieurs fois', reminder: 'Un nombre peut avoir 0, 1 ou PLUSIEURS antécédents : vérifie toute la largeur du graphique.' },
    ],
  },
  {
    id: 'donnees_fonctions_affines_tableur',
    theme: 'donnees_fonctions',
    title: 'Fonctions affines/linéaires & formules de tableur',
    shortTitle: 'Fonctions affines & tableur',
    typicalPoints: 4,
    description:
      'Modéliser par une fonction linéaire f(x) = ax ou affine f(x) = ax + b, comparer deux tarifs graphiquement ou par équation, et écrire une formule de tableur (=SOMME(...), =2*B1+5).',
    scaffoldTemplate:
      "1) Modélisation : f(x) = a x + b.\n2) Formule tableur en B2 : commence toujours par « = » (ex. =3*B1+10 ou =SOMME(B2:G2)).",
    criteria: [
      { id: 'c1', label: 'Expression de la fonction affine / linéaire exacte', weight: 35, blocking: true },
      { id: 'c2', label: 'Formule de tableur valide commençant par « = » et utilisant les références de cellules', weight: 35, blocking: true },
      { id: 'c3', label: 'Comparaison ou résolution exacte du seuil d’égalité', weight: 30, blocking: false },
    ],
    errorCodes: [
      { code: 'TAB_NO_EQUALS', label: 'Oubli du signe « = » au début de la formule tableur', reminder: 'Une formule de tableur commence OBLIGATOIREMENT par le signe « = » (sinon c’est du texte).' },
      { code: 'TAB_HARDCODED', label: 'Nombres écrits en dur au lieu de la référence de cellule (ex. B1)', reminder: 'Utilise la référence de la cellule (ex. =3*B1+5) pour que la formule puisse être étirée.' },
    ],
  },

  // ===================== 3. GÉOMÉTRIE & GRANDEURS (7) =====================
  {
    id: 'geom_pythagore_direct',
    theme: 'geometrie',
    title: 'Théorème de Pythagore (calculer une longueur)',
    shortTitle: 'Pythagore (longueur)',
    typicalPoints: 4,
    description:
      'Calculer l’hypoténuse ou un côté de l’angle droit dans un triangle rectangle à l’aide du théorème de Pythagore.',
    scaffoldTemplate:
      "Le triangle ... est rectangle en ... .\nD'après le théorème de Pythagore, on a :\n...² = ...² + ...²\nD'où ...² = ... et ... = √... ≈ ... (unité).",
    criteria: [
      { id: 'c1', label: 'Précision explicite que le triangle est rectangle (et en quel sommet)', weight: 20, blocking: true },
      { id: 'c2', label: 'Égalité de Pythagore bien posée (hypoténuse² = somme des carrés)', weight: 35, blocking: true },
      { id: 'c3', label: 'Calcul exact, racine carrée prise à la fin et arrondi respecté', weight: 45, blocking: true },
    ],
    errorCodes: [
      { code: 'PYTH_NO_RIGHT_ANGLE', label: 'Oubli de préciser que le triangle est rectangle', reminder: 'On ne peut appliquer Pythagore QUE si on précise d’abord : « Le triangle ABC est rectangle en A ».' },
      { code: 'PYTH_WRONG_HYP', label: 'Confusion entre hypoténuse et côté de l’angle droit (addition au lieu de soustraction)', reminder: 'L’hypoténuse est toujours le côté OPPOSÉ à l’angle droit : c’est lui qui est seul d’un côté du « = ».' },
      { code: 'PYTH_FORGOT_SQRT', label: 'Oubli de prendre la racine carrée à la fin', reminder: 'Tu as calculé AB², n’oublie pas la dernière ligne : AB = √(...).' },
    ],
  },
  {
    id: 'geom_pythagore_reciproque',
    theme: 'geometrie',
    title: 'Réciproque / contraposée de Pythagore (triangle rectangle ?)',
    shortTitle: 'Réciproque de Pythagore',
    typicalPoints: 4,
    description:
      'Démontrer si un triangle dont on connaît les trois longueurs est rectangle ou non, en comparant le carré du plus grand côté à la somme des carrés des deux autres.',
    scaffoldTemplate:
      "Le plus grand côté est [...] : ...² = ...\nD'autre part : ...² + ...² = ...\nOn constate que ...² = (ou ≠) ...² + ...².\nDonc d'après la réciproque (ou contraposée) du théorème de Pythagore, le triangle est (ou n'est pas) rectangle.",
    criteria: [
      { id: 'c1', label: 'Identification du plus grand côté', weight: 15, blocking: false },
      { id: 'c2', label: 'Calculs SÉPARÉS du carré du plus grand côté et de la somme des deux autres carrés', weight: 45, blocking: true },
      { id: 'c3', label: 'Comparaison et conclusion par réciproque (ou contraposée)', weight: 40, blocking: true },
    ],
    errorCodes: [
      { code: 'PYTH_REC_EQUALITY_FIRST', label: 'Écrire l’égalité dès le début avant de l’avoir prouvée', reminder: 'Ne jamais écrire AB² = AC² + BC² dès la 1ère ligne ! Calcule séparément AB² puis AC² + BC².' },
      { code: 'PYTH_REC_WRONG_THEOREM', label: 'Dire « théorème » au lieu de « réciproque »', reminder: 'Pour prouver qu’un triangle est rectangle, cite la RÉCIPROQUE du théorème de Pythagore.' },
    ],
  },
  {
    id: 'geom_thales_direct',
    theme: 'geometrie',
    title: 'Théorème de Thalès (calculer une longueur)',
    shortTitle: 'Thalès (longueur)',
    typicalPoints: 4,
    description:
      'Calculer une longueur dans une configuration de Thalès (emboîtée ou papillon) en vérifiant alignement et parallélisme puis en écrivant l’égalité des trois rapports.',
    scaffoldTemplate:
      "Les points ... sont alignés et les points ... sont alignés.\nDe plus, les droites (...) et (...) sont parallèles.\nD'après le théorème de Thalès : .../... = .../... = .../...\nPar produit en croix, ... = ...",
    criteria: [
      { id: 'c1', label: 'Hypothèses d’alignement des points et de parallélisme des droites citées', weight: 25, blocking: true },
      { id: 'c2', label: 'Égalité des 3 rapports de Thalès bien écrite (petit/grand ou inverse)', weight: 40, blocking: true },
      { id: 'c3', label: 'Produit en croix exact et unité précisée', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'THAL_NO_HYP', label: 'Oubli de citer les droites sécantes/points alignés et les parallèles', reminder: 'Pour Thalès, il faut TOUJOURS citer les alignements et le parallélisme avant l’égalité des rapports.' },
      { code: 'THAL_INVERTED_RATIO', label: 'Un des rapports est inversé par rapport aux autres', reminder: 'Mets toujours les longueurs du MÊME triangle au numérateur (petit/grand ou grand/petit).' },
    ],
  },
  {
    id: 'geom_thales_reciproque',
    theme: 'geometrie',
    title: 'Réciproque / contraposée de Thalès (droites parallèles ?)',
    shortTitle: 'Réciproque de Thalès',
    typicalPoints: 4,
    description:
      'Prouver que deux droites sont parallèles (ou non) en calculant séparément deux rapports de longueurs et en vérifiant l’alignement dans le même ordre.',
    scaffoldTemplate:
      "Les points ..., ..., ... et ..., ..., ... sont alignés dans le même ordre.\nD'une part : .../... = ...\nD'autre part : .../... = ...\nComme les rapports sont égaux (ou différents), d'après la réciproque (ou contraposée) du théorème de Thalès, les droites sont (ou ne sont pas) parallèles.",
    criteria: [
      { id: 'c1', label: 'Mention de l’alignement des points dans le même ordre', weight: 20, blocking: true },
      { id: 'c2', label: 'Calculs SÉPARÉS des deux rapports (valeurs exactes / fractions ou produits en croix)', weight: 45, blocking: true },
      { id: 'c3', label: 'Conclusion exacte par réciproque ou contraposée de Thalès', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'THAL_REC_ROUNDED', label: 'Comparaison basée sur des valeurs arrondies au lieu de valeurs exactes', reminder: 'Ne compare jamais deux rapports avec des arrondis ! Compare les fractions exactes ou les produits en croix.' },
      { code: 'THAL_REC_NO_ORDER', label: 'Oubli de « alignés dans le même ordre »', reminder: 'Pour la réciproque de Thalès, précise toujours que les points sont alignés dans le même ordre.' },
    ],
  },
  {
    id: 'geom_trigonometrie',
    theme: 'geometrie',
    title: 'Trigonométrie (cos, sin, tan : angle ou longueur)',
    shortTitle: 'Trigonométrie (SOHCAHTOA)',
    typicalPoints: 4,
    description:
      'Utiliser cosinus, sinus ou tangente dans un triangle rectangle pour calculer une longueur ou la mesure d’un angle (avec Arccos/Arcsin/Arctan).',
    scaffoldTemplate:
      "Dans le triangle ... rectangle en ... :\ncos/sin/tan(angle) = Côté ... / Côté ...\nDonc ... = ... (arrondi au degré ou au dixième près).",
    criteria: [
      { id: 'c1', label: 'Triangle rectangle précisé et bon choix de formule (SOH-CAH-TOA)', weight: 35, blocking: true },
      { id: 'c2', label: 'Substitution numérique exacte', weight: 30, blocking: true },
      { id: 'c3', label: 'Calcul final exact (calculatrice en degrés) et arrondi demandé', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'TRIGO_WRONG_RATIO', label: 'Confusion entre côté adjacent, opposé et hypoténuse', reminder: 'SOH-CAH-TOA : Sinus = Opposé/Hypoténuse, Cosinus = Adjacent/Hypoténuse, Tangente = Opposé/Adjacent.' },
      { code: 'TRIGO_RADIANS', label: 'Calculatrice réglée en radians au lieu de degrés', reminder: 'Vérifie toujours que ta calculatrice affiche DEG (degrés) et non RAD !' },
    ],
  },
  {
    id: 'geom_transformations_semblables',
    theme: 'geometrie',
    title: 'Transformations (symétrie, rotation, translation, homothétie) & triangles semblables',
    shortTitle: 'Transformations & semblables',
    typicalPoints: 3.5,
    description:
      'Identifier l’image d’une figure par une transformation du plan (translation, rotation avec angle et sens, symétrie, homothétie) ou prouver que deux triangles sont semblables.',
    scaffoldTemplate:
      "• Pour une transformation : préciser ses caractéristiques (vecteur de translation, centre/angle/sens de rotation, axe/centre de symétrie, centre/rapport d'homothétie).\n• Triangles semblables : deux angles égaux deux à deux (ou côtés proportionnels).",
    criteria: [
      { id: 'c1', label: 'Nature de la transformation correctement identifiée', weight: 40, blocking: true },
      { id: 'c2', label: 'Éléments caractéristiques (centre, angle, sens, rapport) ou égalité des angles pour triangles semblables', weight: 45, blocking: true },
      { id: 'c3', label: 'Conclusion claire et précise', weight: 15, blocking: false },
    ],
    errorCodes: [
      { code: 'TRANS_NO_SENSE', label: 'Angle ou sens de rotation manquant (horaire / antihoraire)', reminder: 'Une rotation se définit toujours par 3 éléments : son centre, son angle ET son sens.' },
      { code: 'SIM_ANGLES', label: 'Propriété des triangles semblables incomplète', reminder: 'Deux triangles sont semblables dès qu’ils ont deux angles de mêmes mesures deux à deux (ou leurs 3 côtés proportionnels).' },
    ],
  },
  {
    id: 'geom_aires_volumes_agrandissement',
    theme: 'geometrie',
    title: 'Aires, volumes (prisme, cylindre, cône, boule) & agrandissement k, k², k³',
    shortTitle: 'Volumes & agrandissement',
    typicalPoints: 4.5,
    description:
      'Calculer une aire ou un volume (pavé, cylindre, pyramide, cône, boule), convertir m³ ↔ L (1 dm³ = 1 L), et appliquer un rapport k (×k longueurs, ×k² aires, ×k³ volumes).',
    scaffoldTemplate:
      "Formule de volume : V = ...\nConversion : 1 dm³ = 1 L (1 m³ = 1000 L).\nAgrandissement/réduction de rapport k : longueurs × k, aires × k², volumes × k³.",
    criteria: [
      { id: 'c1', label: 'Formule d’aire ou de volume exacte (attention au rayon vs diamètre)', weight: 35, blocking: true },
      { id: 'c2', label: 'Effet de k (k² pour les aires, k³ pour les volumes) ou conversion d’unités exact', weight: 40, blocking: true },
      { id: 'c3', label: 'Calcul numérique et arrondi exacts', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'VOL_DIAMETER', label: 'Diamètre utilisé à la place du rayon R', reminder: 'Dans les formules d’aire du disque (πR²) et de volume de la boule (4/3 πR³), divise d’abord le diamètre par 2 !' },
      { code: 'AGR_FORGOT_K2_K3', label: 'Multiplication par k au lieu de k² (aire) ou k³ (volume)', reminder: 'Si les longueurs sont multipliées par k, les aires sont multipliées par k² et les volumes par k³.' },
    ],
  },

  // ===================== 4. SCRATCH & AUTOMATISMES (7) =====================
  {
    id: 'algo_scratch_variables',
    theme: 'algo',
    title: 'Scratch : variables, affectations et calcul d’une sortie',
    shortTitle: 'Scratch (variables)',
    typicalPoints: 3.5,
    description:
      'Suivre pas à pas un script Scratch contenant des variables (« mettre x à ... », « ajouter ... à x ») et prédire le résultat affiché ou la valeur finale.',
    scaffoldTemplate:
      "Tableau de suivi des variables :\n• Initialisation : x = ...\n• Étape 1 : ...\n• Étape 2 : ...\nRésultat final affiché : ...",
    criteria: [
      { id: 'c1', label: 'Suivi chronologique exact des valeurs successives des variables', weight: 50, blocking: true },
      { id: 'c2', label: 'Distinction entre « mettre à » (écraser) et « ajouter à » (incrémenter)', weight: 30, blocking: true },
      { id: 'c3', label: 'Valeur finale annoncée clairement', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'SCR_PUT_VS_ADD', label: 'Confusion entre « mettre [var] à » et « ajouter à [var] »', reminder: '« Mettre à » remplace la valeur précédente ; « Ajouter à » additionne à la valeur actuelle.' },
      { code: 'SCR_ORDER', label: 'Mauvais ordre d’exécution des blocs séquentiels', reminder: 'Exécute les blocs strictement de haut en bas et fais un tableau de valeurs sur ton brouillon.' },
    ],
  },
  {
    id: 'algo_scratch_boucles',
    theme: 'algo',
    title: 'Scratch : boucles « Répéter N fois » & tracés géométriques',
    shortTitle: 'Scratch (boucles & motifs)',
    typicalPoints: 4,
    description:
      'Comprendre ou prévoir une figure tracée par un lutin Scratch avec « répéter N fois », « avancer de ... pas », « tourner de ... degrés » et calculer la longueur totale ou l’angle extérieur.',
    scaffoldTemplate:
      "• Pour tracer un polygone régulier à N côtés : angle de rotation = 360° ÷ N.\n• Attention : le lutin tourne de l'angle EXTÉRIEUR (180° − angle intérieur).\n• Longueur totale = nombre de répétitions × longueur d'un motif.",
    criteria: [
      { id: 'c1', label: 'Nombre d’itérations de la boucle bien compté', weight: 30, blocking: true },
      { id: 'c2', label: 'Angle de rotation correct (angle extérieur 180° − angle intérieur)', weight: 45, blocking: true },
      { id: 'c3', label: 'Identification correcte de la figure ou du périmètre tracé', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'SCR_INTERIOR_ANGLE', label: 'Confusion angle intérieur (60° pour triangle équilatéral) et angle de rotation (120°)', reminder: 'Pour tourner et tracer un triangle équilatéral (angle intérieur 60°), le lutin doit tourner de 180° − 60° = 120° !' },
      { code: 'SCR_ORIENTATION', label: 'Oubli de l’orientation de départ du lutin (90° vers la droite)', reminder: 'En début de script, « s’orienter à 90° » dirige le lutin horizontalement vers la droite.' },
    ],
  },
  {
    id: 'algo_scratch_conditions',
    theme: 'algo',
    title: 'Scratch : instructions conditionnelles « Si ... alors ... sinon ... »',
    shortTitle: 'Scratch (conditions)',
    typicalPoints: 3.5,
    description:
      'Analyser un bloc conditionnel « Si ... alors ... sinon ... » (tests de divisibilité avec « modulo », comparaisons) pour déterminer quelle branche est exécutée.',
    scaffoldTemplate:
      "On teste la condition du bloc « Si ... » :\n• Si elle est VRAIE, on exécute la partie « alors ».\n• Si elle est FAUSSE, on exécute la partie « sinon ».",
    criteria: [
      { id: 'c1', label: 'Évaluation exacte de la condition logique (ou du modulo)', weight: 45, blocking: true },
      { id: 'c2', label: 'Branche « alors » ou « sinon » correctement sélectionnée', weight: 35, blocking: true },
      { id: 'c3', label: 'Sortie finale exacte', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'SCR_MODULO', label: 'Erreur sur l’opérateur « a modulo b »', reminder: '« a modulo b » donne le RESTE de la division euclidienne de a par b (vaut 0 si a est multiple de b).' },
      { code: 'SCR_BOTH_BRANCHES', label: 'Exécution des deux branches alors et sinon', reminder: 'Dans un « Si ... alors ... sinon ... », UNE SEULE des deux branches est exécutée.' },
    ],
  },
  {
    id: 'algo_scratch_completer',
    theme: 'algo',
    title: 'Scratch : compléter un script à trous (blocs manquants)',
    shortTitle: 'Scratch (script à trous)',
    typicalPoints: 4,
    description:
      'Compléter les cases vides d’un script Scratch fourni (nombre de répétitions, angle de rotation, pas d’avancement, variable modifiée) pour obtenir un comportement donné.',
    scaffoldTemplate:
      "Pour chaque case à compléter :\n• Case 1 : ... (justification : ...)\n• Case 2 : ... (justification : ...)",
    criteria: [
      { id: 'c1', label: 'Valeurs exactes des paramètres manquants (répétitions, angle, pas)', weight: 55, blocking: true },
      { id: 'c2', label: 'Cohérence globale du motif ou de l’incrément entre deux boucles', weight: 35, blocking: true },
      { id: 'c3', label: 'Présentation claire des réponses numérotées', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'SCR_HOLE_SCALE', label: 'Oubli de l’échelle ou du facteur entre 2 étapes', reminder: 'Vérifie de combien augmente la longueur ou le côté entre deux tours de boucle.' },
    ],
  },
  {
    id: 'algo_automatismes_calcul',
    theme: 'algo',
    title: 'Automatismes DNB : calcul mental, fractions, relatifs & conversions',
    shortTitle: 'Automatismes (calcul)',
    typicalPoints: 3,
    description:
      'Série de questions flash de calcul (Nouveau Brevet Partie 1) : fractions décimales, nombres relatifs, équations rapides, notation scientifique, proportionnalité mentale.',
    scaffoldTemplate:
      "Réponse directe attendue (sans calculatrice) :\nQuestion 1 : ...\nQuestion 2 : ...",
    criteria: [
      { id: 'c1', label: 'Exactitude des calculs numériques et des signes', weight: 50, blocking: true },
      { id: 'c2', label: 'Forme demandée respectée (fraction irréductible, notation scientifique, unité)', weight: 50, blocking: true },
    ],
    errorCodes: [
      { code: 'AUTO_DEC_FRAC', label: 'Conversion décimal ↔ fraction inexacte', reminder: '0,75 = 3/4 ; 0,25 = 1/4 ; 0,5 = 1/2 ; 0,2 = 1/5 ; 0,125 = 1/8.' },
      { code: 'AUTO_SIGN', label: 'Erreur de signe dans un calcul mental rapide', reminder: 'Vérifie toujours si la somme est du signe du plus grand nombre en distance à zéro.' },
    ],
  },
  {
    id: 'algo_automatismes_geo_stats',
    theme: 'algo',
    title: 'Automatismes DNB : lecture graphique, périmètres, aires & probas rapides',
    shortTitle: 'Automatismes (géo & stats)',
    typicalPoints: 3,
    description:
      'Questions rapides sur les diagrammes circulaires, tableaux de proportionnalité, périmètres/aires usuels, rapports trigonométriques et probabilités élémentaires.',
    scaffoldTemplate:
      "Lecture directe et raisonnement rapide :\n• Périmètre vs Aire (vérifier les unités : cm vs cm²).\n• Angle droit / angle du diagramme circulaire (360° au total).",
    criteria: [
      { id: 'c1', label: 'Distinction correcte périmètre / aire / volume et unités', weight: 50, blocking: true },
      { id: 'c2', label: 'Lecture exacte du graphique ou calcul de proportion directe', weight: 50, blocking: true },
    ],
    errorCodes: [
      { code: 'AUTO_UNIT_AREA', label: 'Confusion unité de longueur (mm) et d’aire (mm²)', reminder: 'Un périmètre s’exprime en unité de longueur (cm, mm), une aire en unité carrée (cm², mm²).' },
    ],
  },
  {
    id: 'algo_qcm_multi_themes',
    theme: 'algo',
    title: 'QCM multi-thèmes du Brevet (stratégie & vérification)',
    shortTitle: 'QCM multi-thèmes',
    typicalPoints: 4,
    description:
      'Questionnaire à choix multiples typique du Brevet couvrant calcul, transformations, pourcentages, arithmétique et géométrie sans justification exigée.',
    scaffoldTemplate:
      "Recopier le numéro de la question et la lettre (A, B, C ou D) correspondante (vérifier chaque proposition par élimination ou contre-exemple).",
    criteria: [
      { id: 'c1', label: 'Exactitude des réponses sélectionnées sur l’ensemble des items', weight: 80, blocking: true },
      { id: 'c2', label: 'Présentation claire (numéro de question + lettre ou valeur exacte)', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'QCM_PIEGE_SIGNE', label: 'Piège classique de signe ou de priorité choisi', reminder: 'Teste les autres réponses ou refais le calcul à l’envers pour déjouer le distracteur.' },
    ],
  },
];

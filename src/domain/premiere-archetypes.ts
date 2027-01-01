import type { Archetype } from './types';

export const PREMIERE_GEN_ARCHETYPES: readonly Archetype[] = [
  // ===================== PREMIÈRE GÉNÉRALE : SUITES & ÉVOLUTIONS =====================
  {
    id: 'pgen_suites_arithmetiques',
    theme: 'pgen_suites',
    title: 'Suites arithmétiques : Terme général, somme et modèle linéaire',
    shortTitle: 'Suites arithmétiques (1G)',
    typicalPoints: 4,
    description:
      'Identifier la raison r, exprimer u_n = u_0 + nr, étudier la monotonie et calculer la somme de termes consécutifs.',
    scaffoldTemplate:
      "1) Nature : u_{n+1} - u_n = ... (constante r = ...), donc (u_n) est arithmétique.\n2) Terme général : u_n = u_0 + n·r = ...\n3) Somme : S_n = (nombre de termes) × (premier + dernier) / 2 = ...",
    criteria: [
      { id: 'c1', label: 'Calcul exact de la raison r et justification', weight: 30, blocking: true },
      { id: 'c2', label: 'Formule explicite u_n = u_0 + nr exacte', weight: 35, blocking: true },
      { id: 'c3', label: 'Calcul exact de la somme ou du seuil', weight: 25, blocking: false },
      { id: 'c4', label: 'Conclusion contextualisée', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_SUIT_INDEX', label: 'Décalage d’indice dans u_n', reminder: 'Si la suite commence à u_1, écris u_n = u_1 + (n-1)r.' },
      { code: 'PGEN_SUIT_SUM', label: 'Nombre de termes erroné dans la somme', reminder: 'De u_0 à u_n, il y a (n + 1) termes, pas n.' },
    ],
  },
  {
    id: 'pgen_suites_geometriques',
    theme: 'pgen_suites',
    title: 'Suites géométriques : Évolutions en %, raison q et somme',
    shortTitle: 'Suites géométriques (1G)',
    typicalPoints: 5,
    description:
      'Modéliser une évolution en pourcentage par une suite géométrique (u_n), exprimer u_n = u_0 × q^n et calculer la somme géométrique.',
    scaffoldTemplate:
      "1) Coefficient multiplicateur : q = 1 + t/100 = ...\n2) Terme général : u_n = u_0 × q^n = ...\n3) Somme : S_n = u_0 × (1 - q^{n+1}) / (1 - q) = ...",
    criteria: [
      { id: 'c1', label: 'Coefficient multiplicateur q exact', weight: 30, blocking: true },
      { id: 'c2', label: 'Formule explicite u_n = u_0 q^n exacte', weight: 35, blocking: true },
      { id: 'c3', label: 'Somme ou comparaison de seuil exacte', weight: 25, blocking: false },
      { id: 'c4', label: 'Rédaction et arrondi conformes', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_GEO_RATE', label: 'Confusion entre taux t% et raison q', reminder: 'Une hausse de 4% donne q = 1,04 (pas q = 0,04) ; une baisse de 4% donne q = 0,96.' },
    ],
  },
  {
    id: 'pgen_suites_arith_geo_algo',
    theme: 'pgen_suites',
    title: 'Suite arithmético-géométrique & algorithme Python de seuil',
    shortTitle: 'Suite & Python seuil (1G)',
    typicalPoints: 5,
    description:
      'Calculer les premiers termes, compléter/interpréter une boucle while en Python et utiliser une suite auxiliaire géométrique v_n = u_n - L.',
    scaffoldTemplate:
      "1) Premiers termes : u_1 = ..., u_2 = ...\n2) Algorithme Python : boucle Tant que (while u <= S: u = ... ; n = n + 1).\n3) Suite auxiliaire : v_{n+1} = u_{n+1} - L = q·v_n.",
    criteria: [
      { id: 'c1', label: 'Calcul exact des premiers termes', weight: 25, blocking: false },
      { id: 'c2', label: 'Condition et corps de boucle Python corrects', weight: 35, blocking: true },
      { id: 'c3', label: 'Démonstration de la suite auxiliaire géométrique', weight: 40, blocking: true },
    ],
    errorCodes: [
      { code: 'PGEN_PY_COND', label: 'Condition de boucle while inversée', reminder: 'On continue TANT QUE le seuil n’est pas atteint (ex: while u < 1000).' },
    ],
  },

  // ===================== PREMIÈRE GÉNÉRALE : ANALYSE & SECOND DEGRÉ =====================
  {
    id: 'pgen_second_degre_discriminant',
    theme: 'pgen_analyse',
    title: 'Second degré : Discriminant Δ, racines, factorisation et signe',
    shortTitle: 'Second degré & Δ (1G)',
    typicalPoints: 4,
    description:
      'Résoudre ax² + bx + c = 0 à l’aide du discriminant Δ = b² - 4ac, factoriser le trinôme et dresser son tableau de signes.',
    scaffoldTemplate:
      "1) Identification : a = ..., b = ..., c = ...\n2) Discriminant : Δ = b² - 4ac = ...\n3) Racines et factorisation : x_1 = ..., x_2 = ... ; f(x) = a(x - x_1)(x - x_2)\n4) Signe : du signe de a à l’extérieur des racines.",
    criteria: [
      { id: 'c1', label: 'Calcul exact de Δ = b² - 4ac', weight: 30, blocking: true },
      { id: 'c2', label: 'Formules des racines x_1, x_2 exactes', weight: 35, blocking: true },
      { id: 'c3', label: 'Tableau de signes ou inéquation exact(e)', weight: 25, blocking: false },
      { id: 'c4', label: 'Vérification dans le contexte', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_DELTA_SIGN', label: 'Erreur de signe dans -4ac ou -b', reminder: 'Attention aux parenthèses quand b < 0 : (-b) est positif et b² est toujours positif.' },
    ],
  },
  {
    id: 'pgen_nombre_derive_tangente',
    theme: 'pgen_analyse',
    title: 'Nombre dérivé f’(a) et équation réduite de la tangente',
    shortTitle: 'Tangente & f’(a) (1G)',
    typicalPoints: 4,
    description:
      'Lire ou calculer le nombre dérivé f’(a) comme coefficient directeur de la tangente et déterminer y = f’(a)(x - a) + f(a).',
    scaffoldTemplate:
      "1) Lecture/calcul : f(a) = ... et f’(a) = ...\n2) Équation de la tangente en a : y = f’(a)(x - a) + f(a)\n3) Forme réduite : y = ...x + ...",
    criteria: [
      { id: 'c1', label: 'Valeur exacte de f(a) et f’(a)', weight: 35, blocking: true },
      { id: 'c2', label: 'Formule de la tangente y = f’(a)(x-a)+f(a) appliquée', weight: 40, blocking: true },
      { id: 'c3', label: 'Développement et forme réduite y = mx + p', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_TANGENT_FORMULA', label: 'Confusion f(a) et f’(a) dans la tangente', reminder: 'Le coefficient directeur est f’(a), et l’ordonnée au point a est f(a).' },
    ],
  },
  {
    id: 'pgen_derivation_variations',
    theme: 'pgen_analyse',
    title: 'Dérivation (polynôme, quotient) et tableau de variations',
    shortTitle: 'Dérivation & variations (1G)',
    typicalPoints: 5,
    description:
      'Calculer f’(x) (produit u·v ou quotient u/v), étudier le signe de f’(x), dresser le tableau de variations et déterminer les extremums.',
    scaffoldTemplate:
      "1) Dérivée : f’(x) = ... (avec (u/v)’ = (u’v - uv’)/v²)\n2) Signe de f’(x) : ...\n3) Tableau de variations et extremum sur l’intervalle.",
    criteria: [
      { id: 'c1', label: 'Expression exacte de f’(x)', weight: 35, blocking: true },
      { id: 'c2', label: 'Étude rigoureuse du signe de f’(x)', weight: 30, blocking: true },
      { id: 'c3', label: 'Tableau de variations cohérent avec valeurs aux bornes/extremums', weight: 35, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_QUOTIENT_SIGN', label: 'Erreur de signe dans (u’v - uv’)/v²', reminder: 'C’est un signe MOINS entre u’v et uv’, et le dénominateur v² est toujours positif.' },
    ],
  },
  {
    id: 'pgen_exponentielle_1g',
    theme: 'pgen_analyse',
    title: 'Fonction exponentielle e^x : Propriétés, dérivation et signe',
    shortTitle: 'Exponentielle (1G)',
    typicalPoints: 5,
    description:
      'Manipuler e^{a+b} = e^a·e^b, dériver (e^{ax+b})’ = a·e^{ax+b} ou (u·e^v)’, et exploiter la stricte positivité e^X > 0 pour le signe.',
    scaffoldTemplate:
      "1) Dérivation : f’(x) = ... = (...)·e^{...}\n2) Comme pour tout réel X, e^X > 0, f’(x) est du signe de (...).\n3) Variations et extremum.",
    criteria: [
      { id: 'c1', label: 'Dérivée avec facteur exponentiel exacte', weight: 35, blocking: true },
      { id: 'c2', label: 'Factorisation par e^{...} et utilisation de e^X > 0', weight: 35, blocking: true },
      { id: 'c3', label: 'Tableau de variations et conclusion exacte', weight: 30, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_EXP_DERIV', label: 'Oubli du facteur interne dans (e^{u})’', reminder: 'La dérivée de e^{ax+b} est a·e^{ax+b}, pas e^{ax+b}.' },
    ],
  },
  {
    id: 'pgen_automatismes',
    theme: 'pgen_automatismes',
    title: 'Automatismes Première Générale (calcul sans calculatrice)',
    shortTitle: 'Automatismes (1G)',
    typicalPoints: 6,
    description:
      'Résoudre rapidement des questions de calcul mental, fractions, puissances, pourcentages, équations/inéquations et lectures graphiques (partie sans calculatrice).',
    scaffoldTemplate:
      "Réponse directe justifiée brièvement (calcul mental / règle algébrique) pour chaque item.",
    criteria: [
      { id: 'c1', label: 'Exactitude des calculs numériques et algébriques', weight: 60, blocking: true },
      { id: 'c2', label: 'Méthode ou justification synthétique claire', weight: 40, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_AUTO_SIGN', label: 'Erreur de priorité ou de signe', reminder: 'Vérifie l’ordre des opérations et le changement de sens lors d’une division par un négatif.' },
    ],
  },

  // ===================== PREMIÈRE GÉNÉRALE : PROBABILITÉS =====================
  {
    id: 'pgen_proba_arbre_totales',
    theme: 'pgen_probas',
    title: 'Probabilités conditionnelles : Arbre pondéré et probabilités totales',
    shortTitle: 'Arbre & Probas totales (1G)',
    typicalPoints: 5,
    description:
      'Traduire un énoncé par un arbre pondéré, calculer P(A ∩ B), P(B) par la formule des probabilités totales et P_B(A).',
    scaffoldTemplate:
      "1) Arbre pondéré (A, Ā puis B, B̄)\n2) P(A ∩ B) = P(A) × P_A(B) = ...\n3) Formule des probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B) = ...\n4) Probabilité inverse : P_B(A) = P(A ∩ B) / P(B) = ...",
    criteria: [
      { id: 'c1', label: 'Arbre pondéré complet et sommes sur nœuds = 1', weight: 25, blocking: false },
      { id: 'c2', label: 'Formule des probabilités totales correctement posée', weight: 35, blocking: true },
      { id: 'c3', label: 'Calcul exact de la probabilité conditionnelle inverse P_B(A)', weight: 30, blocking: true },
      { id: 'c4', label: 'Rédaction rigoureuse', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_PROB_INV', label: 'Confusion entre P_A(B) et P_B(A)', reminder: 'P_B(A) = P(A ∩ B) / P(B) : l’événement sachant B est au dénominateur.' },
    ],
  },
  {
    id: 'pgen_proba_independance',
    theme: 'pgen_probas',
    title: 'Indépendance de deux événements & tableau croisé',
    shortTitle: 'Indépendance & tableau (1G)',
    typicalPoints: 4,
    description:
      'Compléter un tableau à double entrée et tester l’indépendance de deux événements A et B en comparant P(A ∩ B) et P(A)·P(B).',
    scaffoldTemplate:
      "1) Calcul de P(A ∩ B) = ...\n2) Calcul de P(A) × P(B) = ...\n3) Comparaison : P(A ∩ B) = / ≠ P(A)·P(B), donc A et B sont / ne sont pas indépendants.",
    criteria: [
      { id: 'c1', label: 'Valeurs exactes de P(A), P(B) et P(A ∩ B)', weight: 40, blocking: true },
      { id: 'c2', label: 'Test d’égalité P(A ∩ B) = P(A)·P(B) explicite', weight: 45, blocking: true },
      { id: 'c3', label: 'Conclusion claire sur l’indépendance', weight: 15, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_INDEP_CONF', label: 'Confusion incompatibilité et indépendance', reminder: 'Incompatibles : P(A ∩ B) = 0. Indépendants : P(A ∩ B) = P(A)·P(B).' },
    ],
  },
  {
    id: 'pgen_variable_aleatoire',
    theme: 'pgen_probas',
    title: 'Variable aléatoire discrète : Loi de probabilité, espérance et variance',
    shortTitle: 'Variable aléatoire (1G)',
    typicalPoints: 5,
    description:
      'Déterminer l’ensemble des valeurs de X, établir le tableau de la loi de probabilité, vérifier ∑p_i = 1 et calculer E(X) et σ(X).',
    scaffoldTemplate:
      "1) Valeurs prises par X : { ... }\n2) Loi de probabilité : P(X = x_i) = ... (somme = 1)\n3) Espérance : E(X) = ∑ x_i·p_i = ...\n4) Variance / Écart-type : V(X) = ∑ (x_i - E(X))²·p_i",
    criteria: [
      { id: 'c1', label: 'Loi de probabilité exacte (somme = 1)', weight: 40, blocking: true },
      { id: 'c2', label: 'Calcul exact de l’espérance E(X)', weight: 35, blocking: true },
      { id: 'c3', label: 'Calcul ou interprétation de V(X) / σ(X)', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_VA_SUM', label: 'La somme des probabilités de la loi ≠ 1', reminder: 'Vérifie toujours que ∑ P(X = x_i) = 1.' },
    ],
  },

  // ===================== PREMIÈRE GÉNÉRALE : TRIGONOMÉTRIE & GÉOMÉTRIE =====================
  {
    id: 'pgen_trigonometrie',
    theme: 'pgen_trigo_geo',
    title: 'Trigonométrie : Cercle trigonométrique, cos/sin et équations',
    shortTitle: 'Trigonométrie (1G)',
    typicalPoints: 4,
    description:
      'Placer des points sur le cercle trigonométrique, utiliser cos²(x) + sin²(x) = 1, parité/symétries et résoudre cos(x) = a ou sin(x) = b.',
    scaffoldTemplate:
      "1) Relation fondamentale : cos²(x) + sin²(x) = 1\n2) Signe selon le quadrant du cercle trigonométrique\n3) Solutions sur ]-π ; π] ou [0 ; 2π[.",
    criteria: [
      { id: 'c1', label: 'Valeurs remarquables et relation cos² + sin² = 1 exactes', weight: 45, blocking: true },
      { id: 'c2', label: 'Gestion correcte du signe / quadrant', weight: 35, blocking: true },
      { id: 'c3', label: 'Ensemble des solutions sur l’intervalle donné', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_TRIG_RAD', label: 'Erreur de quadrant ou d’oubli de symétrie', reminder: 'Sur [0 ; 2π[, cos(x) = cos(α) admet α et -α (modulo 2π).' },
    ],
  },
  {
    id: 'pgen_produit_scalaire',
    theme: 'pgen_trigo_geo',
    title: 'Produit scalaire : Orthogonalité, norme, Al-Kashi et repère',
    shortTitle: 'Produit scalaire (1G)',
    typicalPoints: 5,
    description:
      'Calculer un produit scalaire par les coordonnées (xx’+yy’), la formule u·v = ||u||·||v||·cos(θ) ou Al-Kashi, et prouver l’orthogonalité.',
    scaffoldTemplate:
      "1) Coordonnées des vecteurs : AB(...) et AC(...)\n2) Produit scalaire : AB·AC = x·x’ + y·y’ = ...\n3) Orthogonalité / Angle : AB·AC = 0 ⇔ (AB) ⊥ (AC).",
    criteria: [
      { id: 'c1', label: 'Calcul exact du produit scalaire', weight: 40, blocking: true },
      { id: 'c2', label: 'Déduction exacte d’orthogonalité, d’angle ou de longueur', weight: 40, blocking: true },
      { id: 'c3', label: 'Rédaction géométrique claire', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_PS_CONF', label: 'Confusion avec la colinéarité (xy’ - x’y)', reminder: 'Produit scalaire dans un RON : xx’ + yy’ (somme des produits).' },
    ],
  },
  {
    id: 'pgen_geometrie_reperee',
    theme: 'pgen_trigo_geo',
    title: 'Géométrie repérée : Équation cartésienne, vecteur normal et cercle',
    shortTitle: 'Droites & cercles (1G)',
    typicalPoints: 4,
    description:
      'Déterminer l’équation cartésienne ax + by + c = 0 d’une droite à partir d’un vecteur normal n(a;b) ou d’un cercle (x-x_0)² + (y-y_0)² = R².',
    scaffoldTemplate:
      "1) Vecteur normal n(a ; b) ⇒ ax + by + c = 0\n2) Passage par le point A(x_A ; y_A) ⇒ c = ...\n3) Intersection ou distance / équation de cercle.",
    criteria: [
      { id: 'c1', label: 'Identification correcte du vecteur normal ou du centre/rayon', weight: 40, blocking: true },
      { id: 'c2', label: 'Équation cartésienne exacte', weight: 40, blocking: true },
      { id: 'c3', label: 'Vérification du point ou intersection', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'PGEN_NORMAL_DIR', label: 'Confusion vecteur directeur (-b;a) et normal (a;b)', reminder: 'Pour ax + by + c = 0, n(a;b) est NORMAL et u(-b;a) est DIRECTEUR.' },
    ],
  },
];

export const PREMIERE_TECHNO_ARCHETYPES: readonly Archetype[] = [
  // ===================== PREMIÈRE TECHNO : AUTOMATISMES (6 pts) =====================
  {
    id: 'ptech_auto_proportions_evolutions',
    theme: 'ptech_automatismes',
    title: 'Automatismes : Proportions, pourcentages et évolutions successives',
    shortTitle: 'Proportions & évolutions (1T)',
    typicalPoints: 6,
    description:
      'Calculer une proportion, appliquer un taux d’évolution via le coefficient multiplicateur, et trouver un taux global ou réciproque sans calculatrice.',
    scaffoldTemplate:
      "1) Coefficient multiplicateur : CM = 1 + t/100 (ou 1 - t/100)\n2) Évolutions successives : CM_global = CM_1 × CM_2\n3) Taux réciproque : CM_rec = 1 / CM.",
    criteria: [
      { id: 'c1', label: 'Coefficients multiplicateurs exacts', weight: 45, blocking: true },
      { id: 'c2', label: 'Calcul exact du résultat final (taux ou valeur)', weight: 45, blocking: true },
      { id: 'c3', label: 'Justification rapide claire', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_ADD_PCT', label: 'Addition directe des pourcentages d’évolution', reminder: 'Les évolutions successives se MULTIPLIENT via les coefficients multiplicateurs, elles ne s’additionnent pas !' },
    ],
  },
  {
    id: 'ptech_auto_calcul_algebrique',
    theme: 'ptech_automatismes',
    title: 'Automatismes : Fractions, puissances, équations et lectures graphiques',
    shortTitle: 'Calculs & graphiques (1T)',
    typicalPoints: 6,
    description:
      'Effectuer des calculs numériques/fractionnaires, isoler une variable dans une formule, lire image/antécédent/coefficient directeur sur un graphique.',
    scaffoldTemplate:
      "Lecture directe ou résolution algébrique étape par étape.",
    criteria: [
      { id: 'c1', label: 'Exactitude numérique et algébrique', weight: 60, blocking: true },
      { id: 'c2', label: 'Lecture graphique correcte (image, antécédent, pente)', weight: 40, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_SLOPE', label: 'Confusion Δy/Δx et Δx/Δy pour le coefficient directeur', reminder: 'Coefficient directeur m = (y_B - y_A) / (x_B - x_A) = dénivelé / avance horizontale.' },
    ],
  },

  // ===================== PREMIÈRE TECHNO : SUITES =====================
  {
    id: 'ptech_suites_arithmetiques',
    theme: 'ptech_suites',
    title: 'Suites arithmétiques : Croissance linéaire et seuil (1ère Techno)',
    shortTitle: 'Suites arithmétiques (1T)',
    typicalPoints: 5,
    description:
      'Calculer les termes d’une suite arithmétique u_{n+1} = u_n + r, exprimer u_n en fonction de n et résoudre u_n ≥ S.',
    scaffoldTemplate:
      "1) u_1 = u_0 + r = ..., u_2 = ...\n2) Terme général : u_n = u_0 + n·r\n3) Seuil : résoudre u_0 + n·r ≥ S.",
    criteria: [
      { id: 'c1', label: 'Calcul exact des premiers termes et de la raison', weight: 35, blocking: true },
      { id: 'c2', label: 'Formule u_n = u_0 + nr exacte', weight: 35, blocking: true },
      { id: 'c3', label: 'Détermination du rang de dépassement', weight: 30, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_SUIT_RANGE', label: 'Erreur d’arrondi sur le rang n', reminder: 'Le rang n est un entier : si n ≥ 12,3, le premier rang est n = 13.' },
    ],
  },
  {
    id: 'ptech_suites_geometriques',
    theme: 'ptech_suites',
    title: 'Suites géométriques : Taux d’évolution annuel et tableur (1ère Techno)',
    shortTitle: 'Suites géométriques & tableur (1T)',
    typicalPoints: 5,
    description:
      'Modéliser une évolution en % par u_{n+1} = q·u_n, écrire une formule de tableur (=B2*1,03) et calculer u_n = u_0·q^n.',
    scaffoldTemplate:
      "1) Raison q = 1 + t/100 = ...\n2) Formule tableur : =B2*...\n3) Calcul de u_n = u_0 × q^n.",
    criteria: [
      { id: 'c1', label: 'Raison q exacte', weight: 35, blocking: true },
      { id: 'c2', label: 'Formule tableur syntaxiquement juste', weight: 30, blocking: false },
      { id: 'c3', label: 'Calcul exact du terme demandé', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'PTECH_EXCEL_EQ', label: 'Oubli du signe = dans la formule tableur', reminder: 'Toute formule de tableur commence obligatoirement par « = ».' },
    ],
  },

  // ===================== PREMIÈRE TECHNO : ANALYSE & DÉRIVATION =====================
  {
    id: 'ptech_fonctions_second_troisieme_degre',
    theme: 'ptech_analyse',
    title: 'Fonctions polynômes degré 2 et 3 : Racines, signe et courbe',
    shortTitle: 'Polynômes deg. 2 & 3 (1T)',
    typicalPoints: 5,
    description:
      'Exploiter la forme factorisée a(x - x_1)(x - x_2), résoudre f(x) = 0 et interpréter graphiquement le signe ou le sommet.',
    scaffoldTemplate:
      "1) Racines : annuler chaque facteur\n2) Tableau de signes\n3) Interprétation (bénéfice positif, seuil de rentabilité...).",
    criteria: [
      { id: 'c1', label: 'Résolution exacte de f(x) = 0', weight: 40, blocking: true },
      { id: 'c2', label: 'Tableau de signes exact', weight: 35, blocking: true },
      { id: 'c3', label: 'Interprétation contextualisée', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_PROD_NUL', label: 'Oubli d’une racine dans a(x-x1)(x-x2)=0', reminder: 'Un produit est nul si l’un au moins des facteurs est nul : donne toutes les racines.' },
    ],
  },
  {
    id: 'ptech_derivation_variations',
    theme: 'ptech_analyse',
    title: 'Dérivée d’un polynôme, signe de f’(x) et extremum (1ère Techno)',
    shortTitle: 'Dérivation & extremum (1T)',
    typicalPoints: 5,
    description:
      'Calculer f’(x) pour un polynôme de degré 2 ou 3, étudier son signe, dresser le tableau de variations et trouver le maximum/minimum.',
    scaffoldTemplate:
      "1) Dérivée : f’(x) = ...\n2) Signe de f’(x) : résoudre f’(x) = 0 puis tableau de signes\n3) Variations de f et valeur de l’extremum.",
    criteria: [
      { id: 'c1', label: 'Calcul exact de f’(x)', weight: 35, blocking: true },
      { id: 'c2', label: 'Signe de f’(x) correct', weight: 35, blocking: true },
      { id: 'c3', label: 'Tableau de variations et extremum exact', weight: 30, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_DERIV_CST', label: 'Dérivée d’une constante non annulée', reminder: 'La dérivée d’une constante vaut 0.' },
    ],
  },
  {
    id: 'ptech_tangente_cout_marginal',
    theme: 'ptech_analyse',
    title: 'Tangente et interprétation économique (coût marginal, vitesse)',
    shortTitle: 'Tangente & taux (1T)',
    typicalPoints: 4,
    description:
      'Lire graphiquement f’(a) grâce à une tangente tracée, déterminer l’équation y = f’(a)(x - a) + f(a) et interpréter f’(a).',
    scaffoldTemplate:
      "1) Coefficient directeur de la tangente : f’(a) = (y_B - y_A)/(x_B - x_A)\n2) Équation de la tangente : y = f’(a)(x - a) + f(a)\n3) Interprétation en contexte.",
    criteria: [
      { id: 'c1', label: 'Calcul exact du coefficient directeur f’(a)', weight: 40, blocking: true },
      { id: 'c2', label: 'Équation de la tangente correcte', weight: 35, blocking: true },
      { id: 'c3', label: 'Interprétation claire', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_TANG_PT', label: 'Mauvais choix de points sur la tangente', reminder: 'Prends deux points situés SUR LA TANGENTE (pas sur la courbe ailleurs qu’en a).' },
    ],
  },

  // ===================== PREMIÈRE TECHNO : PROBABILITÉS & STATS =====================
  {
    id: 'ptech_probas_tableau_croise',
    theme: 'ptech_probas',
    title: 'Tableau croisé d’effectifs et probabilités conditionnelles (1ère Techno)',
    shortTitle: 'Tableau croisé & P_A(B) (1T)',
    typicalPoints: 5,
    description:
      'Compléter un tableau d’effectifs à double entrée, calculer P(A), P(A ∩ B), P(A ∪ B) et des probabilités conditionnelles P_A(B).',
    scaffoldTemplate:
      "1) Compléter les totaux lignes/colonnes\n2) P(A ∩ B) = card(A ∩ B) / Total\n3) P_A(B) = card(A ∩ B) / card(A).",
    criteria: [
      { id: 'c1', label: 'Tableau d’effectifs complété sans erreur', weight: 30, blocking: true },
      { id: 'c2', label: 'Probabilité d’intersection/réunion exacte', weight: 35, blocking: true },
      { id: 'c3', label: 'Probabilité conditionnelle P_A(B) exacte', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'PTECH_COND_DENOM', label: 'Mauvais dénominateur pour P_A(B)', reminder: 'Pour P_A(B) (« sachant A »), le dénominateur est l’effectif de A, pas l’effectif total !' },
    ],
  },
  {
    id: 'ptech_probas_arbre_pondere',
    theme: 'ptech_probas',
    title: 'Arbre pondéré et probabilités totales (1ère Techno)',
    shortTitle: 'Arbre pondéré (1T)',
    typicalPoints: 5,
    description:
      'Compléter un arbre pondéré à 2 niveaux, calculer la probabilité d’un chemin et appliquer la formule des probabilités totales.',
    scaffoldTemplate:
      "1) Compléter chaque paire de branches (somme = 1)\n2) P(A ∩ B) = P(A) × P_A(B)\n3) P(B) = P(A ∩ B) + P(Ā ∩ B).",
    criteria: [
      { id: 'c1', label: 'Arbre complété avec somme = 1 à chaque nœud', weight: 30, blocking: true },
      { id: 'c2', label: 'Calcul exact d’intersection P(A ∩ B)', weight: 35, blocking: true },
      { id: 'c3', label: 'Probabilité totale P(B) exacte', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'PTECH_TREE_ADD', label: 'Addition le long d’un chemin au lieu de multiplier', reminder: 'Le long d’un chemin, on MULTIPLIE les probabilités ; entre plusieurs chemins, on ADDITIONNE.' },
    ],
  },
  {
    id: 'ptech_stats_ajustement',
    theme: 'ptech_probas',
    title: 'Statistiques à deux variables, point moyen et ajustement affine',
    shortTitle: 'Stats & ajustement affine (1T)',
    typicalPoints: 5,
    description:
      'Calculer le point moyen G(x̄ ; ȳ), utiliser l’équation de la droite d’ajustement y = ax + b pour réaliser une prévision.',
    scaffoldTemplate:
      "1) Point moyen : x̄ = ..., ȳ = ...\n2) Droite d’ajustement : y = ax + b (passe par G)\n3) Prévision : remplacer x par la valeur cible.",
    criteria: [
      { id: 'c1', label: 'Coordonnées du point moyen G exactes', weight: 35, blocking: true },
      { id: 'c2', label: 'Équation de droite d’ajustement ou vérification par G', weight: 35, blocking: true },
      { id: 'c3', label: 'Prévision numérique exacte et contextualisée', weight: 30, blocking: false },
    ],
    errorCodes: [
      { code: 'PTECH_STAT_MEAN', label: 'Erreur de moyenne pondérée / simple', reminder: 'Vérifie le nombre total d’observations N au dénominateur.' },
    ],
  },
];

import type { Archetype, ThemeId } from './types';
import { BREVET_ARCHETYPES } from './brevet-archetypes';
import {
  PREMIERE_GEN_ARCHETYPES,
  PREMIERE_TECHNO_ARCHETYPES,
} from './premiere-archetypes';

export const BAC_ARCHETYPES: readonly Archetype[] = [
  // ===================== SUITES NUMÉRIQUES (7) =====================
  {
    id: 'suites_rec_type1',
    theme: 'suites',
    title: 'Récurrence — Type 1 : Égalité directe',
    shortTitle: 'Récurrence (égalité)',
    typicalPoints: 1.5,
    description:
      'Démontrer par récurrence une formule explicite ou une égalité dépendant de n (ex. u_n = ...).',
    scaffoldTemplate:
      "Soit P(n) la propriété : « ... ».\nInitialisation : Pour n = 0, ...\nHérédité : Soit k ∈ ℕ fixé tel que P(k) soit vraie. Montrons P(k+1) : ...\nConclusion : Par principe de récurrence, pour tout n ∈ ℕ, ...",
    criteria: [
      { id: 'c1', label: 'Énoncé clair de la propriété P(n)', weight: 15, blocking: false },
      { id: 'c2', label: 'Initialisation vérifiée au premier rang', weight: 25, blocking: true },
      { id: 'c3', label: 'Hypothèse de récurrence bien quantifiée à un rang k fixé', weight: 20, blocking: true },
      { id: 'c4', label: 'Hérédité algébrique exacte utilisant HR pour prouver P(k+1)', weight: 30, blocking: true },
      { id: 'c5', label: 'Conclusion explicite par principe de récurrence', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'REC_NO_INIT', label: "Absence ou erreur d'initialisation", reminder: 'Toujours vérifier la propriété au premier rang (n = 0 ou n = 1) en calculant séparément les deux membres.' },
      { code: 'REC_QUANTIF_ALL_N', label: 'Hypothèse formulée « pour tout n »', reminder: "Dans l'hérédité, fixe un entier k (ou n) donné : ne suppose jamais que P(n) est vraie pour tout n." },
      { code: 'REC_CONFUSION_PN_UN', label: 'Confusion entre la propriété P(n) et le terme u_n', reminder: 'P(n) est une phrase logique (une égalité), pas un nombre : écris P(n) : « u_n = ... ».' },
      { code: 'REC_NO_CONCLUSION', label: 'Conclusion de récurrence manquante', reminder: 'Termine toujours par « Par principe de récurrence, pour tout n ∈ ℕ, ... ».' },
    ],
  },
  {
    id: 'suites_rec_type2',
    theme: 'suites',
    title: 'Récurrence — Type 2 : Inégalité depuis la suite',
    shortTitle: 'Récurrence (inégalité suite)',
    typicalPoints: 1.5,
    description:
      'Démontrer par récurrence une inégalité, un encadrement ou une monotonie directement à partir de la relation de récurrence.',
    scaffoldTemplate:
      "Soit P(n) : « ... ».\nInitialisation : Pour n = 0, ...\nHérédité : Soit k ∈ ℕ fixé tel que P(k) soit vraie. À partir de la relation de récurrence, ...\nConclusion : ...",
    criteria: [
      { id: 'c1', label: 'Énoncé clair de P(n)', weight: 15, blocking: false },
      { id: 'c2', label: 'Initialisation vérifiée numériquement', weight: 20, blocking: true },
      { id: 'c3', label: 'Hypothèse de récurrence fixée au rang k', weight: 20, blocking: true },
      { id: 'c4', label: 'Opérations sur les inégalités valides (signes, quotients positifs)', weight: 35, blocking: true },
      { id: 'c5', label: 'Conclusion explicite par récurrence', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'REC_NO_INIT', label: "Absence d'initialisation", reminder: 'Vérifie toujours le premier rang avant de lancer l’hérédité.' },
      { code: 'REC_QUANTIF_ALL_N', label: 'Quantification incorrecte de HR', reminder: 'Fixe un entier k donné : « Supposons P(k) vraie pour un entier k ≥ 0 fixé ».' },
      { code: 'INEQ_SIGN_ERROR', label: "Erreur de sens d'inégalité lors d'une opération", reminder: 'Multiplier ou diviser par un négatif (ou passer à l’inverse) change le sens de l’inégalité.' },
      { code: 'REC_NO_CONCLUSION', label: 'Conclusion de récurrence manquante', reminder: 'Termine toujours par « Par principe de récurrence, pour tout n ∈ ℕ, ... ».' },
    ],
  },
  {
    id: 'suites_rec_type3',
    theme: 'suites',
    title: 'Récurrence — Type 3 : Inégalité / monotonie via la fonction f',
    shortTitle: 'Récurrence (via fonction f)',
    typicalPoints: 1.5,
    description:
      'Démontrer par récurrence un encadrement ou la monotonie de (u_n) en appliquant le sens de variation de la fonction f associée (u_{n+1} = f(u_n)).',
    scaffoldTemplate:
      "Soit P(n) : « ... ».\nInitialisation : Pour n = 0, ...\nHérédité : Soit k ∈ ℕ fixé tel que P(k) soit vraie. Comme f est croissante sur [...], on applique f à l'inégalité : ...\nConclusion : ...",
    criteria: [
      { id: 'c1', label: 'Énoncé clair de la propriété P(n)', weight: 10, blocking: false },
      { id: 'c2', label: 'Initialisation vérifiée au premier rang', weight: 20, blocking: true },
      { id: 'c3', label: 'Hypothèse de récurrence quantifiée à un rang k fixé', weight: 20, blocking: true },
      { id: 'c4', label: 'Utilisation explicite du sens de variation de f sur le bon intervalle', weight: 40, blocking: true },
      { id: 'c5', label: 'Conclusion par principe de récurrence', weight: 10, blocking: false },
    ],
    errorCodes: [
      { code: 'REC_NO_INIT', label: "Absence d'initialisation", reminder: 'Calcule u_0 (et u_1 si monotonie) pour vérifier explicitement P(0).' },
      { code: 'REC_QUANTIF_ALL_N', label: 'Hypothèse formulée « pour tout n »', reminder: 'Fixe un rang k précis dans l’hypothèse de récurrence.' },
      { code: 'REC_CONFUSION_PN_UN', label: 'Confusion entre P(n) et u_n', reminder: 'Ne jamais écrire P(n) = u_n ; P(n) est l’inégalité complète.' },
      { code: 'REC_MISSING_MONOTONY_F', label: 'Oubli de citer la monotonie de f avant d’appliquer f', reminder: 'Pour passer de a ≤ u_k ≤ b à f(a) ≤ f(u_k) ≤ f(b), il est indispensable de préciser que f est croissante sur [a ; b].' },
      { code: 'REC_NO_CONCLUSION', label: 'Conclusion de récurrence manquante', reminder: 'Conclus explicitement pour tout entier naturel n.' },
    ],
  },
  {
    id: 'suites_aux_geom',
    theme: 'suites',
    title: 'Suite auxiliaire géométrique (v_n → u_n → limite)',
    shortTitle: 'Suite auxiliaire géométrique',
    typicalPoints: 2.0,
    description:
      'Montrer qu’une suite auxiliaire (v_n) est géométrique, exprimer v_n puis u_n en fonction de n, et en déduire la limite de (u_n).',
    scaffoldTemplate:
      "1) Pour tout n ∈ ℕ, v_{n+1} = ... = q × v_n donc (v_n) est géométrique de raison q = ... et de premier terme v_0 = ...\n2) Pour tout n ∈ ℕ, v_n = v_0 × q^n, d'où u_n = ...\n3) Comme -1 < q < 1, lim q^n = 0 donc lim u_n = ...",
    criteria: [
      { id: 'c1', label: 'Calcul rigoureux de v_{n+1} en fonction de v_n pour tout n', weight: 35, blocking: true },
      { id: 'c2', label: 'Raison q et premier terme v_0 explicitement identifiés', weight: 20, blocking: true },
      { id: 'c3', label: 'Expression explicite de v_n puis de u_n en fonction de n', weight: 25, blocking: true },
      { id: 'c4', label: 'Justification de la limite de q^n (encadrement de q) puis de u_n', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'GEO_NUMERIC_ONLY', label: 'Preuve faite sur quelques termes numériques au lieu de tout n', reminder: 'Calculer v_1/v_0 ne suffit pas : il faut exprimer v_{n+1} = q v_n pour tout entier n.' },
      { code: 'GEO_MISSING_V0', label: 'Premier terme v_0 oublié ou erroné', reminder: 'Précise toujours la raison q ET le premier terme v_0 avant d’écrire v_n = v_0 q^n.' },
      { code: 'LIM_Q_UNJUSTIFIED', label: 'Limite de q^n donnée sans justifier |q| < 1 ou q > 1', reminder: 'Justifie toujours lim(q^n) en précisant explicitement -1 < q < 1 (ou q > 1).' },
    ],
  },
  {
    id: 'suites_conv_monotone',
    theme: 'suites',
    title: 'Théorème de convergence monotone + point fixe',
    shortTitle: 'Convergence monotone & point fixe',
    typicalPoints: 1.5,
    description:
      'Déduire la convergence de (u_n) (croissante majorée / décroissante minorée) puis déterminer la limite via l’équation f(ℓ) = ℓ.',
    scaffoldTemplate:
      "La suite (u_n) est croissante et majorée par ... (ou décroissante et minorée par ...), donc d'après le théorème de convergence monotone, elle converge vers une limite finie ℓ.\nComme f est continue sur ..., ℓ vérifie f(ℓ) = ℓ. En résolvant ...",
    criteria: [
      { id: 'c1', label: 'Citation exacte des deux hypothèses (monotonie + borne adaptée)', weight: 35, blocking: true },
      { id: 'c2', label: 'Mention de la continuité de f pour passer à f(ℓ) = ℓ', weight: 25, blocking: true },
      { id: 'c3', label: 'Résolution exacte de f(ℓ) = ℓ et tri des solutions via l’encadrement de ℓ', weight: 40, blocking: true },
    ],
    errorCodes: [
      { code: 'TCM_WRONG_BOUND', label: 'Confusion majorée/minorée avec la monotonie', reminder: 'Une suite croissante doit être MAJORÉE ; une suite décroissante doit être MINORÉE.' },
      { code: 'FIXPOINT_NO_CONTINUITY', label: 'Passage à f(ℓ) = ℓ sans citer la continuité de f', reminder: 'La continuité de f sur l’intervalle contenant (u_n) est indispensable pour écrire f(ℓ) = ℓ.' },
      { code: 'FIXPOINT_UNFILTERED_ROOT', label: 'Solution parasite non écartée par l’encadrement de ℓ', reminder: 'Vérifie dans quel intervalle se situe ℓ grâce au passage à la limite dans l’inégalité sur u_n.' },
    ],
  },
  {
    id: 'suites_comparaison_gendarmes',
    theme: 'suites',
    title: 'Limites par comparaison / théorème des gendarmes',
    shortTitle: 'Comparaison / Gendarmes',
    typicalPoints: 1.0,
    description:
      'Déterminer une limite de suite par minoration/majoration ou encadrement par deux suites de même limite.',
    scaffoldTemplate:
      "Pour tout n ≥ ..., v_n ≤ u_n ≤ w_n.\nOr lim v_n = L et lim w_n = L.\nDonc d'après le théorème des gendarmes, lim u_n = L.",
    criteria: [
      { id: 'c1', label: 'Inégalité ou encadrement correctement posé à partir d’un rang', weight: 35, blocking: true },
      { id: 'c2', label: 'Limites des suites encadrantes correctement calculées et égales', weight: 40, blocking: true },
      { id: 'c3', label: 'Nom du théorème cité et conclusion rigoureuse', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'COMP_WRONG_DIRECTION', label: 'Inégalité dans le mauvais sens pour conclure à ±∞', reminder: 'Pour conclure +∞, il faut minorer u_n ≥ v_n avec lim v_n = +∞.' },
      { code: 'GENDARMES_DIFF_LIMITS', label: 'Limites des bornes non calculées ou différentes', reminder: 'Le théorème des gendarmes exige deux bornes qui tendent vers la MÊME limite finie L.' },
    ],
  },
  {
    id: 'suites_seuil_algo',
    theme: 'suites',
    title: 'Recherche de seuil (ln ou algorithme Python)',
    shortTitle: 'Seuil (ln / Python)',
    typicalPoints: 1.0,
    description:
      'Déterminer le plus petit entier n tel que u_n ≥ M (ou ≤ ε) à l’aide du logarithme népérien ou d’un algorithme Python (boucle while).',
    scaffoldTemplate:
      "Résolvons u_n ≤ ε : ... en appliquant ln (strictement croissante sur ]0 ; +∞[), on obtient n ≥ ... (attention au signe de ln(q)).\nLe plus petit entier est donc n_0 = ...",
    criteria: [
      { id: 'c1', label: 'Mise en inéquation ou condition de boucle while exacte', weight: 30, blocking: true },
      { id: 'c2', label: 'Gestion correcte du signe de ln(q) lors de la division (q ∈ ]0;1[)', weight: 40, blocking: true },
      { id: 'c3', label: 'Arrondi à l’entier supérieur (ou interprétation exacte de la sortie Python)', weight: 30, blocking: true },
    ],
    errorCodes: [
      { code: 'SEUIL_LN_NEGATIVE_SIGN', label: 'Division par ln(q) < 0 sans inverser le sens de l’inégalité', reminder: 'Lorsque 0 < q < 1, ln(q) est NÉGATIF : diviser par ln(q) inverse le sens de l’inégalité !' },
      { code: 'SEUIL_WRONG_ROUNDING', label: 'Mauvais arrondi de l’entier seuil', reminder: 'Si n > 14,2, le plus petit entier est 15 (pas 14).' },
      { code: 'PYTHON_WHILE_CONDITION', label: 'Condition de boucle while inversée', reminder: 'La boucle while continue TANT QUE l’objectif n’est PAS encore atteint.' },
    ],
  },
  {
    id: 'suites_python',
    theme: 'suites',
    title: 'Algorithme Python sur les suites (while, for, trace & correction)',
    shortTitle: 'Python & suites',
    typicalPoints: 1.5,
    description:
      'Compléter, exécuter pas à pas (tableau de trace), corriger ou interpréter un script Python calculant un terme u_n, une somme S_n ou un seuil (boucle while / for).',
    scaffoldTemplate:
      "1) Initialisation : n = 0, u = u_0 (ou S = u_0).\n2) Boucle : while (condition de continuation) : mise à jour de u puis n = n + 1.\n3) Trace / interprétation : le script renvoie ...",
    criteria: [
      { id: 'c1', label: 'Initialisation et condition de boucle (while / range) exactes', weight: 35, blocking: true },
      { id: 'c2', label: 'Ordre et formules de mise à jour des variables corrects', weight: 40, blocking: true },
      { id: 'c3', label: 'Trace d’exécution ou interprétation de la valeur renvoyée exacte', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'PYTHON_WHILE_CONDITION', label: 'Condition de boucle while inversée', reminder: 'Une boucle while s’exécute TANT QUE la condition est vraie : pour dépasser S, on écrit while u < S (ou while u <= S).' },
      { code: 'PYTHON_VAR_ORDER', label: 'Ordre de mise à jour de variables couplées erroné', reminder: 'Si w_{n+1} dépend de u_n, mets à jour W AVANT de modifier U (ou utilise une variable temporaire).' },
      { code: 'PYTHON_RANGE_OFF_BY_ONE', label: 'Décalage d’indice dans range(1, n+1)', reminder: 'En Python, range(1, n+1) parcourt 1, 2, ..., n (la borne supérieure est exclue).' },
    ],
  },

  // ===================== FONCTIONS & ANALYSE (9) =====================
  {
    id: 'analyse_variations_limites',
    theme: 'analyse',
    title: 'Dérivation, étude de variations et limites (exp / ln)',
    shortTitle: 'Variations & limites',
    typicalPoints: 2.0,
    description:
      'Calculer des limites (avec croissances comparées), dériver une fonction (produit, quotient, composée), étudier le signe de f\' et dresser le tableau de variations.',
    scaffoldTemplate:
      "1) Limites aux bornes (croissances comparées si FI).\n2) f est dérivable sur I et f'(x) = ...\n3) Étude du signe de f'(x) et tableau de variations complet.",
    criteria: [
      { id: 'c1', label: 'Calcul exact des limites et levée rigoureuse des formes indéterminées', weight: 30, blocking: true },
      { id: 'c2', label: 'Formule de dérivée exacte (produit/quotient/composée)', weight: 35, blocking: true },
      { id: 'c3', label: 'Étude justifiée du signe de f\'(x) et cohérence du tableau de variations', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'DERIV_CHAIN_RULE', label: 'Oubli du facteur u\' dans la dérivée composée (e^u ou ln(u))', reminder: '(e^u)\' = u\' e^u et (ln(u))\' = u\' / u.' },
      { code: 'LIM_FI_UNRESOLVED', label: 'Forme indéterminée non levée', reminder: 'Factorise par le terme dominant et cite explicitement la croissance comparée utilisée.' },
      { code: 'SIGN_UNJUSTIFIED', label: 'Signe de f\'(x) affirmé sans justification', reminder: 'Précise toujours le signe de chaque facteur (ex. e^x > 0 pour tout x).' },
    ],
  },
  {
    id: 'analyse_tvi',
    theme: 'analyse',
    title: 'Théorème des Valeurs Intermédiaires (TVI + unicité/encadrement)',
    shortTitle: 'TVI & unicité de α',
    typicalPoints: 1.5,
    description:
      'Montrer l’existence et l’unicité d’une solution α à l’équation f(x) = k sur un intervalle et en donner un encadrement.',
    scaffoldTemplate:
      "Sur l'intervalle I :\n• f est continue sur I (car dérivable) ;\n• f est strictement monotone (croissante/décroissante) sur I ;\n• k est compris entre les bornes/limites de f sur I.\nD'après le corollaire du TVI, l'équation f(x) = k admet une unique solution α ∈ I.",
    criteria: [
      { id: 'c1', label: 'Continuité de f sur l’intervalle explicitement justifiée', weight: 25, blocking: true },
      { id: 'c2', label: 'Stricte monotonie de f sur l’intervalle précisée', weight: 25, blocking: true },
      { id: 'c3', label: 'Vérification que la cible k appartient à l’intervalle image', weight: 30, blocking: true },
      { id: 'c4', label: 'Conclusion d’existence et unicité + encadrement numérique si demandé', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'TVI_NO_CONTINUITY', label: 'Oubli de l’hypothèse de continuité', reminder: 'Le TVI exige la continuité de f sur l’intervalle considéré.' },
      { code: 'TVI_NO_STRICT_MONOTONY', label: 'Oubli de la stricte monotonie pour l’unicité', reminder: 'Sans stricte monotonie, le TVI prouve l’existence mais PAS l’unicité.' },
      { code: 'TVI_BOUNDS_MISSING', label: 'Images/limites aux bornes non vérifiées par rapport à k', reminder: 'Calcule explicitement les valeurs ou limites aux bornes pour prouver que k est bien entre elles.' },
    ],
  },
  {
    id: 'analyse_convexite',
    theme: 'analyse',
    title: 'Convexité, concavité et point d’inflexion (f\'\')',
    shortTitle: 'Convexité & inflexion',
    typicalPoints: 1.5,
    description:
      'Calculer la dérivée seconde f\'\'(x), étudier son signe, en déduire la convexité/concavité de f et les coordonnées d’un point d’inflexion.',
    scaffoldTemplate:
      "f est deux fois dérivable sur I et f''(x) = ...\nSigne de f''(x) : f est convexe lorsque f''(x) ≥ 0 et concave lorsque f''(x) ≤ 0.\nComme f'' s'annule en changeant de signe en x_0, le point (x_0 ; f(x_0)) est un point d'inflexion.",
    criteria: [
      { id: 'c1', label: 'Calcul exact de f\'\'(x)', weight: 35, blocking: true },
      { id: 'c2', label: 'Étude exacte du signe de f\'\'(x) et lien signe ↔ convexité/concavité', weight: 35, blocking: true },
      { id: 'c3', label: 'Justification du changement de signe de f\'\' pour le point d’inflexion (et ordonnée f(x_0))', weight: 30, blocking: true },
    ],
    errorCodes: [
      { code: 'CONVEX_SIGN_CONFUSION', label: 'Confusion entre f\'\' ≥ 0 (convexe) et f\'\' ≤ 0 (concave)', reminder: 'f\'\' ≥ 0 ⇔ f est convexe (courbe au-dessus de ses tangentes).' },
      { code: 'INFLEXION_NO_SIGN_CHANGE', label: 'Oubli de vérifier que f\'\' change de signe', reminder: 'f\'\'(x_0) = 0 ne suffit pas : il faut que f\'\' s’annule EN CHANGEANT DE SIGNE.' },
    ],
  },
  {
    id: 'analyse_tangente_position',
    theme: 'analyse',
    title: 'Équation de tangente et position relative',
    shortTitle: 'Tangente & position relative',
    typicalPoints: 1.0,
    description:
      'Déterminer l’équation réduite d’une tangente T_a et étudier la position relative de la courbe C_f par rapport à T_a (ou à une droite).',
    scaffoldTemplate:
      "T_a a pour équation y = f'(a)(x - a) + f(a) = ...\nPour la position relative, on étudie le signe de d(x) = f(x) - y (ou on utilise la convexité sur I).",
    criteria: [
      { id: 'c1', label: 'Formule de la tangente y = f\'(a)(x - a) + f(a) appliquée sans erreur', weight: 40, blocking: true },
      { id: 'c2', label: 'Méthode valide de position relative (signe de f(x) - (mx+p) ou convexité)', weight: 40, blocking: true },
      { id: 'c3', label: 'Conclusion géométrique claire (au-dessus / en dessous + point de contact)', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'TANGENT_FORMULA_ERROR', label: 'Erreur dans la formule y = f\'(a)(x - a) + f(a)', reminder: 'Écris toujours la formule générale avant de remplacer a, f(a) et f\'(a).' },
      { code: 'POSITION_NO_DIFFERENCE', label: 'Position relative conclue sans signe de différence ni convexité', reminder: 'Étudie le signe de f(x) - (mx + p) ou invoque la convexité/concavité de f.' },
    ],
  },
  {
    id: 'analyse_equa_diff',
    theme: 'analyse',
    title: 'Équations différentielles (y\' = ay + b, y\' = ay + f)',
    shortTitle: 'Équations différentielles',
    typicalPoints: 1.5,
    description:
      'Résoudre une équation différentielle linéaire d’ordre 1, vérifier une solution particulière et déterminer la constante avec une condition initiale.',
    scaffoldTemplate:
      "1) Solutions de (E_0) y' = ay : y(x) = C e^{ax} (C ∈ ℝ).\n2) Solution particulière g(x) vérifiée dans (E).\n3) Solutions générales de (E) : y(x) = C e^{ax} + g(x).\n4) Condition initiale y(x_0) = y_0 ⇒ C = ...",
    criteria: [
      { id: 'c1', label: 'Vérification rigoureuse de la solution particulière (ou formule -b/a)', weight: 30, blocking: true },
      { id: 'c2', label: 'Ensemble des solutions générales avec constante C ∈ ℝ', weight: 35, blocking: true },
      { id: 'c3', label: 'Détermination exacte de C grâce à la condition initiale', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'ED_SIGN_PARTICULAR', label: 'Erreur de signe sur la solution particulière -b/a', reminder: 'Pour y\' = ay + b (a ≠ 0), la constante particulière vaut -b/a (vérifie en réinjectant).' },
      { code: 'ED_MISSING_CONSTANT_C', label: 'Oubli de la constante C ∈ ℝ ou mauvais usage de la condition initiale', reminder: 'Détermine C à partir de la solution générale complète (avec la solution particulière incluse).' },
    ],
  },
  {
    id: 'analyse_primitives_integrales',
    theme: 'analyse',
    title: 'Primitives et calcul d’intégrale / aire',
    shortTitle: 'Primitives & intégrales',
    typicalPoints: 1.5,
    description:
      'Vérifier ou trouver une primitive F de f, calculer une intégrale ∫_a^b f(x) dx et l’interpréter en aire.',
    scaffoldTemplate:
      "F est dérivable et F'(x) = f(x) donc F est une primitive de f.\n∫_a^b f(x) dx = [F(x)]_a^b = F(b) - F(a) = ...",
    criteria: [
      { id: 'c1', label: 'Primitive F exacte (ou vérification par dérivation F\' = f)', weight: 40, blocking: true },
      { id: 'c2', label: 'Calcul exact de F(b) - F(a) avec respect des signes', weight: 40, blocking: true },
      { id: 'c3', label: 'Justification du signe de f ≥ 0 si interprétation en aire', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'INT_BOUNDS_SWAPPED', label: 'Bornes inversées : F(a) - F(b) au lieu de F(b) - F(a)', reminder: 'Toujours « borne du haut moins borne du bas » : F(b) - F(a).' },
      { code: 'AREA_SIGN_UNCHECKED', label: 'Aire assimilée à l’intégrale sans vérifier f ≥ 0', reminder: 'L’intégrale vaut l’aire sous la courbe uniquement lorsque f est continue et POSITIVE sur [a ; b].' },
    ],
  },
  {
    id: 'analyse_ipp',
    theme: 'analyse',
    title: 'Intégration par parties (IPP)',
    shortTitle: 'Intégration par parties',
    typicalPoints: 1.5,
    description:
      'Calculer une intégrale ou établir une relation de récurrence sur des intégrales à l’aide d’une intégration par parties.',
    scaffoldTemplate:
      "On pose u(x) = ... et v'(x) = ..., de classe C^1 (dérivables à dérivées continues) sur [a ; b].\nAlors u'(x) = ... et v(x) = ...\nPar IPP : ∫_a^b u(x)v'(x) dx = [u(x)v(x)]_a^b - ∫_a^b u'(x)v(x) dx.",
    criteria: [
      { id: 'c1', label: 'Choix pertinent de u et v\' et mention de continuité des dérivées (C¹)', weight: 25, blocking: false },
      { id: 'c2', label: 'Calcul exact de u\' et d’une primitive v', weight: 30, blocking: true },
      { id: 'c3', label: 'Application exacte de la formule [uv]_a^b - ∫ u\'v et simplification finale', weight: 45, blocking: true },
    ],
    errorCodes: [
      { code: 'IPP_SIGN_ERROR', label: 'Erreur de signe dans [uv] - ∫ u\'v', reminder: 'N’oublie pas le signe MOINS devant la seconde intégrale et les parenthèses au crochet.' },
      { code: 'IPP_WRONG_UV_CHOICE', label: 'Mauvais choix u / v\' (ex. intégrer ln(x) au lieu de le dériver)', reminder: 'En général on dérive ln(x) ou les polynômes, et on intègre e^{ax}.' },
    ],
  },
  {
    id: 'analyse_suites_integrales',
    theme: 'analyse',
    title: 'Suites d’intégrales / encadrement d’intégrale',
    shortTitle: 'Suites d’intégrales',
    typicalPoints: 1.5,
    description:
      'Étudier le signe, la monotonie ou la limite d’une suite définie par une intégrale I_n = ∫_a^b f_n(x) dx via positivité/croissance de l’intégrale.',
    scaffoldTemplate:
      "Pour tout x ∈ [a ; b], ... ≤ f_n(x) ≤ ...\nPar croissance (ou positivité) de l'intégrale avec a ≤ b, on intègre entre a et b : ...",
    criteria: [
      { id: 'c1', label: 'Inégalité ponctuelle établie pour tout x ∈ [a ; b]', weight: 35, blocking: true },
      { id: 'c2', label: 'Citation de la positivité/croissance de l’intégrale (avec a ≤ b)', weight: 30, blocking: true },
      { id: 'c3', label: 'Calcul exact des intégrales bornantes et conclusion (monotonie / limite)', weight: 35, blocking: true },
    ],
    errorCodes: [
      { code: 'INT_ORDER_UNSTATED', label: 'Croissance de l’intégrale utilisée sans préciser a ≤ b', reminder: 'L’ordre des bornes (a ≤ b) est nécessaire pour conserver le sens de l’inégalité.' },
      { code: 'INT_INTEGRATE_OUTSIDE_DOMAIN', label: 'Inégalité non vérifiée sur tout l’intervalle [a ; b]', reminder: 'Vérifie le signe de la différence pour TOUT x de [a ; b].' },
    ],
  },
  {
    id: 'analyse_lecture_algo',
    theme: 'analyse',
    title: 'Lecture graphique & algorithme (dichotomie / balayage)',
    shortTitle: 'Lecture graphique & algo',
    typicalPoints: 1.0,
    description:
      'Exploiter une courbe (signe de f, f\', f\'\', tangentes) ou compléter/interpréter un algorithme Python de dichotomie ou balayage.',
    scaffoldTemplate:
      "1) Lecture graphique justifiée (coefficient directeur, concavité, signe).\n2) En sortie, l'algorithme renvoie un encadrement d'amplitude ... de α.",
    criteria: [
      { id: 'c1', label: 'Lien exact entre propriété graphique et dérivée / dérivée seconde', weight: 40, blocking: true },
      { id: 'c2', label: 'Conditions et mises à jour correctes dans la boucle de dichotomie/balayage', weight: 40, blocking: true },
      { id: 'c3', label: 'Interprétation précise de la valeur renvoyée et de sa précision', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'DICHOTOMIE_BRANCH_SWAP', label: 'Affectation a = m / b = m inversée dans la dichotomie', reminder: 'Vérifie le signe de f(a)·f(m) (ou le sens de variation de f) pour savoir quel bord remplacer par m.' },
      { code: 'GRAPH_F_VS_FPRIME', label: 'Confusion entre lecture sur C_f et lecture sur C_{f\'}', reminder: 'Les variations de f se lisent sur le SIGNE de f\', et la convexité de f sur les variations de f\'.' },
    ],
  },

  // ===================== PROBABILITÉS & DÉNOMBREMENT (6) =====================
  {
    id: 'proba_arbre_totales',
    theme: 'probabilites',
    title: 'Arbre pondéré, probabilités conditionnelles et totales',
    shortTitle: 'Arbre & probas totales',
    typicalPoints: 1.5,
    description:
      'Modéliser une situation par un arbre pondéré, calculer une intersection P(A ∩ B) et appliquer la formule des probabilités totales.',
    scaffoldTemplate:
      "Les événements A et Ā forment une partition de l'univers.\nD'après la formule des probabilités totales : P(B) = P(A ∩ B) + P(Ā ∩ B) = P(A)P_A(B) + P(Ā)P_Ā(B) = ...",
    criteria: [
      { id: 'c1', label: 'Traduction exacte de l’énoncé en probabilités simples et conditionnelles', weight: 30, blocking: true },
      { id: 'c2', label: 'Citation de la partition et de la formule des probabilités totales', weight: 30, blocking: true },
      { id: 'c3', label: 'Calcul numérique exact et notation probabiliste rigoureuse', weight: 40, blocking: true },
    ],
    errorCodes: [
      { code: 'PROBA_CONFUSION_INTER_COND', label: 'Confusion entre P(A ∩ B) et P_A(B)', reminder: '« Sachant A » = P_A(B) ; « A et B » = P(A ∩ B) = P(A) × P_A(B).' },
      { code: 'PROBA_TOTAL_NO_PARTITION', label: 'Formule des probabilités totales non nommée ou incomplète', reminder: 'Cite explicitement la partition de l’univers avant d’additionner les branches.' },
    ],
  },
  {
    id: 'proba_bayes',
    theme: 'probabilites',
    title: 'Formule de Bayes (inverser un conditionnement)',
    shortTitle: 'Bayes (conditionnement inversé)',
    typicalPoints: 1.0,
    description:
      'Calculer P_B(A) à partir de P(A ∩ B) et P(B) précédemment calculée.',
    scaffoldTemplate:
      "On cherche P_B(A) = P(A ∩ B) / P(B) = ...",
    criteria: [
      { id: 'c1', label: 'Identification correcte de l’événement conditionnant (P_B(A) vs P_A(B))', weight: 40, blocking: true },
      { id: 'c2', label: 'Formule P_B(A) = P(A ∩ B) / P(B) correctement posée', weight: 30, blocking: true },
      { id: 'c3', label: 'Calcul exact et arrondi conforme à la consigne', weight: 30, blocking: true },
    ],
    errorCodes: [
      { code: 'BAYES_INVERTED', label: 'Conditionnement inversé (calcul de P_A(B) au lieu de P_B(A))', reminder: 'Repère bien « sachant que... » : c’est cet événement qui va en indice et au dénominateur.' },
      { code: 'PROBA_ROUNDING_ERROR', label: 'Erreur d’arrondi ou résultat hors de [0 ; 1]', reminder: 'Une probabilité appartient toujours à [0 ; 1] ; utilise les valeurs exactes intermédiaires avant d’arrondir.' },
    ],
  },
  {
    id: 'proba_binomiale',
    theme: 'probabilites',
    title: 'Loi binomiale (justification, calculs, espérance)',
    shortTitle: 'Loi binomiale',
    typicalPoints: 1.5,
    description:
      'Justifier qu’une variable aléatoire X suit une loi binomiale B(n ; p), calculer P(X = k) ou P(X ≥ k) et l’espérance E(X).',
    scaffoldTemplate:
      "On répète n fois de manière identique et indépendante une épreuve de Bernoulli de succès « ... » de probabilité p = ...\nX compte le nombre de succès, donc X suit la loi binomiale B(n ; p).\nE(X) = np = ...",
    criteria: [
      { id: 'c1', label: 'Justification complète (n répétitions identiques et indépendantes, 2 issues, succès p)', weight: 35, blocking: true },
      { id: 'c2', label: 'Paramètres n et p exacts', weight: 25, blocking: true },
      { id: 'c3', label: 'Calcul exact (y compris passage à l’événement contraire 1 - P(X ≤ k-1))', weight: 40, blocking: true },
    ],
    errorCodes: [
      { code: 'BINOM_NO_INDEPENDENCE', label: 'Oubli de citer l’indépendance ou le caractère identique des répétitions', reminder: 'Cite systématiquement : « n répétitions identiques et indépendantes d’une épreuve de Bernoulli de paramètre p ».' },
      { code: 'BINOM_COMPLEMENT_SHIFT', label: 'Décalage d’indice sur l’événement contraire (P(X ≥ 1) ou P(X ≥ k))', reminder: 'Pour X entier, P(X ≥ k) = 1 - P(X ≤ k - 1), et P(X ≥ 1) = 1 - P(X = 0).' },
    ],
  },
  {
    id: 'proba_seuil_binomiale',
    theme: 'probabilites',
    title: 'Recherche de seuil sur loi binomiale (avec ln)',
    shortTitle: 'Seuil loi binomiale (ln)',
    typicalPoints: 1.0,
    description:
      'Trouver le plus petit entier n tel que P(X ≥ 1) ≥ s (i.e. 1 - (1 - p)^n ≥ s) à l’aide de la fonction ln.',
    scaffoldTemplate:
      "P(X ≥ 1) ≥ s ⇔ 1 - (1 - p)^n ≥ s ⇔ (1 - p)^n ≤ 1 - s.\nEn appliquant ln (strictement croissante) puis en divisant par ln(1 - p) < 0, on obtient n ≥ ...",
    criteria: [
      { id: 'c1', label: 'Traduction exacte P(X ≥ 1) = 1 - (1 - p)^n', weight: 35, blocking: true },
      { id: 'c2', label: 'Inversion du sens de l’inégalité en divisant par ln(1 - p) < 0', weight: 40, blocking: true },
      { id: 'c3', label: 'Entier seuil arrondi correctement à l’entier supérieur', weight: 25, blocking: true },
    ],
    errorCodes: [
      { code: 'SEUIL_LN_NEGATIVE_SIGN', label: 'Oubli d’inverser le sens lors de la division par ln(1 - p) < 0', reminder: 'Comme 0 < 1 - p < 1, ln(1 - p) est strictement négatif : le sens de l’inégalité change !' },
      { code: 'SEUIL_WRONG_ROUNDING', label: 'Mauvais arrondi du plus petit entier n', reminder: 'Prends toujours l’entier immédiatement supérieur lorsque n ≥ décimal.' },
    ],
  },
  {
    id: 'proba_somme_tchebychev',
    theme: 'probabilites',
    title: 'Somme de VA, linéarité & Bienaymé-Tchebychev',
    shortTitle: 'Somme VA & Tchebychev',
    typicalPoints: 1.5,
    description:
      'Calculer espérance et variance d’une somme/moyenne de variables indépendantes et majorer une probabilité par l’inégalité de Bienaymé-Tchebychev ou de concentration.',
    scaffoldTemplate:
      "E(S_n) = n E(X), et par indépendance V(S_n) = n V(X) (ou V(M_n) = V(X)/n).\nD'après l'inégalité de Bienaymé-Tchebychev : P(|Y - E(Y)| ≥ δ) ≤ V(Y) / δ².",
    criteria: [
      { id: 'c1', label: 'Linéarité de l’espérance et variance (mention de l’indépendance pour V)', weight: 35, blocking: true },
      { id: 'c2', label: 'Formule de Bienaymé-Tchebychev / concentration exactement posée (δ² au dénominateur)', weight: 40, blocking: true },
      { id: 'c3', label: 'Déduction correcte (passage au contraire ou seuil sur n)', weight: 25, blocking: true },
    ],
    errorCodes: [
      { code: 'VAR_NO_INDEPENDENCE', label: 'Additivité de la variance utilisée sans citer l’indépendance', reminder: 'E(X+Y) = E(X)+E(Y) est toujours vrai, mais V(X+Y) = V(X)+V(Y) exige l’INDÉPENDANCE.' },
      { code: 'TCHEBY_FORGOT_SQUARE', label: 'Oubli du carré δ² ou erreur sur V(aX) = a²V(X)', reminder: 'V(aX) = a² V(X) et le dénominateur de Bienaymé-Tchebychev est δ².' },
    ],
  },
  {
    id: 'proba_denombrement',
    theme: 'probabilites',
    title: 'Dénombrement & combinatoire',
    shortTitle: 'Dénombrement',
    typicalPoints: 1.0,
    description:
      'Choisir le bon modèle de dénombrement (k-uplets, arrangements, permutations, combinaisons) et calculer le nombre de cas ou une probabilité en équiprobabilité.',
    scaffoldTemplate:
      "L'ordre importe / n'importe pas, avec / sans répétition : il s'agit de ...\nNombre de cas = ...",
    criteria: [
      { id: 'c1', label: 'Choix correct du modèle (ordre oui/non, répétition oui/non)', weight: 45, blocking: true },
      { id: 'c2', label: 'Formule et calcul numérique exacts', weight: 35, blocking: true },
      { id: 'c3', label: 'Division par le cardinal de l’univers en cas d’équiprobabilité', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'COMB_ORDER_CONFUSION', label: 'Confusion combinaison (sans ordre) vs arrangement/k-uplet (avec ordre)', reminder: 'Demande-toi toujours : 1) L’ordre compte-t-il ? 2) Les répétitions sont-elles autorisées ?' },
      { code: 'COMB_OVERCOUNT', label: 'Double comptage ou oubli d’un cas disjoint', reminder: 'Découpe en cas disjoints (principe additif) ou passe par le complémentaire.' },
    ],
  },

  // ===================== GÉOMÉTRIE DANS L'ESPACE (6) =====================
  {
    id: 'espace_vecteurs_bases',
    theme: 'espace',
    title: 'Vecteurs, colinéarité, coplanarité et bases',
    shortTitle: 'Vecteurs & coplanarité',
    typicalPoints: 1.0,
    description:
      'Calculer des coordonnées de vecteurs, prouver que 3 points définissent un plan (non alignés) ou qu’un vecteur est combinaison linéaire de deux autres.',
    scaffoldTemplate:
      "Vecteur AB = (x_B - x_A ; y_B - y_A ; z_B - z_A) et AC = ...\nLes coordonnées ne sont pas proportionnelles, donc AB et AC ne sont pas colinéaires : A, B, C définissent bien un plan.",
    criteria: [
      { id: 'c1', label: 'Coordonnées exactes des vecteurs', weight: 30, blocking: true },
      { id: 'c2', label: 'Test rigoureux de non-proportionnalité ou résolution du système linéaire', weight: 45, blocking: true },
      { id: 'c3', label: 'Conclusion géométrique claire (non alignés / coplanaires / base)', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'VEC_COORD_ORDER', label: 'Erreur de signe dans les coordonnées (A - B au lieu de B - A)', reminder: 'Les coordonnées de AB sont toujours (x_B - x_A ; y_B - y_A ; z_B - z_A).' },
      { code: 'COPLANAR_INCOMPLETE_CHECK', label: 'Vérification sur 2 coordonnées seulement au lieu de 3', reminder: 'Un système de coplanarité (ou colinéarité) doit être vérifié sur les TROIS coordonnées x, y, z.' },
    ],
  },
  {
    id: 'espace_orthogonalite_normal',
    theme: 'espace',
    title: 'Produit scalaire, orthogonalité & vecteur normal',
    shortTitle: 'Orthogonalité & vecteur normal',
    typicalPoints: 1.5,
    description:
      'Montrer que deux droites sont orthogonales ou qu’un vecteur n est normal à un plan (ABC) en vérifiant deux produits scalaires nuls avec deux vecteurs non colinéaires.',
    scaffoldTemplate:
      "1) AB et AC ne sont pas colinéaires (base du plan (ABC)).\n2) n · AB = ... = 0 et n · AC = ... = 0.\nDonc n est orthogonal à deux vecteurs directeurs non colinéaires du plan (ABC) : n est normal à (ABC).",
    criteria: [
      { id: 'c1', label: 'Vérification que les deux vecteurs du plan sont non colinéaires', weight: 25, blocking: true },
      { id: 'c2', label: 'Calcul exact des deux produits scalaires n · u = 0 et n · v = 0', weight: 50, blocking: true },
      { id: 'c3', label: 'Conclusion explicite que n est normal au plan', weight: 25, blocking: false },
    ],
    errorCodes: [
      { code: 'NORMAL_ONE_VECTOR_ONLY', label: 'Orthogonalité vérifiée sur un seul vecteur du plan', reminder: 'Il faut être orthogonal à DEUX vecteurs NON COLINÉAIRES du plan.' },
      { code: 'NORMAL_NO_NONCOLINEAR', label: 'Non-colinéarité des deux vecteurs du plan non mentionnée', reminder: 'Précise toujours que les deux vecteurs du plan ne sont pas colinéaires.' },
    ],
  },
  {
    id: 'espace_equation_plan',
    theme: 'espace',
    title: 'Équation cartésienne d’un plan',
    shortTitle: 'Équation cartésienne de plan',
    typicalPoints: 1.0,
    description:
      'Déterminer une équation cartésienne ax + by + cz + d = 0 d’un plan à partir d’un vecteur normal et d’un point.',
    scaffoldTemplate:
      "Comme n(a ; b ; c) est normal au plan P, une équation cartésienne de P est ax + by + cz + d = 0.\nOr A ∈ P donc a x_A + b y_A + c z_A + d = 0 ⇒ d = ...",
    criteria: [
      { id: 'c1', label: 'Utilisation correcte des coordonnées du vecteur normal (a, b, c)', weight: 35, blocking: true },
      { id: 'c2', label: 'Substitution d’un point du plan pour calculer d sans erreur de signe', weight: 45, blocking: true },
      { id: 'c3', label: 'Écriture finale de l’équation avec = 0', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'PLAN_SIGN_D', label: 'Erreur de signe dans le calcul de d', reminder: 'Vérifie ton équation finale en remplaçant (x, y, z) par les coordonnées du point A : tu dois trouver 0 !' },
      { code: 'PLAN_MISSING_EQ_ZERO', label: 'Oubli de « = 0 » dans l’équation cartésienne', reminder: 'Une équation cartésienne est une égalité : ax + by + cz + d = 0.' },
    ],
  },
  {
    id: 'espace_droite_intersection',
    theme: 'espace',
    title: 'Représentation paramétrique & intersection droite/plan',
    shortTitle: 'Droite paramétrique & intersection',
    typicalPoints: 1.5,
    description:
      'Écrire une représentation paramétrique de droite et déterminer les coordonnées du point d’intersection d’une droite et d’un plan.',
    scaffoldTemplate:
      "d passe par A(x_A;y_A;z_A) et de vecteur directeur u(α;β;γ) :\n{ x = x_A + αt ; y = y_A + βt ; z = z_A + γt } (t ∈ ℝ).\nOn injecte dans l'équation du plan P → on trouve t = ... puis les coordonnées du point d'intersection.",
    criteria: [
      { id: 'c1', label: 'Représentation paramétrique exacte avec t ∈ ℝ', weight: 35, blocking: true },
      { id: 'c2', label: 'Substitution dans l’équation cartésienne du plan et résolution en t', weight: 35, blocking: true },
      { id: 'c3', label: 'Recalcul exact des 3 coordonnées (x, y, z) du point d’intersection', weight: 30, blocking: true },
    ],
    errorCodes: [
      { code: 'PARAM_NO_T_IN_R', label: 'Oubli de préciser t ∈ ℝ', reminder: 'Indique toujours « t ∈ ℝ » à côté du système paramétrique.' },
      { code: 'INTER_STOPPED_AT_T', label: 'Réponse arrêtée à la valeur de t sans calculer (x, y, z)', reminder: 'Une fois t trouvé, réinjecte-le dans le système paramétrique pour donner les coordonnées du point.' },
    ],
  },
  {
    id: 'espace_projete_distance_volume',
    theme: 'espace',
    title: 'Projeté orthogonal, distance point-plan & volume',
    shortTitle: 'Projeté, distance & volume',
    typicalPoints: 1.5,
    description:
      'Déterminer le projeté orthogonal H d’un point M sur un plan (ou une droite), calculer la distance MH et en déduire le volume d’un tétraèdre/pyramide.',
    scaffoldTemplate:
      "H est l'intersection du plan P avec la droite passant par M dirigée par le vecteur normal n.\nDistance d(M, P) = MH = √((x_H - x_M)² + ...).\nVolume = (1/3) × Aire(base) × hauteur.",
    criteria: [
      { id: 'c1', label: 'Caractérisation exacte du projeté H (H ∈ P et vecteur MH colinéaire à n)', weight: 35, blocking: true },
      { id: 'c2', label: 'Calcul exact de la distance MH (ou formule |ax_M+by_M+cz_M+d|/||n||)', weight: 35, blocking: true },
      { id: 'c3', label: 'Formule du volume (1/3 × Base × Hauteur) correctement appliquée', weight: 30, blocking: true },
    ],
    errorCodes: [
      { code: 'VOL_FORGOT_ONE_THIRD', label: 'Oubli du facteur 1/3 dans le volume du tétraèdre/pyramide', reminder: 'Volume d’un tétraèdre ou d’une pyramide = (1/3) × Aire(base) × hauteur.' },
      { code: 'DIST_FORGOT_SQRT', label: 'Oubli de la racine carrée dans la norme ||MH||', reminder: 'MH = √((x_H - x_M)² + (y_H - y_M)² + (z_H - z_M)²).' },
    ],
  },
  {
    id: 'espace_positions_angles',
    theme: 'espace',
    title: 'Positions relatives, appartenance & angles dans l’espace',
    shortTitle: 'Positions relatives & angles',
    typicalPoints: 1.0,
    description:
      'Étudier la position relative de deux droites (parallèles, sécantes, non coplanaires) ou calculer un angle via le produit scalaire.',
    scaffoldTemplate:
      "1) Comparaison des vecteurs directeurs (colinéaires ou non).\n2) Résolution du système d'intersection avec deux paramètres distincts t et s.\n3) Angle : cos(θ) = (u · v) / (||u|| ||v||).",
    criteria: [
      { id: 'c1', label: 'Utilisation de deux paramètres distincts (t et s) pour tester une intersection de droites', weight: 40, blocking: true },
      { id: 'c2', label: 'Résolution complète du système (ou calcul exact de cos θ)', weight: 40, blocking: true },
      { id: 'c3', label: 'Conclusion géométrique précise (sécantes / non coplanaires / mesure en degrés)', weight: 20, blocking: false },
    ],
    errorCodes: [
      { code: 'LINES_SAME_PARAM_T', label: 'Même paramètre t utilisé pour deux droites différentes', reminder: 'Utilise TOUJOURS deux paramètres différents (t et t\' ou t et s) pour l’intersection de deux droites !' },
      { code: 'ANGLE_RAD_DEG_CONFUSION', label: 'Confusion radians / degrés pour l’angle', reminder: 'Vérifie le mode de ta calculatrice et l’unité demandée par l’énoncé.' },
    ],
  },
];

export const DEFAULT_ARCHETYPES: readonly Archetype[] = [
  ...BAC_ARCHETYPES,
  ...PREMIERE_GEN_ARCHETYPES,
  ...PREMIERE_TECHNO_ARCHETYPES,
  ...BREVET_ARCHETYPES,
];

export { BREVET_ARCHETYPES, PREMIERE_GEN_ARCHETYPES, PREMIERE_TECHNO_ARCHETYPES };

export function getArchetypeById(id: string): Archetype | undefined {
  return DEFAULT_ARCHETYPES.find((a) => a.id === id);
}

export function getArchetypesByTheme(theme: ThemeId): Archetype[] {
  return DEFAULT_ARCHETYPES.filter((a) => a.theme === theme);
}

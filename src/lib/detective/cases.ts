export interface ErrorDetectiveCase {
  id: string;
  theme: string;
  archetypeTitle: string;
  sourceContext: string;
  questionPrompt: string;
  studentCopyLatex: string;
  hiddenErrorDescription: string;
  errorCategory: 'theoreme' | 'calcul' | 'initialisation' | 'quantification' | 'continuite' | 'sens_inegalite';
  options: Array<{
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }>;
  correctionModelLatex: string;
}

export const ERROR_DETECTIVE_CASES: ErrorDetectiveCase[] = [
  {
    id: 'case-1-tvi',
    theme: 'Fonctions & Analyse',
    archetypeTitle: 'Théorème des Valeurs Intermédiaires (TVI / Bijection)',
    sourceContext: 'Bac Métropole 2024 · Exercice 1',
    questionPrompt: 'Montrer que l’équation $f(x) = 0$ admet une unique solution $\\alpha$ sur $[0 ; 3]$.',
    studentCopyLatex: `On a $f(0) = -2 < 0$ et $f(3) = 5 > 0$.
De plus, pour tout $x \\in [0 ; 3]$, $f'(x) = 3x^2 + 1 > 0$, donc $f$ est strictement croissante sur $[0 ; 3]$.
Comme $0 \\in [f(0) ; f(3)] = [-2 ; 5]$, d'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ admet une unique solution $\\alpha \\in [0 ; 3]$.`,
    hiddenErrorDescription: "L'élève a totalement oublié de mentionner et justifier la continuité de la fonction f !",
    errorCategory: 'continuite',
    options: [
      {
        id: 'opt-1',
        text: 'Oubli impardonnable de l’hypothèse de continuité de f sur [0 ; 3]',
        isCorrect: true,
        explanation: 'Indispensable ! Le TVI ne s’applique QUE si la fonction est continue. Sans citer la continuité, le correcteur retire au moins la moitié des points.',
      },
      {
        id: 'opt-2',
        text: 'La dérivée f\'(x) est mal calculée',
        isCorrect: false,
        explanation: 'La dérivée 3x² + 1 est strictement positive et correcte.',
      },
      {
        id: 'opt-3',
        text: 'L’intervalle [-2 ; 5] ne contient pas 0',
        isCorrect: false,
        explanation: '0 est bien compris entre -2 et 5.',
      },
    ],
    correctionModelLatex: `$f$ est dérivable donc **continue** sur $[0 ; 3]$.
$f'(x) = 3x^2 + 1 > 0$, donc $f$ est **strictement croissante** sur $[0 ; 3]$.
$0$ est compris entre $f(0) = -2$ et $f(3) = 5$.
D'après le **corollaire du TVI (théorème de la bijection)**, l'équation $f(x) = 0$ admet une unique solution $\\alpha$ sur $[0 ; 3]$.`,
  },
  {
    id: 'case-2-recurrence-quantif',
    theme: 'Suites numériques',
    archetypeTitle: 'Récurrence — Formulation de l’hypothèse',
    sourceContext: 'Bac Polynésie 2023 · Exercice 2',
    questionPrompt: 'Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $u_n > 0$.',
    studentCopyLatex: `Initialisation : Pour $n = 0$, $u_0 = 1 > 0$. La propriété est vraie au rang 0.
Hérédité : Supposons que pour tout $n \\in \\mathbb{N}$, $u_n > 0$.
Montrons que $u_{n+1} > 0$.
On a $u_{n+1} = \\frac{1}{2} u_n + 1 > 0$ car $u_n > 0$.
Conclusion : Donc pour tout $n$, $u_n > 0$.`,
    hiddenErrorDescription: "L'élève a écrit « Supposons que pour tout n ∈ ℕ » au lieu de fixer un rang k donné !",
    errorCategory: 'quantification',
    options: [
      {
        id: 'opt-1',
        text: 'L’initialisation au rang n=0 est fausse',
        isCorrect: false,
        explanation: 'u_0 = 1 > 0 est parfaitement vérifié.',
      },
      {
        id: 'opt-2',
        text: 'Faute de logique majeure : quantification « pour tout n » dans l’hypothèse de récurrence',
        isCorrect: true,
        explanation: 'On ne peut pas supposer ce qu’on cherche à démontrer pour tout n ! Il faut impérativement écrire : « Soit k ∈ ℕ fixé tel que P(k) soit vraie » ou « Supposons qu’il existe un rang k où u_k > 0 ».',
      },
      {
        id: 'opt-3',
        text: 'La conclusion est absente',
        isCorrect: false,
        explanation: 'Une conclusion a bien été rédigée.',
      },
    ],
    correctionModelLatex: `Initialisation : Pour $n = 0$, $u_0 = 1 > 0$. La propriété est vraie au rang 0.
Hérédité : Soit $k \\in \\mathbb{N}$ fixé tel que $u_k > 0$.
Montrons que $u_{k+1} > 0$.
$u_{k+1} = \\frac{1}{2}u_k + 1$. Par hypothèse de récurrence, $u_k > 0$, donc $\\frac{1}{2}u_k + 1 > 1 > 0$.
Conclusion : Par principe de récurrence, pour tout $n \\in \\mathbb{N}$, $u_n > 0$.`,
  },
  {
    id: 'case-3-inegalite-croissance',
    theme: 'Suites numériques',
    archetypeTitle: 'Récurrence via fonction f — Application de la fonction',
    sourceContext: 'Bac Métropole 2024 · Exercice 2',
    questionPrompt: 'On pose $u_{n+1} = f(u_n)$ avec $f(x) = \\sqrt{2x+3}$. Montrer par récurrence que $0 \\le u_n \\le u_{n+1} \\le 3$.',
    studentCopyLatex: `Hérédité : Supposons que pour un entier $k \\ge 0$, on a $0 \\le u_k \\le u_{k+1} \\le 3$.
On applique la fonction $f$ :
$f(0) \\le f(u_k) \\le f(u_{k+1}) \\le f(3)$
$\\sqrt{3} \\le u_{k+1} \\le u_{k+2} \\le 3$.
Comme $0 \\le \\sqrt{3}$, on a bien $0 \\le u_{k+1} \\le u_{k+2} \\le 3$.`,
    hiddenErrorDescription: "L'élève a appliqué la fonction f aux inégalités sans préciser qu'elle était croissante !",
    errorCategory: 'theoreme',
    options: [
      {
        id: 'opt-1',
        text: 'Oubli de justifier que f est croissante avant de conserver l’ordre des inégalités',
        isCorrect: true,
        explanation: 'Critère bloquant du Bac : une fonction ne conserve les inégalités QUE si elle est strictement croissante ! Il faut obligatoirement écrire : « Or f est strictement croissante sur [0 ; 3], donc f conserve l’ordre ».',
      },
      {
        id: 'opt-2',
        text: 'f(3) ne vaut pas 3',
        isCorrect: false,
        explanation: 'f(3) = √(2*3 + 3) = √9 = 3, le calcul est exact.',
      },
      {
        id: 'opt-3',
        text: 'L’inégalité 0 ≤ √3 est fausse',
        isCorrect: false,
        explanation: '√3 ≈ 1,732 est bien supérieur ou égal à 0.',
      },
    ],
    correctionModelLatex: `Hérédité : Soit $k \\in \\mathbb{N}$ tel que $0 \\le u_k \\le u_{k+1} \\le 3$.
**Or la fonction $f$ est strictement croissante sur $[0 ; 3]$**, donc elle **conserve l'ordre des inégalités** :
$f(0) \\le f(u_k) \\le f(u_{k+1}) \\le f(3)$
$\\sqrt{3} \\le u_{k+1} \\le u_{k+2} \\le 3$.
Comme $0 \\le \\sqrt{3}$, on obtient $0 \\le u_{k+1} \\le u_{k+2} \\le 3$.`,
  },
  {
    id: 'case-4-brevet-pythagore',
    theme: 'Géométrie & Grandeurs (3e)',
    archetypeTitle: 'Brevet — Théorème de Pythagore (hypoténuse)',
    sourceContext: 'Brevet Métropole 2025 · Géométrie',
    questionPrompt: 'Le triangle $ABC$ est rectangle en $A$, avec $BC = 10\\text{ cm}$ et $AB = 6\\text{ cm}$. Calculer $AC$.',
    studentCopyLatex: `Le triangle $ABC$ est rectangle en $A$.
D'après le théorème de Pythagore :
$AC^2 = AB^2 + BC^2 = 6^2 + 10^2 = 36 + 100 = 136$
Donc $AC = \\sqrt{136} \\approx 11{,}7\\text{ cm}$.`,
    hiddenErrorDescription: "L'élève a mis AC seul à gauche alors que l'hypoténuse (opposée à l'angle droit A) est BC !",
    errorCategory: 'theoreme',
    options: [
      {
        id: 'opt-1',
        text: 'Erreur d’hypoténuse : BC est l’hypoténuse, pas AC (il fallait soustraire : AC² = BC² − AB²)',
        isCorrect: true,
        explanation: 'Le triangle est rectangle en A, donc l’hypoténuse est [BC]. L’égalité est BC² = AB² + AC², d’où AC² = 100 − 36 = 64 et AC = 8 cm !',
      },
      {
        id: 'opt-2',
        text: 'Il manque la réciproque de Pythagore',
        isCorrect: false,
        explanation: 'On sait déjà que le triangle est rectangle, donc on utilise bien le théorème direct.',
      },
      {
        id: 'opt-3',
        text: '6² vaut 12 et non 36',
        isCorrect: false,
        explanation: '6² = 6 × 6 = 36 est correct.',
      },
    ],
    correctionModelLatex: `Le triangle $ABC$ est rectangle en $A$, donc son hypoténuse est $[BC]$.
D'après le théorème de Pythagore : $BC^2 = AB^2 + AC^2$, soit $10^2 = 6^2 + AC^2$.
Donc $AC^2 = 100 - 36 = 64$, et $AC = \\sqrt{64} = 8\\text{ cm}$.`,
  },
  {
    id: 'case-5-brevet-pourcentage',
    theme: 'Données, Probas & Fonctions (3e)',
    archetypeTitle: 'Brevet — Pourcentages & Évolutions successives',
    sourceContext: 'Brevet Centres Étrangers 2024',
    questionPrompt: 'Un manteau à $100\\text{ €}$ augmente de $20\\,\\%$ puis baisse de $20\\,\\%$. Retrouve-t-il son prix initial ?',
    studentCopyLatex: `Le prix augmente de $+20\\,\\%$ puis diminue de $-20\\,\\%$.
$+20\\,\\% - 20\\,\\% = 0\\,\\%$.
Donc le prix final est exactement $100\\text{ €}$.`,
    hiddenErrorDescription: "L'élève a additionné directement les deux pourcentages alors qu'ils ne s'appliquent pas sur le même prix de départ !",
    errorCategory: 'calcul',
    options: [
      {
        id: 'opt-1',
        text: 'On n’additionne jamais deux pourcentages successifs : il faut multiplier les coefficients (1,2 × 0,8 = 0,96)',
        isCorrect: true,
        explanation: 'La baisse de 20 % s’applique sur 120 €, pas sur 100 € ! On obtient 120 × 0,8 = 96 €, soit une baisse globale de 4 %.',
      },
      {
        id: 'opt-2',
        text: 'Il fallait diviser 100 par 20',
        isCorrect: false,
        explanation: 'Non, une hausse de 20 % multiplie par 1,2.',
      },
      {
        id: 'opt-3',
        text: 'Le prix final est 140 €',
        isCorrect: false,
        explanation: 'Non, une baisse suit la hausse.',
      },
    ],
    correctionModelLatex: `• Après $+20\\,\\%$ : $100 \\times 1{,}2 = 120\\text{ €}$.
• Après $-20\\,\\%$ sur $120\\text{ €}$ : $120 \\times 0{,}8 = 96\\text{ €}$.
Non, il coûte désormais $96\\text{ €}$ ($< 100\\text{ €}$).`,
  },
  {
    id: 'case-6-brevet-scratch',
    theme: 'Scratch & Automatismes (3e)',
    archetypeTitle: 'Brevet — Scratch : Boucles & Angle de rotation',
    sourceContext: 'Brevet Amérique du Nord 2024',
    questionPrompt: 'Pour tracer un triangle équilatéral, quel angle mettre dans `tourner à gauche de [...] degrés` ?',
    studentCopyLatex: `Un triangle équilatéral possède trois angles égaux de $60^\\circ$.
Donc dans la boucle « répéter 3 fois », on met :
• avancer de 100 pas
• tourner à gauche de $60$ degrés`,
    hiddenErrorDescription: "L'élève a confondu l'angle intérieur (60°) avec l'angle extérieur de rotation (180° − 60° = 120°) !",
    errorCategory: 'theoreme',
    options: [
      {
        id: 'opt-1',
        text: 'Il faut mettre « répéter 4 fois » au lieu de 3',
        isCorrect: false,
        explanation: 'Un triangle a bien 3 côtés.',
      },
      {
        id: 'opt-2',
        text: 'Confusion angle intérieur / extérieur : le lutin doit tourner de 180° − 60° = 120°',
        isCorrect: true,
        explanation: 'Pour fermer un triangle équilatéral en 3 rotations, il faut tourner de 360° ÷ 3 = 120°.',
      },
      {
        id: 'opt-3',
        text: 'Il faut avancer de 300 pas',
        isCorrect: false,
        explanation: 'La longueur du côté ne change pas les angles.',
      },
    ],
    correctionModelLatex: `Le lutin doit effectuer un tour complet ($360^\\circ$) en $3$ étapes : $360^\\circ \\div 3 = 120^\\circ$ (angle extérieur $180^\\circ - 60^\\circ$). Il faut donc saisir **120 degrés**.`,
  },
];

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
];

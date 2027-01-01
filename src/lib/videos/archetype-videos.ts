import type { Archetype } from '@/domain/types';

export type VideoCardTone = 'neutral' | 'indigo' | 'emerald' | 'amber' | 'rose';

export interface VideoSceneCard {
  readonly tone: VideoCardTone;
  readonly badge?: string;
  readonly heading: string;
  /** Supports inline $...$ and display $$...$$ KaTeX formulas */
  readonly content: string;
}

export interface ArchetypeVideoScene {
  readonly id: string;
  readonly stepBadge: string;
  readonly title: string;
  readonly subtitle: string;
  /** Spoken French narration for voiceover */
  readonly narration: string;
  /** Caption ribbon at bottom of video frame */
  readonly takeaway: string;
  readonly defaultDurationSec: number;
  readonly cards: readonly VideoSceneCard[];
}

export interface ArchetypeVideoLesson {
  readonly archetypeId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly themeLabel: string;
  readonly typicalPoints: number;
  /** Path under public/ when a pre-rendered 1080p MP4 is available */
  readonly mp4Url?: string;
  readonly chaptersJsonUrl?: string;
  readonly scenes: readonly ArchetypeVideoScene[];
}

export interface VideoChapterTimestamp {
  readonly sceneId: string;
  readonly stepBadge: string;
  readonly title: string;
  readonly startSec: number;
  readonly durationSec: number;
}

export const REC_TYPE1_VIDEO_LESSON: ArchetypeVideoLesson = {
  archetypeId: 'suites_rec_type1',
  title: 'Récurrence — Type 1 : Démontrer une égalité directe',
  subtitle: 'Méthode complète (voix clonée) + astuce anti-blocage P(n) / P(n+1)',
  themeLabel: 'Suites numériques',
  typicalPoints: 1.5,
  mp4Url: '/videos/cours-recurrence-methode.mp4?v=cloned',
  chaptersJsonUrl: '/videos/cours-recurrence-methode.chapters.json?v=cloned',
  scenes: [
    {
      id: 'intro',
      stepBadge: 'Vue d’ensemble',
      title: 'La récurrence de Type 1 : prouver une égalité pour tout n',
      subtitle: 'Le principe des dominos appliqué aux formules explicites du Bac',
      narration:
        'Capsule méthode Bac : la démonstration par récurrence de type 1. Elle permet de prouver qu’une égalité dépendant de l’entier naturel n est vraie pour tous les rangs, comme une chaîne infinie de dominos.',
      takeaway: '1er domino qui tombe (Initialisation) + transmission de k à k+1 (Hérédité) ⇒ toute la file tombe.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'indigo',
          badge: 'Quand l’utiliser au Bac ?',
          heading: 'Signal dans l’énoncé',
          content:
            '« Démontrer par récurrence que, pour tout entier naturel $n$, $u_n = \\dots$ » ou « $S_n = \\dots$ ».\nLa formule cible est **déjà donnée** dans la question : il ne faut pas la deviner, mais la **vérifier rigoureusement**.',
        },
        {
          tone: 'emerald',
          badge: 'Structure en 4 blocs',
          heading: 'Les 4 étapes exigées par le correcteur',
          content:
            '1. **Propriété $\\mathcal{P}(n)$** clairement énoncée\n2. **Initialisation** au premier rang ($n = 0$ ou $n = 1$)\n3. **Hérédité** à un rang $k \\in \\mathbb{N}$ **fixé** ($\\mathcal{P}(k) \\Rightarrow \\mathcal{P}(k+1)$)\n4. **Conclusion** explicite par le principe de récurrence',
        },
      ],
    },
    {
      id: 'sujet-bac',
      stepBadge: 'Sujet officiel',
      title: 'Fil rouge : Annale Métropole 2024 (Jour 1)',
      subtitle: 'Somme géométrique liée à une suite arithmético-géométrique',
      narration:
        'Prenons un vrai sujet de Bac, Métropole deux mille vingt-quatre. On sait que six moins u indice n vaut quatre fois zéro virgule huit puissance n, et on veut démontrer par récurrence la formule de la somme S indice n.',
      takeaway: 'Toujours repérer dans les questions précédentes la relation qui relie le rang k+1 au rang k.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'neutral',
          badge: 'Données admises',
          heading: 'Contexte de la question',
          content:
            'Pour tout $n \\in \\mathbb{N}$, on sait que $6 - u_n = 4 \\times 0{,}8^n$ et on pose :\n$$S_n = \\sum_{j=0}^{n} (6 - u_j)$$',
        },
        {
          tone: 'indigo',
          badge: 'Question type Bac (1,5 pt)',
          heading: 'Égalité à démontrer',
          content:
            'Démontrer par récurrence que, pour tout entier naturel $n$ :\n$$S_n = 20\\left(1 - 0{,}8^{n+1}\\right)$$',
        },
      ],
    },
    {
      id: 'etape-1-propriete',
      stepBadge: 'Étape 1 / 4 · 15 % du barème',
      title: 'Énoncer proprement la propriété P(n)',
      subtitle: 'Une propriété est une affirmation logique (vraie ou fausse), jamais un nombre',
      narration:
        'Étape une : définis proprement la propriété P de n. Attention au piège classique : P de n n’est pas un nombre, n’écris jamais P de n égale S indice n, mais encadre toute l’égalité entre guillemets.',
      takeaway: 'Piège évité : P(n) désigne l’égalité complète « Sₙ = 20(1 − 0,8ⁿ⁺¹) », pas la valeur numérique Sₙ.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'emerald',
          badge: 'À écrire sur ta copie',
          heading: 'Rédaction modèle',
          content:
            'Pour tout entier naturel $n$, on note $\\mathcal{P}(n)$ la propriété :\n« $S_n = 20\\left(1 - 0{,}8^{n+1}\\right)$ »',
        },
        {
          tone: 'rose',
          badge: 'Erreur fréquente au Bac',
          heading: 'Écriture incorrecte sanctionnée',
          content:
            'Ne **jamais** écrire : $\\mathcal{P}(n) = 20\\left(1 - 0{,}8^{n+1}\\right)$ ou $\\mathcal{P}(n) = S_n$.\nUn nombre ne peut pas être « vrai » ou « héréditaire » !',
        },
      ],
    },
    {
      id: 'etape-2-init',
      stepBadge: 'Étape 2 / 4 · 25 % (Bloquant)',
      title: 'Initialisation : calculer les deux membres séparément',
      subtitle: 'Ne pars jamais de l’égalité à prouver avec un point d’interrogation',
      narration:
        'Étape deux : l’initialisation au premier rang, ici n égale zéro. Calcule d’une part le membre de gauche, d’autre part le membre de droite, constate qu’ils sont égaux à quatre, puis conclus que P de zéro est vraie.',
      takeaway: 'Critère bloquant au Bac : « D’une part… D’autre part… Donc P(0) est vraie. »',
      defaultDurationSec: 9,
      cards: [
        {
          tone: 'emerald',
          badge: 'D’une part (membre de gauche)',
          heading: 'Pour n = 0 dans la définition',
          content:
            '$$S_0 = 6 - u_0 = 4 \\times 0{,}8^0 = 4 \\times 1 = 4$$',
        },
        {
          tone: 'emerald',
          badge: 'D’autre part (membre de droite)',
          heading: 'Pour n = 0 dans la formule cible',
          content:
            '$$20\\left(1 - 0{,}8^{0+1}\\right) = 20\\left(1 - 0{,}8\\right) = 20 \\times 0{,}2 = 4$$\nLes deux membres sont égaux, donc **$\\mathcal{P}(0)$ est vraie**.',
        },
      ],
    },
    {
      id: 'etape-3a-hr',
      stepBadge: 'Étape 3 / 4 (A) · 20 % (Bloquant)',
      title: 'Hérédité : fixer UN rang k et afficher la cible P(k+1)',
      subtitle: 'La quantification de l’hypothèse de récurrence est scrutée par chaque jury',
      narration:
        'Étape trois : l’hérédité. Fixe un entier naturel k donné tel que P de k soit vraie. Il est strictement interdit d’écrire supposons P de n vraie pour tout n, car cela revient à supposer la conclusion ! Écris aussi ta cible au rang k plus un.',
      takeaway: 'Faute éliminatoire : « Supposons pour tout n… ». Toujours écrire : « Soit k ∈ ℕ fixé tel que P(k) soit vraie ».',
      defaultDurationSec: 10,
      cards: [
        {
          tone: 'emerald',
          badge: 'Hypothèse de récurrence (HR) + Cible',
          heading: 'Rédaction attendue',
          content:
            'Soit $k \\in \\mathbb{N}$ **fixé** tel que $\\mathcal{P}(k)$ soit vraie, c’est-à-dire :\n$$S_k = 20\\left(1 - 0{,}8^{k+1}\\right) \\quad \\text{(HR)}$$\nMontrons que $\\mathcal{P}(k+1)$ est vraie, c’est-à-dire : $S_{k+1} = 20\\left(1 - 0{,}8^{k+2}\\right)$.',
        },
        {
          tone: 'rose',
          badge: 'Faute logique rédhibitoire',
          heading: 'Pourquoi « pour tout k » fait perdre les points',
          content:
            'Écrire *« Supposons $\\mathcal{P}(k)$ vraie pour tout $k \\in \\mathbb{N}$ »* vide l’hérédité de son sens logique : on fixe **un seul** barreau $k$ pour atteindre le barreau suivant $k+1$.',
        },
      ],
    },
    {
      id: 'etape-3b-calcul',
      stepBadge: 'Étape 3 / 4 (B) · 30 % du barème',
      title: 'Hérédité : injecter (HR) et factoriser jusqu’à la cible',
      subtitle: 'Chaque étape algébrique intermédiaire doit apparaître sans saut de calcul',
      narration:
        'Passons au calcul. Décompose S indice k plus un en S indice k plus le nouveau terme, remplace S indice k grâce à l’hypothèse de récurrence, regroupe les termes en zéro virgule huit puissance k plus un, puis factorise par vingt pour faire apparaître l’exposant k plus deux.',
      takeaway: 'Astuce clé : 16 × 0,8ᵏ⁺¹ = 20 × 0,8 × 0,8ᵏ⁺¹ = 20 × 0,8ᵏ⁺².',
      defaultDurationSec: 11,
      cards: [
        {
          tone: 'indigo',
          badge: '1. Relation de passage & injection de (HR)',
          heading: 'Faire apparaître $S_k$ dans $S_{k+1}$',
          content:
            '$$S_{k+1} = S_k + (6 - u_{k+1})$$\nPar **$\\text{(HR)}$** et comme $6 - u_{k+1} = 4 \\times 0{,}8^{k+1}$ :\n$$S_{k+1} = 20\\left(1 - 0{,}8^{k+1}\\right) + 4 \\times 0{,}8^{k+1}$$',
        },
        {
          tone: 'emerald',
          badge: '2. Réduction & factorisation vers la cible',
          heading: 'Atteindre exactement l’exposant k + 2',
          content:
            '$$S_{k+1} = 20 - 20 \\times 0{,}8^{k+1} + 4 \\times 0{,}8^{k+1} = 20 - 16 \\times 0{,}8^{k+1}$$\n$$S_{k+1} = 20\\left(1 - 0{,}8 \\times 0{,}8^{k+1}\\right) = 20\\left(1 - 0{,}8^{k+2}\\right)$$\nDonc **$\\mathcal{P}(k+1)$ est vraie**.',
        },
      ],
    },
    {
      id: 'etape-4-conclusion',
      stepBadge: 'Étape 4 / 4 · Synthèse & Barème',
      title: 'Conclusion officielle et checklist 100 % des points',
      subtitle: 'Trois mots-clés indispensables : initialisée, héréditaire, principe de récurrence',
      narration:
        'Étape quatre : rédige la phrase finale de conclusion en citant l’initialisation, l’hérédité et le principe de récurrence pour tout entier naturel n. Vérifie ces cinq points sur ta copie : ta démonstration est verrouillée à cent pour cent !',
      takeaway: 'Relis toujours ta copie avec cette grille des 5 attendus officiels avant de passer à la question suivante.',
      defaultDurationSec: 9,
      cards: [
        {
          tone: 'emerald',
          badge: 'Conclusion type Bac (10 %)',
          heading: 'Phrase finale à mémoriser',
          content:
            'La propriété $\\mathcal{P}(0)$ est **vraie** et la propriété est **héréditaire** à partir du rang $0$.\n**Par le principe de récurrence**, pour tout entier naturel $n$ :\n$$S_n = 20\\left(1 - 0{,}8^{n+1}\\right)$$',
        },
        {
          tone: 'amber',
          badge: 'Grille officielle du correcteur',
          heading: 'Checklist express avant de rendre ta copie',
          content:
            '✓ $\\mathcal{P}(n)$ énoncée entre guillemets (15 %)\n✓ Initialisation calculée des 2 côtés (25 %)\n✓ Rang $k \\in \\mathbb{N}$ **fixé** dans (HR) (20 %)\n✓ Calcul algébrique sans étape sautée (30 %)\n✓ Conclusion pour tout $n \\in \\mathbb{N}$ (10 %)',
        },
      ],
    },
  ],
};

export const AUX_GEOM_VIDEO_LESSON: ArchetypeVideoLesson = {
  archetypeId: 'suites_aux_geom',
  title: 'Suite auxiliaire géométrique (arithmético-géométrique)',
  subtitle: 'Méthode complète (voix clonée) : u₀ = 10, uₙ₊₁ = 0,5uₙ + 3, vₙ = uₙ − 6',
  themeLabel: 'Suites numériques',
  typicalPoints: 2.5,
  mp4Url: '/videos/cours-suite-aux-geom.mp4?v=cloned',
  chaptersJsonUrl: '/videos/cours-suite-aux-geom.chapters.json?v=cloned',
  scenes: [
    {
      id: 'intro',
      stepBadge: 'Étape 1 / 4 · Ni arithmétique ni géométrique',
      title: 'Calculer les premiers termes et tester écarts / quotients',
      subtitle: 'Suite arithmético-géométrique uₙ₊₁ = 0,5uₙ + 3',
      narration:
        'Pour montrer qu’une suite n’est ni arithmétique ni géométrique, calcule u₀, u₁, u₂ puis compare les écarts et les quotients.',
      takeaway: 'Écarts différents (−2 ≠ −1) ⇒ non arithmétique ; quotients différents (0,8 ≠ 0,875) ⇒ non géométrique.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'indigo',
          badge: 'Premiers termes',
          heading: 'Calcul direct depuis la récurrence',
          content: '$u_0 = 10$, $u_1 = 0{,}5(10) + 3 = 8$, $u_2 = 0{,}5(8) + 3 = 7$.',
        },
        {
          tone: 'rose',
          badge: 'Double test',
          heading: 'Écarts & quotients',
          content:
            '• $u_1 - u_0 = -2 \\neq u_2 - u_1 = -1$\n• $\\frac{u_1}{u_0} = 0{,}8 \\neq \\frac{u_2}{u_1} = 0{,}875$',
        },
      ],
    },
    {
      id: 'vn-geom',
      stepBadge: 'Étape 2 / 4 · Preuve géométrique',
      title: 'Montrer que (vₙ) est géométrique',
      subtitle: 'Partir de vₙ₊₁ et factoriser par le coefficient de uₙ',
      narration:
        'Exprime vₙ₊₁ en fonction de uₙ₊₁, remplace uₙ₊₁ par son expression, puis factorise par 0,5 pour retrouver 0,5 vₙ.',
      takeaway: 'Astuce clé : 0,5uₙ − 3 = 0,5(uₙ − 3/0,5) = 0,5(uₙ − 6) = 0,5vₙ.',
      defaultDurationSec: 9,
      cards: [
        {
          tone: 'emerald',
          badge: 'Rédaction Bac',
          heading: 'Pour tout n ∈ ℕ',
          content:
            '$$v_{n+1} = u_{n+1} - 6 = 0{,}5\\,u_n - 3 = 0{,}5(u_n - 6) = 0{,}5\\,v_n$$\nDonc $(v_n)$ est géométrique de raison $q = 0{,}5$.',
        },
      ],
    },
    {
      id: 'explicite',
      stepBadge: 'Étape 3 / 4 · Formules explicites',
      title: 'Exprimer vₙ puis isoler uₙ',
      subtitle: 'Ne jamais oublier le calcul du premier terme v₀',
      narration:
        'Calcule v₀ = u₀ − 6 = 4, applique vₙ = v₀ × qⁿ, puis isole uₙ = vₙ + 6.',
      takeaway: 'Vérifie toujours ta formule explicite avec n = 0 et n = 1.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'emerald',
          badge: 'Formules finales',
          heading: 'Pour tout n ∈ ℕ',
          content:
            '• $v_0 = 10 - 6 = 4 \\implies v_n = 4 \\times 0{,}5^n$\n• $u_n = v_n + 6 = 4 \\times 0{,}5^n + 6$',
        },
      ],
    },
    {
      id: 'limite',
      stepBadge: 'Étape 4 / 4 · Limite',
      title: 'Justifier la limite grâce à −1 < q < 1',
      subtitle: 'Convergence rapide vers la droite y = 6',
      narration:
        'Comme 0,5 est strictement compris entre moins 1 et 1, la puissance tend vers 0 et uₙ converge vers 6.',
      takeaway: 'Ne jamais écrire lim qⁿ = 0 sans encadrer −1 < q < 1.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'emerald',
          badge: 'Conclusion attendue',
          heading: 'Passage à la limite',
          content:
            'Comme $-1 < 0{,}5 < 1$, $\\lim_{n \\to +\\infty} 0{,}5^n = 0$, d’où $\\lim_{n \\to +\\infty} u_n = 6$.',
        },
      ],
    },
  ],
};

export const REC_TYPE2_VIDEO_LESSON: ArchetypeVideoLesson = {
  archetypeId: 'suites_rec_type2',
  title: 'Récurrence — Type 2 : Inégalité / encadrement depuis la suite',
  subtitle: 'Méthode complète (voix clonée) : u₀ = 400, uₙ₊₁ = 0,9uₙ + 60',
  themeLabel: 'Suites numériques',
  typicalPoints: 1.5,
  mp4Url: '/videos/cours-rec-type2.mp4?v=cloned',
  chaptersJsonUrl: '/videos/cours-rec-type2.chapters.json?v=cloned',
  scenes: [
    {
      id: 'init',
      stepBadge: 'Étape 1 / 3 · Initialisation',
      title: 'Calculer u₀ et u₁ pour vérifier P(0)',
      subtitle: 'P(n) : « 0 ≤ uₙ ≤ uₙ₊₁ ≤ 600 »',
      narration: 'Calcule u₁ = 0,9 × 400 + 60 = 420 puis vérifie 0 ≤ 400 ≤ 420 ≤ 600.',
      takeaway: 'Dès que P(n) contient uₙ₊₁, il faut calculer u₀ ET u₁ à l’initialisation.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'emerald',
          badge: 'Initialisation',
          heading: 'Rang n = 0',
          content: '$u_0 = 400$ et $u_1 = 420$, donc $0 \\leqslant 400 \\leqslant 420 \\leqslant 600$ : $\\mathcal{P}(0)$ vraie.',
        },
      ],
    },
    {
      id: 'heredite',
      stepBadge: 'Étape 2 / 3 · Hérédité',
      title: 'Reconstruire uₖ₊₁ et uₖ₊₂ depuis (HR)',
      subtitle: 'Multiplier par 0,9 > 0 puis ajouter 60',
      narration: 'Comme 0,9 > 0, le sens des inégalités est conservé. En ajoutant 60 on obtient 60 ≤ uₖ₊₁ ≤ uₖ₊₂ ≤ 600.',
      takeaway: 'Comme 0 ≤ 60, on en déduit immédiatement 0 ≤ uₖ₊₁ ≤ uₖ₊₂ ≤ 600.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'indigo',
          badge: 'Opérations valides',
          heading: 'Chaîne d’inégalités',
          content: '$$0 \\leqslant 0{,}9\\,u_k \\leqslant 0{,}9\\,u_{k+1} \\leqslant 540 \\implies 60 \\leqslant u_{k+1} \\leqslant u_{k+2} \\leqslant 600$$',
        },
      ],
    },
    {
      id: 'conclusion',
      stepBadge: 'Étape 3 / 3 · Conclusion & Convergence',
      title: 'Monotonie + majoration ⇒ convergence',
      subtitle: 'Théorème de convergence monotone',
      narration: 'La suite est croissante et majorée par 600 : d’après le théorème de convergence monotone, elle converge.',
      takeaway: 'Croissante et majorée ⇒ convergente !',
      defaultDurationSec: 7,
      cards: [
        {
          tone: 'emerald',
          badge: 'Bonus Bac',
          heading: 'Conséquence directe',
          content: '$u_{n+1} - u_n \\geqslant 0$ (croissante) et $u_n \\leqslant 600$ (majorée) $\\implies$ $(u_n)$ converge.',
        },
      ],
    },
  ],
};

export const REC_TYPE3_VIDEO_LESSON: ArchetypeVideoLesson = {
  archetypeId: 'suites_rec_type3',
  title: 'Récurrence — Type 3 : Inégalité / monotonie via la fonction f',
  subtitle: 'Méthode complète (voix clonée) : f(x) = 5 − 4/(x+2), uₙ₊₁ = f(uₙ)',
  themeLabel: 'Suites numériques',
  typicalPoints: 1.5,
  mp4Url: '/videos/cours-rec-type3.mp4?v=cloned',
  chaptersJsonUrl: '/videos/cours-rec-type3.chapters.json?v=cloned',
  scenes: [
    {
      id: 'variations-f',
      stepBadge: 'Partie 1 · Outil préparatoire',
      title: 'Étudier la monotonie de la fonction f',
      subtitle: 'f(x) = 5 − 4/(x + 2) sur [0 ; +∞[',
      narration: 'On dérive f : f′(x) = 4/(x+2)² > 0, donc f est strictement croissante sur [0 ; +∞[.',
      takeaway: 'Citer explicitement la croissance de f est un critère bloquant au Bac.',
      defaultDurationSec: 8,
      cards: [
        {
          tone: 'indigo',
          badge: 'Dérivée',
          heading: 'Sens de variation de f',
          content: "$$f'(x) = \\dfrac{4}{(x + 2)^2} > 0 \\implies f \\text{ strictement croissante sur } [0\\,;\\,+\\infty[$$",
        },
      ],
    },
    {
      id: 'heredite-f',
      stepBadge: 'Partie 2 · Hérédité en 1 coup',
      title: 'Appliquer f directement à la chaîne d’inégalités',
      subtitle: '0 ≤ uₖ ≤ uₖ₊₁ ⇒ f(0) ≤ f(uₖ) ≤ f(uₖ₊₁)',
      narration: 'Comme f est croissante sur [0 ; +∞[, on conserve le sens : 3 ≤ uₖ₊₁ ≤ uₖ₊₂, donc 0 ≤ uₖ₊₁ ≤ uₖ₊₂.',
      takeaway: 'f(0) = 3 ≥ 0, f(uₖ) = uₖ₊₁, f(uₖ₊₁) = uₖ₊₂.',
      defaultDurationSec: 9,
      cards: [
        {
          tone: 'emerald',
          badge: 'Coup de maître',
          heading: 'Application de f croissante',
          content: '$$f(0) \\leqslant f(u_k) \\leqslant f(u_{k+1}) \\iff 3 \\leqslant u_{k+1} \\leqslant u_{k+2}$$',
        },
      ],
    },
    {
      id: 'conclusion',
      stepBadge: 'Partie 3 · Conclusion',
      title: 'Positive et croissante pour tout n ∈ ℕ',
      subtitle: 'Principe de récurrence à partir du rang 0',
      narration: 'P(0) est vraie et P(n) est héréditaire : pour tout n ∈ ℕ, 0 ≤ uₙ ≤ uₙ₊₁.',
      takeaway: 'Rappel : vérifie toujours que f est définie et croissante sur l’intervalle considéré.',
      defaultDurationSec: 7,
      cards: [
        {
          tone: 'emerald',
          badge: 'Conclusion Bac',
          heading: 'Par le principe de récurrence',
          content: '$\\forall n \\in \\mathbb{N},\\; 0 \\leqslant u_n \\leqslant u_{n+1}$ : la suite $(u_n)$ est positive et croissante.',
        },
      ],
    },
  ],
};

const GENERATED_MP4_ARCHETYPE_IDS: ReadonlySet<string> = new Set([
  'suites_conv_monotone',
  'suites_comparaison_gendarmes',
  'suites_seuil_algo',
  'suites_python',
  'analyse_variations_limites',
  'analyse_tvi',
  'analyse_convexite',
  'analyse_tangente_position',
  'analyse_equa_diff',
  'analyse_primitives_integrales',
  'analyse_ipp',
  'analyse_suites_integrales',
  'analyse_lecture_algo',
  // Lot 3 : Probabilités (6/6)
  'proba_arbre_totales',
  'proba_bayes',
  'proba_binomiale',
  'proba_seuil_binomiale',
  'proba_somme_tchebychev',
  'proba_denombrement',
  // Lot 4 : Géométrie dans l’espace (6/6)
  'espace_vecteurs_bases',
  'espace_orthogonalite_normal',
  'espace_equation_plan',
  'espace_droite_intersection',
  'espace_projete_distance_volume',
  'espace_positions_angles',
]);

const CUSTOM_VIDEO_LESSONS: ReadonlyMap<string, ArchetypeVideoLesson> = new Map([
  [REC_TYPE1_VIDEO_LESSON.archetypeId, REC_TYPE1_VIDEO_LESSON],
  [REC_TYPE2_VIDEO_LESSON.archetypeId, REC_TYPE2_VIDEO_LESSON],
  [REC_TYPE3_VIDEO_LESSON.archetypeId, REC_TYPE3_VIDEO_LESSON],
  [AUX_GEOM_VIDEO_LESSON.archetypeId, AUX_GEOM_VIDEO_LESSON],
]);

const THEME_LABELS_FR: Record<string, string> = {
  suites: 'Suites numériques',
  analyse: 'Analyse & Fonctions',
  probabilites: 'Probabilités',
  espace: 'Géométrie dans l’espace',
  nombres: 'Nombres & Calculs (3e)',
  donnees_fonctions: 'Données, Probas & Fonctions (3e)',
  geometrie: 'Géométrie & Grandeurs (3e)',
  algo: 'Scratch & Automatismes (3e)',
};

export function getVideoLessonForArchetype(
  archetype: Archetype,
): ArchetypeVideoLesson {
  const custom = CUSTOM_VIDEO_LESSONS.get(archetype.id);
  if (custom) return custom;

  const hasGeneratedMp4 = GENERATED_MP4_ARCHETYPE_IDS.has(archetype.id);

  const criteriaLines = archetype.criteria
    .map(
      (c) =>
        `• **${c.label}** (${c.weight} %${c.blocking ? ', attendu clé' : ''})`,
    )
    .join('\n');

  const trapLines = archetype.errorCodes
    .map((e) => `• **${e.label}** : ${e.reminder}`)
    .join('\n');

  return {
    archetypeId: archetype.id,
    title: archetype.title,
    subtitle: hasGeneratedMp4
      ? 'Capsule vidéo Full HD (voix clonée) + attendus officiels du Bac'
      : 'Capsule méthode interactive basée sur les attendus officiels du Bac',
    themeLabel: THEME_LABELS_FR[archetype.theme] ?? archetype.theme,
    typicalPoints: archetype.typicalPoints,
    ...(hasGeneratedMp4
      ? {
          mp4Url: `/videos/${archetype.id}.mp4?v=cloned`,
          chaptersJsonUrl: `/videos/${archetype.id}.chapters.json?v=cloned`,
        }
      : {}),
    scenes: [
      {
        id: 'overview',
        stepBadge: 'Étape 1 / 3 · Repérage',
        title: archetype.title,
        subtitle: archetype.description,
        narration: `Capsule méthode pour l'archétype ${archetype.shortTitle}. ${archetype.description}`,
        takeaway: `Barème habituel au Bac : environ ${archetype.typicalPoints} points.`,
        defaultDurationSec: 7,
        cards: [
          {
            tone: 'indigo',
            badge: 'Objectif de la question',
            heading: 'Ce que l’énoncé te demande',
            content: archetype.description,
          },
          {
            tone: 'emerald',
            badge: 'Trame de rédaction Bac',
            heading: 'Structure type à suivre sur ta copie',
            content: archetype.scaffoldTemplate,
          },
        ],
      },
      {
        id: 'criteria',
        stepBadge: 'Étape 2 / 3 · Barème officiel',
        title: 'Les étapes vérifiées par le correcteur',
        subtitle: 'Chaque étape attendue correspond à une fraction précise des points',
        narration:
          'Voici la grille exacte vérifiée par le correcteur du Bac. Ne saute aucune étape marquée comme attendue clé.',
        takeaway: 'Soigne particulièrement les justifications intermédiaires.',
        defaultDurationSec: 8,
        cards: [
          {
            tone: 'emerald',
            badge: 'Grille méthodologique',
            heading: 'Attendus du barème',
            content: criteriaLines,
          },
        ],
      },
      {
        id: 'traps',
        stepBadge: 'Étape 3 / 3 · Pièges à éviter',
        title: 'Les erreurs classiques sanctionnées au Bac',
        subtitle: 'Relis ta réponse en vérifiant chacun de ces points de vigilance',
        narration:
          'Avant de valider ta réponse, vérifie que tu n’as commis aucune de ces erreurs classiques fréquemment rencontrées dans les copies.',
        takeaway: 'Une relecture ciblée de 30 secondes permet d’éviter les pertes de points évitables.',
        defaultDurationSec: 8,
        cards: [
          {
            tone: 'rose',
            badge: 'Points de vigilance',
            heading: 'Pièges classiques des copies',
            content: trapLines,
          },
        ],
      },
    ],
  };
}

#!/usr/bin/env node
/**
 * Générateur de capsules vidéo explicatives Full HD (1920x1080, 30fps, H.264 + AAC)
 * pour les archétypes du Bac Spécialité Mathématiques.
 *
 * Pipeline local 100 % hors-ligne :
 * 1. Rendu mathématique KaTeX authentique (polices vectorielles locales node_modules/katex)
 * 2. Capture Full HD 1920x1080 via Google Chrome Headless
 * 3. Voix off française naturelle via synthèse vocale macOS (`say -v Thomas`)
 * 4. Assemblage audio/vidéo avec fondus fluides via FFmpeg + export des chapitres JSON
 *
 * Usage : node scripts/generate-archetype-video.mjs [archetypeId]
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const katex = require('katex');

const PROJECT_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const KATEX_CSS_PATH = path.join(PROJECT_ROOT, 'node_modules', 'katex', 'dist', 'katex.min.css');
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const CLONED_VOICE_PYTHON = '/Users/fouzimezouari/.gemini/antigravity/scratch/audio-tools/.venv/bin/python3';
const CLONED_VOICE_SCRIPT = path.join(PROJECT_ROOT, 'scripts', 'generate-cloned-voiceover.py');
const OUTPUT_DIR = path.join(PROJECT_ROOT, 'public', 'videos');

/**
 * Données des leçons vidéo (synchronisées avec src/lib/videos/archetype-videos.ts)
 */
const LESSONS = {
  suites_rec_type1: {
    archetypeId: 'suites_rec_type1',
    title: 'Récurrence — Type 1 : Démontrer une égalité directe',
    subtitle: 'Méthode officielle en 4 étapes + exemple corrigé Métropole 2024',
    themeLabel: 'Suites numériques · Terminale Spécialité',
    scenes: [
      {
        id: 'intro',
        stepBadge: 'Vue d’ensemble',
        title: 'La récurrence de Type 1 : prouver une égalité pour tout $n$',
        subtitle: 'Le principe des dominos appliqué aux formules explicites du Bac',
        narration:
          'Capsule méthode Bac : la démonstration par récurrence de type 1. Elle permet de prouver qu’une égalité dépendant de l’entier naturel n est vraie pour tous les rangs, exactement comme une chaîne infinie de dominos.',
        takeaway:
          '1er domino qui tombe (Initialisation) + transmission du rang $k$ au rang $k+1$ (Hérédité) $\\Rightarrow$ toute la file tombe.',
        cards: [
          {
            tone: 'indigo',
            badge: 'Quand l’utiliser au Bac ?',
            heading: 'Signal immédiat dans l’énoncé',
            content:
              '« Démontrer par récurrence que, pour tout entier naturel $n$, $u_n = \\dots$ » ou « $S_n = \\dots$ ».\n\nLa formule cible est **déjà fournie** dans la question : il ne faut pas la deviner, mais la **vérifier méthodiquement**.',
          },
          {
            tone: 'emerald',
            badge: 'Structure en 4 blocs',
            heading: 'Les 4 étapes exigées par le correcteur',
            content:
              '1. **Propriété $\\mathcal{P}(n)$** clairement nommée\n2. **Initialisation** vérifiée au premier rang ($n = 0$ ou $n = 1$)\n3. **Hérédité** à un rang $k \\in \\mathbb{N}$ **fixé** ($\\mathcal{P}(k) \\Rightarrow \\mathcal{P}(k+1)$)\n4. **Conclusion** explicite par le principe de récurrence',
          },
        ],
      },
      {
        id: 'sujet-bac',
        stepBadge: 'Sujet officiel',
        title: 'Fil rouge : Annale Métropole 2024 (Jour 1)',
        subtitle: 'Somme des écarts à la limite d’une suite arithmético-géométrique',
        narration:
          'Prenons un vrai sujet de Bac, Métropole deux mille vingt-quatre. On sait que six moins u indice n vaut quatre fois zéro virgule huit puissance n, et on veut démontrer par récurrence la formule explicite de la somme S indice n.',
        takeaway:
          'Avant de démarrer, repère toujours comment le rang k+1 s’exprime à partir du rang k.',
        cards: [
          {
            tone: 'neutral',
            badge: 'Données admises de l’exercice',
            heading: 'Contexte mathématique',
            content:
              'Pour tout $n \\in \\mathbb{N}$, on a établi que $6 - u_n = 4 \\times 0{,}8^n$ et on définit la somme :\n$$S_n = \\sum_{j=0}^{n} (6 - u_j)$$',
          },
          {
            tone: 'indigo',
            badge: 'Question officielle (1,5 point)',
            heading: 'Égalité à démontrer sur ta copie',
            content:
              'Démontrer par récurrence que, pour tout entier naturel $n$ :\n$$S_n = 20\\left(1 - 0{,}8^{n+1}\\right)$$',
          },
        ],
      },
      {
        id: 'etape-1-propriete',
        stepBadge: 'Étape 1 / 4 · 15 % du barème',
        title: 'Énoncer proprement la propriété $\\mathcal{P}(n)$',
        subtitle: 'Une propriété est une phrase logique (vraie ou fausse), jamais un nombre',
        narration:
          'Étape une : définis proprement la propriété P de n. Attention au piège classique : P de n n’est pas un nombre, n’écris jamais P de n égale S indice n, mais encadre toute l’égalité entre guillemets.',
        takeaway:
          'Piège évité : $\\mathcal{P}(n)$ désigne l’égalité complète « $S_n = 20(1 - 0{,}8^{n+1})$ », jamais la valeur numérique $S_n$.',
        cards: [
          {
            tone: 'emerald',
            badge: 'À écrire sur ta copie',
            heading: 'Rédaction modèle irréprochable',
            content:
              'Pour tout entier naturel $n$, on note $\\mathcal{P}(n)$ la propriété :\n$$S_n = 20\\left(1 - 0{,}8^{n+1}\\right)$$\n*(sur ta copie, encadre cette égalité entre guillemets « … »)*',
          },
          {
            tone: 'rose',
            badge: 'Erreur fréquente au Bac',
            heading: 'Écriture incorrecte sanctionnée',
            content:
              'Ne **jamais** écrire :\n$$\\mathcal{P}(n) = 20\\left(1 - 0{,}8^{n+1}\\right) \\quad \\text{ou} \\quad \\mathcal{P}(n) = S_n$$\nUn nombre réel ne peut pas être « vrai » ou « héréditaire » !',
          },
        ],
      },
      {
        id: 'etape-2-init',
        stepBadge: 'Étape 2 / 4 · 25 % (Bloquant)',
        title: 'Initialisation : calculer les deux membres séparément',
        subtitle: 'Ne pars jamais de l’égalité complète avant de l’avoir vérifiée',
        narration:
          'Étape deux : l’initialisation au premier rang, ici n égale zéro. Calcule d’une part le membre de gauche, d’autre part le membre de droite, constate qu’ils valent tous deux quatre, puis conclus que P de zéro est vraie.',
        takeaway:
          'Critère bloquant au Bac : « D’une part… D’autre part… Les deux membres sont égaux donc $\\mathcal{P}(0)$ est vraie. »',
        cards: [
          {
            tone: 'emerald',
            badge: 'D’une part (membre de gauche)',
            heading: 'Pour $n = 0$ avec la définition de la somme',
            content:
              '$$S_0 = 6 - u_0 = 4 \\times 0{,}8^0 = 4 \\times 1 = 4$$',
          },
          {
            tone: 'emerald',
            badge: 'D’autre part (membre de droite)',
            heading: 'Pour $n = 0$ dans la formule cible',
            content:
              '$$20\\left(1 - 0{,}8^{0+1}\\right) = 20 \\times 0{,}2 = 4$$\nOn obtient bien le même résultat : **la propriété $\\mathcal{P}(0)$ est vraie**.',
          },
        ],
      },
      {
        id: 'etape-3a-hr',
        stepBadge: 'Étape 3 / 4 (A) · 20 % (Bloquant)',
        title: 'Hérédité : fixer UN rang $k$ et afficher la cible $\\mathcal{P}(k+1)$',
        subtitle: 'La quantification de l’hypothèse de récurrence est vérifiée sur chaque copie',
        narration:
          'Étape trois : l’hérédité. Fixe un entier naturel k donné tel que P de k soit vraie. Il est strictement interdit d’écrire supposons P de n vraie pour tout n, car cela revient à supposer la conclusion ! Écris aussi ta cible au rang k plus un.',
        takeaway:
          'Faute éliminatoire : « Supposons pour tout $n$… ». Toujours écrire : « Soit $k \\in \\mathbb{N}$ fixé tel que $\\mathcal{P}(k)$ soit vraie ».',
        cards: [
          {
            tone: 'emerald',
            badge: 'Hypothèse de récurrence (HR) + Cible',
            heading: 'Rédaction attendue',
            content:
              'Soit $k \\in \\mathbb{N}$ **fixé** tel que $\\mathcal{P}(k)$ soit vraie :\n$$S_k = 20\\left(1 - 0{,}8^{k+1}\\right) \\quad \\text{(HR)}$$\nMontrons $\\mathcal{P}(k+1)$, c’est-à-dire : $S_{k+1} = 20\\left(1 - 0{,}8^{k+2}\\right)$.',
          },
          {
            tone: 'rose',
            badge: 'Faute logique rédhibitoire',
            heading: 'Pourquoi « pour tout k » fait perdre les points',
            content:
              'Écrire *« Supposons $\\mathcal{P}(k)$ vraie pour tout $k \\in \\mathbb{N}$ »* détruit la preuve : si c’est vrai pour tout $k$, il n’y a plus rien à démontrer ! On fixe **un seul** rang $k$ quelconque.',
          },
        ],
      },
      {
        id: 'etape-3b-calcul',
        stepBadge: 'Étape 3 / 4 (B) · 30 % du barème',
        title: 'Hérédité : injecter (HR) et factoriser jusqu’à la cible',
        subtitle: 'Détaille chaque transformation algébrique sans sauter l’étape de factorisation',
        narration:
          'Passons au calcul algébrique. Décompose S indice k plus un en S indice k plus le terme suivant, remplace S indice k grâce à l’hypothèse de récurrence, regroupe les puissances, puis factorise par vingt pour faire apparaître l’exposant k plus deux.',
        takeaway:
          'Passage clé scruté au Bac : $16 \\times 0{,}8^{k+1} = 20 \\times 0{,}8 \\times 0{,}8^{k+1} = 20 \\times 0{,}8^{k+2}$.',
        cards: [
          {
            tone: 'indigo',
            badge: '1. Relation de passage & injection de (HR)',
            heading: 'Faire apparaître $S_k$ dans $S_{k+1}$',
            content:
              '$$S_{k+1} = S_k + (6 - u_{k+1})$$\nPar **(HR)** et avec $6 - u_{k+1} = 4 \\times 0{,}8^{k+1}$ :\n$$S_{k+1} = 20\\left(1 - 0{,}8^{k+1}\\right) + 4 \\times 0{,}8^{k+1}$$',
          },
          {
            tone: 'emerald',
            badge: '2. Réduction & factorisation vers $\\mathcal{P}(k+1)$',
            heading: 'Atteindre exactement l’exposant $k + 2$',
            content:
              '$$S_{k+1} = 20 - 16 \\times 0{,}8^{k+1}$$\n$$S_{k+1} = 20\\left(1 - 0{,}8 \\times 0{,}8^{k+1}\\right) = 20\\left(1 - 0{,}8^{k+2}\\right)$$\nDonc **la propriété $\\mathcal{P}(k+1)$ est vraie**.',
          },
        ],
      },
      {
        id: 'etape-4-conclusion',
        stepBadge: 'Étape 4 / 4 · Synthèse & Barème',
        title: 'Conclusion officielle et checklist 100 % des points',
        subtitle: 'Trois mots-clés indispensables : initialisée, héréditaire, principe de récurrence',
        narration:
          'Étape quatre : rédige la conclusion en citant l’initialisation, l’hérédité et le principe de récurrence pour tout entier naturel n. Vérifie ces cinq critères sur ta copie : tous tes points sont sécurisés !',
        takeaway:
          'Relis ta copie avec cette grille des 5 attendus officiels avant de passer à la question suivante.',
        cards: [
          {
            tone: 'emerald',
            badge: 'Conclusion type Bac (10 %)',
            heading: 'Phrase finale à écrire systématiquement',
            content:
              'La propriété $\\mathcal{P}(0)$ est **vraie** et elle est **héréditaire** à partir du rang $0$.\n**Par le principe de récurrence**, pour tout entier naturel $n$ :\n$$S_n = 20\\left(1 - 0{,}8^{n+1}\\right)$$',
          },
          {
            tone: 'amber',
            badge: 'Grille officielle du correcteur',
            heading: 'Checklist express (100 % du barème)',
            content:
              '✓ $\\mathcal{P}(n)$ énoncée entre guillemets (15 %)\n✓ Initialisation calculée des 2 côtés (25 %)\n✓ Rang $k \\in \\mathbb{N}$ **fixé** dans (HR) (20 %)\n✓ Factorisation détaillée vers $k+2$ (30 %)\n✓ Conclusion pour tout $n \\in \\mathbb{N}$ (10 %)',
          },
        ],
      },
    ],
  },
};

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRichMathHtml(text) {
  // Stash math formulas into placeholders first so **bold** and *italic* spanning across $...$ work cleanly
  const mathPlaceholders = [];
  const stashed = text.replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, (raw) => {
    const isDisplay = raw.startsWith('$$') && raw.endsWith('$$');
    const expr = isDisplay ? raw.slice(2, -2).trim() : raw.slice(1, -1).trim();
    const rendered = katex.renderToString(expr, {
      displayMode: isDisplay,
      throwOnError: true,
      strict: false,
    });
    const html = isDisplay
      ? `<div class="math-display">${rendered}</div>`
      : `<span class="math-inline">${rendered}</span>`;
    const token = `@@MATH_${mathPlaceholders.length}@@`;
    mathPlaceholders.push(html);
    return token;
  });

  let escaped = escapeHtml(stashed);
  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  escaped = escaped.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  escaped = escaped.replace(/\n/g, '<br/>');

  return escaped.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
    return mathPlaceholders[Number(idxStr)] ?? '';
  });
}

const TONE_STYLES = {
  neutral: {
    border: 'rgba(148, 163, 184, 0.35)',
    bg: 'rgba(30, 41, 59, 0.84)',
    badgeBg: 'rgba(148, 163, 184, 0.2)',
    badgeColor: '#e2e8f0',
    accent: '#94a3b8',
  },
  indigo: {
    border: 'rgba(129, 140, 248, 0.5)',
    bg: 'linear-gradient(145deg, rgba(49, 46, 129, 0.72), rgba(30, 41, 59, 0.88))',
    badgeBg: 'rgba(99, 102, 241, 0.28)',
    badgeColor: '#c7d2fe',
    accent: '#818cf8',
  },
  emerald: {
    border: 'rgba(52, 211, 153, 0.5)',
    bg: 'linear-gradient(145deg, rgba(6, 78, 59, 0.65), rgba(15, 23, 42, 0.9))',
    badgeBg: 'rgba(16, 185, 129, 0.26)',
    badgeColor: '#a7f3d0',
    accent: '#34d399',
  },
  amber: {
    border: 'rgba(251, 191, 36, 0.5)',
    bg: 'linear-gradient(145deg, rgba(120, 53, 15, 0.58), rgba(15, 23, 42, 0.9))',
    badgeBg: 'rgba(245, 158, 11, 0.26)',
    badgeColor: '#fde68a',
    accent: '#fbbf24',
  },
  rose: {
    border: 'rgba(251, 113, 133, 0.55)',
    bg: 'linear-gradient(145deg, rgba(136, 19, 55, 0.62), rgba(15, 23, 42, 0.9))',
    badgeBg: 'rgba(244, 63, 94, 0.28)',
    badgeColor: '#fecdd3',
    accent: '#fb7185',
  },
};

function buildSceneHtml(lesson, scene, sceneIndex, totalScenes) {
  const katexCssUri = `file://${KATEX_CSS_PATH}`;

  const progressDots = Array.from({ length: totalScenes }, (_, idx) => {
    const state =
      idx < sceneIndex ? 'done' : idx === sceneIndex ? 'active' : 'upcoming';
    return `<div class="dot ${state}"><span>${idx + 1}</span></div>`;
  }).join('<div class="dot-line"></div>');

  const cardsHtml = scene.cards
    .map((card) => {
      const style = TONE_STYLES[card.tone] ?? TONE_STYLES.neutral;
      return `
        <div class="card" style="border-color:${style.border}; background:${style.bg};">
          <div class="card-accent" style="background:${style.accent};"></div>
          ${
            card.badge
              ? `<div class="card-badge" style="background:${style.badgeBg}; color:${style.badgeColor};">${renderRichMathHtml(card.badge)}</div>`
              : ''
          }
          <h3 class="card-heading">${renderRichMathHtml(card.heading)}</h3>
          <div class="card-body">${renderRichMathHtml(card.content)}</div>
        </div>
      `;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="${katexCssUri}" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1920px;
      height: 1080px;
      overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
      background: radial-gradient(circle at 15% 15%, #1e1b4b 0%, #0f172a 55%, #020617 100%);
      color: #f8fafc;
      -webkit-font-smoothing: antialiased;
    }
    .grid-bg {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px);
      background-size: 64px 64px;
      pointer-events: none;
    }
    .glow-orb {
      position: absolute;
      right: -120px;
      top: -120px;
      width: 620px;
      height: 620px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, transparent 70%);
      pointer-events: none;
    }
    .canvas {
      position: relative;
      z-index: 2;
      width: 1920px;
      height: 1080px;
      padding: 64px 96px 58px 96px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .brand-pill {
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      color: #ffffff;
      font-weight: 800;
      font-size: 18px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 10px 20px;
      border-radius: 999px;
      box-shadow: 0 8px 24px rgba(79, 70, 229, 0.35);
    }
    .theme-label {
      color: #cbd5e1;
      font-size: 21px;
      font-weight: 600;
    }
    .progress-track {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .dot {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      font-weight: 800;
    }
    .dot.done {
      background: rgba(16, 185, 129, 0.25);
      border: 2px solid #34d399;
      color: #a7f3d0;
    }
    .dot.active {
      background: #4f46e5;
      border: 2px solid #a5b4fc;
      color: #ffffff;
      transform: scale(1.12);
      box-shadow: 0 0 18px rgba(99, 102, 241, 0.65);
    }
    .dot.upcoming {
      background: rgba(30, 41, 59, 0.8);
      border: 2px solid rgba(148, 163, 184, 0.3);
      color: #64748b;
    }
    .dot-line {
      width: 22px;
      height: 2px;
      background: rgba(148, 163, 184, 0.28);
    }
    .hero {
      margin-top: 22px;
    }
    .step-badge {
      display: inline-block;
      background: rgba(99, 102, 241, 0.2);
      border: 1px solid rgba(129, 140, 248, 0.45);
      color: #c7d2fe;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      padding: 7px 18px;
      border-radius: 10px;
      margin-bottom: 16px;
    }
    .scene-title {
      font-size: 52px;
      font-weight: 800;
      line-height: 1.15;
      color: #ffffff;
      letter-spacing: -0.02em;
    }
    .scene-subtitle {
      margin-top: 10px;
      font-size: 26px;
      font-weight: 500;
      color: #94a3b8;
    }
    .cards-grid {
      margin-top: 28px;
      margin-bottom: auto;
      display: grid;
      grid-template-columns: ${scene.cards.length > 1 ? '1fr 1fr' : '1fr'};
      gap: 36px;
      align-items: stretch;
    }
    .card {
      position: relative;
      border: 2px solid;
      border-radius: 26px;
      padding: 34px 38px 34px 42px;
      overflow: hidden;
      box-shadow: 0 24px 48px rgba(2, 6, 23, 0.45);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .card-accent {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 8px;
    }
    .card-badge {
      align-self: flex-start;
      font-size: 18px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 8px;
      letter-spacing: 0.02em;
    }
    .card-heading {
      font-size: 31px;
      font-weight: 750;
      color: #f8fafc;
      line-height: 1.25;
    }
    .card-body {
      font-size: 27px;
      line-height: 1.58;
      color: #e2e8f0;
    }
    .card-body strong {
      color: #ffffff;
      font-weight: 750;
    }
    .math-display {
      margin: 16px 0;
      padding: 16px 20px;
      border-radius: 16px;
      background: rgba(2, 6, 23, 0.55);
      border: 1px solid rgba(148, 163, 184, 0.22);
      text-align: center;
      font-size: 29px;
      color: #ffffff;
    }
    .math-inline {
      color: #f8fafc;
    }
    .footer-ribbon {
      display: flex;
      align-items: center;
      gap: 18px;
      background: rgba(15, 23, 42, 0.92);
      border: 1.5px solid rgba(99, 102, 241, 0.4);
      border-radius: 18px;
      padding: 18px 28px;
    }
    .footer-tag {
      background: #f59e0b;
      color: #0f172a;
      font-weight: 800;
      font-size: 17px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 6px 14px;
      border-radius: 8px;
      flex-shrink: 0;
    }
    .footer-text {
      font-size: 24px;
      font-weight: 600;
      color: #f1f5f9;
    }
  </style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="glow-orb"></div>
  <div class="canvas">
    <div class="topbar">
      <div class="brand">
        <span class="brand-pill">Capsule Méthode Bac</span>
        <span class="theme-label">${escapeHtml(lesson.themeLabel)}</span>
      </div>
      <div class="progress-track">
        ${progressDots}
      </div>
    </div>

    <div class="hero">
      <div class="step-badge">${escapeHtml(scene.stepBadge)}</div>
      <h1 class="scene-title">${renderRichMathHtml(scene.title)}</h1>
      <p class="scene-subtitle">${renderRichMathHtml(scene.subtitle)}</p>
    </div>

    <div class="cards-grid">
      ${cardsHtml}
    </div>

    <div class="footer-ribbon">
      <span class="footer-tag">À retenir</span>
      <span class="footer-text">${renderRichMathHtml(scene.takeaway)}</span>
    </div>
  </div>
</body>
</html>`;
}

function getAudioDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      filePath,
    ],
    { encoding: 'utf8' },
  ).trim();
  const parsed = Number.parseFloat(out);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Impossible de mesurer la durée audio de ${filePath} (ffprobe: ${out})`);
  }
  return parsed;
}

async function main() {
  const archetypeId = process.argv[2] || 'suites_rec_type1';
  const prepareOnly = process.argv.includes('--prepare-only');
  const ttsOnlyIdx = process.argv.indexOf('--tts-only');
  const ttsOnlyDir = ttsOnlyIdx !== -1 ? process.argv[ttsOnlyIdx + 1] : null;
  const audioDirIdx = process.argv.indexOf('--audio-dir');
  const prebuiltAudioDir = audioDirIdx !== -1 ? process.argv[audioDirIdx + 1] : null;

  const lesson = LESSONS[archetypeId];
  if (!lesson) {
    console.error(`Archétype non configuré dans le script MP4 : ${archetypeId}`);
    process.exit(1);
  }

  if (ttsOnlyDir) {
    fs.mkdirSync(ttsOnlyDir, { recursive: true });
    execFileSync(CLONED_VOICE_PYTHON, [CLONED_VOICE_SCRIPT, archetypeId, ttsOnlyDir], {
      stdio: 'inherit',
    });
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), `bac-video-${archetypeId}-`));
  const chromeProfileDir = path.join(workDir, 'chrome-profile');
  fs.mkdirSync(chromeProfileDir, { recursive: true });

  console.log(`[1/4] Préparation des ${lesson.scenes.length} scènes KaTeX Full HD dans ${workDir}...`);
  const sceneHtmlPaths = [];
  lesson.scenes.forEach((scene, idx) => {
    const html = buildSceneHtml(lesson, scene, idx, lesson.scenes.length);
    const htmlPath = path.join(workDir, `scene-${idx}.html`);
    fs.writeFileSync(htmlPath, html, 'utf8');
    sceneHtmlPaths.push(htmlPath);
  });

  if (prepareOnly) {
    console.log(`✓ Validation KaTeX réussie (${sceneHtmlPaths.length} scènes HTML générées).`);
    return;
  }

  let effectiveAudioDir = prebuiltAudioDir;
  if (!effectiveAudioDir) {
    effectiveAudioDir = path.join(workDir, 'cloned-vo');
    console.log('[1.5/4] Synthèse vocale clonée (voix réelle Coach Fouzi via Chatterbox Q4 ONNX)...');
    execFileSync(CLONED_VOICE_PYTHON, [CLONED_VOICE_SCRIPT, archetypeId, effectiveAudioDir], {
      stdio: 'inherit',
    });
  }

  const segmentPaths = [];
  const chapters = [];
  let cumulativeSec = 0;

  for (let idx = 0; idx < lesson.scenes.length; idx++) {
    const scene = lesson.scenes[idx];
    const htmlPath = sceneHtmlPaths[idx];
    const pngPath = path.join(workDir, `scene-${idx}.png`);
    const wavCandidate = path.join(effectiveAudioDir, `scene-${idx}.wav`);
    const aiffCandidate = path.join(effectiveAudioDir, `scene-${idx}.aiff`);
    const srcAudioPath = fs.existsSync(wavCandidate) ? wavCandidate : aiffCandidate;
    const segMp4Path = path.join(workDir, `segment-${idx}.mp4`);

    console.log(`[2/4] Scène ${idx + 1}/${lesson.scenes.length} (${scene.id}) : rendu 1080p + mixage...`);

    const speechDuration = getAudioDurationSec(srcAudioPath);
    const leadIn = 0.35;
    const tailPad = 0.65;
    const totalDuration = Number((speechDuration + leadIn + tailPad).toFixed(2));
    const fadeOutStart = Number(Math.max(0.5, totalDuration - 0.35).toFixed(2));

    // 2. Capture 1920x1080 screenshot via headless Chrome (classic --headless works in Chrome 109+ in <0.5s)
    execFileSync(
      CHROME_BIN,
      [
        '--headless',
        `--user-data-dir=${chromeProfileDir}`,
        '--use-mock-keychain',
        '--password-store=basic',
        '--disable-gpu',
        '--no-sandbox',
        '--no-first-run',
        '--disable-extensions',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1920,1080',
        `--screenshot=${pngPath}`,
        `file://${htmlPath}`,
      ],
      { timeout: 20_000, stdio: 'ignore' },
    );

    // 3. Mux image + padded audio into 30fps H.264/AAC segment with subtle fade in/out
    execFileSync(
      'ffmpeg',
      [
        '-y',
        '-loop',
        '1',
        '-framerate',
        '30',
        '-t',
        String(totalDuration),
        '-i',
        pngPath,
        '-i',
        srcAudioPath,
        '-filter_complex',
        `[0:v]format=yuv420p,fade=t=in:st=0:d=0.28,fade=t=out:st=${fadeOutStart}:d=0.32[v];[1:a]adelay=350|350,apad=whole_dur=${totalDuration}[a]`,
        '-map',
        '[v]',
        '-map',
        '[a]',
        '-c:v',
        'libx264',
        '-preset',
        'veryfast',
        '-tune',
        'stillimage',
        '-crf',
        '18',
        '-r',
        '30',
        '-c:a',
        'aac',
        '-b:a',
        '192k',
        '-ar',
        '44100',
        '-ac',
        '2',
        '-shortest',
        segMp4Path,
      ],
      { stdio: 'ignore' },
    );

    chapters.push({
      sceneId: scene.id,
      stepBadge: scene.stepBadge,
      title: scene.title,
      startSec: Number(cumulativeSec.toFixed(2)),
      durationSec: totalDuration,
    });
    cumulativeSec += totalDuration;
    segmentPaths.push(segMp4Path);
  }

  // 4. Concatenate all segments into final MP4 with faststart for instant browser streaming
  const concatListPath = path.join(workDir, 'concat.txt');
  fs.writeFileSync(
    concatListPath,
    segmentPaths.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8',
  );

  const finalMp4Path = path.join(OUTPUT_DIR, `${archetypeId}.mp4`);
  const chaptersJsonPath = path.join(OUTPUT_DIR, `${archetypeId}.chapters.json`);

  console.log(`[3/4] Assemblage final MP4 (${cumulativeSec.toFixed(1)}s) -> ${finalMp4Path}...`);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      concatListPath,
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-tune',
      'stillimage',
      '-crf',
      '18',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '192k',
      '-movflags',
      '+faststart',
      finalMp4Path,
    ],
    { stdio: 'ignore' },
  );

  fs.writeFileSync(
    chaptersJsonPath,
    JSON.stringify(
      {
        archetypeId,
        totalDurationSec: Number(cumulativeSec.toFixed(2)),
        chapters,
      },
      null,
      2,
    ),
    'utf8',
  );

  fs.rmSync(workDir, { recursive: true, force: true });
  console.log(`[4/4] ✓ Vidéo générée avec succès : ${finalMp4Path}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

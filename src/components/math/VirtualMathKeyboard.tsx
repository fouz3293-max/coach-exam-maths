'use client';

import React, { useState } from 'react';
import { Keyboard, Layers, Calculator, Infinity as InfinityIcon } from 'lucide-react';

interface VirtualMathKeyboardProps {
  readonly onInsert: (snippet: string) => void;
  readonly disabled?: boolean;
}

type TabKey = 'suites' | 'analyse' | 'algebre' | 'logique';

interface KeyDef {
  readonly label: string;
  readonly snippet: string;
  readonly title: string;
}

const KEYS_BY_TAB: Record<TabKey, KeyDef[]> = {
  suites: [
    { label: 'uₙ', snippet: '$u_n$', title: 'Terme général u_n' },
    { label: 'uₙ₊₁', snippet: '$u_{n+1}$', title: 'Terme suivant u_{n+1}' },
    { label: 'vₙ', snippet: '$v_n$', title: 'Suite auxiliaire v_n' },
    { label: 'vₙ₊₁', snippet: '$v_{n+1}$', title: 'Terme v_{n+1}' },
    { label: 'u₀', snippet: '$u_0$', title: 'Premier terme u_0' },
    { label: 'qⁿ', snippet: '$q^n$', title: 'Raison à la puissance n' },
    { label: 'v₀ × qⁿ', snippet: '$v_0 \\times q^n$', title: 'Forme explicite géométrique' },
    { label: 'lim uₙ', snippet: '$\\lim_{n \\to +\\infty} u_n = $', title: 'Limite de la suite' },
    { label: '∑ₖ₌₀ⁿ', snippet: '$\\sum_{k=0}^{n} $', title: 'Somme de termes' },
    { label: 'P(n)', snippet: '$\\mathcal{P}(n)$', title: 'Propriété de récurrence' },
    { label: 'n ∈ ℕ', snippet: '$n \\in \\mathbb{N}$', title: 'Entier naturel' },
    { label: 'k ∈ ℕ', snippet: '$k \\in \\mathbb{N}$', title: 'Rang fixé k' },
  ],
  analyse: [
    { label: 'f(x)', snippet: '$f(x)$', title: 'Fonction f(x)' },
    { label: "f'(x)", snippet: "$f'(x)$", title: 'Dérivée f\'(x)' },
    { label: "f''(x)", snippet: "$f''(x)$", title: 'Dérivée seconde f\'\'(x)' },
    { label: 'eˣ', snippet: '$\\text{e}^{x}$', title: 'Exponentielle e^x' },
    { label: 'e⁻ˣ', snippet: '$\\text{e}^{-x}$', title: 'Exponentielle e^{-x}' },
    { label: 'ln(x)', snippet: '$\\ln(x)$', title: 'Logarithme ln(x)' },
    { label: '√x', snippet: '$\\sqrt{x}$', title: 'Racine carrée' },
    { label: 'lim x→+∞', snippet: '$\\lim_{x \\to +\\infty} f(x) = $', title: 'Limite en +infini' },
    { label: 'lim x→-∞', snippet: '$\\lim_{x \\to -\\infty} f(x) = $', title: 'Limite en -infini' },
    { label: '∫ₐᵇ f(x)dx', snippet: '$\\int_{a}^{b} f(x)\\,\\text{d}x$', title: 'Intégrale définie' },
    { label: 'TVI : α', snippet: '$f(\\alpha) = 0$', title: 'Solution unique alpha TVI' },
    { label: 'x ∈ [a;b]', snippet: '$x \\in [a\\,;\\,b]$', title: 'Appartient à l\'intervalle' },
  ],
  algebre: [
    { label: 'a/b', snippet: '$\\frac{a}{b}$', title: 'Fraction' },
    { label: 'x²', snippet: '$x^2$', title: 'Carré x^2' },
    { label: 'xⁿ', snippet: '$x^n$', title: 'Puissance x^n' },
    { label: '1/x', snippet: '$\\frac{1}{x}$', title: 'Inverse 1/x' },
    { label: 'π', snippet: '$\\pi$', title: 'Nombre pi' },
    { label: '±', snippet: '$\\pm$', title: 'Plus ou moins' },
    { label: '≠', snippet: '$\\neq$', title: 'Différent de' },
    { label: 'P(A∩B)', snippet: '$P(A \\cap B)$', title: 'Probabilité intersection' },
    { label: 'P(A∪B)', snippet: '$P(A \\cup B)$', title: 'Probabilité réunion' },
    { label: '(n k)', snippet: '$\\binom{n}{k}$', title: 'Coefficient binomial' },
    { label: 'vec(AB)', snippet: '$\\overrightarrow{AB}$', title: 'Vecteur AB' },
    { label: 'u⃗·v⃗', snippet: '$\\vec{u} \\cdot \\vec{v}$', title: 'Produit scalaire' },
  ],
  logique: [
    { label: '≤', snippet: '$\\leqslant$', title: 'Inférieur ou égal' },
    { label: '≥', snippet: '$\\geqslant$', title: 'Supérieur ou égal' },
    { label: '<', snippet: '$<$', title: 'Strictement inférieur' },
    { label: '>', snippet: '$>$', title: 'Strictement supérieur' },
    { label: '⇒', snippet: '$\\Rightarrow$', title: 'Implique' },
    { label: '⇔', snippet: '$\\iff$', title: 'Équivaut à' },
    { label: '∈ ℝ', snippet: '$\\in \\mathbb{R}$', title: 'Appartient aux réels' },
    { label: '∈ ℕ', snippet: '$\\in \\mathbb{N}$', title: 'Appartient aux entiers' },
    { label: '∀', snippet: '$\\forall$', title: 'Pour tout' },
    { label: '∃', snippet: '$\\exists$', title: 'Il existe' },
    { label: 'croissante', snippet: 'strictement croissante sur $[0\\,;\\,+\\infty[$', title: 'Monotonie' },
    { label: 'continue', snippet: 'continue et strictement monotone', title: 'Continuité TVI' },
  ],
};

export function VirtualMathKeyboard({ onInsert, disabled = false }: VirtualMathKeyboardProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('suites');

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-2.5 space-y-2">
      {/* Tab bar */}
      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-slate-200/80 pb-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('suites')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              activeTab === 'suites'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Suites numériques
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('analyse')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              activeTab === 'analyse'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Fonctions & Analyse
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('algebre')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              activeTab === 'algebre'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Algèbre & Calculs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('logique')}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              activeTab === 'logique'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            Logique & Rédaction
          </button>
        </div>

        <span className="text-[11px] font-medium text-slate-500 hidden sm:inline">
          Clique sur un symbole pour l'insérer
        </span>
      </div>

      {/* Keys grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
        {KEYS_BY_TAB[activeTab].map((k) => (
          <button
            key={k.label}
            type="button"
            disabled={disabled}
            title={k.title}
            onClick={() => onInsert(k.snippet)}
            className="flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-2 text-xs font-medium text-slate-800 shadow-2xs transition hover:border-indigo-500 hover:bg-indigo-50 active:scale-95 disabled:opacity-50"
          >
            {k.label}
          </button>
        ))}
      </div>
    </div>
  );
}

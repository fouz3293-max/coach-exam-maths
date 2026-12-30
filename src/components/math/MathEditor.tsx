'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Keyboard, ChevronDown, ChevronUp, Table2 } from 'lucide-react';
import { findFirstVariationTableInText } from '@/lib/math/variation-table';
import { MathText } from './MathText';
import { VirtualMathKeyboard } from './VirtualMathKeyboard';
import { VariationTableBuilder } from './VariationTableBuilder';

interface MathEditorProps {
  readonly value: string;
  readonly onChange: (next: string) => void;
  readonly placeholder?: string;
  readonly scaffoldTemplate?: string;
  readonly onScaffoldInserted?: () => void;
  readonly disabled?: boolean;
}

const MATH_BUTTONS: ReadonlyArray<{ label: string; snippet: string; title: string }> = [
  { label: 'uₙ', snippet: '$u_n$', title: 'Terme u_n' },
  { label: 'uₙ₊₁', snippet: '$u_{n+1}$', title: 'Terme u_{n+1}' },
  { label: 'vₙ', snippet: '$v_n$', title: 'Suite auxiliaire v_n' },
  { label: 'qⁿ', snippet: '$q^n$', title: 'Puissance q^n' },
  { label: '≤', snippet: '$\\leqslant$', title: 'Inférieur ou égal' },
  { label: '≥', snippet: '$\\geqslant$', title: 'Supérieur ou égal' },
  { label: '∈ ℕ', snippet: '$\\in \\mathbb{N}$', title: 'Appartient à N' },
  { label: '∈ ℝ', snippet: '$\\in \\mathbb{R}$', title: 'Appartient à R' },
  { label: 'a/b', snippet: '$\\frac{a}{b}$', title: 'Fraction' },
  { label: '√', snippet: '$\\sqrt{x}$', title: 'Racine carrée' },
  { label: 'eˣ', snippet: '$\\text{e}^{x}$', title: 'Exponentielle' },
  { label: 'ln', snippet: '$\\ln(x)$', title: 'Logarithme népérien' },
  { label: 'lim', snippet: '$\\lim_{n \\to +\\infty} u_n = $', title: 'Limite en l\'infini' },
  { label: '∑', snippet: '$\\sum_{k=0}^{n} $', title: 'Somme' },
  { label: '∫', snippet: '$\\int_{a}^{b} f(x)\\,\\text{d}x$', title: 'Intégrale' },
  { label: 'P(A∩B)', snippet: '$P(A \\cap B)$', title: 'Probabilité intersection' },
  { label: 'P(A∪B)', snippet: '$P(A \\cup B)$', title: 'Probabilité réunion' },
  { label: '(n k)', snippet: '$\\binom{n}{k}$', title: 'Coefficient binomial' },
  { label: 'vec', snippet: '$\\overrightarrow{AB}$', title: 'Vecteur' },
  { label: 'u · v', snippet: '$\\vec{u} \\cdot \\vec{v}$', title: 'Produit scalaire u.v' },
  { label: '⇒', snippet: '$\\Rightarrow$', title: 'Implique' },
  { label: '⇔', snippet: '$\\iff$', title: 'Équivaut à' },
];

export function MathEditor({
  value,
  onChange,
  placeholder = 'Rédige ta démonstration ici (utilise les boutons maths ci-dessus si besoin)...',
  scaffoldTemplate,
  onScaffoldInserted,
  disabled = false,
}: MathEditorProps) {
  const [showFullKeyboard, setShowFullKeyboard] = useState(false);
  const [showVariationBuilder, setShowVariationBuilder] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const existingTableSpec = useMemo(
    () => findFirstVariationTableInText(value),
    [value],
  );

  const insertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el || document.activeElement !== el) {
      onChange(`${value}${snippet}`);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = `${value.slice(0, start)}${snippet}${value.slice(end)}`;
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const cursor = start + snippet.length;
      el.setSelectionRange(cursor, cursor);
    });
  };

  const insertScaffold = () => {
    if (!scaffoldTemplate) return;
    const prefix = value.trim() ? `${value.trim()}\n\n` : '';
    onChange(`${prefix}${scaffoldTemplate}`);
    onScaffoldInserted?.();
  };

  const handleInsertVariationTable = (serializedBlock: string) => {
    const existingRegex =
      /\[tableau-variations\][\s\S]*?\[\/tableau-variations\]/;
    if (existingRegex.test(value)) {
      onChange(value.replace(existingRegex, serializedBlock));
    } else {
      const prefix = value.trim() ? `${value.trim()}\n\n` : '';
      onChange(`${prefix}${serializedBlock}\n`);
    }
    setShowVariationBuilder(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-2">
        {MATH_BUTTONS.map((btn) => (
          <button
            key={btn.label}
            type="button"
            disabled={disabled}
            title={btn.title}
            onClick={() => insertSnippet(btn.snippet)}
            className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-800 shadow-2xs transition hover:border-indigo-400 hover:bg-indigo-50 disabled:opacity-50"
          >
            {btn.label}
          </button>
        ))}

        {scaffoldTemplate && (
          <button
            type="button"
            disabled={disabled}
            onClick={insertScaffold}
            className="ml-auto rounded border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 transition hover:bg-amber-100 disabled:opacity-50"
          >
            Insérer la structure type (aide)
          </button>
        )}

        <button
          type="button"
          disabled={disabled}
          onClick={() => setShowVariationBuilder((v) => !v)}
          className="rounded border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100 shadow-2xs inline-flex items-center gap-1 disabled:opacity-50"
          title="Construire ou modifier un tableau de signes et de variations"
        >
          <Table2 className="h-3.5 w-3.5" />
          <span>{existingTableSpec ? 'Modifier le tableau' : 'Tableau de variations'}</span>
          {showVariationBuilder ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </button>

        <button
          type="button"
          onClick={() => setShowFullKeyboard((v) => !v)}
          className="rounded border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 shadow-2xs inline-flex items-center gap-1"
        >
          <Keyboard className="h-3.5 w-3.5" />
          <span>Clavier complet</span>
          {showFullKeyboard ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
        </button>
      </div>

      {showVariationBuilder && (
        <VariationTableBuilder
          initialSpec={existingTableSpec}
          isUpdatingExisting={Boolean(existingTableSpec)}
          onInsertTable={handleInsertVariationTable}
          onClose={() => setShowVariationBuilder(false)}
          disabled={disabled}
        />
      )}

      {showFullKeyboard && (
        <VirtualMathKeyboard onInsert={insertSnippet} disabled={disabled} />
      )}

      <textarea
        ref={textareaRef}
        rows={7}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 shadow-2xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />

      {value.trim() && (
        <div className="rounded-lg border border-indigo-100 bg-indigo-50/40 p-3">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Aperçu mathématique en direct
          </div>
          <MathText content={value} className="text-sm text-slate-900" />
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { X, Sparkles, TrendingUp, Calculator, Keyboard, Table2, GitFork } from 'lucide-react';
import { MathGraphVisualizer } from './MathGraphVisualizer';
import { SymbolicMathCalculator } from './SymbolicMathCalculator';
import { VirtualMathKeyboard } from './VirtualMathKeyboard';
import { VariationTableBuilder } from './VariationTableBuilder';
import { ProbabilityTreeBuilder } from './ProbabilityTreeBuilder';

interface MathToolboxModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onInsertMath?: (snippet: string) => void;
  readonly initialFunction?: string;
  readonly defaultU0?: number;
}

export function MathToolboxModal({
  isOpen,
  onClose,
  onInsertMath,
  initialFunction,
  defaultU0,
}: MathToolboxModalProps) {
  const [activeTab, setActiveTab] = useState<'graph' | 'variations' | 'tree' | 'calc' | 'keyboard'>('graph');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Boîte à Outils Mathématiques du Bac
              </h2>
              <p className="text-xs text-slate-500">
                Visualiseur graphique, tableau de variations, vérificateur de dérivée et clavier Bac
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap border-b border-slate-200 bg-slate-100/70 px-6 pt-2 gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('graph')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 transition ${
              activeTab === 'graph'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            Graphiqueur & Toile d'araignée
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('variations')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 transition ${
              activeTab === 'variations'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Table2 className="h-4 w-4" />
            Tableau de variations
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tree')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 transition ${
              activeTab === 'tree'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitFork className="h-4 w-4" />
            Arbre pondéré
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('calc')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 transition ${
              activeTab === 'calc'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="h-4 w-4" />
            Calculateur & Dérivées
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('keyboard')}
            className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 transition ${
              activeTab === 'keyboard'
                ? 'border-indigo-600 text-indigo-700 bg-white rounded-t-lg shadow-2xs'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Keyboard className="h-4 w-4" />
            Clavier de symboles Bac
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {activeTab === 'graph' && (
            <MathGraphVisualizer
              initialFunction={initialFunction}
              defaultU0={defaultU0}
              isSequenceMode={true}
            />
          )}

          {activeTab === 'variations' && (
            <VariationTableBuilder
              onInsertTable={(serialized) => {
                onInsertMath?.(`\n${serialized}\n`);
                onClose();
              }}
            />
          )}

          {activeTab === 'tree' && (
            <ProbabilityTreeBuilder
              onInsertTree={(serialized) => {
                onInsertMath?.(`\n${serialized}\n`);
                onClose();
              }}
              onClose={onClose}
            />
          )}

          {activeTab === 'calc' && <SymbolicMathCalculator />}

          {activeTab === 'keyboard' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-600">
                Sélectionne un symbole pour l'insérer directement dans ta réponse :
              </p>
              <VirtualMathKeyboard
                onInsert={(snip) => {
                  onInsertMath?.(snip);
                  onClose();
                }}
              />
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3 text-xs text-slate-500">
          <span>Outil pédagogique intégré pour vérifier tes conjectures et calculs.</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-800 transition"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

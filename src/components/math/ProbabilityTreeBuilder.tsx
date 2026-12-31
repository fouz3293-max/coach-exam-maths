'use client';

import React, { useMemo, useState } from 'react';
import { GitFork, Plus, Trash2, Check, AlertTriangle } from 'lucide-react';
import {
  DEFAULT_PROBABILITY_TREE_PRESETS,
  checkProbabilityTreeCoherence,
  serializeProbabilityTree,
  type ProbabilityBranchNode,
  type ProbabilityTreeSpec,
} from '@/lib/math/probability-tree';
import { ProbabilityTreeView } from './ProbabilityTreeView';

interface ProbabilityTreeBuilderProps {
  readonly onInsertTree: (serializedBlock: string, spec: ProbabilityTreeSpec) => void;
  readonly onClose?: () => void;
}

const PROB_CHIPS: ReadonlyArray<{ label: string; value: string }> = [
  { label: 'Ā', value: '\\bar{A}' },
  { label: 'B̄', value: '\\bar{B}' },
  { label: 'Ē', value: '\\bar{E}' },
  { label: 'a/b', value: '\\frac{1}{2}' },
  { label: 'p', value: 'p' },
  { label: '1−p', value: '1-p' },
  { label: '0,5', value: '0,5' },
];

export function ProbabilityTreeBuilder({
  onInsertTree,
  onClose,
}: ProbabilityTreeBuilderProps) {
  const [spec, setSpec] = useState<ProbabilityTreeSpec>(
    DEFAULT_PROBABILITY_TREE_PRESETS[0].spec,
  );
  const [activeInput, setActiveInput] = useState<{
    level1Idx: number;
    level2Idx?: number;
    level3Idx?: number;
    field: 'eventLabel' | 'probLabel';
  } | null>(null);

  const warnings = useMemo(() => checkProbabilityTreeCoherence(spec), [spec]);

  const updateBranch = (
    l1: number,
    updater: (node: ProbabilityBranchNode) => ProbabilityBranchNode,
  ) => {
    setSpec((prev) => ({
      ...prev,
      branches: prev.branches.map((b, i) => (i === l1 ? updater(b) : b)),
    }));
  };

  const addRootBranch = () => {
    if (spec.branches.length >= 4) return;
    const idx = spec.branches.length + 1;
    const newBranch: ProbabilityBranchNode = {
      id: `b-${Date.now()}-${idx}`,
      eventLabel: `E_${idx}`,
      probLabel: '0,2',
      children: [
        { id: `b-${Date.now()}-${idx}-1`, eventLabel: 'S', probLabel: '0,5' },
        { id: `b-${Date.now()}-${idx}-2`, eventLabel: '\\bar{S}', probLabel: '0,5' },
      ],
    };
    setSpec((prev) => ({ ...prev, branches: [...prev.branches, newBranch] }));
  };

  const removeRootBranch = (l1: number) => {
    if (spec.branches.length <= 2) return;
    setSpec((prev) => ({
      ...prev,
      branches: prev.branches.filter((_, i) => i !== l1),
    }));
  };

  const addChildBranch = (l1: number) => {
    updateBranch(l1, (node) => {
      const children = node.children ?? [];
      if (children.length >= 4) return node;
      const idx = children.length + 1;
      const newChild: ProbabilityBranchNode = {
        id: `${node.id}-c-${Date.now()}`,
        eventLabel: `F_${idx}`,
        probLabel: '0,2',
        children:
          spec.levels === 3
            ? [
                { id: `${node.id}-c-${Date.now()}-1`, eventLabel: 'G', probLabel: '0,5' },
                { id: `${node.id}-c-${Date.now()}-2`, eventLabel: '\\bar{G}', probLabel: '0,5' },
              ]
            : undefined,
      };
      return { ...node, children: [...children, newChild] };
    });
  };

  const removeChildBranch = (l1: number, l2: number) => {
    updateBranch(l1, (node) => {
      const children = node.children ?? [];
      if (children.length <= 2) return node;
      return { ...node, children: children.filter((_, j) => j !== l2) };
    });
  };

  const applyChip = (chipValue: string) => {
    if (!activeInput) return;
    const { level1Idx, level2Idx, level3Idx, field } = activeInput;
    updateBranch(level1Idx, (b1) => {
      if (level2Idx === undefined) {
        return { ...b1, [field]: chipValue };
      }
      return {
        ...b1,
        children: (b1.children ?? []).map((b2, j) => {
          if (j !== level2Idx) return b2;
          if (level3Idx === undefined) {
            return { ...b2, [field]: chipValue };
          }
          return {
            ...b2,
            children: (b2.children ?? []).map((b3, k) =>
              k === level3Idx ? { ...b3, [field]: chipValue } : b3,
            ),
          };
        }),
      };
    });
  };

  return (
    <div className="space-y-4">
      {/* Presets & Quick chips */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-slate-600">Modèles :</span>
          {DEFAULT_PROBABILITY_TREE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSpec(preset.spec)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-1 text-[11px] font-medium text-slate-500">
            Raccourcis :
          </span>
          {PROB_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => applyChip(chip.value)}
              disabled={!activeInput}
              className="rounded border border-slate-200 bg-white px-2 py-0.5 text-xs font-semibold text-slate-700 hover:bg-blue-50 disabled:opacity-40"
              title="Clique d'abord dans une case puis sur un raccourci"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Preview */}
      <ProbabilityTreeView spec={spec} />

      {/* Coherence warnings */}
      {warnings.length > 0 && (
        <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          <div className="flex items-center gap-1.5 font-semibold">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            Vérification des sommes de probabilités :
          </div>
          <ul className="list-disc pl-5">
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Branch editor */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
            <GitFork className="h-3.5 w-3.5 text-blue-600" />
            Éditer les événements et probabilités
          </h3>
          {spec.branches.length < 4 && (
            <button
              type="button"
              onClick={addRootBranch}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter une branche (niv. 1)
            </button>
          )}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {spec.branches.map((b1, i) => (
            <div
              key={b1.id}
              className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Branche {i + 1}
                </span>
                {spec.branches.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeRootBranch(i)}
                    className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Supprimer cette branche"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="text-[11px] font-medium text-slate-600">
                  Événement (niv. 1)
                  <input
                    type="text"
                    value={b1.eventLabel}
                    onFocus={() => setActiveInput({ level1Idx: i, field: 'eventLabel' })}
                    onChange={(e) =>
                      updateBranch(i, (n) => ({ ...n, eventLabel: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </label>
                <label className="text-[11px] font-medium text-slate-600">
                  Probabilité
                  <input
                    type="text"
                    value={b1.probLabel}
                    onFocus={() => setActiveInput({ level1Idx: i, field: 'probLabel' })}
                    onChange={(e) =>
                      updateBranch(i, (n) => ({ ...n, probLabel: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-blue-700 focus:border-blue-600 focus:outline-none"
                  />
                </label>
              </div>

              {/* Level 2 children */}
              <div className="space-y-2 border-l-2 border-blue-100 pl-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    Sous-branches (niveau 2)
                  </span>
                  {(b1.children?.length ?? 0) < 4 && (
                    <button
                      type="button"
                      onClick={() => addChildBranch(i)}
                      className="text-[11px] font-semibold text-blue-600 hover:underline"
                    >
                      + Ajouter
                    </button>
                  )}
                </div>
                {(b1.children ?? []).map((b2, j) => (
                  <div key={b2.id} className="space-y-1.5 rounded-lg bg-slate-50 p-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={b2.eventLabel}
                        placeholder="Évt"
                        onFocus={() =>
                          setActiveInput({ level1Idx: i, level2Idx: j, field: 'eventLabel' })
                        }
                        onChange={(e) =>
                          updateBranch(i, (n) => ({
                            ...n,
                            children: (n.children ?? []).map((c, idx) =>
                              idx === j ? { ...c, eventLabel: e.target.value } : c,
                            ),
                          }))
                        }
                        className="w-20 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-900"
                      />
                      <input
                        type="text"
                        value={b2.probLabel}
                        placeholder="Proba"
                        onFocus={() =>
                          setActiveInput({ level1Idx: i, level2Idx: j, field: 'probLabel' })
                        }
                        onChange={(e) =>
                          updateBranch(i, (n) => ({
                            ...n,
                            children: (n.children ?? []).map((c, idx) =>
                              idx === j ? { ...c, probLabel: e.target.value } : c,
                            ),
                          }))
                        }
                        className="w-24 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-blue-700"
                      />
                      {(b1.children?.length ?? 0) > 2 && (
                        <button
                          type="button"
                          onClick={() => removeChildBranch(i, j)}
                          className="ml-auto rounded p-1 text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {spec.levels === 3 && b2.children && (
                      <div className="grid grid-cols-2 gap-1.5 border-l-2 border-slate-200 pl-2">
                        {b2.children.map((b3, k) => (
                          <div key={b3.id} className="flex items-center gap-1">
                            <input
                              type="text"
                              value={b3.eventLabel}
                              onFocus={() =>
                                setActiveInput({
                                  level1Idx: i,
                                  level2Idx: j,
                                  level3Idx: k,
                                  field: 'eventLabel',
                                })
                              }
                              onChange={(e) =>
                                updateBranch(i, (n) => ({
                                  ...n,
                                  children: (n.children ?? []).map((c, idx) =>
                                    idx === j
                                      ? {
                                          ...c,
                                          children: (c.children ?? []).map((d, dIdx) =>
                                            dIdx === k
                                              ? { ...d, eventLabel: e.target.value }
                                              : d,
                                          ),
                                        }
                                      : c,
                                  ),
                                }))
                              }
                              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] font-semibold"
                            />
                            <input
                              type="text"
                              value={b3.probLabel}
                              onFocus={() =>
                                setActiveInput({
                                  level1Idx: i,
                                  level2Idx: j,
                                  level3Idx: k,
                                  field: 'probLabel',
                                })
                              }
                              onChange={(e) =>
                                updateBranch(i, (n) => ({
                                  ...n,
                                  children: (n.children ?? []).map((c, idx) =>
                                    idx === j
                                      ? {
                                          ...c,
                                          children: (c.children ?? []).map((d, dIdx) =>
                                            dIdx === k
                                              ? { ...d, probLabel: e.target.value }
                                              : d,
                                          ),
                                        }
                                      : c,
                                  ),
                                }))
                              }
                              className="w-14 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-blue-700"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insert button */}
      <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-3">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Annuler
          </button>
        )}
        <button
          type="button"
          onClick={() => onInsertTree(serializeProbabilityTree(spec), spec)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          <Check className="h-4 w-4" />
          Insérer l’arbre pondéré dans ma copie
        </button>
      </div>
    </div>
  );
}

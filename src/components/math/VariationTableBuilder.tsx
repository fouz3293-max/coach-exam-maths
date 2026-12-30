'use client';

import React, { useRef, useState } from 'react';
import {
  Plus,
  Trash2,
  Check,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Table2,
} from 'lucide-react';
import {
  DEFAULT_VARIATION_PRESETS,
  checkSignVariationCoherence,
  serializeVariationTable,
  type ArrowDirection,
  type CriticalMarker,
  type SignRowSpec,
  type SignValue,
  type VariationNode,
  type VariationTableSpec,
} from '@/lib/math/variation-table';
import { VariationTableView } from './VariationTableView';

interface VariationTableBuilderProps {
  readonly initialSpec?: VariationTableSpec | null;
  readonly isUpdatingExisting?: boolean;
  readonly onInsertTable: (serializedBlock: string, spec: VariationTableSpec) => void;
  readonly onClose?: () => void;
  readonly disabled?: boolean;
}

const QUICK_CHIPS: ReadonlyArray<{ label: string; value: string }> = [
  { label: '−∞', value: '-\\infty' },
  { label: '+∞', value: '+\\infty' },
  { label: '0', value: '0' },
  { label: 'α', value: '\\alpha' },
  { label: 'β', value: '\\beta' },
  { label: 'e', value: '\\text{e}' },
  { label: 'e⁻ˣ', value: '\\text{e}^{-1,5}' },
  { label: 'ln(2)', value: '\\ln(2)' },
  { label: 'a/b', value: '\\frac{1}{2}' },
  { label: '√', value: '\\sqrt{2}' },
];

function cycleMarker(current: CriticalMarker): CriticalMarker {
  if (current === 'zero') return 'forbidden';
  if (current === 'forbidden') return 'none';
  return 'zero';
}

export function VariationTableBuilder({
  initialSpec,
  isUpdatingExisting = false,
  onInsertTable,
  onClose,
  disabled = false,
}: VariationTableBuilderProps) {
  const [spec, setSpec] = useState<VariationTableSpec>(
    () => initialSpec ?? DEFAULT_VARIATION_PRESETS[0].spec,
  );
  const [syncSignAndArrow, setSyncSignAndArrow] = useState(true);
  const lastFocusedSetterRef = useRef<((updater: (prev: string) => string) => void) | null>(
    null,
  );

  const N = spec.nodes.length;
  const warnings = checkSignVariationCoherence(spec);

  const handleFunctionNameChange = (nextFn: string) => {
    setSpec((prev) => {
      const oldDefault = `Signe de ${prev.functionName}'(${prev.variable})`;
      const nextDefault = `Signe de ${nextFn}'(${prev.variable})`;
      return {
        ...prev,
        functionName: nextFn,
        signRows: prev.signRows.map((r) =>
          r.label === oldDefault ? { ...r, label: nextDefault } : r,
        ),
      };
    });
  };

  const handleVariableChange = (nextVar: string) => {
    setSpec((prev) => {
      const oldDefault = `Signe de ${prev.functionName}'(${prev.variable})`;
      const nextDefault = `Signe de ${prev.functionName}'(${nextVar})`;
      return {
        ...prev,
        variable: nextVar,
        signRows: prev.signRows.map((r) =>
          r.label === oldDefault ? { ...r, label: nextDefault } : r,
        ),
      };
    });
  };

  const updateNode = (idx: number, patch: Partial<VariationNode>) => {
    setSpec((prev) => {
      const nextNodes = prev.nodes.map((n, i) => (i === idx ? { ...n, ...patch } : n));
      let nextSignRows = prev.signRows;
      // If forbidden marker toggled on node, propagate 'forbidden' to sign rows at that index
      if (patch.marker !== undefined) {
        nextSignRows = prev.signRows.map((row) => ({
          ...row,
          markers: row.markers.map((m, i) => {
            if (i !== idx) return m;
            if (patch.marker === 'forbidden') return 'forbidden';
            if (m === 'forbidden') return i > 0 && i < prev.nodes.length - 1 ? 'zero' : 'none';
            return m;
          }),
        }));
      }
      return { ...prev, nodes: nextNodes, signRows: nextSignRows };
    });
  };

  const addCriticalPoint = () => {
    if (N >= 6) return;
    setSpec((prev) => {
      const insertAt = prev.nodes.length - 1;
      const newNode: VariationNode = {
        x: `x_${insertAt}`,
        marker: 'none',
        value: `${prev.functionName || 'f'}(x_${insertAt})`,
      };
      const nextNodes = [
        ...prev.nodes.slice(0, insertAt),
        newNode,
        ...prev.nodes.slice(insertAt),
      ];
      const prevLastArrow = prev.arrows[prev.arrows.length - 1] ?? 'up';
      const newArrow: ArrowDirection = prevLastArrow === 'up' ? 'down' : 'up';
      const nextArrows = [...prev.arrows, newArrow];
      const nextSignRows = prev.signRows.map((row) => ({
        ...row,
        signs: [...row.signs, newArrow === 'up' ? ('+' as SignValue) : ('-' as SignValue)],
        markers: [
          ...row.markers.slice(0, insertAt),
          'zero' as CriticalMarker,
          ...row.markers.slice(insertAt),
        ],
      }));
      return {
        ...prev,
        nodes: nextNodes,
        arrows: nextArrows,
        signRows: nextSignRows,
      };
    });
  };

  const removeCriticalPoint = (idx: number) => {
    if (N <= 2 || idx <= 0 || idx >= N - 1) return;
    setSpec((prev) => ({
      ...prev,
      nodes: prev.nodes.filter((_, i) => i !== idx),
      arrows: prev.arrows.filter((_, i) => i !== idx),
      signRows: prev.signRows.map((row) => ({
        ...row,
        signs: row.signs.filter((_, i) => i !== idx),
        markers: row.markers.filter((_, i) => i !== idx),
      })),
    }));
  };

  const addSignRow = () => {
    if (spec.signRows.length >= 4) return;
    setSpec((prev) => {
      const newRow: SignRowSpec = {
        label:
          prev.signRows.length === 0
            ? `Signe de ${prev.functionName}'(${prev.variable})`
            : `Facteur ${prev.signRows.length}`,
        signs: prev.arrows.map((a) => (a === 'down' ? '-' : '+')),
        markers: prev.nodes.map((n, i) =>
          n.marker === 'forbidden'
            ? 'forbidden'
            : i > 0 && i < prev.nodes.length - 1
              ? 'zero'
              : 'none',
        ),
      };
      // Insert factor row BEFORE the final derivative row if one already exists
      if (prev.signRows.length >= 1) {
        return {
          ...prev,
          signRows: [
            ...prev.signRows.slice(0, prev.signRows.length - 1),
            newRow,
            prev.signRows[prev.signRows.length - 1],
          ],
        };
      }
      return { ...prev, signRows: [newRow] };
    });
  };

  const removeSignRow = (rowIdx: number) => {
    setSpec((prev) => ({
      ...prev,
      signRows: prev.signRows.filter((_, i) => i !== rowIdx),
    }));
  };

  const toggleIntervalSign = (rowIdx: number, intervalIdx: number) => {
    setSpec((prev) => {
      const currentSign = prev.signRows[rowIdx]?.signs[intervalIdx] ?? '+';
      const nextSign: SignValue = currentSign === '+' ? '-' : '+';
      const isLastSignRow = rowIdx === prev.signRows.length - 1;

      const nextSignRows = prev.signRows.map((r, rIdx) =>
        rIdx === rowIdx
          ? {
              ...r,
              signs: r.signs.map((s, i) => (i === intervalIdx ? nextSign : s)),
            }
          : r,
      );

      const nextArrows =
        syncSignAndArrow && isLastSignRow
          ? prev.arrows.map((a, i) =>
              i === intervalIdx ? (nextSign === '+' ? 'up' : 'down') : a,
            )
          : prev.arrows;

      return { ...prev, signRows: nextSignRows, arrows: nextArrows };
    });
  };

  const cycleRowMarker = (rowIdx: number, nodeIdx: number) => {
    setSpec((prev) => {
      const current = prev.signRows[rowIdx]?.markers[nodeIdx] ?? 'none';
      const next = cycleMarker(current);
      const isLastRow = rowIdx === prev.signRows.length - 1;

      const nextSignRows = prev.signRows.map((r, rIdx) =>
        rIdx === rowIdx
          ? {
              ...r,
              markers: r.markers.map((m, i) => (i === nodeIdx ? next : m)),
            }
          : r,
      );

      const nextNodes: readonly VariationNode[] =
        isLastRow && (next === 'forbidden' || prev.nodes[nodeIdx].marker === 'forbidden')
          ? prev.nodes.map((n, i): VariationNode =>
              i === nodeIdx
                ? {
                    ...n,
                    marker: next === 'forbidden' ? 'forbidden' : 'none',
                    leftValue:
                      next === 'forbidden' && i > 0 && i < prev.nodes.length - 1
                        ? n.leftValue ?? '-\\infty'
                        : n.leftValue,
                  }
                : n,
            )
          : prev.nodes;

      return { ...prev, signRows: nextSignRows, nodes: nextNodes };
    });
  };

  const toggleArrow = (intervalIdx: number) => {
    setSpec((prev) => {
      const current = prev.arrows[intervalIdx] ?? 'up';
      const next: ArrowDirection = current === 'up' ? 'down' : 'up';
      const nextArrows = prev.arrows.map((a, i) => (i === intervalIdx ? next : a));
      const lastRowIdx = prev.signRows.length - 1;

      const nextSignRows =
        syncSignAndArrow && lastRowIdx >= 0
          ? prev.signRows.map((r, rIdx) =>
              rIdx === lastRowIdx
                ? {
                    ...r,
                    signs: r.signs.map((s, i) =>
                      i === intervalIdx ? (next === 'up' ? '+' : '-') : s,
                    ),
                  }
                : r,
            )
          : prev.signRows;

      return { ...prev, arrows: nextArrows, signRows: nextSignRows };
    });
  };

  const handleInsertChip = (chipValue: string) => {
    if (lastFocusedSetterRef.current) {
      lastFocusedSetterRef.current((prev) =>
        prev === '?' || prev.startsWith('f(') || prev.startsWith('x_')
          ? chipValue
          : `${prev}${chipValue}`,
      );
    }
  };

  const handleConfirm = () => {
    const serialized = serializeVariationTable(spec);
    onInsertTable(serialized, spec);
  };

  const gridTemplate = [
    'minmax(145px, auto)',
    ...Array.from({ length: 2 * N - 1 }, (_, idx) =>
      idx % 2 === 0 ? 'minmax(92px, auto)' : 'minmax(78px, 1fr)',
    ),
  ].join(' ');

  return (
    <div className="space-y-4 rounded-2xl border border-indigo-200 bg-gradient-to-b from-indigo-50/60 to-white p-4 shadow-xs">
      {/* Header + Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-2xs">
            <Table2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Éditeur visuel de Tableau de Variations
            </h3>
            <p className="text-[11px] text-slate-600">
              Clique sur les signes (+/−), les zéros/doubles barres (0 / ||) et les flèches (↗/↘)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DEFAULT_VARIATION_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              disabled={disabled}
              title={preset.description}
              onClick={() => setSpec(preset.spec)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls bar: Variable, Function, Add column, Add sign row, Quick symbols */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <span>Variable :</span>
            <input
              type="text"
              value={spec.variable}
              disabled={disabled}
              onChange={(e) => handleVariableChange(e.target.value)}
              className="w-12 rounded-md border border-slate-300 bg-white px-2 py-1 text-center font-mono text-xs font-bold text-slate-900"
            />
          </label>
          <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <span>Fonction :</span>
            <input
              type="text"
              value={spec.functionName}
              disabled={disabled}
              onChange={(e) => handleFunctionNameChange(e.target.value)}
              className="w-12 rounded-md border border-slate-300 bg-white px-2 py-1 text-center font-mono text-xs font-bold text-slate-900"
            />
          </label>

          <button
            type="button"
            disabled={disabled || N >= 6}
            onClick={addCriticalPoint}
            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
            Valeur de {spec.variable || 'x'}
          </button>

          <button
            type="button"
            disabled={disabled || spec.signRows.length >= 4}
            onClick={addSignRow}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
            Ligne de signe
          </button>

          <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-slate-600">
            <input
              type="checkbox"
              checked={syncSignAndArrow}
              onChange={(e) => setSyncSignAndArrow(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600"
            />
            Lier signe et flèches
          </label>
        </div>

        {/* Quick math chips for last focused cell */}
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-1 text-[11px] font-medium text-slate-500">Insérer :</span>
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip.label}
              type="button"
              disabled={disabled}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleInsertChip(chip.value)}
              className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Construction Grid */}
      <div className="overflow-x-auto rounded-xl border border-slate-300 bg-white p-2">
        <div
          className="grid min-w-[520px] gap-y-2 text-xs"
          style={{ gridTemplateColumns: gridTemplate }}
        >
          {/* 1. X Inputs Row */}
          <div className="flex items-center border-b border-slate-200 pr-2 font-bold text-slate-700">
            Valeurs de {spec.variable || 'x'}
          </div>
          {Array.from({ length: 2 * N - 1 }, (_, colIdx) => {
            if (colIdx % 2 === 1) {
              return <div key={`edit-x-gap-${colIdx}`} className="border-b border-slate-200" />;
            }
            const nodeIdx = colIdx / 2;
            const node = spec.nodes[nodeIdx];
            const isInterior = nodeIdx > 0 && nodeIdx < N - 1;
            return (
              <div
                key={`edit-x-${nodeIdx}`}
                className="flex flex-col items-center gap-1 border-b border-slate-200 px-1 pb-2"
              >
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={node.x}
                    disabled={disabled}
                    aria-label={`Abscisse ${nodeIdx + 1}`}
                    onFocus={() => {
                      lastFocusedSetterRef.current = (updater) =>
                        updateNode(nodeIdx, { x: updater(spec.nodes[nodeIdx]?.x ?? '') });
                    }}
                    onChange={(e) => updateNode(nodeIdx, { x: e.target.value })}
                    className="w-20 rounded border border-slate-300 px-1.5 py-1 text-center font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                  {isInterior && N > 2 && (
                    <button
                      type="button"
                      onClick={() => removeCriticalPoint(nodeIdx)}
                      title="Supprimer cette valeur"
                      className="rounded p-0.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateNode(nodeIdx, {
                      marker: node.marker === 'forbidden' ? 'none' : 'forbidden',
                      leftValue:
                        node.marker !== 'forbidden' && isInterior
                          ? node.leftValue ?? '-\\infty'
                          : node.leftValue,
                    })
                  }
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition ${
                    node.marker === 'forbidden'
                      ? 'bg-rose-100 text-rose-800 border border-rose-300'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                  title="Activer/désactiver une double barre de valeur interdite (||)"
                >
                  {node.marker === 'forbidden' ? '|| Interdite' : 'Borne normale'}
                </button>
              </div>
            );
          })}

          {/* 2. Sign Rows */}
          {spec.signRows.map((row, rowIdx) => (
            <React.Fragment key={`edit-sign-row-${rowIdx}`}>
              <div className="flex items-center gap-1 border-b border-slate-200 pr-2 pb-2">
                <input
                  type="text"
                  value={row.label}
                  disabled={disabled}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSpec((prev) => ({
                      ...prev,
                      signRows: prev.signRows.map((r, i) =>
                        i === rowIdx ? { ...r, label: val } : r,
                      ),
                    }));
                  }}
                  className="w-full rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-800 focus:border-indigo-400 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => removeSignRow(rowIdx)}
                  title="Retirer cette ligne de signe"
                  className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {Array.from({ length: 2 * N - 1 }, (_, colIdx) => {
                if (colIdx % 2 === 0) {
                  const nodeIdx = colIdx / 2;
                  const marker = row.markers[nodeIdx] ?? 'none';
                  return (
                    <div
                      key={`edit-sign-${rowIdx}-node-${nodeIdx}`}
                      className="flex items-center justify-center border-b border-slate-200 pb-2"
                    >
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => cycleRowMarker(rowIdx, nodeIdx)}
                        title="Cliquer pour alterner : 0 (s'annule), || (valeur interdite), vide"
                        className={`min-w-[34px] rounded-md border px-2 py-1 text-xs font-bold transition ${
                          marker === 'zero'
                            ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                            : marker === 'forbidden'
                              ? 'border-rose-300 bg-rose-50 text-rose-800'
                              : 'border-dashed border-slate-200 bg-slate-50/50 text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        {marker === 'zero' ? '0' : marker === 'forbidden' ? '||' : '·'}
                      </button>
                    </div>
                  );
                }

                const intervalIdx = (colIdx - 1) / 2;
                const sign = row.signs[intervalIdx] ?? '+';
                return (
                  <div
                    key={`edit-sign-${rowIdx}-int-${intervalIdx}`}
                    className="flex items-center justify-center border-b border-slate-200 pb-2"
                  >
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => toggleIntervalSign(rowIdx, intervalIdx)}
                      title="Cliquer pour inverser le signe (+ / -)"
                      className={`h-8 w-10 rounded-lg border text-sm font-extrabold shadow-2xs transition ${
                        sign === '+'
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'border-rose-300 bg-rose-50 text-rose-800 hover:bg-rose-100'
                      }`}
                    >
                      {sign === '+' ? '+' : '−'}
                    </button>
                  </div>
                );
              })}
            </React.Fragment>
          ))}

          {/* 3. Variations Row */}
          <div className="flex items-center pr-2 font-bold text-slate-700">
            Variations de {spec.functionName || 'f'}
          </div>
          {Array.from({ length: 2 * N - 1 }, (_, colIdx) => {
            if (colIdx % 2 === 0) {
              const nodeIdx = colIdx / 2;
              const node = spec.nodes[nodeIdx];
              const isInteriorForbidden =
                node.marker === 'forbidden' && nodeIdx > 0 && nodeIdx < N - 1;

              if (isInteriorForbidden) {
                return (
                  <div
                    key={`edit-var-node-${nodeIdx}`}
                    className="flex items-center justify-center gap-1 px-1"
                  >
                    <input
                      type="text"
                      value={node.leftValue ?? ''}
                      disabled={disabled}
                      placeholder="lim −"
                      aria-label={`Limite à gauche en ${node.x}`}
                      onFocus={() => {
                        lastFocusedSetterRef.current = (updater) =>
                          updateNode(nodeIdx, {
                            leftValue: updater(spec.nodes[nodeIdx]?.leftValue ?? ''),
                          });
                      }}
                      onChange={(e) => updateNode(nodeIdx, { leftValue: e.target.value })}
                      className="w-14 rounded border border-slate-300 px-1 py-1 text-center font-mono text-[11px]"
                    />
                    <span className="font-bold text-rose-700">||</span>
                    <input
                      type="text"
                      value={node.value}
                      disabled={disabled}
                      placeholder="lim +"
                      aria-label={`Limite à droite en ${node.x}`}
                      onFocus={() => {
                        lastFocusedSetterRef.current = (updater) =>
                          updateNode(nodeIdx, {
                            value: updater(spec.nodes[nodeIdx]?.value ?? ''),
                          });
                      }}
                      onChange={(e) => updateNode(nodeIdx, { value: e.target.value })}
                      className="w-14 rounded border border-slate-300 px-1 py-1 text-center font-mono text-[11px]"
                    />
                  </div>
                );
              }

              return (
                <div
                  key={`edit-var-node-${nodeIdx}`}
                  className="flex items-center justify-center px-1"
                >
                  <input
                    type="text"
                    value={node.value}
                    disabled={disabled}
                    placeholder="limite / image"
                    aria-label={`Valeur ou limite ${nodeIdx + 1}`}
                    onFocus={() => {
                      lastFocusedSetterRef.current = (updater) =>
                        updateNode(nodeIdx, {
                          value: updater(spec.nodes[nodeIdx]?.value ?? ''),
                        });
                    }}
                    onChange={(e) => updateNode(nodeIdx, { value: e.target.value })}
                    className="w-20 rounded border border-slate-300 px-1.5 py-1 text-center font-mono text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              );
            }

            const intervalIdx = (colIdx - 1) / 2;
            const dir = spec.arrows[intervalIdx] ?? 'up';
            return (
              <div
                key={`edit-var-arrow-${intervalIdx}`}
                className="flex items-center justify-center px-1"
              >
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => toggleArrow(intervalIdx)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold shadow-2xs transition ${
                    dir === 'up'
                      ? 'border-indigo-300 bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                      : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  {dir === 'up' ? (
                    <>
                      <ArrowUpRight className="h-4 w-4" />
                      <span>Croissante</span>
                    </>
                  ) : (
                    <>
                      <ArrowDownRight className="h-4 w-4" />
                      <span>Décroissante</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Coherence warning if student manually mismatched sign and arrow */}
      {warnings.length > 0 && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <div className="font-bold">Vérifie la cohérence signe / variations :</div>
            <ul className="list-disc pl-4">
              {warnings.map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Live Textbook Preview */}
      <div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
          Rendu officiel dans ta copie
        </div>
        <VariationTableView spec={spec} />
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Fermer
          </button>
        )}
        <button
          type="button"
          disabled={disabled}
          onClick={handleConfirm}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-indigo-700 disabled:opacity-50"
        >
          <Check className="h-4 w-4" />
          {isUpdatingExisting
            ? 'Mettre à jour le tableau dans ma réponse'
            : 'Insérer ce tableau dans ma réponse'}
        </button>
      </div>
    </div>
  );
}

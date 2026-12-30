'use client';

import React, { useId } from 'react';
import katex from 'katex';
import {
  normalizeMathCellForKatex,
  type ArrowDirection,
  type VariationTableSpec,
} from '@/lib/math/variation-table';

interface VariationTableViewProps {
  readonly spec: VariationTableSpec;
  readonly className?: string;
}

type VerticalLevel = 'top' | 'middle' | 'bottom';

function renderKatexInline(expr: string): string {
  try {
    return katex.renderToString(normalizeMathCellForKatex(expr), {
      displayMode: false,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return expr;
  }
}

function KatexCell({
  expr,
  className = '',
}: {
  readonly expr: string;
  readonly className?: string;
}) {
  return (
    <span
      className={`inline-block ${className}`}
      dangerouslySetInnerHTML={{ __html: renderKatexInline(expr) }}
    />
  );
}

function RowLabel({ label }: { readonly label: string }) {
  const signeMatch = label.match(/^(Signe\s+de\s+)(.+)$/i);
  if (signeMatch) {
    return (
      <span className="text-xs font-semibold text-slate-800">
        {signeMatch[1]}
        <KatexCell expr={signeMatch[2]} />
      </span>
    );
  }
  const varMatch = label.match(/^(Variations\s+de\s+)(.+)$/i);
  if (varMatch) {
    return (
      <span className="text-xs font-semibold text-slate-800">
        {varMatch[1]}
        <KatexCell expr={varMatch[2]} />
      </span>
    );
  }
  return <KatexCell expr={label} className="text-xs font-semibold text-slate-800" />;
}

function getNodeVerticalLevel(
  index: number,
  totalNodes: number,
  arrows: readonly ArrowDirection[],
): VerticalLevel {
  if (totalNodes < 2) return 'middle';
  if (index === 0) {
    const first = arrows[0];
    if (first === 'up') return 'bottom';
    if (first === 'down') return 'top';
    return 'middle';
  }
  if (index === totalNodes - 1) {
    const last = arrows[arrows.length - 1];
    if (last === 'up') return 'top';
    if (last === 'down') return 'bottom';
    return 'middle';
  }
  const prev = arrows[index - 1];
  const next = arrows[index];
  if (prev === 'up' && next === 'down') return 'top';
  if (prev === 'down' && next === 'up') return 'bottom';
  if (prev === 'flat' && next === 'down') return 'top';
  if (prev === 'flat' && next === 'up') return 'bottom';
  if (prev === 'up' && next === 'flat') return 'top';
  if (prev === 'down' && next === 'flat') return 'bottom';
  return 'middle';
}

function levelToAlignClass(level: VerticalLevel): string {
  if (level === 'top') return 'items-start pt-1.5';
  if (level === 'bottom') return 'items-end pb-1.5';
  return 'items-center';
}

function levelToSvgY(level: VerticalLevel): number {
  if (level === 'top') return 15;
  if (level === 'bottom') return 65;
  return 40;
}

function DoubleBar() {
  return (
    <span
      aria-label="Valeur interdite"
      className="inline-block h-full w-1.5 shrink-0 border-l-2 border-r-2 border-slate-800"
    />
  );
}

export function VariationTableView({
  spec,
  className = '',
}: VariationTableViewProps) {
  const markerId = useId().replace(/:/g, '');
  const N = spec.nodes.length;
  if (N < 2) return null;

  const colTemplate = [
    'minmax(122px, auto)',
    ...Array.from({ length: 2 * N - 1 }, (_, idx) =>
      idx % 2 === 0 ? 'minmax(44px, auto)' : 'minmax(74px, 1fr)',
    ),
  ].join(' ');

  return (
    <div
      className={`my-2 overflow-x-auto whitespace-normal rounded-xl border-2 border-slate-800 bg-white shadow-2xs ${className}`}
      data-testid="variation-table-view"
    >
      <div
        className="grid min-w-[440px] text-slate-900"
        style={{ gridTemplateColumns: colTemplate }}
      >
        {/* 1. X Row */}
        <div className="flex items-center justify-center border-b-2 border-r-2 border-slate-800 bg-slate-50 px-3 py-2">
          <KatexCell expr={spec.variable} className="text-sm font-semibold" />
        </div>
        {Array.from({ length: 2 * N - 1 }, (_, colIdx) => {
          if (colIdx % 2 === 0) {
            const nodeIdx = colIdx / 2;
            return (
              <div
                key={`x-node-${nodeIdx}`}
                className="flex items-center justify-center border-b-2 border-slate-800 bg-slate-50/60 px-2 py-2 text-sm"
              >
                <KatexCell expr={spec.nodes[nodeIdx].x} />
              </div>
            );
          }
          return (
            <div
              key={`x-gap-${colIdx}`}
              className="border-b-2 border-slate-800 bg-slate-50/60"
            />
          );
        })}

        {/* 2. Sign Rows */}
        {spec.signRows.map((row, rowIdx) => (
          <React.Fragment key={`sign-row-${rowIdx}`}>
            <div className="flex items-center justify-center border-b-2 border-r-2 border-slate-800 bg-slate-50/40 px-3 py-2 text-center">
              <RowLabel label={row.label} />
            </div>
            {Array.from({ length: 2 * N - 1 }, (_, colIdx) => {
              if (colIdx % 2 === 0) {
                const nodeIdx = colIdx / 2;
                const marker = row.markers[nodeIdx] ?? 'none';
                const isInterior = nodeIdx > 0 && nodeIdx < N - 1;
                return (
                  <div
                    key={`sign-${rowIdx}-node-${nodeIdx}`}
                    className="relative flex min-h-[38px] items-center justify-center border-b-2 border-slate-800 px-1"
                  >
                    {marker === 'forbidden' ? (
                      <DoubleBar />
                    ) : marker === 'zero' ? (
                      <div className="relative flex h-full w-full items-center justify-center">
                        {isInterior && (
                          <span className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 border-l border-dashed border-slate-400" />
                        )}
                        <span className="relative z-10 rounded-xs bg-white px-1 text-sm">
                          <KatexCell expr="0" />
                        </span>
                      </div>
                    ) : isInterior ? (
                      <span className="h-full border-l border-dashed border-slate-300" />
                    ) : null}
                  </div>
                );
              }

              const intervalIdx = (colIdx - 1) / 2;
              const sign = row.signs[intervalIdx] ?? '+';
              return (
                <div
                  key={`sign-${rowIdx}-int-${intervalIdx}`}
                  className="flex min-h-[38px] items-center justify-center border-b-2 border-slate-800 text-base font-bold"
                >
                  <KatexCell expr={sign} />
                </div>
              );
            })}
          </React.Fragment>
        ))}

        {/* 3. Variations Row */}
        <div className="flex min-h-[104px] items-center justify-center border-r-2 border-slate-800 bg-slate-50/40 px-3 py-3 text-center">
          <RowLabel label={`Variations de ${spec.functionName}`} />
        </div>
        {Array.from({ length: 2 * N - 1 }, (_, colIdx) => {
          if (colIdx % 2 === 0) {
            const nodeIdx = colIdx / 2;
            const node = spec.nodes[nodeIdx];
            const isFirst = nodeIdx === 0;
            const isLast = nodeIdx === N - 1;

            if (node.marker === 'forbidden') {
              if (isFirst) {
                const rightLevel: VerticalLevel =
                  spec.arrows[0] === 'up'
                    ? 'bottom'
                    : spec.arrows[0] === 'down'
                      ? 'top'
                      : 'middle';
                return (
                  <div
                    key={`var-node-${nodeIdx}`}
                    className="flex min-h-[104px] items-stretch justify-center gap-1.5 px-1.5"
                  >
                    <DoubleBar />
                    <div className={`flex ${levelToAlignClass(rightLevel)} text-sm`}>
                      <KatexCell expr={node.value} />
                    </div>
                  </div>
                );
              }
              if (isLast) {
                const leftLevel: VerticalLevel =
                  spec.arrows[N - 2] === 'up'
                    ? 'top'
                    : spec.arrows[N - 2] === 'down'
                      ? 'bottom'
                      : 'middle';
                return (
                  <div
                    key={`var-node-${nodeIdx}`}
                    className="flex min-h-[104px] items-stretch justify-center gap-1.5 px-1.5"
                  >
                    <div className={`flex ${levelToAlignClass(leftLevel)} text-sm`}>
                      <KatexCell expr={node.value} />
                    </div>
                    <DoubleBar />
                  </div>
                );
              }

              // Interior pole: leftValue || value
              const leftLevel: VerticalLevel =
                spec.arrows[nodeIdx - 1] === 'up'
                  ? 'top'
                  : spec.arrows[nodeIdx - 1] === 'down'
                    ? 'bottom'
                    : 'middle';
              const rightLevel: VerticalLevel =
                spec.arrows[nodeIdx] === 'up'
                  ? 'bottom'
                  : spec.arrows[nodeIdx] === 'down'
                    ? 'top'
                    : 'middle';

              return (
                <div
                  key={`var-node-${nodeIdx}`}
                  className="flex min-h-[104px] items-stretch justify-center gap-1.5 px-1.5"
                >
                  <div className={`flex ${levelToAlignClass(leftLevel)} text-sm`}>
                    <KatexCell expr={node.leftValue ?? '?'} />
                  </div>
                  <DoubleBar />
                  <div className={`flex ${levelToAlignClass(rightLevel)} text-sm`}>
                    <KatexCell expr={node.value} />
                  </div>
                </div>
              );
            }

            const level = getNodeVerticalLevel(nodeIdx, N, spec.arrows);
            return (
              <div
                key={`var-node-${nodeIdx}`}
                className={`flex min-h-[104px] justify-center px-2 text-sm ${levelToAlignClass(level)}`}
              >
                <KatexCell expr={node.value} />
              </div>
            );
          }

          // Interval Arrow Column
          const intervalIdx = (colIdx - 1) / 2;
          const dir = spec.arrows[intervalIdx] ?? 'up';
          const leftNode = spec.nodes[intervalIdx];
          const rightNode = spec.nodes[intervalIdx + 1];

          const startLevel: VerticalLevel =
            leftNode.marker === 'forbidden'
              ? dir === 'up'
                ? 'bottom'
                : dir === 'down'
                  ? 'top'
                  : 'middle'
              : getNodeVerticalLevel(intervalIdx, N, spec.arrows);

          const endLevel: VerticalLevel =
            rightNode.marker === 'forbidden'
              ? dir === 'up'
                ? 'top'
                : dir === 'down'
                  ? 'bottom'
                  : 'middle'
              : getNodeVerticalLevel(intervalIdx + 1, N, spec.arrows);

          // Ensure arrow always points visually in its declared direction even if adjacent levels tie
          let y1 = levelToSvgY(startLevel);
          let y2 = levelToSvgY(endLevel);
          if (dir === 'up' && y2 >= y1) {
            y1 = 62;
            y2 = 18;
          } else if (dir === 'down' && y2 <= y1) {
            y1 = 18;
            y2 = 62;
          } else if (dir === 'flat') {
            y1 = 40;
            y2 = 40;
          }

          return (
            <div
              key={`var-arrow-${intervalIdx}`}
              className="flex min-h-[104px] items-center justify-center px-1"
            >
              <svg
                viewBox="0 0 120 80"
                className="h-20 w-full max-w-[180px] text-slate-800"
                aria-label={
                  dir === 'up'
                    ? 'Flèche croissante'
                    : dir === 'down'
                      ? 'Flèche décroissante'
                      : 'Flèche constante'
                }
              >
                <defs>
                  <marker
                    id={`arrow-${markerId}-${intervalIdx}`}
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="currentColor" />
                  </marker>
                </defs>
                <line
                  x1="8"
                  y1={y1}
                  x2="110"
                  y2={y2}
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  markerEnd={`url(#arrow-${markerId}-${intervalIdx})`}
                />
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

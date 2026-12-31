'use client';

import React, { useMemo } from 'react';
import katex from 'katex';
import type { ProbabilityBranchNode, ProbabilityTreeSpec } from '@/lib/math/probability-tree';

interface ProbabilityTreeViewProps {
  readonly spec: ProbabilityTreeSpec;
  readonly className?: string;
}

interface PositionedNode {
  readonly id: string;
  readonly eventLabel: string;
  readonly probLabel: string;
  readonly x: number;
  readonly y: number;
  readonly parentX?: number;
  readonly parentY?: number;
  readonly depth: number;
}

function renderInlineKatex(expr: string): string {
  const clean = expr.trim();
  if (!clean) return '?';
  try {
    return katex.renderToString(clean, {
      displayMode: false,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return clean;
  }
}

export function ProbabilityTreeView({ spec, className }: ProbabilityTreeViewProps) {
  const layout = useMemo(() => {
    const levelCount = spec.levels === 3 ? 3 : 2;
    const leaves: Array<{ path: readonly ProbabilityBranchNode[] }> = [];

    const collectLeaves = (
      nodes: readonly ProbabilityBranchNode[],
      prefix: readonly ProbabilityBranchNode[],
      depth: number,
    ) => {
      for (const node of nodes) {
        const nextPrefix = [...prefix, node];
        if (depth < levelCount && node.children && node.children.length > 0) {
          collectLeaves(node.children, nextPrefix, depth + 1);
        } else {
          leaves.push({ path: nextPrefix });
        }
      }
    };

    collectLeaves(spec.branches, [], 1);

    const rowHeight = 56;
    const paddingY = 34;
    const height = Math.max(180, leaves.length * rowHeight + paddingY * 2);
    const width = levelCount === 3 ? 640 : 480;
    const colXs =
      levelCount === 3 ? [36, 210, 390, 570] : [40, 230, 420];

    // Assign Y coordinates to leaves evenly
    const leafY = new Map<string, number>();
    leaves.forEach((leaf, idx) => {
      const last = leaf.path[leaf.path.length - 1];
      leafY.set(last.id, paddingY + idx * rowHeight + rowHeight / 2);
    });

    const nodePositions = new Map<string, { x: number; y: number }>();

    const computeY = (node: ProbabilityBranchNode, depth: number): number => {
      const directLeaf = leafY.get(node.id);
      if (directLeaf !== undefined) {
        const pos = { x: colXs[depth], y: directLeaf };
        nodePositions.set(node.id, pos);
        return directLeaf;
      }
      const children = node.children ?? [];
      if (children.length === 0) {
        const fallback = paddingY + rowHeight / 2;
        nodePositions.set(node.id, { x: colXs[depth], y: fallback });
        return fallback;
      }
      const childYs = children.map((c) => computeY(c, depth + 1));
      const avgY = (Math.min(...childYs) + Math.max(...childYs)) / 2;
      nodePositions.set(node.id, { x: colXs[depth], y: avgY });
      return avgY;
    };

    const rootYs = spec.branches.map((b) => computeY(b, 1));
    const rootY =
      rootYs.length > 0
        ? (Math.min(...rootYs) + Math.max(...rootYs)) / 2
        : height / 2;
    const rootPos = { x: colXs[0], y: rootY };

    const flatNodes: PositionedNode[] = [];
    const traverse = (
      nodes: readonly ProbabilityBranchNode[],
      parentPos: { x: number; y: number },
      depth: number,
    ) => {
      for (const n of nodes) {
        const pos = nodePositions.get(n.id) ?? { x: colXs[depth], y: rootY };
        flatNodes.push({
          id: n.id,
          eventLabel: n.eventLabel,
          probLabel: n.probLabel,
          x: pos.x,
          y: pos.y,
          parentX: parentPos.x,
          parentY: parentPos.y,
          depth,
        });
        if (depth < levelCount && n.children && n.children.length > 0) {
          traverse(n.children, pos, depth + 1);
        }
      }
    };

    traverse(spec.branches, rootPos, 1);

    return { width, height, rootPos, flatNodes };
  }, [spec]);

  return (
    <div
      className={`my-3 overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 shadow-2xs ${className ?? ''}`}
    >
      {spec.title && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {spec.title}
        </div>
      )}
      <svg
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        className="h-auto w-full min-w-[380px] max-w-[680px]"
        role="img"
        aria-label="Arbre pondéré de probabilités"
      >
        {/* Edges */}
        {layout.flatNodes.map((n) => {
          if (n.parentX === undefined || n.parentY === undefined) return null;
          return (
            <line
              key={`edge-${n.id}`}
              x1={n.parentX + 8}
              y1={n.parentY}
              x2={n.x - 18}
              y2={n.y}
              stroke="#64748b"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          );
        })}

        {/* Root dot */}
        <circle
          cx={layout.rootPos.x}
          cy={layout.rootPos.y}
          r={4.5}
          fill="#0b132b"
        />

        {/* Probability labels along edges */}
        {layout.flatNodes.map((n) => {
          if (n.parentX === undefined || n.parentY === undefined) return null;
          const midX = (n.parentX + 8 + (n.x - 18)) / 2;
          const midY = (n.parentY + n.y) / 2;
          const probHtml = renderInlineKatex(n.probLabel || '?');
          return (
            <foreignObject
              key={`prob-${n.id}`}
              x={midX - 34}
              y={midY - 14}
              width={68}
              height={28}
            >
              <div className="flex h-full items-center justify-center">
                <span
                  className="rounded-md border border-slate-200 bg-white/95 px-1.5 py-0.5 text-[11px] font-semibold text-blue-700 shadow-2xs"
                  dangerouslySetInnerHTML={{ __html: probHtml }}
                />
              </div>
            </foreignObject>
          );
        })}

        {/* Event nodes */}
        {layout.flatNodes.map((n) => {
          const eventHtml = renderInlineKatex(n.eventLabel || '?');
          return (
            <foreignObject
              key={`node-${n.id}`}
              x={n.x - 16}
              y={n.y - 15}
              width={48}
              height={30}
            >
              <div className="flex h-full items-center justify-center">
                <span
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-0.5 text-xs font-bold text-[#0b132b]"
                  dangerouslySetInnerHTML={{ __html: eventHtml }}
                />
              </div>
            </foreignObject>
          );
        })}
      </svg>
    </div>
  );
}

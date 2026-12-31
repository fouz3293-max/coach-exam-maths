export interface ProbabilityBranchNode {
  readonly id: string;
  readonly eventLabel: string;
  readonly probLabel: string;
  readonly children?: readonly ProbabilityBranchNode[];
}

export interface ProbabilityTreeSpec {
  readonly title?: string;
  readonly levels: 2 | 3;
  readonly branches: readonly ProbabilityBranchNode[];
}

export const PROBABILITY_TREE_START = '[[ARBRE_PONDERE]]';
export const PROBABILITY_TREE_END = '[[/ARBRE_PONDERE]]';

export const DEFAULT_PROBABILITY_TREE_PRESETS: ReadonlyArray<{
  readonly id: string;
  readonly label: string;
  readonly spec: ProbabilityTreeSpec;
}> = [
  {
    id: 'classic-2x2',
    label: 'Arbre 2 × 2 (A, Ā puis B, B̄)',
    spec: {
      levels: 2,
      branches: [
        {
          id: 'b1',
          eventLabel: 'A',
          probLabel: '0,4',
          children: [
            { id: 'b1-1', eventLabel: 'B', probLabel: '0,7' },
            { id: 'b1-2', eventLabel: '\\bar{B}', probLabel: '0,3' },
          ],
        },
        {
          id: 'b2',
          eventLabel: '\\bar{A}',
          probLabel: '0,6',
          children: [
            { id: 'b2-1', eventLabel: 'B', probLabel: '0,2' },
            { id: 'b2-2', eventLabel: '\\bar{B}', probLabel: '0,8' },
          ],
        },
      ],
    },
  },
  {
    id: 'three-way-3x2',
    label: 'Arbre 3 issues (A, B, C puis E, Ē)',
    spec: {
      levels: 2,
      branches: [
        {
          id: 'b1',
          eventLabel: 'A',
          probLabel: '0,2',
          children: [
            { id: 'b1-1', eventLabel: 'E', probLabel: '0,9' },
            { id: 'b1-2', eventLabel: '\\bar{E}', probLabel: '0,1' },
          ],
        },
        {
          id: 'b2',
          eventLabel: 'B',
          probLabel: '0,5',
          children: [
            { id: 'b2-1', eventLabel: 'E', probLabel: '0,6' },
            { id: 'b2-2', eventLabel: '\\bar{E}', probLabel: '0,4' },
          ],
        },
        {
          id: 'b3',
          eventLabel: 'C',
          probLabel: '0,3',
          children: [
            { id: 'b3-1', eventLabel: 'E', probLabel: '0,5' },
            { id: 'b3-2', eventLabel: '\\bar{E}', probLabel: '0,5' },
          ],
        },
      ],
    },
  },
  {
    id: 'three-levels',
    label: 'Arbre à 3 niveaux (2 × 2 × 2)',
    spec: {
      levels: 3,
      branches: [
        {
          id: 'b1',
          eventLabel: 'R_1',
          probLabel: '\\frac{1}{3}',
          children: [
            {
              id: 'b1-1',
              eventLabel: 'R_2',
              probLabel: '\\frac{1}{2}',
              children: [
                { id: 'b1-1-1', eventLabel: 'R_3', probLabel: '0,5' },
                { id: 'b1-1-2', eventLabel: '\\bar{R_3}', probLabel: '0,5' },
              ],
            },
            {
              id: 'b1-2',
              eventLabel: '\\bar{R_2}',
              probLabel: '\\frac{1}{2}',
              children: [
                { id: 'b1-2-1', eventLabel: 'R_3', probLabel: '0,5' },
                { id: 'b1-2-2', eventLabel: '\\bar{R_3}', probLabel: '0,5' },
              ],
            },
          ],
        },
        {
          id: 'b2',
          eventLabel: '\\bar{R_1}',
          probLabel: '\\frac{2}{3}',
          children: [
            {
              id: 'b2-1',
              eventLabel: 'R_2',
              probLabel: '\\frac{1}{4}',
              children: [
                { id: 'b2-1-1', eventLabel: 'R_3', probLabel: '0,5' },
                { id: 'b2-1-2', eventLabel: '\\bar{R_3}', probLabel: '0,5' },
              ],
            },
            {
              id: 'b2-2',
              eventLabel: '\\bar{R_2}',
              probLabel: '\\frac{3}{4}',
              children: [
                { id: 'b2-2-1', eventLabel: 'R_3', probLabel: '0,5' },
                { id: 'b2-2-2', eventLabel: '\\bar{R_3}', probLabel: '0,5' },
              ],
            },
          ],
        },
      ],
    },
  },
];

function parseNumericProbability(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.').replace(/\s+/g, '');
  if (!cleaned) return null;

  // Match \frac{a}{b}
  const fracMatch = cleaned.match(/^\\frac\{(-?\d+(?:\.\d+)?)\}\{(-?\d+(?:\.\d+)?)\}$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }

  // Match a/b
  const slashMatch = cleaned.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (slashMatch) {
    const num = Number(slashMatch[1]);
    const den = Number(slashMatch[2]);
    if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
      return num / den;
    }
    return null;
  }

  const val = Number(cleaned);
  return Number.isFinite(val) ? val : null;
}

export function checkProbabilityTreeCoherence(spec: ProbabilityTreeSpec): string[] {
  const warnings: string[] = [];

  const checkGroup = (nodes: readonly ProbabilityBranchNode[], context: string) => {
    if (nodes.length === 0) return;
    const values = nodes.map((n) => parseNumericProbability(n.probLabel));
    if (values.every((v): v is number => v !== null)) {
      const sum = values.reduce((acc, v) => acc + v, 0);
      if (Math.abs(sum - 1) > 1e-3) {
        warnings.push(
          `${context} : la somme des probabilités vaut ${Number(sum.toFixed(4))} au lieu de 1.`,
        );
      }
      if (values.some((v) => v < 0 || v > 1)) {
        warnings.push(`${context} : une probabilité doit être comprise entre 0 et 1.`);
      }
    }
    for (const node of nodes) {
      if (node.children && node.children.length > 0) {
        checkGroup(node.children, `Sous-branches de « ${node.eventLabel || '?'} »`);
      }
    }
  };

  checkGroup(spec.branches, 'Branches principales (niveau 1)');
  return warnings;
}

export function serializeProbabilityTree(spec: ProbabilityTreeSpec): string {
  return `${PROBABILITY_TREE_START}\n${JSON.stringify(spec)}\n${PROBABILITY_TREE_END}`;
}

export type ProbabilityTreeSegment =
  | { readonly type: 'text'; readonly value: string }
  | { readonly type: 'probability-tree'; readonly spec: ProbabilityTreeSpec };

export function extractProbabilityTreeBlocks(
  input: string,
): ProbabilityTreeSegment[] | null {
  if (!input.includes(PROBABILITY_TREE_START)) return null;

  const segments: ProbabilityTreeSegment[] = [];
  const regex = /\[\[ARBRE_PONDERE\]\]\s*([\s\S]*?)\s*\[\[\/ARBRE_PONDERE\]\]/g;
  let lastIdx = 0;

  for (const match of input.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      segments.push({ type: 'text', value: input.slice(lastIdx, idx) });
    }
    try {
      const parsed = JSON.parse(match[1]) as ProbabilityTreeSpec;
      if (parsed && Array.isArray(parsed.branches)) {
        segments.push({ type: 'probability-tree', spec: parsed });
      } else {
        segments.push({ type: 'text', value: match[0] });
      }
    } catch {
      segments.push({ type: 'text', value: match[0] });
    }
    lastIdx = idx + match[0].length;
  }

  if (lastIdx < input.length) {
    segments.push({ type: 'text', value: input.slice(lastIdx) });
  }

  return segments;
}

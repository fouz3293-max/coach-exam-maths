export type CriticalMarker = 'zero' | 'forbidden' | 'none';
export type SignValue = '+' | '-';
export type ArrowDirection = 'up' | 'down' | 'flat';

export interface VariationNode {
  /** x coordinate or bound (e.g. "-\\infty", "0", "1,5", "+\\infty") */
  readonly x: string;
  /** Marker on the variation row ('forbidden' renders double bar ||) */
  readonly marker: CriticalMarker;
  /** Value of f(x) or right-hand limit when marker === 'forbidden' */
  readonly value: string;
  /** Left-hand limit at an interior forbidden pole (before ||) */
  readonly leftValue?: string;
}

export interface SignRowSpec {
  /** Label of the sign row, e.g. "Signe de f'(x)" */
  readonly label: string;
  /** Sign on each interval (length = nodes.length - 1) */
  readonly signs: readonly SignValue[];
  /** Marker at each node (length = nodes.length) */
  readonly markers: readonly CriticalMarker[];
}

export interface VariationTableSpec {
  readonly variable: string;
  readonly functionName: string;
  readonly nodes: readonly VariationNode[];
  readonly signRows: readonly SignRowSpec[];
  readonly arrows: readonly ArrowDirection[];
}

export interface VariationPreset {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly spec: VariationTableSpec;
}

export const VARIATION_TABLE_START = '[tableau-variations]';
export const VARIATION_TABLE_END = '[/tableau-variations]';

export const DEFAULT_VARIATION_PRESETS: readonly VariationPreset[] = [
  {
    id: 'one-extremum-r',
    label: '1 extremum sur ℝ',
    description: 'Croissante puis décroissante (ou inversement) sur ]-∞ ; +∞[',
    spec: {
      variable: 'x',
      functionName: 'f',
      nodes: [
        { x: '-\\infty', marker: 'none', value: '-\\infty' },
        { x: '1,5', marker: 'none', value: 'f(1,5)' },
        { x: '+\\infty', marker: 'none', value: '1' },
      ],
      signRows: [
        {
          label: "Signe de f'(x)",
          signs: ['+', '-'],
          markers: ['none', 'zero', 'none'],
        },
      ],
      arrows: ['up', 'down'],
    },
  },
  {
    id: 'two-extrema-r',
    label: '2 extremums sur ℝ',
    description: '3 intervalles avec deux annulations de la dérivée',
    spec: {
      variable: 'x',
      functionName: 'f',
      nodes: [
        { x: '-\\infty', marker: 'none', value: '-\\infty' },
        { x: '-1', marker: 'none', value: 'f(-1)' },
        { x: '2', marker: 'none', value: 'f(2)' },
        { x: '+\\infty', marker: 'none', value: '+\\infty' },
      ],
      signRows: [
        {
          label: "Signe de f'(x)",
          signs: ['+', '-', '+'],
          markers: ['none', 'zero', 'zero', 'none'],
        },
      ],
      arrows: ['up', 'down', 'up'],
    },
  },
  {
    id: 'ln-domain',
    label: 'Domaine ]0 ; +∞[ (ln)',
    description: 'Borne 0 interdite (double barre ||) + 1 extremum',
    spec: {
      variable: 'x',
      functionName: 'g',
      nodes: [
        { x: '0', marker: 'forbidden', value: '+\\infty' },
        { x: '1', marker: 'none', value: '1' },
        { x: '+\\infty', marker: 'none', value: '+\\infty' },
      ],
      signRows: [
        {
          label: "Signe de g'(x)",
          signs: ['-', '+'],
          markers: ['forbidden', 'zero', 'none'],
        },
      ],
      arrows: ['down', 'up'],
    },
  },
  {
    id: 'monotone-segment',
    label: 'Monotone sur [a ; b]',
    description: 'Idéal pour justifier une bijection / corollaire du TVI',
    spec: {
      variable: 'x',
      functionName: 'f',
      nodes: [
        { x: '0', marker: 'none', value: 'f(0)' },
        { x: '+\\infty', marker: 'none', value: '+\\infty' },
      ],
      signRows: [
        {
          label: "Signe de f'(x)",
          signs: ['+'],
          markers: ['none', 'none'],
        },
      ],
      arrows: ['up'],
    },
  },
  {
    id: 'interior-pole',
    label: 'Valeur interdite centrale ||',
    description: 'Fonction quotient avec asymptote verticale',
    spec: {
      variable: 'x',
      functionName: 'h',
      nodes: [
        { x: '-\\infty', marker: 'none', value: '1' },
        { x: '2', marker: 'forbidden', leftValue: '-\\infty', value: '+\\infty' },
        { x: '+\\infty', marker: 'none', value: '1' },
      ],
      signRows: [
        {
          label: "Signe de h'(x)",
          signs: ['-', '-'],
          markers: ['none', 'forbidden', 'none'],
        },
      ],
      arrows: ['down', 'down'],
    },
  },
];

function markerToToken(marker: CriticalMarker): string {
  if (marker === 'zero') return '0';
  if (marker === 'forbidden') return '||';
  return '·';
}

function tokenToMarker(raw: string): CriticalMarker {
  const t = raw.trim();
  if (t === '0') return 'zero';
  if (t === '||') return 'forbidden';
  return 'none';
}

function arrowToSymbol(dir: ArrowDirection): string {
  if (dir === 'up') return '↗';
  if (dir === 'down') return '↘';
  return '→';
}

function symbolToArrow(sym: string): ArrowDirection {
  if (sym === '↗') return 'up';
  if (sym === '↘') return 'down';
  return 'flat';
}

/**
 * Normalizes a plain or LaTeX math token into clean KaTeX math source.
 * Converts French decimal commas (1,5 -> 1{,}5) and infinity shortcuts (-inf -> -\infty).
 */
export function normalizeMathCellForKatex(raw: string): string {
  let s = raw.trim();
  if (!s) return '\\,?';
  if (s.startsWith('$') && s.endsWith('$') && s.length >= 2) {
    s = s.slice(1, -1).trim();
  }
  s = s
    .replace(/\+inf(?:ini)?\b/gi, '+\\infty')
    .replace(/-inf(?:ini)?\b/gi, '-\\infty')
    .replace(/∞/g, '\\infty')
    .replace(/(\d),(\d)/g, '$1{,}$2');
  return s;
}

export function serializeVariationTable(spec: VariationTableSpec): string {
  const N = spec.nodes.length;
  const lines: string[] = [VARIATION_TABLE_START];

  // 1. Variable row
  const xCells = spec.nodes.map((n) => n.x.trim() || '?');
  lines.push(`${spec.variable.trim() || 'x'} : ${xCells.join(' | ')}`);

  // 2. Sign rows
  for (const row of spec.signRows) {
    const hasBoundaryMarkers =
      row.markers[0] !== 'none' || row.markers[N - 1] !== 'none';

    if (!hasBoundaryMarkers) {
      // Compact readable form: s_0 | m_1 | s_1 | ... | s_{N-2}
      const parts: string[] = [];
      for (let i = 0; i < N - 1; i++) {
        parts.push(row.signs[i] ?? '+');
        if (i + 1 < N - 1) {
          parts.push(markerToToken(row.markers[i + 1] ?? 'none'));
        }
      }
      lines.push(`${row.label.trim() || "Signe de f'(x)"} : ${parts.join(' | ')}`);
    } else {
      // Explicit 2N - 1 slots: m_0 | s_0 | m_1 | s_1 | ... | m_{N-1}
      const parts: string[] = [];
      for (let i = 0; i < N; i++) {
        parts.push(markerToToken(row.markers[i] ?? 'none'));
        if (i < N - 1) {
          parts.push(row.signs[i] ?? '+');
        }
      }
      lines.push(`${row.label.trim() || "Signe de f'(x)"} : ${parts.join(' | ')}`);
    }
  }

  // 3. Variations row
  const varTokens: string[] = [];
  for (let i = 0; i < N; i++) {
    const node = spec.nodes[i];
    const val = node.value.trim() || '?';
    if (node.marker === 'forbidden') {
      if (i === 0) {
        varTokens.push(`|| ${val}`);
      } else if (i === N - 1) {
        varTokens.push(`${val} ||`);
      } else {
        const left = (node.leftValue ?? '').trim() || '?';
        varTokens.push(`${left} || ${val}`);
      }
    } else {
      varTokens.push(val);
    }

    if (i < N - 1) {
      varTokens.push(arrowToSymbol(spec.arrows[i] ?? 'up'));
    }
  }
  lines.push(
    `Variations de ${spec.functionName.trim() || 'f'} : ${varTokens.join(' ')}`,
  );

  lines.push(VARIATION_TABLE_END);
  return lines.join('\n');
}

export function parseVariationTable(rawBlock: string): VariationTableSpec | null {
  const cleaned = rawBlock
    .replace(VARIATION_TABLE_START, '')
    .replace(VARIATION_TABLE_END, '')
    .trim();
  if (!cleaned) return null;

  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return null;

  // Line 0: variable : x_0 | x_1 | ...
  const firstColon = lines[0].indexOf(':');
  if (firstColon === -1) return null;
  const variable = lines[0].slice(0, firstColon).trim() || 'x';
  const xValues = lines[0]
    .slice(firstColon + 1)
    .split('|')
    .map((s) => s.trim());
  const N = xValues.length;
  if (N < 2) return null;

  // Last line: Variations de f : ...
  const lastLine = lines[lines.length - 1];
  const lastColon = lastLine.indexOf(':');
  if (lastColon === -1) return null;
  const varHeader = lastLine.slice(0, lastColon).trim();
  const fnMatch = varHeader.match(/^Variations\s+de\s+(.+)$/i);
  const functionName = fnMatch ? fnMatch[1].trim() : varHeader || 'f';

  const varBody = lastLine.slice(lastColon + 1).trim();
  const arrowParts = varBody.split(/\s*(↗|↘|→)\s*/);
  // arrowParts should be [val_0, arrow_0, val_1, arrow_1, ..., val_{N-1}] => length 2N - 1
  if (arrowParts.length !== 2 * N - 1) return null;

  const arrows: ArrowDirection[] = [];
  const rawNodeValues: string[] = [];
  for (let idx = 0; idx < arrowParts.length; idx++) {
    if (idx % 2 === 0) {
      rawNodeValues.push(arrowParts[idx].trim());
    } else {
      arrows.push(symbolToArrow(arrowParts[idx]));
    }
  }

  // Parse intermediate sign rows
  const signRows: SignRowSpec[] = [];
  for (let lineIdx = 1; lineIdx < lines.length - 1; lineIdx++) {
    const line = lines[lineIdx];
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const label = line.slice(0, colon).trim();
    const safeCells = line
      .slice(colon + 1)
      .split(/(?<!\|)\|(?!\|)/)
      .map((c) => c.trim());

    const signs: SignValue[] = [];
    const markers: CriticalMarker[] = Array<CriticalMarker>(N).fill('none');

    if (safeCells.length === 2 * N - 1) {
      for (let i = 0; i < N; i++) {
        markers[i] = tokenToMarker(safeCells[2 * i]);
        if (i < N - 1) {
          signs.push(safeCells[2 * i + 1] === '-' ? '-' : '+');
        }
      }
      signRows.push({ label, signs, markers });
    } else if (safeCells.length === 2 * N - 3) {
      for (let i = 0; i < N - 1; i++) {
        let cell = safeCells[2 * i];
        if (i === 0 && cell.startsWith('||')) {
          markers[0] = 'forbidden';
          cell = cell.slice(2).trim();
        }
        if (i === N - 2 && cell.endsWith('||')) {
          markers[N - 1] = 'forbidden';
          cell = cell.slice(0, -2).trim();
        }
        signs.push(cell === '-' ? '-' : '+');
        if (i + 1 < N - 1) {
          markers[i + 1] = tokenToMarker(safeCells[2 * i + 1]);
        }
      }
      signRows.push({ label, signs, markers });
    }
  }

  // Construct nodes
  const lastSignMarkers =
    signRows.length > 0 ? signRows[signRows.length - 1].markers : null;

  const nodes: VariationNode[] = xValues.map((x, i) => {
    const rawVal = rawNodeValues[i] ?? '';
    if (i === 0 && rawVal.startsWith('||')) {
      return {
        x,
        marker: 'forbidden',
        value: rawVal.slice(2).trim(),
      };
    }
    if (i === N - 1 && rawVal.endsWith('||')) {
      return {
        x,
        marker: 'forbidden',
        value: rawVal.slice(0, -2).trim(),
      };
    }
    if (i > 0 && i < N - 1 && rawVal.includes('||')) {
      const [left, right] = rawVal.split('||').map((s) => s.trim());
      return {
        x,
        marker: 'forbidden',
        leftValue: left,
        value: right,
      };
    }
    const inheritedForbidden =
      lastSignMarkers?.[i] === 'forbidden' ? 'forbidden' : 'none';
    return {
      x,
      marker: inheritedForbidden,
      value: rawVal,
    };
  });

  return {
    variable,
    functionName,
    nodes,
    signRows,
    arrows,
  };
}

export type ContentWithTablesSegment =
  | { readonly type: 'text'; readonly value: string }
  | {
      readonly type: 'variation-table';
      readonly raw: string;
      readonly spec: VariationTableSpec;
    };

const TABLE_BLOCK_REGEX =
  /\[tableau-variations\]([\s\S]*?)\[\/tableau-variations\]/g;

export function extractVariationTableBlocks(
  content: string,
): ContentWithTablesSegment[] {
  if (!content.includes(VARIATION_TABLE_START)) {
    return [{ type: 'text', value: content }];
  }

  const segments: ContentWithTablesSegment[] = [];
  let lastIndex = 0;

  for (const match of content.matchAll(TABLE_BLOCK_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      segments.push({ type: 'text', value: content.slice(lastIndex, idx) });
    }
    const parsed = parseVariationTable(match[0]);
    if (parsed) {
      segments.push({
        type: 'variation-table',
        raw: match[0],
        spec: parsed,
      });
    } else {
      segments.push({ type: 'text', value: match[0] });
    }
    lastIndex = idx + match[0].length;
  }

  if (lastIndex < content.length) {
    segments.push({ type: 'text', value: content.slice(lastIndex) });
  }

  return segments;
}

export function findFirstVariationTableInText(
  content: string,
): VariationTableSpec | null {
  const match = content.match(
    /\[tableau-variations\]([\s\S]*?)\[\/tableau-variations\]/,
  );
  if (!match) return null;
  return parseVariationTable(match[0]);
}

export function checkSignVariationCoherence(
  spec: VariationTableSpec,
): string[] {
  if (spec.signRows.length === 0) return [];
  const derivativeRow = spec.signRows[spec.signRows.length - 1];
  const warnings: string[] = [];

  for (let i = 0; i < spec.arrows.length; i++) {
    const sign = derivativeRow.signs[i];
    const arrow = spec.arrows[i];
    const xLeft = spec.nodes[i]?.x ?? `x_${i}`;
    const xRight = spec.nodes[i + 1]?.x ?? `x_${i + 1}`;
    if (sign === '+' && arrow === 'down') {
      warnings.push(
        `Sur [${xLeft} ; ${xRight}], le signe indiqué est « + » mais la flèche est décroissante (↘).`,
      );
    } else if (sign === '-' && arrow === 'up') {
      warnings.push(
        `Sur [${xLeft} ; ${xRight}], le signe indiqué est « - » mais la flèche est croissante (↗).`,
      );
    }
  }

  return warnings;
}

import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { SEED_EXERCISES } from '@/lib/generic/seed-bank';
import { normalizeMathForKatex } from '@/components/math/MathText';

function checkMathAndProse(text: string): string[] {
  const errors: string[] = [];
  if (!text) return errors;

  // Strip variation table / probability tree custom blocks if any
  const cleaned = text
    .replace(/\[VARIATION_TABLE\][\s\S]*?\[\/VARIATION_TABLE\]/g, '')
    .replace(/\[PROBABILITY_TREE\][\s\S]*?\[\/PROBABILITY_TREE\]/g, '');

  const mathRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$|\\\([\s\S]+?\\\))/g;
  let lastIdx = 0;

  for (const m of cleaned.matchAll(mathRegex)) {
    const idx = m.index ?? 0;
    const prose = cleaned.slice(lastIdx, idx);
    checkProseSegment(prose, errors);

    const raw = m[0];
    let expr = raw;
    let displayMode = false;
    if (raw.startsWith('$$') || raw.startsWith('\\[')) {
      expr = raw.slice(2, -2).trim();
      displayMode = true;
    } else if (raw.startsWith('\\(')) {
      expr = raw.slice(2, -2).trim();
    } else {
      expr = raw.slice(1, -1).trim();
    }

    try {
      katex.renderToString(normalizeMathForKatex(expr), {
        displayMode,
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      errors.push(
        `KaTeX error in "${expr.slice(0, 80)}": ${err instanceof Error ? err.message : String(err)}`,
      );
    }
    lastIdx = idx + raw.length;
  }

  checkProseSegment(cleaned.slice(lastIdx), errors);
  return errors;
}

function checkProseSegment(prose: string, errors: string[]) {
  if (/\\?(?:emph|textbf|textit|hfill|begin|end)\{/.test(prose)) {
    const match = prose.match(/\\?(?:emph|textbf|textit|hfill|begin|end)\{[^{}]*\}/);
    errors.push(`Raw LaTeX command in prose: "${match?.[0] ?? prose.slice(0, 60)}"`);
  }
  if (/\\(?:vec|frac|sqrt|mathbb|mathcal|text|left|right|sum|int|lim)\b/.test(prose)) {
    const match = prose.match(/\\(?:vec|frac|sqrt|mathbb|mathcal|text|left|right|sum|int|lim)\b[^\n]{0,40}/);
    errors.push(`Unwrapped math command in prose: "${match?.[0]}"`);
  }
  if (/\$/ .test(prose)) {
    errors.push(`Unmatched $ in prose: "${prose.slice(0, 80)}"`);
  }
  if (/\*{4,}/.test(prose)) {
    errors.push(`Stray **** in prose`);
  }
}

describe('All SEED_EXERCISES presentation & KaTeX audit', () => {
  it('renders every math expression and has no raw LaTeX leaks in prose', () => {
    const allIssues: string[] = [];
    for (const ex of SEED_EXERCISES) {
      for (const err of checkMathAndProse(ex.context)) {
        allIssues.push(`${ex.id} [context]: ${err}`);
      }
      for (const u of ex.units) {
        for (const err of checkMathAndProse(u.prompt)) {
          allIssues.push(`${ex.id}/${u.id} [prompt]: ${err}`);
        }
        for (const err of checkMathAndProse(u.officialSolution)) {
          allIssues.push(`${ex.id}/${u.id} [solution]: ${err}`);
        }
      }
    }
    if (allIssues.length > 0) {
      console.error(`Found ${allIssues.length} presentation issues. First 30:\n` + allIssues.slice(0, 30).join('\n'));
    }
    expect(allIssues).toEqual([]);
  });
});

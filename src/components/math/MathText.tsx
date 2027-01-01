'use client';

import React, { useMemo } from 'react';
import katex from 'katex';
import {
  VARIATION_TABLE_START,
  extractVariationTableBlocks,
} from '@/lib/math/variation-table';
import {
  PROBABILITY_TREE_START,
  extractProbabilityTreeBlocks,
} from '@/lib/math/probability-tree';
import { VariationTableView } from './VariationTableView';
import { ProbabilityTreeView } from './ProbabilityTreeView';

interface MathTextProps {
  readonly content: string;
  readonly className?: string;
  readonly inline?: boolean;
}

interface Token {
  readonly type: 'text' | 'inline' | 'display';
  readonly value: string;
}

// Auto-detect bare math tokens containing LaTeX sub/superscripts outside $...$
// e.g. v_{n+1}, u_n, v_0, 0,8^n, q^n, e^{-x}, x^2 (never matches normal French prose)
const BARE_MATH_REGEX =
  /((?:\\(?:overrightarrow|vec|text|mathbb|lim|sum|int)\{[^{}]*\}|\b[a-zA-Z]|\d+(?:[.,]\d+)?)(?:_(?:\{[^{}]+\}|[a-zA-Z0-9]+)|\^(?:\{[^{}]+\}|[a-zA-Z0-9]+))+)/g;

function normalizeBareMathForKatex(expr: string): string {
  // In French decimal numbers like 0,8^n, wrap comma as {,} so KaTeX doesn't insert thin space after comma
  return expr.replace(/(\d),(\d)/g, '$1{,}$2');
}

function splitBareMathInProse(prose: string): Token[] {
  const tokens: Token[] = [];
  let lastIndex = 0;

  for (const match of prose.matchAll(BARE_MATH_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ type: 'text', value: prose.slice(lastIndex, idx) });
    }
    tokens.push({
      type: 'inline',
      value: normalizeBareMathForKatex(match[0]),
    });
    lastIndex = idx + match[0].length;
  }

  if (lastIndex < prose.length) {
    tokens.push({ type: 'text', value: prose.slice(lastIndex) });
  }
  return tokens;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$|\\\([\s\S]+?\\\))/g;
  let lastIndex = 0;

  for (const match of input.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push(...splitBareMathInProse(input.slice(lastIndex, idx)));
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ type: 'display', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('\\[') && raw.endsWith('\\]')) {
      tokens.push({ type: 'display', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('\\(') && raw.endsWith('\\)')) {
      tokens.push({ type: 'inline', value: raw.slice(2, -2).trim() });
    } else {
      tokens.push({ type: 'inline', value: raw.slice(1, -1).trim() });
    }
    lastIndex = idx + raw.length;
  }

  if (lastIndex < input.length) {
    tokens.push(...splitBareMathInProse(input.slice(lastIndex)));
  }
  return tokens;
}

function renderStyledProse(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
      return (
        <strong key={i} className="font-semibold text-slate-900">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    if (seg.startsWith('*') && seg.endsWith('*') && seg.length > 2) {
      return <em key={i}>{seg.slice(1, -1)}</em>;
    }
    return <React.Fragment key={i}>{seg}</React.Fragment>;
  });
}

function normalizeMathForKatex(expr: string): string {
  return expr
    .replace(/\\Oijk(?:\{\})?/g, '(O ; \\vec{i}, \\vec{j}, \\vec{k})')
    .replace(/\\Oij(?:\{\})?/g, '(O ; \\vec{i}, \\vec{j})')
    .replace(/\\vect\{/g, '\\overrightarrow{')
    .replace(/\\R\b/g, '\\mathbb{R}')
    .replace(/\\N\b/g, '\\mathbb{N}')
    .replace(/\\Z\b/g, '\\mathbb{Z}')
    .replace(/(\d),(\d)/g, '$1{,}$2');
}

function MathProseTokens({ content }: { readonly content: string }) {
  const renderedParts = useMemo(() => {
    const tokens = tokenizeMath(content);
    return tokens.map((token, idx) => {
      if (token.type === 'text') {
        return { key: idx, type: 'text' as const, value: token.value };
      }
      try {
        const html = katex.renderToString(normalizeMathForKatex(token.value), {
          displayMode: token.type === 'display',
          throwOnError: false,
          strict: false,
        });
        return { key: idx, type: token.type, value: html };
      } catch {
        return { key: idx, type: 'text' as const, value: token.value };
      }
    });
  }, [content]);

  return (
    <>
      {renderedParts.map((part) => {
        if (part.type === 'text') {
          return (
            <React.Fragment key={part.key}>
              {renderStyledProse(part.value)}
            </React.Fragment>
          );
        }
        if (part.type === 'display') {
          return (
            <span
              key={part.key}
              className="my-2 block overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: part.value }}
            />
          );
        }
        return (
          <span key={part.key} dangerouslySetInnerHTML={{ __html: part.value }} />
        );
      })}
    </>
  );
}

type RichBlock =
  | { readonly type: 'text'; readonly value: string }
  | { readonly type: 'code'; readonly code: string; readonly lang: string }
  | { readonly type: 'variation-table'; readonly spec: Parameters<typeof VariationTableView>[0]['spec'] }
  | { readonly type: 'probability-tree'; readonly spec: Parameters<typeof ProbabilityTreeView>[0]['spec'] };

function splitCodeFences(input: string): RichBlock[] {
  if (!input.includes('```')) {
    return [{ type: 'text', value: input }];
  }
  const out: RichBlock[] = [];
  const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let lastIdx = 0;
  for (const match of input.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      out.push({ type: 'text', value: input.slice(lastIdx, idx) });
    }
    out.push({
      type: 'code',
      lang: match[1] || 'python',
      code: match[2].replace(/\n$/, ''),
    });
    lastIdx = idx + match[0].length;
  }
  if (lastIdx < input.length) {
    out.push({ type: 'text', value: input.slice(lastIdx) });
  }
  return out;
}

export function MathText({ content, className, inline = false }: MathTextProps) {
  const blocks = useMemo(() => {
    if (
      inline ||
      (!content.includes(VARIATION_TABLE_START) &&
        !content.includes(PROBABILITY_TREE_START) &&
        !content.includes('```'))
    ) {
      return null;
    }

    // First split by variation tables, then probability trees, then fenced code blocks
    const rawSegments = extractVariationTableBlocks(content) ?? [
      { type: 'text' as const, value: content },
    ];
    const expanded: RichBlock[] = [];

    for (const seg of rawSegments) {
      if (seg.type === 'variation-table') {
        expanded.push(seg);
      } else {
        const treeSegs = extractProbabilityTreeBlocks(seg.value) ?? [
          { type: 'text' as const, value: seg.value },
        ];
        for (const tseg of treeSegs) {
          if (tseg.type === 'probability-tree') {
            expanded.push(tseg);
          } else {
            expanded.push(...splitCodeFences(tseg.value));
          }
        }
      }
    }

    return expanded;
  }, [content, inline]);

  if (inline) {
    return (
      <span className={className}>
        <MathProseTokens content={content} />
      </span>
    );
  }

  if (blocks) {
    return (
      <div className={`whitespace-pre-wrap leading-relaxed ${className ?? ''}`}>
        {blocks.map((seg, idx) =>
          seg.type === 'variation-table' ? (
            <VariationTableView key={idx} spec={seg.spec} />
          ) : seg.type === 'probability-tree' ? (
            <ProbabilityTreeView key={idx} spec={seg.spec} />
          ) : seg.type === 'code' ? (
            <pre
              key={idx}
              className="my-3 overflow-x-auto rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono text-[13px] leading-6 text-slate-900 shadow-2xs"
            >
              <code>{seg.code}</code>
            </pre>
          ) : (
            <MathProseTokens key={idx} content={seg.value} />
          ),
        )}
      </div>
    );
  }

  return (
    <div className={`whitespace-pre-wrap leading-relaxed ${className ?? ''}`}>
      <MathProseTokens content={content} />
    </div>
  );
}

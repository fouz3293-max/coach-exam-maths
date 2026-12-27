'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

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

export function MathText({ content, className, inline = false }: MathTextProps) {
  const renderedParts = useMemo(() => {
    const tokens = tokenizeMath(content);
    return tokens.map((token, idx) => {
      if (token.type === 'text') {
        return { key: idx, type: 'text' as const, value: token.value };
      }
      try {
        const html = katex.renderToString(token.value, {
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

  const inner = renderedParts.map((part) => {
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
  });

  if (inline) {
    return <span className={className}>{inner}</span>;
  }

  return (
    <div className={`whitespace-pre-wrap leading-relaxed ${className ?? ''}`}>
      {inner}
    </div>
  );
}

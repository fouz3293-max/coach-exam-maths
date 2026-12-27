'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTextProps {
  readonly content: string;
  readonly className?: string;
}

interface Token {
  readonly type: 'text' | 'inline' | 'display';
  readonly value: string;
}

function tokenizeMath(input: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$|\\\([\s\S]+?\\\))/g;
  let lastIndex = 0;

  for (const match of input.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, idx) });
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
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }
  return tokens;
}

export function MathText({ content, className }: MathTextProps) {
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

  return (
    <div className={`whitespace-pre-wrap leading-relaxed ${className ?? ''}`}>
      {renderedParts.map((part) => {
        if (part.type === 'text') {
          return <React.Fragment key={part.key}>{part.value}</React.Fragment>;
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
          <span
            key={part.key}
            dangerouslySetInnerHTML={{ __html: part.value }}
          />
        );
      })}
    </div>
  );
}

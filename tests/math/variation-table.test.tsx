import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  DEFAULT_VARIATION_PRESETS,
  checkSignVariationCoherence,
  extractVariationTableBlocks,
  parseVariationTable,
  serializeVariationTable,
  type VariationTableSpec,
} from '@/lib/math/variation-table';
import { MathText } from '@/components/math/MathText';

describe('Variation Table Parser, Serializer & Renderer', () => {
  it('round-trips all 5 Bac variation table presets (including forbidden bounds || and interior poles)', () => {
    for (const preset of DEFAULT_VARIATION_PRESETS) {
      const serialized = serializeVariationTable(preset.spec);
      const parsed = parseVariationTable(serialized);
      expect(parsed).not.toBeNull();
      expect(parsed).toEqual(preset.spec);
    }
  });

  it('round-trips multi-row factor sign tables accurately', () => {
    const multiRowSpec: VariationTableSpec = {
      variable: 'x',
      functionName: 'f',
      nodes: [
        { x: '-\\infty', marker: 'none', value: '-\\infty' },
        { x: '1,5', marker: 'none', value: '2\\text{e}^{-1,5}+1' },
        { x: '+\\infty', marker: 'none', value: '1' },
      ],
      signRows: [
        {
          label: '-2x + 3',
          signs: ['+', '-'],
          markers: ['none', 'zero', 'none'],
        },
        {
          label: '\\text{e}^{-x}',
          signs: ['+', '+'],
          markers: ['none', 'none', 'none'],
        },
        {
          label: "Signe de f'(x)",
          signs: ['+', '-'],
          markers: ['none', 'zero', 'none'],
        },
      ],
      arrows: ['up', 'down'],
    };

    const serialized = serializeVariationTable(multiRowSpec);
    const parsed = parseVariationTable(serialized);
    expect(parsed).toEqual(multiRowSpec);
  });

  it('detects sign vs arrow direction mismatches without false positives', () => {
    const coherent = DEFAULT_VARIATION_PRESETS[0].spec;
    expect(checkSignVariationCoherence(coherent)).toEqual([]);

    const mismatched: VariationTableSpec = {
      ...coherent,
      arrows: ['down', 'down'],
    };
    const warnings = checkSignVariationCoherence(mismatched);
    expect(warnings.length).toBe(1);
    expect(warnings[0]).toContain('décroissante');
  });

  it('extracts embedded variation tables inside student prose and renders SVG arrows + KaTeX via MathText', () => {
    const block = serializeVariationTable(DEFAULT_VARIATION_PRESETS[2].spec); // ]0 ; +∞[ with ||
    const answer = `Pour tout $x > 0$, $g'(x) = \\frac{2(x^2 - 1)}{x}$.\n\n${block}\n\nLe minimum vaut donc $g(1) = 1$.`;

    const segments = extractVariationTableBlocks(answer);
    expect(segments.length).toBe(3);
    expect(segments[1].type).toBe('variation-table');

    const html = renderToStaticMarkup(<MathText content={answer} />);
    expect(html).not.toContain('[tableau-variations]');
    expect(html).toContain('data-testid="variation-table-view"');
    expect(html).toContain('katex');
    expect(html).toContain('<svg');
    expect(html).toContain('Valeur interdite');
  });
});

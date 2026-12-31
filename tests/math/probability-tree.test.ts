import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PROBABILITY_TREE_PRESETS,
  checkProbabilityTreeCoherence,
  extractProbabilityTreeBlocks,
  serializeProbabilityTree,
} from '@/lib/math/probability-tree';

describe('Probability Tree Builder Utilities', () => {
  it('validates coherent probability tree presets with zero warnings', () => {
    for (const preset of DEFAULT_PROBABILITY_TREE_PRESETS) {
      const warnings = checkProbabilityTreeCoherence(preset.spec);
      expect(warnings).toEqual([]);
    }
  });

  it('flags branch groups whose probabilities do not sum to 1', () => {
    const spec = {
      levels: 2 as const,
      branches: [
        {
          id: 'b1',
          eventLabel: 'A',
          probLabel: '0,4',
          children: [
            { id: 'b1-1', eventLabel: 'B', probLabel: '0,5' },
            { id: 'b1-2', eventLabel: '\\bar{B}', probLabel: '0,2' },
          ],
        },
        {
          id: 'b2',
          eventLabel: '\\bar{A}',
          probLabel: '0,6',
          children: [
            { id: 'b2-1', eventLabel: 'B', probLabel: '0,5' },
            { id: 'b2-2', eventLabel: '\\bar{B}', probLabel: '0,5' },
          ],
        },
      ],
    };
    const warnings = checkProbabilityTreeCoherence(spec);
    expect(warnings.length).toBe(1);
    expect(warnings[0]).toContain('0.7');
  });

  it('serializes and extracts probability tree blocks inside MathText prose', () => {
    const preset = DEFAULT_PROBABILITY_TREE_PRESETS[0].spec;
    const serialized = serializeProbabilityTree(preset);
    const content = `Voici l'arbre :\n${serialized}\nConclusion : $P(B) = 0,4$.`;
    const segments = extractProbabilityTreeBlocks(content);
    expect(segments).not.toBeNull();
    expect(segments?.length).toBe(3);
    expect(segments?.[1].type).toBe('probability-tree');
  });
});

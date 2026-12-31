import { describe, expect, it } from 'vitest';
import { BAC_ARCHETYPES, BREVET_ARCHETYPES, DEFAULT_ARCHETYPES, getArchetypeById } from '@/domain/archetypes';
import { BAC_THEMES, BREVET_THEMES, THEME_WEIGHTS } from '@/domain/types';

describe('Bac & Brevet Archetypes & Theme Weights', () => {
  it('defines exact Bac and Brevet theme weights each summing to 100', () => {
    const bacTotal = BAC_THEMES.reduce((a, t) => a + THEME_WEIGHTS[t], 0);
    const brevetTotal = BREVET_THEMES.reduce((a, t) => a + THEME_WEIGHTS[t], 0);
    expect(bacTotal).toBe(100);
    expect(brevetTotal).toBe(100);
  });

  it('provides all 56 archetypes (28 Bac + 28 Brevet) across the 8 themes with valid rubrics', () => {
    expect(BAC_ARCHETYPES).toHaveLength(28);
    expect(BREVET_ARCHETYPES).toHaveLength(28);
    expect(DEFAULT_ARCHETYPES).toHaveLength(56);
    expect(getArchetypeById('suites_rec_type1')).toBeDefined();
    expect(getArchetypeById('suites_aux_geom')).toBeDefined();
    expect(getArchetypeById('geom_pythagore_direct')).toBeDefined();
    expect(getArchetypeById('algo_scratch_boucles')).toBeDefined();
    for (const arch of DEFAULT_ARCHETYPES) {
      expect(arch.criteria.length).toBeGreaterThanOrEqual(2);
      expect(arch.criteria.length).toBeLessThanOrEqual(5);
      expect(arch.criteria.some((c) => c.blocking)).toBe(true);
      expect(arch.errorCodes.length).toBeGreaterThanOrEqual(1);
    }
  });
});

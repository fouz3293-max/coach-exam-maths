import { describe, expect, it } from 'vitest';
import { DEFAULT_ARCHETYPES, getArchetypeById } from '@/domain/archetypes';
import { THEME_WEIGHTS } from '@/domain/types';

describe('Terminale Spe Archetypes & Theme Weights', () => {
  it('defines exact Bac theme weights summing to 100', () => {
    expect(THEME_WEIGHTS).toEqual({
      suites: 25,
      analyse: 35,
      probabilites: 20,
      espace: 20,
    });
    const total = Object.values(THEME_WEIGHTS).reduce((a, b) => a + b, 0);
    expect(total).toBe(100);
  });

  it('provides all 28 archetypes across the 4 themes with valid rubrics', () => {
    expect(DEFAULT_ARCHETYPES).toHaveLength(28);
    expect(getArchetypeById('suites_rec_type1')).toBeDefined();
    expect(getArchetypeById('suites_rec_type2')).toBeDefined();
    expect(getArchetypeById('suites_rec_type3')).toBeDefined();
    expect(getArchetypeById('suites_aux_geom')).toBeDefined();
    for (const arch of DEFAULT_ARCHETYPES) {
      expect(arch.criteria.length).toBeGreaterThanOrEqual(3);
      expect(arch.criteria.length).toBeLessThanOrEqual(5);
      expect(arch.criteria.some((c) => c.blocking)).toBe(true);
      expect(arch.errorCodes.length).toBeGreaterThanOrEqual(2);
    }
  });
});

import { describe, expect, it } from 'vitest';
import {
  BAC_ARCHETYPES,
  BREVET_ARCHETYPES,
  DEFAULT_ARCHETYPES,
  PREMIERE_GEN_ARCHETYPES,
  PREMIERE_TECHNO_ARCHETYPES,
  getArchetypeById,
} from '@/domain/archetypes';
import {
  BAC_THEMES,
  BREVET_THEMES,
  PREMIERE_GEN_THEMES,
  PREMIERE_TECHNO_THEMES,
  THEME_WEIGHTS,
} from '@/domain/types';

describe('4-Level Archetypes & Theme Weights (3e, 1ère G, 1ère Techno, Term Spé)', () => {
  it('defines exact theme weights summing to 100 for each of the 4 levels', () => {
    const bacTotal = BAC_THEMES.reduce((a, t) => a + THEME_WEIGHTS[t], 0);
    const pgenTotal = PREMIERE_GEN_THEMES.reduce((a, t) => a + THEME_WEIGHTS[t], 0);
    const ptechTotal = PREMIERE_TECHNO_THEMES.reduce((a, t) => a + THEME_WEIGHTS[t], 0);
    const brevetTotal = BREVET_THEMES.reduce((a, t) => a + THEME_WEIGHTS[t], 0);
    expect(bacTotal).toBe(100);
    expect(pgenTotal).toBe(100);
    expect(ptechTotal).toBe(100);
    expect(brevetTotal).toBe(100);
  });

  it('provides all 81 archetypes across the 4 levels with valid rubrics', () => {
    expect(BAC_ARCHETYPES).toHaveLength(29);
    expect(PREMIERE_GEN_ARCHETYPES).toHaveLength(14);
    expect(PREMIERE_TECHNO_ARCHETYPES).toHaveLength(10);
    expect(BREVET_ARCHETYPES).toHaveLength(28);
    expect(DEFAULT_ARCHETYPES).toHaveLength(81);
    expect(getArchetypeById('suites_rec_type1')).toBeDefined();
    expect(getArchetypeById('suites_python')).toBeDefined();
    expect(getArchetypeById('pgen_second_degre_discriminant')).toBeDefined();
    expect(getArchetypeById('ptech_auto_proportions_evolutions')).toBeDefined();
    expect(getArchetypeById('geom_pythagore_direct')).toBeDefined();
    for (const arch of DEFAULT_ARCHETYPES) {
      expect(arch.criteria.length).toBeGreaterThanOrEqual(2);
      expect(arch.criteria.length).toBeLessThanOrEqual(5);
      expect(arch.criteria.some((c) => c.blocking)).toBe(true);
      expect(arch.errorCodes.length).toBeGreaterThanOrEqual(1);
    }
  });
});

import { describe, expect, it } from 'vitest';
import { SEED_EXERCISES } from '@/lib/apmep/seed-bank';
import { DEFAULT_ARCHETYPES, getArchetypeById } from '@/domain/archetypes';
import type { ThemeId } from '@/domain/types';

describe('APMEP Verified Seed Bank', () => {
  it('contains at least 38 real APMEP 2023-2026 exercises covering all 4 themes, all 4 years, and all 28 archetypes', () => {
    expect(SEED_EXERCISES.length).toBeGreaterThanOrEqual(38);

    const themes = new Set<ThemeId>();
    const years = new Set<number>();
    const coveredArchetypes = new Set<string>();
    const unitCountByArchetype = new Map<string, number>();
    for (const ex of SEED_EXERCISES) {
      themes.add(ex.theme);
      years.add(ex.year);
      expect(ex.year).toBeGreaterThanOrEqual(2023);
      expect(ex.year).toBeLessThanOrEqual(2026);
      expect(ex.apmepSourceLabel).toContain('APMEP');
      expect(ex.apmepUrl.startsWith('https://www.apmep.fr/')).toBe(true);
      expect(ex.units.length).toBeGreaterThanOrEqual(2);

      for (const unit of ex.units) {
        expect(getArchetypeById(unit.primaryArchetypeId)).toBeDefined();
        coveredArchetypes.add(unit.primaryArchetypeId);
        unitCountByArchetype.set(
          unit.primaryArchetypeId,
          (unitCountByArchetype.get(unit.primaryArchetypeId) ?? 0) + 1,
        );
        if (unit.secondaryArchetypeId) {
          expect(getArchetypeById(unit.secondaryArchetypeId)).toBeDefined();
        }
        expect(unit.officialSolution.length).toBeGreaterThan(20);
        if (unit.orderIndex > 0) {
          expect(unit.admittedPrerequisites.length).toBeGreaterThan(10);
        }
      }
    }

    expect(themes).toEqual(new Set(['suites', 'analyse', 'probabilites', 'espace']));
    expect(years).toEqual(new Set([2023, 2024, 2025, 2026]));
    for (const arch of DEFAULT_ARCHETYPES) {
      expect(coveredArchetypes.has(arch.id)).toBe(true);
      expect(unitCountByArchetype.get(arch.id) ?? 0).toBeGreaterThanOrEqual(2);
    }
  });

  it('includes at least 2 distinct APMEP units for each recurrence type (1, 2, 3) and auxiliary geometric sequences', () => {
    const allUnits = SEED_EXERCISES.flatMap((e) => e.units);
    const countFor = (archetypeId: string) =>
      new Set(allUnits.filter((u) => u.primaryArchetypeId === archetypeId).map((u) => u.id)).size;

    expect(countFor('suites_rec_type1')).toBeGreaterThanOrEqual(2);
    expect(countFor('suites_rec_type2')).toBeGreaterThanOrEqual(2);
    expect(countFor('suites_rec_type3')).toBeGreaterThanOrEqual(2);
    expect(countFor('suites_aux_geom')).toBeGreaterThanOrEqual(2);
  });
});

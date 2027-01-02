'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Lock } from 'lucide-react';
import { MathText } from '@/components/math/MathText';
import {
  ALL_THEMES,
  BAC_THEMES,
  BREVET_THEMES,
  PREMIERE_GEN_THEMES,
  PREMIERE_TECHNO_THEMES,
  THEME_LABELS,
  type Archetype,
  type ArchetypeMastery,
  type ExamLevel,
  type Exercise,
  type ThemeId,
} from '@/domain/types';

interface MasteryMapProps {
  readonly archetypes: readonly Archetype[];
  readonly masteryByArchetype: Record<string, ArchetypeMastery>;
  readonly themeAverages: Record<ThemeId, number | null>;
  readonly exercises: readonly Exercise[];
  readonly defaultLevel?: ExamLevel | 'all';
  readonly lockedLevel?: ExamLevel;
  readonly hasFullAccess?: boolean;
  readonly freeArchetypeId?: string | null;
}

const STATUS_BADGE: Record<
  ArchetypeMastery['status'],
  { label: string; cls: string }
> = {
  mastered: { label: 'Maîtrisé', cls: 'bg-emerald-100 text-emerald-800' },
  in_progress: { label: 'En cours', cls: 'bg-amber-100 text-amber-800' },
  to_review: { label: 'À reprendre', cls: 'bg-rose-100 text-rose-800' },
  not_started: { label: 'Non abordé', cls: 'bg-slate-100 text-slate-600' },
};

export function MasteryMap({
  archetypes,
  masteryByArchetype,
  themeAverages,
  exercises,
  defaultLevel = 'all',
  lockedLevel,
  hasFullAccess = true,
  freeArchetypeId = null,
}: MasteryMapProps) {
  const [level, setLevel] = useState<ExamLevel | 'all'>(lockedLevel ?? defaultLevel);
  const effectiveLevel = lockedLevel ?? level;
  const [openThemes, setOpenThemes] = useState<Record<ThemeId, boolean>>(
    () =>
      Object.fromEntries(
        ALL_THEMES.map((t) => [t, t === 'suites' || t === 'nombres' || t === 'pgen_automatismes' || t === 'pgen_suites' || t === 'ptech_automatismes']),
      ) as Record<ThemeId, boolean>,
  );

  const visibleThemes: readonly ThemeId[] =
    effectiveLevel === 'bac'
      ? BAC_THEMES
      : effectiveLevel === 'premiere_gen'
        ? PREMIERE_GEN_THEMES
        : effectiveLevel === 'premiere_techno'
          ? PREMIERE_TECHNO_THEMES
          : effectiveLevel === 'brevet'
            ? BREVET_THEMES
            : ALL_THEMES;

  const firstUnitByArchetype = new Map<string, string>();
  const totalUnitsByArchetype = new Map<string, number>();
  for (const ex of exercises) {
    for (const u of ex.units) {
      if (!firstUnitByArchetype.has(u.primaryArchetypeId)) {
        firstUnitByArchetype.set(u.primaryArchetypeId, u.id);
      }
      totalUnitsByArchetype.set(
        u.primaryArchetypeId,
        (totalUnitsByArchetype.get(u.primaryArchetypeId) ?? 0) + 1,
      );
    }
  }

  return (
    <div className="space-y-3">
      {!lockedLevel && (
        <div className="flex flex-wrap items-center justify-end gap-1">
          <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
            {([
              ['all', 'Tous les niveaux'],
              ['brevet', '3ème Brevet'],
              ['premiere_gen', '1ère Générale'],
              ['premiere_techno', '1ère Techno'],
              ['bac', 'Terminale Spé'],
            ] as const).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setLevel(val)}
                className={`rounded-md px-2.5 py-1 transition ${
                  level === val
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {visibleThemes.map((theme) => {
        const list = archetypes.filter((a) => a.theme === theme);
        const avg = themeAverages[theme];
        const isOpen = openThemes[theme];

        return (
          <div
            key={theme}
            className="bento-card overflow-hidden"
          >
            <button
              type="button"
              onClick={() =>
                setOpenThemes((prev) => ({ ...prev, [theme]: !prev[theme] }))
              }
              className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-slate-50"
            >
              <div className="flex items-center gap-2">
                {isOpen ? (
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                )}
                <span className="font-semibold text-slate-900">
                  {THEME_LABELS[theme]}
                </span>
                <span className="text-xs text-slate-500">
                  ({list.length} archétypes)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${avg ?? 0}%` }}
                  />
                </div>
                <span className="tabular-nums w-12 text-right text-sm font-semibold text-slate-700">
                  {avg !== null ? `${avg} %` : '—'}
                </span>
              </div>
            </button>

            {isOpen && (
              <div className="divide-y divide-slate-100 border-t border-slate-100">
                {list.map((arch) => {
                  const m = masteryByArchetype[arch.id] ?? {
                    archetypeId: arch.id,
                    scorePercent: 0,
                    status: 'not_started' as const,
                    attemptsCount: 0,
                    distinctUnitsCount: 0,
                    autonomousPassCount: 0,
                  };
                  const badge = STATUS_BADGE[m.status];
                  const targetUnitId = firstUnitByArchetype.get(arch.id);
                  const totalExercisesInBank = totalUnitsByArchetype.get(arch.id) ?? 0;
                  const unlocked = hasFullAccess || freeArchetypeId === arch.id;

                  return (
                    <div
                      key={arch.id}
                      className="flex flex-col justify-between gap-2 px-4 py-3 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-900">
                            <MathText inline content={arch.title} />
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                            {totalExercisesInBank} annale(s) disponible(s)
                          </span>
                          {!unlocked && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                              <Lock className="h-3 w-3" />
                              Abonnement requis
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {m.attemptsCount > 0
                            ? `${m.scorePercent} % · ${m.distinctUnitsCount} / ${totalExercisesInBank} traitée(s) · ${m.attemptsCount} tentative(s)`
                            : `0 / ${totalExercisesInBank} traitée(s) · Pas encore travaillé`}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                        {unlocked && targetUnitId ? (
                          <Link
                            href={`/eleve/entrainement/${encodeURIComponent(targetUnitId)}`}
                            className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                          >
                            S’entraîner ({totalExercisesInBank})
                          </Link>
                        ) : !unlocked ? (
                          <Link
                            href="/tarifs"
                            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
                          >
                            <Lock className="h-3 w-3" />
                            Débloquer
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

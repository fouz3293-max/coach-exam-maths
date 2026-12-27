'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  THEME_LABELS,
  type Archetype,
  type StudentStats,
  type ThemeId,
} from '@/domain/types';
import { MathText } from '@/components/math/MathText';

interface HeatmapRow {
  readonly student: {
    readonly id: string;
    readonly displayName: string;
    readonly identifier: string;
  };
  readonly stats: StudentStats;
}

interface HeatmapMatrixProps {
  readonly archetypes: readonly Archetype[];
  readonly rows: readonly HeatmapRow[];
}

function cellColor(status: string, score: number): string {
  if (status === 'not_started') return 'bg-slate-100 text-slate-400';
  if (status === 'mastered' || score >= 80)
    return 'bg-emerald-100 text-emerald-900 font-bold';
  if (score >= 50) return 'bg-amber-100 text-amber-900 font-semibold';
  return 'bg-rose-100 text-rose-900 font-bold';
}

export function HeatmapMatrix({ archetypes, rows }: HeatmapMatrixProps) {
  const [theme, setTheme] = useState<ThemeId>('suites');
  const visibleArchetypes = archetypes.filter((a) => a.theme === theme);

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Matrice thermique Élèves × Archétypes
          </h2>
          <p className="text-xs text-slate-500">
            Clique sur un élève pour ouvrir sa fiche individuelle et ses copies.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
          {(['suites', 'analyse', 'probabilites', 'espace'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`rounded-md px-2.5 py-1 transition ${
                theme === t
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {THEME_LABELS[t]}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">
          Aucun élève dans cette classe. Ajoute des élèves dans « Classes & Cartes PIN ».
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="sticky left-0 bg-slate-50 px-3 py-2.5 font-semibold text-slate-700">
                  Élève
                </th>
                <th className="px-2 py-2.5 text-center font-semibold text-slate-700">
                  Bac /20
                </th>
                {visibleArchetypes.map((arch) => (
                  <th
                    key={arch.id}
                    title={arch.title}
                    className="min-w-28 px-2 py-2.5 text-center font-semibold text-slate-700"
                  >
                    <MathText inline content={arch.shortTitle} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => (
                <tr key={row.student.id} className="hover:bg-slate-50/70">
                  <td className="sticky left-0 bg-white px-3 py-2 font-semibold text-slate-900">
                    <Link
                      href={`/prof/eleves/${encodeURIComponent(row.student.id)}`}
                      className="text-indigo-700 hover:underline"
                    >
                      {row.student.displayName}
                    </Link>
                  </td>
                  <td className="px-2 py-2 text-center font-bold text-slate-800">
                    {row.stats.estimatedBacScore !== null
                      ? row.stats.estimatedBacScore
                      : '—'}
                  </td>
                  {visibleArchetypes.map((arch) => {
                    const m = row.stats.masteryByArchetype[arch.id];
                    const status = m?.status ?? 'not_started';
                    const score = m?.scorePercent ?? 0;
                    return (
                      <td key={arch.id} className="px-1.5 py-1.5 text-center">
                        <div
                          title={`${arch.title} — ${status} (${score}%)`}
                          className={`rounded-md px-2 py-1.5 ${cellColor(status, score)}`}
                        >
                          {status === 'not_started' ? '—' : `${score}%`}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

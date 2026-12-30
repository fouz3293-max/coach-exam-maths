'use client';

import React from 'react';
import { Target, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Archetype, StudentStats } from '@/domain/types';
import { computeBacScorePotential } from '@/domain/gamification';

interface BacScoreSimulatorProps {
  readonly stats: StudentStats;
  readonly archetypes: Archetype[];
}

export function BacScoreSimulator({ stats, archetypes }: BacScoreSimulatorProps) {
  const potential = computeBacScorePotential(stats);
  const archMap = new Map(archetypes.map((a) => [a.id, a]));

  return (
    <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 p-6 text-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-indigo-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/30 text-indigo-300 ring-1 ring-indigo-400/50">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">
                Simulateur de Gain au Bac Maths
              </h2>
              <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/40">
                + {potential.gainPoints} pts à débloquer
              </span>
            </div>
            <p className="text-xs text-indigo-200/80">
              Chaque archétype récurrent acquis augmente directement ton potentiel le jour de l’épreuve.
            </p>
          </div>
        </div>

        {/* Note estimation comparison */}
        <div className="flex items-center gap-4 rounded-xl bg-white/10 px-4 py-2 backdrop-blur-xs">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-indigo-300">
              Note Actuelle
            </div>
            <div className="text-xl font-extrabold text-white">
              {potential.currentScore} <span className="text-xs font-normal text-indigo-300">/ 20</span>
            </div>
          </div>

          <div className="text-indigo-400 font-bold">→</div>

          <div>
            <div className="text-[10px] uppercase tracking-wider text-emerald-300">
              Objectif Potentiel
            </div>
            <div className="text-xl font-extrabold text-emerald-400">
              {potential.potentialScore} <span className="text-xs font-normal text-emerald-200">/ 20</span>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Focus Areas */}
      <div className="mt-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Tes 3 archétypes prioritaires à fort impact de points :
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {potential.priorityArchetypesToWork.map((item) => {
            const arch = archMap.get(item.archetypeId);
            return (
              <div
                key={item.archetypeId}
                className="flex flex-col justify-between rounded-xl border border-indigo-700/50 bg-indigo-900/40 p-3.5 transition hover:border-indigo-500 hover:bg-indigo-900/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-indigo-500/30 px-1.5 py-0.5 text-[10px] font-bold uppercase text-indigo-200">
                      {arch?.theme ?? 'Thème'}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-300">
                      +0,5 pt
                    </span>
                  </div>
                  <div className="mt-2 text-xs font-semibold text-white line-clamp-2">
                    {arch?.title ?? item.archetypeId}
                  </div>
                </div>

                <Link
                  href="#catalogue"
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-300 hover:text-white"
                >
                  S'entraîner sur cet archétype
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

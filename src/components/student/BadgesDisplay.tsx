'use client';

import React from 'react';
import {
  Award,
  ShieldCheck,
  GitBranch,
  Sparkles,
  Box,
  Compass,
  Layers,
  BookMarked,
  Flame,
  Footprints,
  Lock,
} from 'lucide-react';
import { ALL_BADGES } from '@/domain/gamification';
import type { StudentBadge } from '@/domain/types';

interface BadgesDisplayProps {
  readonly badges: StudentBadge[];
}

export function BadgesDisplay({ badges }: BadgesDisplayProps) {
  const badgeMap = new Map(badges.map((b) => [b.badgeId, b]));

  const getBadgeIcon = (id: string) => {
    switch (id) {
      case 'premier_pas':
        return <Footprints className="h-5 w-5" />;
      case 'theoreme_blinde':
        return <ShieldCheck className="h-5 w-5" />;
      case 'maitre_arbres':
        return <GitBranch className="h-5 w-5" />;
      case 'reflexe_bernoulli':
        return <Sparkles className="h-5 w-5" />;
      case 'coplanarite_zero_doute':
        return <Box className="h-5 w-5" />;
      case 'tour_du_monde':
        return <Compass className="h-5 w-5" />;
      case 'serie_recurrence':
        return <Layers className="h-5 w-5" />;
      case 'jep_consciencieux':
        return <BookMarked className="h-5 w-5" />;
      case 'metronome_bac':
        return <Flame className="h-5 w-5" />;
      default:
        return <Award className="h-5 w-5" />;
    }
  };

  const unlockedCount = badges.filter((b) => Boolean(b.unlockedAt)).length;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-600 text-white shadow-2xs">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Mes Badges de Rigueur & Compétences Bac
            </h2>
            <p className="text-xs text-slate-500">
              Récompenses accordées sur la rédaction parfaite et la résolution d’annales
            </p>
          </div>
        </div>

        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700">
          {unlockedCount} / {ALL_BADGES.length} débloqué(s)
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {ALL_BADGES.map((b) => {
          const userBadge = badgeMap.get(b.id);
          const isUnlocked = Boolean(userBadge?.unlockedAt);
          const progress = userBadge?.progressPercent ?? 0;

          return (
            <div
              key={b.id}
              className={`flex flex-col justify-between rounded-xl border p-3.5 transition ${
                isUnlocked
                  ? 'border-purple-200 bg-gradient-to-b from-purple-50/50 to-white shadow-2xs'
                  : 'border-slate-100 bg-slate-50/60 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl shadow-2xs ${
                      isUnlocked
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isUnlocked ? getBadgeIcon(b.id) : <Lock className="h-4 w-4" />}
                  </div>

                  {isUnlocked ? (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800">
                      Obtenu
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold text-slate-500">
                      {progress} %
                    </span>
                  )}
                </div>

                <div className="mt-2.5 font-bold text-xs text-slate-900">
                  {b.title}
                </div>
                <p className="mt-1 text-[11px] text-slate-600 leading-snug">
                  {b.description}
                </p>
              </div>

              {!isUnlocked && progress > 0 && (
                <div className="mt-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-purple-600 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="mt-1 text-[10px] text-slate-500">
                    Objectif : {b.requirement}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

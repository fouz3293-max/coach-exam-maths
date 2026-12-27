'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  THEME_LABELS,
  type Archetype,
  type Attempt,
  type Classroom,
  type RemediationItem,
  type Student,
  type StudentStats,
} from '@/domain/types';
import { MathText } from '@/components/math/MathText';

interface StudentDetailPayload {
  student: Student;
  classroom: Classroom;
  stats: StudentStats;
  archetypes: Archetype[];
  remediation: RemediationItem[];
  attempts: Array<Attempt & { exerciseTitle: string }>;
}

export default function TeacherStudentProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [data, setData] = useState<StudentDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/teacher/students/${encodeURIComponent(params.id)}`)
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          router.push('/prof/connexion');
          return;
        }
        if (res.ok) {
          setData((await res.json()) as StudentDetailPayload);
        }
      })
      .finally(() => setLoading(false));
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        Chargement de la fiche élève…
      </main>
    );
  }

  if (!data) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 text-sm text-rose-700">
        Élève introuvable.
      </main>
    );
  }

  const chronologicalGraded = [...data.attempts]
    .filter((a) => a.status === 'graded')
    .reverse();

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <Link href="/prof" className="text-xs font-semibold text-indigo-600 hover:underline">
        ← Retour à la matrice classe
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
        <div>
          <div className="text-xs font-semibold uppercase text-indigo-600">
            {data.classroom.name} ({data.classroom.code}) · identifiant : {data.student.identifier}
          </div>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            {data.student.displayName}
          </h1>
        </div>
        <div className="text-right">
          <div className="text-3xl font-extrabold text-slate-900">
            {data.stats.estimatedBacScore !== null
              ? `${data.stats.estimatedBacScore} / 20`
              : '— / 20'}
          </div>
          <div className="text-xs text-slate-500">
            {data.stats.coveredArchetypesCount} / {data.stats.totalArchetypesCount} archétypes évalués
          </div>
        </div>
      </div>

      {/* Progression sparkline + Recurring errors */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h2 className="text-base font-bold text-slate-900">
            Courbe de progression (scores sur 100 %)
          </h2>
          {chronologicalGraded.length < 2 ? (
            <p className="mt-4 text-xs text-slate-500">
              Au moins 2 copies corrigées sont nécessaires pour afficher la courbe.
            </p>
          ) : (
            <svg viewBox="0 0 360 120" className="mt-4 h-36 w-full">
              <line x1="20" y1="20" x2="340" y2="20" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="20" y1="60" x2="340" y2="60" stroke="#e2e8f0" strokeDasharray="4 4" />
              <line x1="20" y1="100" x2="340" y2="100" stroke="#cbd5e1" />
              <polyline
                fill="none"
                stroke="#4f46e5"
                strokeWidth="2.5"
                points={chronologicalGraded
                  .map((a, idx) => {
                    const score =
                      a.teacherOverride?.scorePercent ??
                      a.aiEvaluation?.scorePercent ??
                      0;
                    const x =
                      20 +
                      (idx / Math.max(1, chronologicalGraded.length - 1)) * 320;
                    const y = 100 - (score / 100) * 80;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
            </svg>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h2 className="text-base font-bold text-slate-900">
            Erreurs récurrentes (30 derniers jours)
          </h2>
          {data.stats.recurringErrors.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Aucune erreur récurrente détectée.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {data.stats.recurringErrors.slice(0, 5).map((err) => (
                <li
                  key={`${err.archetypeId}-${err.code}`}
                  className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-xs"
                >
                  <div className="flex justify-between font-semibold text-amber-950">
                    <MathText inline content={err.label} />
                    <span>{err.count}×</span>
                  </div>
                  <p className="mt-1 text-amber-900">
                    <MathText inline content={err.reminder} />
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Theme Averages & Copy History */}
      <section className="grid gap-4 sm:grid-cols-4">
        {(['suites', 'analyse', 'probabilites', 'espace'] as const).map((t) => (
          <div
            key={t}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
          >
            <div className="text-xs font-semibold text-slate-500">
              {THEME_LABELS[t]}
            </div>
            <div className="mt-1 text-xl font-bold text-slate-900">
              {data.stats.themeAverages[t] !== null
                ? `${data.stats.themeAverages[t]} %`
                : '—'}
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <h2 className="text-base font-bold text-slate-900">
          Historique des copies ({data.attempts.length})
        </h2>
        <div className="mt-3 divide-y divide-slate-100">
          {data.attempts.map((att) => {
            const eff = att.teacherOverride ?? att.aiEvaluation;
            return (
              <div
                key={att.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-900">
                    {att.exerciseTitle}
                  </div>
                  <div className="text-slate-500">
                    {new Date(att.createdAt).toLocaleString('fr-FR')} ·{' '}
                    {att.mode === 'bac_blanc' ? 'Bac blanc' : 'Pas à pas'} ·{' '}
                    {att.modality === 'paper_photo' ? 'Photo papier' : 'En ligne'}
                    {att.teacherOverride && ' · Retouchée par prof'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-slate-800">
                    {eff ? `${eff.scorePercent} %` : att.status}
                  </span>
                  <Link
                    href={`/prof/copies/${encodeURIComponent(att.id)}`}
                    className="rounded-lg bg-indigo-50 px-3 py-1.5 font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    Voir & Retoucher
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Download, AlertTriangle, FileText } from 'lucide-react';
import type {
  Archetype,
  Attempt,
  Classroom,
  StudentStats,
} from '@/domain/types';
import { HeatmapMatrix } from '@/components/teacher/HeatmapMatrix';
import { MathText } from '@/components/math/MathText';

interface AnalyticsPayload {
  classes: Classroom[];
  selectedClass: Classroom | null;
  archetypes: Archetype[];
  students: Array<{
    student: { id: string; identifier: string; displayName: string; pin: string };
    stats: StudentStats;
  }>;
  topErrors: Array<{
    code: string;
    label: string;
    reminder: string;
    archetypeId: string;
    count: number;
    affectedStudentsCount: number;
  }>;
  engagement: {
    totalAttempts: number;
    paperRatioPercent: number;
    averageEstimatedBac: number | null;
    activeStudentsLast7d: number;
  };
  recentAttempts: Array<Attempt & { studentDisplayName: string }>;
  needsGroups?: {
    tres_satisfaisant: Array<{ id: string; displayName: string; score: number }>;
    satisfaisant: Array<{ id: string; displayName: string; score: number }>;
    fragile: Array<{ id: string; displayName: string; score: number }>;
    a_besoins: Array<{ id: string; displayName: string; score: number }>;
  };
  atRiskStudents?: Array<{ id: string; displayName: string; score: number }>;
  billing?: {
    hasFullAccess: boolean;
    schoolName: string | null;
    schoolRne: string | null;
    licenseStatus: string;
    expiresAt: string | null;
  };
}

export default function TeacherAnalyticsPage() {
  const router = useRouter();
  const [classId, setClassId] = useState<string>('');
  const [data, setData] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const query = classId ? `?classId=${encodeURIComponent(classId)}` : '';
    setLoading(true);
    setError(null);
    fetch(`/api/teacher/analytics${query}`)
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          router.push('/prof/connexion');
          return;
        }
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || 'Impossible de charger les statistiques.');
        }
        setData(json as AnalyticsPayload);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, [classId, router]);

  if (error) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          {error}
        </div>
      </main>
    );
  }

  if (loading || !data) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-600">
        Chargement des statistiques de classe…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tableau de bord analytique
          </h1>
          <p className="text-sm text-slate-600">
            Suivi personnalisé des archétypes, groupes de besoins, alertes décrochage et revue des copies.
          </p>
          {data.billing && (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              {data.billing.hasFullAccess ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 font-semibold text-emerald-800">
                  {data.billing.schoolName
                    ? `Établissement : ${data.billing.schoolName}${data.billing.schoolRne ? ` (RNE ${data.billing.schoolRne})` : ''} — Licence active`
                    : 'Abonnement Enseignant actif'}
                </span>
              ) : (
                <Link
                  href="/tarifs"
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-0.5 font-semibold text-amber-800 hover:bg-amber-200"
                >
                  Abonnement requis pour débloquer toutes les classes → Activer
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {data.classes.length > 0 && (
            <select
              value={data.selectedClass?.id ?? ''}
              onChange={(e) => setClassId(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
            >
              {data.classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.code})
                </option>
              ))}
            </select>
          )}

          {data.selectedClass && (
            <a
              href={`/api/teacher/analytics?classId=${encodeURIComponent(data.selectedClass.id)}&format=csv`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Exporter CSV
            </a>
          )}
        </div>
      </div>

      {/* KPIs */}
      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Moyenne Bac estimée
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {data.engagement.averageEstimatedBac !== null
              ? `${data.engagement.averageEstimatedBac} / 20`
              : '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Élèves actifs (7 j)
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {data.engagement.activeStudentsLast7d} / {data.students.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Copies corrigées
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {data.engagement.totalAttempts}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Ratio Papier (photo)
          </div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">
            {data.engagement.paperRatioPercent} %
          </div>
        </div>
      </section>

      {/* SACADO-inspired Groupes de besoins & Alertes décrochage */}
      {(data.needsGroups || (data.atRiskStudents && data.atRiskStudents.length > 0)) && (
        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Groupes de besoins (répartition automatique)
              </h2>
              <Link
                href="/prof/devoirs"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Créer un devoir ciblé →
              </Link>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-4 text-xs">
              {[
                {
                  key: 'tres_satisfaisant' as const,
                  label: 'Très satisfaisant (≥ 80 %)',
                  cls: 'border-emerald-200 bg-emerald-50 text-emerald-900',
                },
                {
                  key: 'satisfaisant' as const,
                  label: 'Satisfaisant (65–79 %)',
                  cls: 'border-blue-200 bg-blue-50 text-blue-900',
                },
                {
                  key: 'fragile' as const,
                  label: 'Fragile (50–64 %)',
                  cls: 'border-amber-200 bg-amber-50 text-amber-900',
                },
                {
                  key: 'a_besoins' as const,
                  label: 'À besoins (< 50 %)',
                  cls: 'border-rose-200 bg-rose-50 text-rose-900',
                },
              ].map((g) => {
                const list = data.needsGroups?.[g.key] ?? [];
                return (
                  <div key={g.key} className={`rounded-xl border p-3 ${g.cls}`}>
                    <div className="font-semibold">{g.label}</div>
                    <div className="mt-1 text-lg font-extrabold">{list.length}</div>
                    <div className="mt-1 truncate text-[11px] opacity-80">
                      {list.length > 0
                        ? list.map((s) => s.displayName).join(', ')
                        : 'Aucun élève'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5 shadow-2xs">
            <h2 className="text-sm font-bold text-rose-950">
              Élèves en décrochage (&lt; 55 %)
            </h2>
            {!data.atRiskStudents || data.atRiskStudents.length === 0 ? (
              <p className="mt-2 text-xs text-slate-600">
                Aucun élève sous le seuil d’alerte (≥ 2 copies).
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-xs">
                {data.atRiskStudents.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 font-medium text-rose-900"
                  >
                    <span>{s.displayName}</span>
                    <span className="font-mono font-bold">{s.score} %</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Heatmap Matrix */}
      <HeatmapMatrix archetypes={data.archetypes} rows={data.students} />

      {/* Top Class Errors & Recent Copies */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              <h2 className="text-base font-bold text-slate-900">
                Top erreurs rédactionnelles de la classe (30 jours)
              </h2>
            </div>
            {data.topErrors.length > 0 && (
              <Link
                href={`/prof/devoirs?targetType=archetypes&archId=${encodeURIComponent(data.topErrors[0].archetypeId)}`}
                className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
              >
                Créer un devoir ciblé
              </Link>
            )}
          </div>
          {data.topErrors.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Aucune erreur récurrente enregistrée sur les 30 derniers jours.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {data.topErrors.map((err) => (
                <li
                  key={`${err.archetypeId}-${err.code}`}
                  className="rounded-xl border border-rose-100 bg-rose-50/40 p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      <MathText inline content={err.label} />
                    </span>
                    <span className="shrink-0 rounded-full bg-rose-100 px-2 py-0.5 font-bold text-rose-800">
                      {err.affectedStudentsCount} élève(s) · {err.count}×
                    </span>
                  </div>
                  <p className="mt-1 text-slate-600">
                    <MathText inline content={err.reminder} />
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">
              Copies récentes (consulter / retoucher)
            </h2>
          </div>
          {data.recentAttempts.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Aucune copie soumise pour le moment.
            </p>
          ) : (
            <div className="mt-3 divide-y divide-slate-100">
              {data.recentAttempts.map((att) => {
                const eff = att.teacherOverride ?? att.aiEvaluation;
                return (
                  <div
                    key={att.id}
                    className="flex items-center justify-between gap-3 py-2.5 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-900">
                        {att.studentDisplayName}{' '}
                        <span className="font-normal text-slate-500">
                          · {att.mode === 'bac_blanc' ? 'Bac blanc' : 'Pas à pas'} (
                          {att.modality === 'paper_photo' ? 'Photo' : 'En ligne'})
                        </span>
                      </div>
                      <div className="text-slate-500">
                        {new Date(att.createdAt).toLocaleString('fr-FR')}
                        {att.teacherOverride && ' · Retouchée par prof'}
                        {att.isLate && ' · En retard'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {eff && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 font-bold text-slate-800">
                          {eff.scorePercent} %
                        </span>
                      )}
                      <Link
                        href={`/prof/copies/${encodeURIComponent(att.id)}`}
                        className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100"
                      >
                        Ouvrir
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

interface OverviewPayload {
  adminsCount: number;
  classesCount: number;
  studentsCount: number;
  attemptsCount: number;
  recentAttempts: Array<{
    id: string;
    studentId: string;
    classId: string;
    exerciseId: string;
    mode: string;
    modality: string;
    status: string;
    scorePercent?: number | null;
    studentDisplayName?: string;
    createdAt: string;
  }>;
}

export default function AdminOverviewPage() {
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/overview')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          window.location.href = '/admin/connexion';
          return;
        }
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || 'Impossible de charger la vue d’ensemble.');
        }
        setData(json as OverviewPayload);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-600">
        Chargement de la vue d’administration…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Vue d’ensemble — Administration
          </h1>
          <p className="text-sm text-slate-600">
            Gestion des classes, élèves et copies (tous les professeurs).
          </p>
        </div>
        <Link
          href="/admin/vues"
          className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
        >
          Voir les vues élève & enseignant
        </Link>
      </header>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {/* KPIs */}
      <section className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Administrateurs
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900">
            {data.adminsCount}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Classes
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900">
            {data.classesCount}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Élèves
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900">
            {data.studentsCount}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Copies
          </div>
          <div className="mt-2 text-3xl font-extrabold text-slate-900">
            {data.attemptsCount}
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/classes"
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-indigo-200 transition"
        >
          <div>
            <h2 className="text-base font-bold text-slate-900">Toutes les classes</h2>
            <p className="mt-1 text-xs text-slate-600">
              Voir et gérer chaque classe de l’établissement.
            </p>
          </div>
          <span className="text-slate-400">→</span>
        </Link>
        <Link
          href="/admin/eleves"
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-indigo-200 transition"
        >
          <div>
            <h2 className="text-base font-bold text-slate-900">Tous les élèves</h2>
            <p className="mt-1 text-xs text-slate-600">
              Accès à la vue élève de chaque apprenant.
            </p>
          </div>
          <span className="text-slate-400">→</span>
        </Link>
        <Link
          href="/admin/copies"
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-indigo-200 transition"
        >
          <div>
            <h2 className="text-base font-bold text-slate-900">Toutes les copies</h2>
            <p className="mt-1 text-xs text-slate-600">
              Revue des copies corrigées par tous les professeurs.
            </p>
          </div>
          <span className="text-slate-400">→</span>
        </Link>
      </section>

      {/* Recent attempts */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">Copies récentes</h2>
        {data.recentAttempts.length === 0 ? (
          <p className="text-sm text-slate-500">Aucune copie pour le moment.</p>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b">Élève</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b">Classe</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b">Exercice</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b">Mode</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b">Statut</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b">Note</th>
                  <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recentAttempts.map((att) => (
                  <tr key={att.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {att.studentDisplayName ?? att.studentId}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{att.classId}</td>
                    <td className="px-4 py-3 text-slate-600">{att.exerciseId}</td>
                    <td className="px-4 py-3 text-slate-600">{att.modality}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          att.status === 'graded'
                            ? 'bg-emerald-100 text-emerald-800'
                            : att.status === 'pending'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        {att.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {att.scorePercent !== null && att.scorePercent !== undefined
                        ? `${att.scorePercent} %`
                        : '—'}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-500">
                      {new Date(att.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

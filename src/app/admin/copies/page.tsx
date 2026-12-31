'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Attempt } from '@/domain/types';

export default function AdminAttemptsPage() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/attempts')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          window.location.href = '/admin/connexion';
          return;
        }
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Impossible de charger les copies.');
        setAttempts(json.attempts as Attempt[]);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-600">
        Chargement des copies…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Toutes les copies</h1>
          <p className="text-sm text-slate-600">
            Revue de toutes les copies corrigées par tous les professeurs.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {attempts.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune copie pour le moment.</p>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Élève</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Classe</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Exercice</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Unité</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Mode</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Statut</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Note</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attempts.slice(0, 50).map((att) => {
                const eff = att.teacherOverride ?? att.aiEvaluation;
                return (
                  <tr key={att.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-medium text-slate-900">{att.studentId}</td>
                    <td className="px-4 py-3 text-slate-600">{att.classId}</td>
                    <td className="px-4 py-3 text-slate-600">{att.exerciseId}</td>
                    <td className="px-4 py-3 text-slate-600 text-[11px]">{att.unitId ?? '—'}</td>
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
                    <td className="px-4 py-3 text-slate-600 text-right">
                      {eff?.scorePercent !== null && eff?.scorePercent !== undefined
                        ? `${eff.scorePercent} %`
                        : '—'}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-500">
                      {new Date(att.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {attempts.length > 50 && (
            <div className="px-4 py-3 text-xs text-slate-500">
              Affichage des 50 copies les plus récentes sur {attempts.length}.
            </div>
          )}
        </div>
      )}
    </main>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Classroom } from '@/domain/types';

export default function AdminClassesPage() {
  const [classes, setClasses] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/classes')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          window.location.href = '/admin/connexion';
          return;
        }
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Impossible de charger les classes.');
        setClasses(json.classes as Classroom[]);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-600">
        Chargement des classes…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Toutes les classes</h1>
          <p className="text-sm text-slate-600">
            Vue globale de toutes les classes de l’établissement (tous les professeurs).
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {classes.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune classe enregistrée.</p>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Nom</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Code</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Élèves</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Professeur</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Quota horaire</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classes.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-900">{c.name}</td>
                  <td className="px-4 py-3 text-slate-600">{c.code}</td>
                  <td className="px-4 py-3 text-right font-medium text-slate-900">—</td>
                  <td className="px-4 py-3 text-right text-slate-600">{c.teacherId}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{c.hourlyQuotaPerStudent} h</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

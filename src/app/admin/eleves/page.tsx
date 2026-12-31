'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Student } from '@/domain/types';

export default function AdminStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/students')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          window.location.href = '/admin/connexion';
          return;
        }
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Impossible de charger les élèves.');
        setStudents(json.students as Student[]);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-600">
        Chargement des élèves…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tous les élèves</h1>
          <p className="text-sm text-slate-600">
            Vue globale de tous les élèves de l’établissement (toutes les classes).
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {students.length === 0 ? (
        <p className="text-sm text-slate-500">Aucun élève enregistré.</p>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Nom</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">Identifiant</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b">PIN</th>
                <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">Classe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-900">{s.displayName}</td>
                  <td className="px-4 py-3 text-slate-600">{s.identifier}</td>
                  <td className="px-4 py-3 text-slate-600 font-mono">{s.pin}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{s.classId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

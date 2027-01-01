'use client';

import React, { useEffect, useState } from 'react';
import { GraduationCap, KeyRound, Plus } from 'lucide-react';
import type { Teacher } from '@/domain/types';

export default function AdminTeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [inviteCode, setInviteCode] = useState('PROF-2026');
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadTeachers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/teachers');
      if (res.status === 401 || res.status === 403) {
        window.location.href = '/admin/connexion';
        return;
      }
      const json = (await res.json()) as {
        teachers?: Teacher[];
        inviteCode?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || 'Chargement impossible.');
      setTeachers(json.teachers ?? []);
      if (json.inviteCode) setInviteCode(json.inviteCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTeachers();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch('/api/admin/teachers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const json = (await res.json()) as { teacher?: Teacher; error?: string };
      if (!res.ok) throw new Error(json.error || 'Création impossible.');
      setMessage(`Compte enseignant créé pour ${json.teacher?.name} (${json.teacher?.email}).`);
      setName('');
      setEmail('');
      setPassword('');
      await loadTeachers();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-bold text-slate-900">
            Gestion des Enseignants
          </h1>
          <p className="text-sm text-slate-600">
            Créez des comptes professeurs ou partagez-leur le code d’invitation établissement.
          </p>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-950">
          <KeyRound className="h-4 w-4 text-amber-600" />
          <div>
            <div className="font-semibold">Code d’invitation professeur</div>
            <div className="font-mono text-sm font-bold text-amber-900">{inviteCode}</div>
          </div>
        </div>
      </div>

      <section className="bento-card p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Plus className="h-4 w-4 text-blue-600" />
          Créer un compte enseignant directement
        </h2>

        <form onSubmit={handleCreate} className="mt-4 grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nom complet (ex. M. Dupont)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email (ex. dupont@lycee.fr)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mot de passe (min 6 car.)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          />
          <button
            type="submit"
            disabled={creating}
            className="rounded-xl bg-[#0b132b] px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {creating ? 'Création...' : 'Ajouter le professeur'}
          </button>
        </form>

        {message && (
          <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900">
            {message}
          </div>
        )}
        {error && (
          <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
            {error}
          </div>
        )}
      </section>

      <section className="bento-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <GraduationCap className="h-4 w-4 text-blue-600" />
            Enseignants enregistrés ({teachers.length})
          </div>
        </div>
        {loading ? (
          <div className="p-6 text-sm text-slate-500">Chargement…</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Nom</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Identifiant interne</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-semibold text-slate-900">{t.name}</td>
                  <td className="px-5 py-3 text-slate-600">{t.email}</td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{t.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TeacherLoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const endpoint =
        tab === 'login' ? '/api/auth/teacher' : '/api/auth/teacher/register';
      const payload =
        tab === 'login'
          ? { email, password }
          : { name, email, password, inviteCode };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });
      const rawText = await res.text();
      let data: { error?: string; teacher?: unknown } | null = null;
      try {
        data = rawText
          ? (JSON.parse(rawText) as { error?: string; teacher?: unknown })
          : null;
      } catch {
        data = null;
      }
      if (!res.ok) {
        if (res.status === 404 && tab === 'login') {
          throw new Error(
            'Les routes API Next.js (/api/auth/teacher) ne répondent pas sur cet hébergement.',
          );
        }
        throw new Error(
          data?.error ||
            `Action refusée (erreur serveur HTTP ${res.status}).`,
        );
      }
      if (!data?.teacher) {
        throw new Error(
          'Réponse invalide du serveur d’authentification.',
        );
      }
      router.push('/prof');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-dot-matrix flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="bg-atelier-hero flex items-center justify-between px-7 py-5 text-white">
          <Link href="/" className="text-xs font-semibold text-blue-200 hover:text-white">
            ← Retour à l’accueil
          </Link>
          <span className="rounded-md bg-teal-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal-200">
            Enseignant
          </span>
        </div>
        <div className="p-7">
          <h1 className="font-editorial text-3xl font-semibold text-slate-900">
            Espace Enseignant
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Connectez-vous ou créez un compte avec le code d’invitation de votre établissement.
          </p>

          <div className="mt-5 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setTab('login');
                setError(null);
              }}
              className={`rounded-lg py-2 transition ${
                tab === 'login'
                  ? 'bg-white text-[#0b132b] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Se connecter
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('register');
                setError(null);
              }}
              className={`rounded-lg py-2 transition ${
                tab === 'register'
                  ? 'bg-white text-[#0b132b] shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Créer un compte prof
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Nom complet
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ex. Mme Martin"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Email enseignant
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="prenom.nom@lycee.fr"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Mot de passe
              </label>
              <input
                type="password"
                required
                minLength={tab === 'register' ? 6 : 4}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
              />
            </div>

            {tab === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Code d’invitation établissement
                </label>
                <input
                  type="text"
                  required
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Demandé à l’administrateur (ex. PROF-2026)"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase focus:border-slate-900 focus:outline-none"
                />
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#0b132b] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
            >
              {loading
                ? 'Chargement...'
                : tab === 'login'
                  ? 'Accéder au tableau de bord'
                  : 'Créer mon compte enseignant'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

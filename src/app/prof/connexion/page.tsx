'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function TeacherLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ email, password }),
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
        if (res.status === 404 || res.status === 405) {
          throw new Error(
            'Les routes API Next.js (/api/auth/teacher) ne répondent pas sur cet hébergement. Vérifiez que le déploiement supporte un serveur Next.js dynamique (ex. Vercel ou republier la dernière version sur Bolt).',
          );
        }
        throw new Error(
          data?.error ||
            `Connexion refusée (erreur serveur HTTP ${res.status}).`,
        );
      }
      if (!data?.teacher) {
        throw new Error(
          'Réponse invalide du serveur d’authentification (hébergement statique détecté sans routes API Next.js dynamiques).',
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
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
        <Link href="/" className="text-xs font-semibold text-indigo-600 hover:underline">
          ← Retour à l’accueil
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Connexion Enseignant
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Accès réservé à l’équipe pédagogique (comptes sur invitation).
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Accéder au tableau de bord'}
          </button>
        </form>
      </div>
    </main>
  );
}

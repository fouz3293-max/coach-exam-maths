'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@lycee.fr');
  const [password, setPassword] = useState('admin1234');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ email, password }),
      });
      const rawText = await res.text();
      let data: { error?: string; admin?: unknown } | null = null;
      try {
        data = rawText
          ? (JSON.parse(rawText) as { error?: string; admin?: unknown })
          : null;
      } catch {
        data = null;
      }
      if (!res.ok) {
        throw new Error(data?.error || `Erreur serveur (HTTP ${res.status}).`);
      }
      if (!data?.admin) {
        throw new Error('Réponse invalide du serveur.');
      }
      window.location.href = '/admin';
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
          <span className="rounded-md bg-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
            Administration
          </span>
        </div>
        <div className="p-7">
          <h1 className="font-editorial text-3xl font-semibold text-slate-900">
            Connexion Administrateur
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Accès complet aux vues élève et enseignant.
          </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lycee.fr"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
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
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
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
            className="w-full rounded-xl bg-[#0b132b] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Entrer dans l’administration'}
          </button>
        </form>
        </div>
      </div>
    </main>
  );
}

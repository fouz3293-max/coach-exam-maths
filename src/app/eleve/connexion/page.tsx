'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function StudentLoginPage() {
  const router = useRouter();
  const [classCode, setClassCode] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ classCode, identifier, pin }),
      });
      const rawText = await res.text();
      let data: { error?: string; student?: unknown } | null = null;
      try {
        data = rawText
          ? (JSON.parse(rawText) as { error?: string; student?: unknown })
          : null;
      } catch {
        data = null;
      }
      if (!res.ok) {
        if (res.status === 404 || res.status === 405) {
          throw new Error(
            'Les routes API Next.js (/api/auth/student) ne répondent pas sur cet hébergement. Vérifiez que le déploiement supporte un serveur Next.js dynamique (ex. Vercel ou republier la dernière version sur Bolt).',
          );
        }
        throw new Error(
          data?.error ||
            `Connexion impossible (erreur serveur HTTP ${res.status}).`,
        );
      }
      if (!data?.student) {
        throw new Error(
          'Réponse invalide du serveur d’authentification (hébergement statique détecté sans routes API Next.js dynamiques).',
        );
      }
      router.push('/eleve');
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
          <span className="rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
            Élève
          </span>
        </div>
        <div className="p-7">
          <h1 className="font-editorial text-3xl font-semibold text-slate-900">
            Connexion Élève
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Utilise la carte d’accès fournie par ton professeur (aucun email demandé).
          </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Code classe
            </label>
            <input
              type="text"
              required
              value={classCode}
              onChange={(e) => setClassCode(e.target.value)}
              placeholder="ex. TERM-G1"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Prénom / Identifiant
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="ex. lucas"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Code PIN (4 chiffres)
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              required
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="••••"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tracking-widest focus:border-indigo-500 focus:outline-none"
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
            className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Entrer dans mon espace'}
          </button>
        </form>
        </div>
      </div>
    </main>
  );
}

'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function StudentLoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [classCode, setClassCode] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [createdInfo, setCreatedInfo] = useState<{
    identifier: string;
    classCode: string;
    className: string;
    pin: string;
    emailSent?: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const endpoint =
        tab === 'login' ? '/api/auth/student' : '/api/auth/student/register';
      const payload =
        tab === 'login'
          ? { classCode, identifier, pin }
          : { classCode, displayName, pin, email: email.trim() || undefined };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });
      const rawText = await res.text();
      type StudentAuthResponse = {
        error?: string;
        emailSent?: boolean;
        student?: {
          identifier: string;
          classCode: string;
          className: string;
        };
      };
      let data: StudentAuthResponse | null = null;
      try {
        data = rawText ? (JSON.parse(rawText) as StudentAuthResponse) : null;
      } catch {
        data = null;
      }
      if (!res.ok) {
        if (res.status === 404 && tab === 'login') {
          throw new Error(
            'Les routes API Next.js (/api/auth/student) ne répondent pas sur cet hébergement. Vérifiez que le déploiement supporte un serveur Next.js dynamique.',
          );
        }
        throw new Error(
          data?.error ||
            `Impossible de continuer (erreur serveur HTTP ${res.status}).`,
        );
      }
      if (!data?.student) {
        throw new Error(
          'Réponse invalide du serveur d’authentification.',
        );
      }
      if (tab === 'register') {
        setCreatedInfo({
          identifier: data.student.identifier,
          classCode: data.student.classCode,
          className: data.student.className,
          pin,
          emailSent: data.emailSent,
        });
      } else {
        router.push('/eleve');
        router.refresh();
      }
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
            Espace Élève
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Connexion par code classe et PIN à 4 chiffres (email optionnel pour recevoir tes codes).
          </p>

          {!createdInfo && (
            <div className="mt-5 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setTab('login');
                  setError(null);
                }}
                className={`rounded-lg py-2 transition ${
                  tab === 'login'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                J’ai déjà mes codes
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('register');
                  setError(null);
                }}
                className={`rounded-lg py-2 transition ${
                  tab === 'register'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                1ère visite (Code classe)
              </button>
            </div>
          )}

          {createdInfo ? (
            <div className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
              <div className="font-bold text-emerald-900">
                Ton accès a bien été créé dans {createdInfo.className} !
              </div>
              <p className="text-xs text-emerald-800">
                Note bien ces 3 informations pour tes prochaines connexions :
              </p>
              <div className="space-y-1.5 rounded-lg border border-emerald-200 bg-white p-3 font-mono text-xs">
                <div>
                  Code classe : <strong>{createdInfo.classCode}</strong>
                </div>
                <div>
                  Identifiant : <strong>{createdInfo.identifier}</strong>
                </div>
                <div>
                  Code PIN : <strong>{createdInfo.pin}</strong>
                </div>
              </div>
              {createdInfo.emailSent && (
                <p className="text-xs font-medium text-emerald-800">
                  Un email récapitulatif avec ton identifiant et ton PIN vient d’être envoyé.
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  router.push('/eleve');
                  router.refresh();
                }}
                className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                Entrer dans mon entraînement →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Code classe (donné par ton prof)
                </label>
                <input
                  type="text"
                  required
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  placeholder="ex. TERM-G1, 1G-1, 1T-STMG, 3E-G1"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase focus:border-blue-600 focus:outline-none"
                />
              </div>

              {tab === 'login' ? (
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
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Ton Prénom et Nom
                    </label>
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="ex. Sofia Benali"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Email (optionnel — pour recevoir tes codes)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="prenom.nom@exemple.fr"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {tab === 'login'
                    ? 'Code PIN (4 chiffres)'
                    : 'Choisis ton Code PIN (4 chiffres)'}
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="••••"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tracking-widest focus:border-blue-600 focus:outline-none"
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
                {loading
                  ? 'Chargement...'
                  : tab === 'login'
                    ? 'Entrer dans mon espace'
                    : 'Rejoindre ma classe'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

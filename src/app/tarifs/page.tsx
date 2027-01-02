'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  GraduationCap,
  Lock,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ExamLevel } from '@/domain/types';

export default function TarifsPage() {
  // Student checkout form state
  const [studentPlan, setStudentPlan] = useState<'student_monthly' | 'student_yearly'>(
    'student_yearly',
  );
  const [studentLevel, setStudentLevel] = useState<ExamLevel>('bac');
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPin, setStudentPin] = useState('');
  const [studentLoading, setStudentLoading] = useState(false);
  const [studentError, setStudentError] = useState<string | null>(null);

  // Teacher checkout form state
  const [teacherName, setTeacherName] = useState('');
  const [teacherEmail, setTeacherEmail] = useState('');
  const [teacherLoading, setTeacherLoading] = useState(false);
  const [teacherError, setTeacherError] = useState<string | null>(null);

  // School quote form state
  const [schoolName, setSchoolName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [studentCount, setStudentCount] = useState(150);
  const [notes, setNotes] = useState('');
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);
  const [quoteError, setQuoteError] = useState<string | null>(null);

  const handleStudentCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setStudentLoading(true);
    setStudentError(null);
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: studentPlan,
          level: studentLevel,
          displayName: studentName,
          email: studentEmail,
          pin: studentPin || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Erreur HTTP ${res.status}`);
      }
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setStudentError(
        err instanceof Error ? err.message : 'Impossible de lancer le paiement.',
      );
    } finally {
      setStudentLoading(false);
    }
  };

  const handleTeacherCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setTeacherLoading(true);
    setTeacherError(null);
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan: 'teacher_monthly',
          displayName: teacherName,
          email: teacherEmail,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Erreur HTTP ${res.status}`);
      }
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setTeacherError(
        err instanceof Error ? err.message : 'Impossible de lancer le paiement.',
      );
    } finally {
      setTeacherLoading(false);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteLoading(true);
    setQuoteError(null);
    try {
      const res = await fetch('/api/billing/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schoolName,
          contactName,
          contactEmail,
          phone: phone || undefined,
          studentCount: Number(studentCount) || 100,
          notes: notes || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Erreur HTTP ${res.status}`);
      }
      setQuoteSuccess(true);
    } catch (err) {
      setQuoteError(
        err instanceof Error ? err.message : 'Impossible d’envoyer la demande.',
      );
    } finally {
      setQuoteLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-atelier-hero px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="text-xs font-semibold text-blue-200 hover:text-white"
            >
              ← Retour à l’accueil
            </Link>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <Link
                href="/eleve/connexion"
                className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 hover:bg-white/20"
              >
                Connexion Élève (code classe)
              </Link>
              <Link
                href="/prof/connexion"
                className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 hover:bg-white/20"
              >
                Connexion Enseignant
              </Link>
            </div>
          </div>

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              1er archétype gratuit par niveau · Accès complet par abonnement ou établissement
            </span>
            <h1 className="font-editorial mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Tarifs & Licences Établissements
            </h1>
            <p className="mt-3 text-base text-slate-200">
              Choisissez l’accès adapté : abonnement individuel élève, espace enseignant, ou
              licence établissement pour équiper toutes vos classes (3ème, 1ère G, 1ère Techno, Terminale Spé).
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* 1. Élève individuel */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-blue-600 bg-white p-6 shadow-md">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                  <GraduationCap className="h-4 w-4" />
                  Élève Individuel
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  -42 % en annuel
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setStudentPlan('student_monthly')}
                  className={`rounded-lg py-1.5 transition ${
                    studentPlan === 'student_monthly'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600'
                  }`}
                >
                  9,90 € / mois
                </button>
                <button
                  type="button"
                  onClick={() => setStudentPlan('student_yearly')}
                  className={`rounded-lg py-1.5 transition ${
                    studentPlan === 'student_yearly'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600'
                  }`}
                >
                  69 € / an
                </button>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Accès illimité aux exercices et archétypes de ton niveau
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Correction IA détaillée (saisie en ligne ou photo papier QR)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  Identifiant + code PIN envoyés instantanément par email
                </li>
              </ul>

              <form onSubmit={handleStudentCheckout} className="mt-5 space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Ton niveau
                  </label>
                  <select
                    value={studentLevel}
                    onChange={(e) => setStudentLevel(e.target.value as ExamLevel)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                  >
                    <option value="brevet">3ème — Brevet</option>
                    <option value="premiere_gen">1ère Générale</option>
                    <option value="premiere_techno">1ère Technologique</option>
                    <option value="bac">Terminale Spécialité Maths</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Prénom et Nom
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="ex. Lucas Martin"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Email (pour recevoir tes codes)
                  </label>
                  <input
                    type="email"
                    required
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="lucas.martin@exemple.fr"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Code PIN souhaité (4 chiffres)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={studentPin}
                    onChange={(e) =>
                      setStudentPin(e.target.value.replace(/\D/g, '').slice(0, 4))
                    }
                    placeholder="ex. 1234"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                {studentError && (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {studentError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={studentLoading}
                  className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {studentLoading
                    ? 'Redirection Stripe...'
                    : studentPlan === 'student_yearly'
                      ? 'Activer l’accès (69 €/an) →'
                      : 'Activer l’accès (9,90 €/mois) →'}
                </button>
              </form>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
              Ton établissement a acheté l’accès ?{' '}
              <Link
                href="/eleve/connexion"
                className="font-semibold text-blue-600 hover:underline"
              >
                Connexion par code classe →
              </Link>
            </div>
          </div>

          {/* 2. Enseignant */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                <Users className="h-4 w-4" />
                Enseignant — Individuel
              </span>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-900">19 €</span>
                <span className="text-sm text-slate-500">/ mois</span>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  Création de classes et import en masse des élèves
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  Accès complet débloqué pour tous les élèves de vos classes
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  Matrice thermique, devoirs ciblés & correction augmentée
                </li>
              </ul>

              <form onSubmit={handleTeacherCheckout} className="mt-5 space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    required
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="ex. Mme Sophie Laurent"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Email enseignant
                  </label>
                  <input
                    type="email"
                    required
                    value={teacherEmail}
                    onChange={(e) => setTeacherEmail(e.target.value)}
                    placeholder="s.laurent@ac-academie.fr"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                {teacherError && (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {teacherError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={teacherLoading}
                  className="w-full rounded-xl bg-[#0b132b] px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                >
                  {teacherLoading
                    ? 'Redirection Stripe...'
                    : 'S’abonner (19 €/mois) →'}
                </button>
              </form>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-3 text-center text-xs text-slate-500">
              Vous avez déjà un code établissement ?{' '}
              <Link
                href="/prof/connexion"
                className="font-semibold text-slate-900 hover:underline"
              >
                Créer mon compte prof →
              </Link>
            </div>
          </div>

          {/* 3. Établissement */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
                <Building2 className="h-4 w-4" />
                Licence Établissement
              </span>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-900">Sur devis</span>
                <span className="text-xs text-slate-500">
                  (bon de commande / virement)
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  Code d’invitation dédié pour tous les professeurs de maths
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  Accès illimité pour tous les élèves (zéro paiement élève)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  Facturation annuelle établissement & support prioritaire
                </li>
              </ul>

              {quoteSuccess ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                  <strong>Demande enregistrée !</strong>
                  <p className="mt-1">
                    Nous vous recontactons sous 24 h avec votre devis et votre code
                    d’activation établissement.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-2.5">
                  <input
                    type="text"
                    required
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Nom du collège / lycée"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Nom du contact (prof / direction)"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Email établissement"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={5}
                      value={studentCount}
                      onChange={(e) => setStudentCount(Number(e.target.value))}
                      placeholder="Nb élèves"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Téléphone (opt.)"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Niveaux concernés (3e, 1ère, Term)..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  {quoteError && (
                    <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                      {quoteError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={quoteLoading}
                    className="w-full rounded-xl border border-slate-900 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                  >
                    {quoteLoading ? 'Envoi...' : 'Demander un devis établissement'}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5" />
              Hébergement UE · Conforme RGPD scolaire
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

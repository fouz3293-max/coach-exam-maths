'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  BookOpen,
  CalendarClock,
  Flame,
  LogOut,
  Target,
  Sparkles,
  PlayCircle,
} from 'lucide-react';
import { AdminSpaceSwitcher } from '@/components/admin/AdminSpaceSwitcher';
import {
  ALL_THEMES,
  BAC_THEMES,
  BREVET_THEMES,
  PREMIERE_GEN_THEMES,
  PREMIERE_TECHNO_THEMES,
  getThemeLevel,
  THEME_LABELS,
  type Archetype,
  type Assignment,
  type Attempt,
  type ExamLevel,
  type Exercise,
  type JepEntry,
  type RemediationItem,
  type StudentStats,
  type ThemeId,
} from '@/domain/types';
import { MasteryMap } from '@/components/student/MasteryMap';
import { MathText } from '@/components/math/MathText';
import { ArchetypeVideoModal } from '@/components/math/ArchetypeVideoModal';
import { JepTable } from '@/components/student/JepTable';
import { BadgesDisplay } from '@/components/student/BadgesDisplay';
import { BacScoreSimulator } from '@/components/student/BacScoreSimulator';
import { computeBadges } from '@/domain/gamification';

interface DashboardPayload {
  student: {
    id: string;
    displayName: string;
    identifier: string;
    className: string;
    classCode: string;
    level?: ExamLevel;
    mustChangePassword?: boolean;
  } | null;
  stats: StudentStats;
  archetypes: Archetype[];
  exercises: Exercise[];
  remediationQueue: Array<RemediationItem & { isDueNow: boolean }>;
  assignments: Array<Assignment & { completed: boolean; nextUnitId?: string }>;
  recentAttempts?: Attempt[];
  billing?: {
    hasFullAccess: boolean;
    freeArchetypeId: string | null;
    billingType: string;
    subscriptionStatus: string;
  };
}

export default function StudentDashboardPage() {
  const router = useRouter();
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [catalogMode, setCatalogMode] = useState<'exercises' | 'archetypes'>(
    'exercises',
  );
  const [levelFilter, setLevelFilter] = useState<ExamLevel | 'all'>('all');
  const [themeFilter, setThemeFilter] = useState<ThemeId | 'all'>('all');
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all');
  const [jepEntries, setJepEntries] = useState<JepEntry[]>([]);
  const [activeVideoArchetype, setActiveVideoArchetype] =
    useState<Archetype | null>(null);
  const [canReturnToAdmin, setCanReturnToAdmin] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSaving, setPwSaving] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setPwError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('Les deux mots de passe ne correspondent pas.');
      return;
    }
    setPwSaving(true);
    setPwError(null);
    try {
      const res = await fetch('/api/auth/student/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || 'Erreur');
      setData((prev) =>
        prev && prev.student
          ? { ...prev, student: { ...prev.student, mustChangePassword: false } }
          : prev,
      );
    } catch (err) {
      setPwError(err instanceof Error ? err.message : 'Erreur lors du changement.');
    } finally {
      setPwSaving(false);
    }
  };

  const loadJep = () => {
    fetch('/api/student/jep')
      .then(async (res) => {
        if (!res.ok) return;
        const d = (await res.json()) as { entries: JepEntry[] };
        setJepEntries(d.entries);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadJep();
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { canReturnToAdmin?: boolean } | null) => {
        if (json?.canReturnToAdmin) setCanReturnToAdmin(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch('/api/student/dashboard')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          router.push('/eleve/connexion');
          return;
        }
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || 'Impossible de charger le tableau de bord.');
        }
        const payload = json as DashboardPayload;
        setData(payload);
        if (payload.student?.level) {
          setLevelFilter(payload.student.level);
        } else if (payload.student?.classCode?.toUpperCase().startsWith('3E')) {
          setLevelFilter('brevet');
        } else if (payload.student?.classCode?.toUpperCase().startsWith('TERM')) {
          setLevelFilter('bac');
        }
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  if (error) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          {error}
        </div>
      </main>
    );
  }

  if (loading || !data) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-600">
        Chargement de ton tableau de bord…
      </main>
    );
  }

  const archById = new Map(data.archetypes.map((a) => [a.id, a]));
  const unitById = new Map(
    data.exercises.flatMap((ex) => ex.units.map((u) => [u.id, { ex, u }])),
  );

  const availableYears = Array.from(
    new Set(data.exercises.map((ex) => ex.year)),
  ).sort((a, b) => b - a);

  const availableThemes: readonly ThemeId[] =
    levelFilter === 'bac'
      ? BAC_THEMES
      : levelFilter === 'premiere_gen'
        ? PREMIERE_GEN_THEMES
        : levelFilter === 'premiere_techno'
          ? PREMIERE_TECHNO_THEMES
          : levelFilter === 'brevet'
            ? BREVET_THEMES
            : ALL_THEMES;

  const filteredExercises = data.exercises.filter(
    (ex) =>
      (levelFilter === 'all' || getThemeLevel(ex.theme) === levelFilter) &&
      (themeFilter === 'all' || ex.theme === themeFilter) &&
      (yearFilter === 'all' || ex.year === yearFilter),
  );

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Top Hero Banner */}
      <header className="bg-atelier-hero flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 px-6 py-6 text-white shadow-lg">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200">
            <span
              className={`h-2 w-2 rounded-full ${
                data.student?.level === 'brevet' ? 'bg-teal-400' : 'bg-blue-400'
              }`}
            />
            {data.student?.className} · {data.student?.classCode}
          </div>
          <h1 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-white">
            Bonjour, {data.student?.displayName}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {canReturnToAdmin && <AdminSpaceSwitcher activeSpace="student" />}
          <Link
            href="/eleve/detecteur"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-500"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Détecteur d’erreurs
          </Link>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            Déconnexion
          </button>
        </div>
      </header>

      {data.student?.mustChangePassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handlePasswordChange}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <h2 className="font-editorial text-2xl font-bold text-slate-900">
              Choisis ton nouveau mot de passe
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Tu es connecté avec un mot de passe provisoire. Définis maintenant ton mot de passe personnel (6 caractères minimum).
            </p>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Nouveau mot de passe
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Confirmer le mot de passe
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              {pwError && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
                  {pwError}
                </p>
              )}
              <button
                type="submit"
                disabled={pwSaving}
                className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {pwSaving ? 'Enregistrement...' : 'Enregistrer mon mot de passe →'}
              </button>
            </div>
          </form>
        </div>
      )}

      {data.billing && !data.billing.hasFullAccess && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-950 sm:flex-row sm:items-center">
          <div>
            <div className="font-semibold">
              Mode essai gratuit (1er archétype de ton niveau débloqué)
            </div>
            <p className="mt-0.5 text-xs text-amber-800">
              Pour débloquer tous les archétypes, les annales et la correction IA illimitée, active un abonnement élève (9,90 €/mois) ou connecte-toi avec le code classe de ton établissement.
            </p>
          </div>
          <Link
            href="/tarifs"
            className="shrink-0 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-amber-700"
          >
            Débloquer tout le programme →
          </Link>
        </div>
      )}

      {/* KPI Strip */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="bento-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            <span>
              {data.student?.level === 'brevet' ? 'Note Brevet estimée' : 'Note Bac estimée'}
            </span>
            <Target className="h-4 w-4 text-blue-600" />
          </div>
          <div className="tabular-nums mt-2 text-3xl font-extrabold text-[#0b132b]">
            {data.stats.estimatedBacScore !== null
              ? `${data.stats.estimatedBacScore} / 20`
              : '— / 20'}
          </div>
          <div className="tabular-nums mt-1 text-xs text-slate-500">
            {data.stats.coveredArchetypesCount} / {data.stats.totalArchetypesCount} archétypes évalués
          </div>
        </div>

        <div className="bento-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            <span>Régularité (7 jours)</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <div className="tabular-nums mt-2 text-3xl font-extrabold text-[#0b132b]">
            {data.stats.weeklySessions} jour(s)
          </div>
          <div className="tabular-nums mt-1 text-xs text-slate-500">
            {data.stats.totalGradedAttempts} copie(s) corrigée(s) au total
          </div>
        </div>

        <div className="bento-card p-5">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            <span>À retravailler en priorité</span>
            <CalendarClock className="h-4 w-4 text-rose-500" />
          </div>
          <div className="tabular-nums mt-2 text-3xl font-extrabold text-[#0b132b]">
            {data.remediationQueue.filter((r) => r.isDueNow).length +
              data.assignments.filter((a) => !a.completed).length}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Devoirs prof + remédiations automatiques
          </div>
        </div>
      </section>

      {/* Priority Queue & Top Recurring Errors */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="bento-card space-y-3 p-5 lg:col-span-2">
          <h2 className="text-base font-bold text-slate-900">
            File prioritaire « À retravailler »
          </h2>

          {data.assignments.filter((a) => !a.completed).length === 0 &&
          data.remediationQueue.length === 0 ? (
            <p className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900">
              Rien en attente ! Choisis un exercice d’annale Annales ou un archétype ci-dessous pour progresser.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.assignments
                .filter((a) => !a.completed)
                .map((asg) => {
                  const targetUnit = asg.nextUnitId ?? asg.targetUnitIds[0];
                  const href =
                    asg.targetType === 'exercise' && asg.exerciseId
                      ? `/eleve/exercice/${encodeURIComponent(asg.exerciseId)}?mode=${asg.mode}&assignmentId=${encodeURIComponent(asg.id)}`
                      : targetUnit
                        ? `/eleve/entrainement/${encodeURIComponent(targetUnit)}?assignmentId=${encodeURIComponent(asg.id)}`
                        : '#catalogue';
                  return (
                    <div
                      key={asg.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5"
                    >
                      <div>
                        <span className="rounded-md bg-blue-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          Devoir prof
                        </span>
                        <div className="mt-1 text-sm font-semibold text-slate-900">
                          <MathText inline content={asg.title} />
                        </div>
                        <div className="text-xs text-slate-600">
                          Échéance : {new Date(asg.dueAt).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      <Link
                        href={href}
                        className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        Démarrer
                      </Link>
                    </div>
                  );
                })}

              {data.remediationQueue.map((item) => {
                const arch = archById.get(item.archetypeId);
                const pair = unitById.get(item.unitId);
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/50 p-3.5"
                  >
                    <div>
                      <span className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        {item.reason === 'spaced_review'
                          ? `Révision espacée (J+${item.reviewStage === 1 ? 5 : 14})`
                          : 'Remédiation ciblée'}
                      </span>
                      <div className="mt-1 text-sm font-semibold text-slate-900">
                        <MathText inline content={arch?.title ?? item.archetypeId} />
                      </div>
                      <div className="text-xs text-slate-600">
                        {pair
                          ? `${pair.ex.center} ${pair.ex.year} — ${pair.u.label}`
                          : item.unitId}
                      </div>
                    </div>
                    <Link
                      href={`/eleve/entrainement/${encodeURIComponent(item.unitId)}`}
                      className="rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                    >
                      {item.isDueNow
                        ? 'Retravailler'
                        : `Prévu le ${new Date(item.dueAt).toLocaleDateString('fr-FR')}`}
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bento-card space-y-3 p-5">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">
              Mes points de vigilance
            </h2>
          </div>

          {data.stats.recurringErrors.length === 0 ? (
            <p className="text-xs text-slate-500">
              Aucune erreur rédactionnelle récurrente détectée sur les 30 derniers jours.
            </p>
          ) : (
            <ul className="space-y-3">
              {data.stats.recurringErrors.slice(0, 3).map((err) => (
                <li
                  key={`${err.archetypeId}-${err.code}`}
                  className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold text-amber-950">
                    <MathText inline content={err.label} />
                    <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px]">
                      {err.count}×
                    </span>
                  </div>
                  <p className="mt-1 text-amber-900">
                    <MathText inline content={err.reminder} />
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Archetype Mastery Map */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          Ma carte de maîtrise des archétypes
        </h2>
        <MasteryMap
          archetypes={data.archetypes}
          masteryByArchetype={data.stats.masteryByArchetype}
          themeAverages={data.stats.themeAverages}
          exercises={data.exercises}
          defaultLevel={levelFilter}
          lockedLevel={data.student?.level}
          hasFullAccess={data.billing?.hasFullAccess ?? true}
          freeArchetypeId={data.billing?.freeArchetypeId ?? null}
        />
      </section>

      {/* Simulator of Bac Score Potential */}
      <section>
        <BacScoreSimulator stats={data.stats} archetypes={data.archetypes} />
      </section>

      {/* Badges & Achievements */}
      <section>
        <BadgesDisplay
          badges={computeBadges(data.recentAttempts ?? [], jepEntries.length)}
        />
      </section>

      {/* Journal d'Erreurs et de Progrès (JEP) */}
      <section id="jep">
        <JepTable entries={jepEntries} onEntryUpdated={loadJep} />
      </section>

      {/* Catalog: Full Annales Exercises vs Archetype filter */}
      <section id="catalogue" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-bold text-[#0b132b]">
              Banque d’exercices d’entraînement
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!data.student?.level && (
              <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
                {([
                  ['all', 'Tous les niveaux'],
                  ['brevet', '3ème Brevet'],
                  ['premiere_gen', '1ère Générale'],
                  ['premiere_techno', '1ère Techno'],
                  ['bac', 'Terminale Spé'],
                ] as const).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setLevelFilter(val);
                      setThemeFilter('all');
                    }}
                    className={`rounded-md px-2.5 py-1 ${
                      levelFilter === val
                        ? 'bg-white text-blue-700 shadow-2xs'
                        : 'text-slate-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <select
              value={themeFilter}
              onChange={(e) => setThemeFilter(e.target.value as ThemeId | 'all')}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
            >
              <option value="all">Tous les thèmes</option>
              {availableThemes.map((t) => (
                <option key={t} value={t}>
                  {THEME_LABELS[t]}
                </option>
              ))}
            </select>

            <select
              value={yearFilter}
              onChange={(e) =>
                setYearFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
            >
              <option value="all">Toutes les années (2021–2026)</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  Session {y}
                </option>
              ))}
            </select>

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCatalogMode('exercises')}
                className={`rounded-md px-2.5 py-1 ${
                  catalogMode === 'exercises'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600'
                }`}
              >
                Exercices complets
              </button>
              <button
                type="button"
                onClick={() => setCatalogMode('archetypes')}
                className={`rounded-md px-2.5 py-1 ${
                  catalogMode === 'archetypes'
                    ? 'bg-white text-blue-700 shadow-2xs'
                    : 'text-slate-600'
                }`}
              >
                Questions par archétype
              </button>
            </div>
          </div>
        </div>

        {catalogMode === 'exercises' ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredExercises.map((ex) => (
              <div
                key={ex.id}
                className="bento-card flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-blue-600">
                    <span>
                      {THEME_LABELS[ex.theme]} · {ex.center} {ex.year}
                    </span>
                    <span className="tabular-nums text-slate-500">
                      {ex.units.length} étapes · {ex.totalPoints} pts
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#0b132b]">
                    <MathText inline content={ex.title} />
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ex.units.map((u) => {
                      const arch = archById.get(u.primaryArchetypeId);
                      return (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => arch && setActiveVideoArchetype(arch)}
                          title="Cliquer pour voir la capsule vidéo méthode de cet archétype"
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                        >
                          <PlayCircle className="h-3 w-3 text-rose-500" />
                          <MathText
                            inline
                            content={arch?.shortTitle ?? u.primaryArchetypeId}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href={`/eleve/exercice/${encodeURIComponent(ex.id)}?mode=step_by_step`}
                    className="rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                  >
                    Entraînement pas à pas
                  </Link>
                  <Link
                    href={`/eleve/exercice/${encodeURIComponent(ex.id)}?mode=bac_blanc`}
                    className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                  >
                    Mode {levelFilter === 'brevet' ? 'Brevet blanc' : 'Bac blanc'} ({ex.recommendedMinutes} min)
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredExercises.flatMap((ex) =>
              ex.units.map((u) => (
                <div
                  key={u.id}
                  className="bento-card flex items-center justify-between gap-3 p-4"
                >
                  <div>
                    <div className="text-xs font-semibold text-blue-600">
                      <MathText
                        inline
                        content={
                          archById.get(u.primaryArchetypeId)?.title ??
                          u.primaryArchetypeId
                        }
                      />
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-slate-900">
                      {ex.center} {ex.year} — {u.label}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {archById.get(u.primaryArchetypeId) && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideoArchetype(
                            archById.get(u.primaryArchetypeId) ?? null,
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Vidéo
                      </button>
                    )}
                    <Link
                      href={`/eleve/entrainement/${encodeURIComponent(u.id)}`}
                      className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                      Travailler
                    </Link>
                  </div>
                </div>
              )),
            )}
          </div>
        )}
      </section>

      {activeVideoArchetype && (
        <ArchetypeVideoModal
          isOpen={Boolean(activeVideoArchetype)}
          onClose={() => setActiveVideoArchetype(null)}
          archetype={activeVideoArchetype}
        />
      )}
    </main>
  );
}

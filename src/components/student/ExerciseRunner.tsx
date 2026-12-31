'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, Lightbulb, Send, PenTool, Camera, ArrowRight, Layers, CheckCircle2, BookOpen, Sparkles, PlayCircle, PencilLine } from 'lucide-react';
import type {
  Archetype,
  Attempt,
  Exercise,
  ExerciseMode,
  SubmissionModality,
} from '@/domain/types';
import { MathText } from '@/components/math/MathText';
import { MathEditor } from '@/components/math/MathEditor';
import { MathToolboxModal } from '@/components/math/MathToolboxModal';
import { ArchetypeVideoModal } from '@/components/math/ArchetypeVideoModal';
import {
  PhotoUploadPanel,
  type UploadedPhotoItem,
} from '@/components/upload/PhotoUploadPanel';
import { StylusCanvasPanel } from '@/components/upload/StylusCanvasPanel';
import { FeedbackCard } from './FeedbackCard';

interface ExerciseRunnerProps {
  readonly exercise: Exercise;
  readonly allExercises?: readonly Exercise[];
  readonly archetypes: readonly Archetype[];
  readonly initialMode?: ExerciseMode;
  readonly lockedUnitId?: string;
  readonly assignmentId?: string;
}

export function formatCenterName(center: string): string {
  const c = center.trim();
  if (/étranger/i.test(c)) return 'Centres Étrangers';
  if (/antille/i.test(c)) return 'Antilles-Guyane';
  if (/polyn/i.test(c)) return 'Polynésie';
  if (/métro/i.test(c)) return 'Métropole';
  if (/réunion/i.test(c)) return 'La Réunion';
  if (/asie/i.test(c)) return 'Asie';
  if (/calédonie/i.test(c)) return 'Nlle-Calédonie';
  if (/amérique.*nord/i.test(c)) return 'Am. du Nord';
  if (/amérique.*sud/i.test(c)) return 'Am. du Sud';
  return c;
}

export function extractQuestionTag(label: string): string {
  const m =
    label.match(/question\s*([0-9]+(?:\s*[\.\-]\s*[a-zA-Z])?)/i) ||
    label.match(/^([0-9]+(?:\s*[\.\-]\s*[a-zA-Z])?)/i);
  if (m && m[1]) {
    return `Q${m[1].replace(/\s+/g, '')}`;
  }
  return 'Q';
}

export function ExerciseRunner({
  exercise,
  allExercises = [],
  archetypes,
  initialMode = 'step_by_step',
  lockedUnitId,
  assignmentId,
}: ExerciseRunnerProps) {
  const [mode, setMode] = useState<ExerciseMode>(
    lockedUnitId ? 'step_by_step' : initialMode,
  );
  const [unitIndex, setUnitIndex] = useState(() => {
    if (!lockedUnitId) return 0;
    const idx = exercise.units.findIndex((u) => u.id === lockedUnitId);
    return idx >= 0 ? idx : 0;
  });

  const [modality, setModality] = useState<SubmissionModality>('online');
  const [paperMode, setPaperMode] = useState<'photo' | 'stylus'>('photo');
  const [onlineAnswer, setOnlineAnswer] = useState('');
  const [photos, setPhotos] = useState<UploadedPhotoItem[]>([]);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [scaffoldUsed, setScaffoldUsed] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAttempt, setActiveAttempt] = useState<Attempt | null>(null);
  const [showOfficialSolution, setShowOfficialSolution] = useState(false);
  const [toolboxOpen, setToolboxOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const currentUnit = exercise.units[unitIndex] ?? exercise.units[0];
  const currentArchetype = archetypes.find(
    (a) => a.id === currentUnit?.primaryArchetypeId,
  );

  // Collect all questions of this same archetype across all available exercises
  const archetypeUnits = useMemo(() => {
    if (!currentArchetype) return [];
    const pool = allExercises.length > 0 ? allExercises : [exercise];
    const list: Array<{ ex: Exercise; u: Exercise['units'][number] }> = [];
    for (const ex of pool) {
      for (const u of ex.units) {
        if (
          u.primaryArchetypeId === currentArchetype.id ||
          u.secondaryArchetypeId === currentArchetype.id
        ) {
          list.push({ ex, u });
        }
      }
    }
    return list;
  }, [allExercises, exercise, currentArchetype]);

  const currentArchetypePos = archetypeUnits.findIndex(
    (item) => item.u.id === currentUnit.id,
  );

  const nextArchetypeUnit =
    currentArchetypePos >= 0 && currentArchetypePos + 1 < archetypeUnits.length
      ? archetypeUnits[currentArchetypePos + 1]
      : null;

  // Informative timer (non-blocking in Bac blanc mode)
  useEffect(() => {
    const id = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Poll async grading job while pending/processing
  useEffect(() => {
    if (
      !activeAttempt ||
      (activeAttempt.status !== 'pending' &&
        activeAttempt.status !== 'processing')
    ) {
      return;
    }
    let alive = true;
    const timer = setInterval(async () => {
      try {
        const res = await fetch(
          `/api/submissions/${encodeURIComponent(activeAttempt.id)}`,
        );
        if (!res.ok || !alive) return;
        const data = (await res.json()) as { attempt: Attempt };
        setActiveAttempt(data.attempt);
      } catch {
        // Ignore transient poll errors
      }
    }, 1500);

    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [activeAttempt]);

  const resetInputs = () => {
    setOnlineAnswer('');
    setPhotos([]);
    setHintsRevealed(0);
    setScaffoldUsed(false);
    setActiveAttempt(null);
    setError(null);
    setShowOfficialSolution(false);
  };

  const handleModeSwitch = (next: ExerciseMode) => {
    if (lockedUnitId) return;
    setMode(next);
    setElapsedSeconds(0);
    resetInputs();
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseId: exercise.id,
          unitId: mode === 'step_by_step' ? currentUnit.id : undefined,
          assignmentId,
          mode,
          modality,
          onlineAnswer: modality === 'online' ? onlineAnswer : undefined,
          photoDataUrls:
            modality === 'paper_photo'
              ? photos.filter((p) => p.dataUrl).map((p) => p.dataUrl)
              : undefined,
          photoUrls:
            modality === 'paper_photo'
              ? photos.filter((p) => p.serverUrl).map((p) => p.serverUrl)
              : undefined,
          hintsUsedCount: mode === 'bac_blanc' ? 0 : hintsRevealed,
          scaffoldUsed: mode === 'bac_blanc' ? false : scaffoldUsed,
          durationSeconds: elapsedSeconds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Échec de la soumission.');
      }
      setActiveAttempt(data.attempt as Attempt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de soumission.');
    } finally {
      setSubmitting(false);
    }
  };

  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = String(elapsedSeconds % 60).padStart(2, '0');

  return (
    <div className="space-y-6">
      {/* Header & mode switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
              {exercise.center} {exercise.year} {exercise.day && `· ${exercise.day}`} · {exercise.totalPoints} points
            </div>
            <h1 className="mt-1 text-xl font-bold text-slate-900">
              <MathText inline content={exercise.title} />
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!lockedUnitId && (
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleModeSwitch('step_by_step')}
                  className={`rounded-md px-3 py-1.5 transition ${
                    mode === 'step_by_step'
                      ? 'bg-white text-indigo-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Entraînement pas à pas
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('bac_blanc')}
                  className={`rounded-md px-3 py-1.5 transition ${
                    mode === 'bac_blanc'
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Mode Bac blanc (copie entière)
                </button>
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              {minutes}:{seconds}
              {mode === 'bac_blanc' && (
                <span className="text-slate-400">
                  / {exercise.recommendedMinutes} min conseillées
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
          <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Contexte de l’exercice
          </div>
          <MathText content={exercise.context} />
        </div>
      </div>

      {/* Main split layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left pane: Question(s) */}
        <div className="space-y-4">
          {mode === 'step_by_step' ? (
            <>
              {!lockedUnitId && exercise.units.length > 1 && (
                <div className="flex flex-wrap gap-1.5">
                  {exercise.units.map((u, idx) => {
                    const tag = extractQuestionTag(u.label);
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => {
                          setUnitIndex(idx);
                          resetInputs();
                        }}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          idx === unitIndex
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {tag !== 'Q' ? tag : `Question ${idx + 1}`} ({u.maxPoints} pts)
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                {/* Visual progression banner for this archetype */}
                {archetypeUnits.length > 1 && (
                  <div className="mb-5 rounded-2xl border border-indigo-100 bg-gradient-to-b from-indigo-50/80 to-purple-50/40 p-4 shadow-2xs">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-2xs">
                          <Layers className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-indigo-950">
                            Série d’entraînement aux annales du Bac
                          </div>
                          <div className="text-[11px] text-slate-600">
                            Même archétype récurrent identifié dans {archetypeUnits.length} sujets officiels (2021–2026)
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-indigo-200/80 bg-white px-3 py-1 text-xs font-semibold text-indigo-800 shadow-2xs">
                          Sujet {currentArchetypePos + 1} sur {archetypeUnits.length}
                        </span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-indigo-100/80">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-300"
                        style={{
                          width: `${Math.round(((currentArchetypePos + 1) / archetypeUnits.length) * 100)}%`,
                        }}
                      />
                    </div>

                    {/* Stepper track */}
                    <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-2 pt-1 scrollbar-thin">
                      {archetypeUnits.map((item) => {
                        const isCurrent = item.u.id === currentUnit.id;
                        const center = formatCenterName(item.ex.center);
                        const qTag = extractQuestionTag(item.u.label);

                        return isCurrent ? (
                          <div
                            key={item.u.id}
                            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs ring-2 ring-indigo-400/50"
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            <span>{center} {item.ex.year}</span>
                            <span className="rounded bg-indigo-500/90 px-1.5 py-0.5 font-mono text-[10px] tracking-tight text-white">
                              {qTag}
                            </span>
                          </div>
                        ) : (
                          <Link
                            key={item.u.id}
                            href={`/eleve/entrainement/${encodeURIComponent(item.u.id)}`}
                            title={`${item.ex.center} ${item.ex.year} — ${item.u.label}`}
                            className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-all duration-150 hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-900"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition group-hover:bg-indigo-500" />
                            <span>{center} {item.ex.year}</span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 transition group-hover:bg-white group-hover:text-indigo-700">
                              {qTag}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      <MathText
                        inline
                        content={currentArchetype?.title ?? currentUnit.primaryArchetypeId}
                      />
                    </span>
                    {currentArchetype && (
                      <button
                        type="button"
                        onClick={() => setVideoModalOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-0.5 text-xs font-bold text-rose-700 shadow-2xs transition hover:bg-rose-100"
                        title="Regarder la capsule vidéo explicative de cet archétype"
                      >
                        <PlayCircle className="h-3.5 w-3.5 text-rose-600" />
                        <span>Vidéo méthode</span>
                      </button>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    Barème : {currentUnit.maxPoints} pts
                  </span>
                </div>

                {currentUnit.admittedPrerequisites && (
                  <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-xs text-sky-950">
                    <div className="mb-1 font-bold uppercase tracking-wide text-sky-800">
                      Contexte et résultats admis des questions précédentes
                    </div>
                    <MathText content={currentUnit.admittedPrerequisites} />
                  </div>
                )}

                <h2 className="mt-4 text-base font-bold text-slate-900">
                  <MathText inline content={currentUnit.label} />
                </h2>
                <div className="mt-2 text-sm text-slate-800">
                  <MathText content={currentUnit.prompt} />
                </div>

                {/* Progressive hints in step_by_step mode */}
                {currentUnit.hints.length > 0 && (
                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">
                        Aides graduelles (plafonne la tentative à 75 %)
                      </span>
                      {hintsRevealed < currentUnit.hints.length && (
                        <button
                          type="button"
                          onClick={() => setHintsRevealed((h) => h + 1)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                        >
                          <Lightbulb className="h-3.5 w-3.5" />
                          Débloquer indice {hintsRevealed + 1}
                        </button>
                      )}
                    </div>
                    {currentUnit.hints.slice(0, hintsRevealed).map((hint, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-950"
                      >
                        <strong className="mr-1">Indice {i + 1} :</strong>
                        <MathText inline content={hint} />
                      </div>
                    ))}
                  </div>
                )}

                {/* Direct access to Official Solution */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-700">
                        Corrigé officiel de l’exercice
                      </span>
                      <p className="text-[11px] text-slate-500">
                        Rédigé selon les attendus et barèmes officiels Annales
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowOfficialSolution((v) => !v)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        showOfficialSolution
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 shadow-2xs'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50 hover:text-emerald-900'
                      }`}
                    >
                      <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                      {showOfficialSolution ? 'Masquer le corrigé officiel' : 'Consulter le corrigé officiel'}
                    </button>
                  </div>

                  {showOfficialSolution && (
                    <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs text-slate-900 shadow-2xs">
                      <div className="mb-1.5 flex items-center justify-between border-b border-emerald-200/80 pb-2">
                        <span className="font-bold uppercase tracking-wider text-emerald-900">
                          Corrigé officiel Annales — {currentUnit.label}
                        </span>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          {currentUnit.maxPoints} pts
                        </span>
                      </div>
                      <div className="mt-2 text-sm leading-relaxed">
                        <MathText content={currentUnit.officialSolution} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Sujet complet — Mode Bac blanc
                </h2>
                <span className="rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-semibold text-white">
                  Sans aide · {exercise.totalPoints} pts
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {exercise.units.map((u) => (
                  <div key={u.id} className="py-4 first:pt-1 last:pb-0">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                      <MathText inline content={u.label} />
                      <span>{u.maxPoints} pts</span>
                    </div>
                    <div className="mt-1.5 text-sm text-slate-800">
                      <MathText content={u.prompt} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct access to full Official Solution in Bac Blanc mode */}
              <div className="border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">
                    Corrigé complet du sujet
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowOfficialSolution((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                    {showOfficialSolution ? 'Masquer le corrigé' : 'Consulter le corrigé complet'}
                  </button>
                </div>

                {showOfficialSolution && (
                  <div className="mt-3 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-xs text-slate-900 shadow-2xs">
                    <div className="border-b border-emerald-200/80 pb-2 font-bold uppercase tracking-wider text-emerald-900">
                      Corrigé intégral de l'exercice — Annales
                    </div>
                    {exercise.units.map((u) => (
                      <div key={u.id} className="space-y-1">
                        <div className="font-bold text-emerald-950">
                          <MathText inline content={u.label} /> ({u.maxPoints} pts) :
                        </div>
                        <div className="text-sm">
                          <MathText content={u.officialSolution} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Annales mandatory attribution footer */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            {exercise.genericSourceLabel} —{' '}
            <a
              href={exercise.genericUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-indigo-600 underline"
            >
              Consulter le portail des annales du Bac
            </a>
          </div>
        </div>

        {/* Right pane: Answer input + Feedback */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-900">Ta réponse</h2>
                <button
                  type="button"
                  onClick={() => setToolboxOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-700 hover:bg-purple-100 shadow-2xs transition"
                  title="Ouvrir le graphiqueur, la toile d'araignée de suites, le vérificateur de dérivée et le clavier"
                >
                  <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                  <span>Boîte à outils maths</span>
                </button>
              </div>
              <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setModality('online')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    modality === 'online'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600'
                  }`}
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Écrire en ligne
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModality('paper_photo');
                    setPaperMode('stylus');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    modality === 'paper_photo' && paperMode === 'stylus'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600'
                  }`}
                >
                  <PencilLine className="h-3.5 w-3.5" />
                  Ardoise stylet (iPad)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModality('paper_photo');
                    setPaperMode('photo');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    modality === 'paper_photo' && paperMode === 'photo'
                      ? 'bg-white text-blue-700 shadow-2xs'
                      : 'text-slate-600'
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" />
                  Photo de ma feuille
                </button>
              </div>
            </div>

            {modality === 'online' ? (
              <MathEditor
                value={onlineAnswer}
                onChange={setOnlineAnswer}
                scaffoldTemplate={
                  mode === 'step_by_step'
                    ? currentArchetype?.scaffoldTemplate
                    : undefined
                }
                onScaffoldInserted={() => setScaffoldUsed(true)}
                placeholder={
                  mode === 'bac_blanc'
                    ? 'Numérote tes réponses (1., 2., 3...) comme sur une copie du Bac...'
                    : 'Rédige ta démonstration étape par étape...'
                }
              />
            ) : paperMode === 'stylus' ? (
              <StylusCanvasPanel
                maxPages={mode === 'bac_blanc' ? 4 : 1}
                photos={photos}
                onPhotosChange={setPhotos}
              />
            ) : (
              <PhotoUploadPanel
                maxPages={mode === 'bac_blanc' ? 4 : 1}
                photos={photos}
                onPhotosChange={setPhotos}
                qrContext={{
                  exerciseId: exercise.id,
                  unitId: mode === 'step_by_step' ? currentUnit.id : undefined,
                  mode,
                }}
              />
            )}

            {error && (
              <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
                {error}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleSubmit()}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting
                  ? 'Envoi en cours...'
                  : mode === 'bac_blanc'
                    ? 'Envoyer ma copie complète'
                    : 'Corriger ma réponse'}
              </button>

              {mode === 'step_by_step' &&
                !lockedUnitId &&
                unitIndex + 1 < exercise.units.length &&
                activeAttempt?.status === 'graded' && (
                  <button
                    type="button"
                    onClick={() => {
                      setUnitIndex((i) => i + 1);
                      resetInputs();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    Question suivante ({unitIndex + 2}/{exercise.units.length}) →
                  </button>
                )}

              {/* Chain to the next question of the same archetype */}
              {activeAttempt?.status === 'graded' && nextArchetypeUnit && (
                <Link
                  href={`/eleve/entrainement/${encodeURIComponent(nextArchetypeUnit.u.id)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:from-purple-700 hover:to-indigo-700"
                >
                  <ArrowRight className="h-4 w-4" />
                  Sujet suivant : {formatCenterName(nextArchetypeUnit.ex.center)} {nextArchetypeUnit.ex.year} ({extractQuestionTag(nextArchetypeUnit.u.label)})
                </Link>
              )}
            </div>
          </div>

          {activeAttempt && (
            <FeedbackCard
              attempt={activeAttempt}
              nextArchetypeUnit={nextArchetypeUnit}
              currentArchetypePos={currentArchetypePos}
              archetypeTotalCount={archetypeUnits.length}
              officialSolution={
                mode === 'step_by_step'
                  ? currentUnit.officialSolution
                  : exercise.units
                      .map((u) => `**${u.label}**\n${u.officialSolution}`)
                      .join('\n\n')
              }
              onRetryUnreadable={() => {
                setPhotos([]);
                setActiveAttempt(null);
              }}
            />
          )}
        </div>
      </div>

      {/* Interactive Mathematical Toolbox Modal */}
      <MathToolboxModal
        isOpen={toolboxOpen}
        onClose={() => setToolboxOpen(false)}
        onInsertMath={(snippet) =>
          setOnlineAnswer((prev) => {
            const trimmed = snippet.trim();
            const existingRegex =
              /\[tableau-variations\][\s\S]*?\[\/tableau-variations\]/;
            if (
              trimmed.startsWith('[tableau-variations]') &&
              existingRegex.test(prev)
            ) {
              return prev.replace(existingRegex, trimmed);
            }
            return prev
              ? `${prev}${snippet.startsWith('\n') ? '' : ' '}${snippet}`
              : trimmed;
          })
        }
      />
      {/* Explanatory Archetype Video Modal */}
      {currentArchetype && (
        <ArchetypeVideoModal
          isOpen={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
          archetype={currentArchetype}
        />
      )}
    </div>
  );
}

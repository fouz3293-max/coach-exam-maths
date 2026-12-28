'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Clock, Lightbulb, Send, PenTool, Camera, ArrowRight, Layers, CheckCircle2 } from 'lucide-react';
import type {
  Archetype,
  Attempt,
  Exercise,
  ExerciseMode,
  SubmissionModality,
} from '@/domain/types';
import { MathText } from '@/components/math/MathText';
import { MathEditor } from '@/components/math/MathEditor';
import {
  PhotoUploadPanel,
  type UploadedPhotoItem,
} from '@/components/upload/PhotoUploadPanel';
import { FeedbackCard } from './FeedbackCard';

interface ExerciseRunnerProps {
  readonly exercise: Exercise;
  readonly allExercises?: readonly Exercise[];
  readonly archetypes: readonly Archetype[];
  readonly initialMode?: ExerciseMode;
  readonly lockedUnitId?: string;
  readonly assignmentId?: string;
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
  const [onlineAnswer, setOnlineAnswer] = useState('');
  const [photos, setPhotos] = useState<UploadedPhotoItem[]>([]);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [scaffoldUsed, setScaffoldUsed] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAttempt, setActiveAttempt] = useState<Attempt | null>(null);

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
                  {exercise.units.map((u, idx) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        setUnitIndex(idx);
                        resetInputs();
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        idx === unitIndex
                          ? 'bg-indigo-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Étape {idx + 1} ({u.maxPoints} pts)
                    </button>
                  ))}
                </div>
              )}

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                {/* Visual progression banner for this archetype */}
                {archetypeUnits.length > 1 && (
                  <div className="mb-4 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50/90 to-purple-50/70 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Layers className="h-4 w-4 text-indigo-600" />
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                          Série d’entraînement : {archetypeUnits.length} questions du Bac identifiées sur cet archétype
                        </span>
                      </div>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-indigo-700 shadow-2xs">
                        Question {currentArchetypePos + 1} sur {archetypeUnits.length}
                      </span>
                    </div>

                    {/* Progress track */}
                    <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto py-1">
                      {archetypeUnits.map((item, idx) => {
                        const isCurrent = item.u.id === currentUnit.id;
                        return (
                          <Link
                            key={item.u.id}
                            href={`/eleve/entrainement/${encodeURIComponent(item.u.id)}`}
                            title={`${item.ex.center} ${item.ex.year} — ${item.u.label}`}
                            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                              isCurrent
                                ? 'bg-indigo-600 font-bold text-white shadow-xs'
                                : 'bg-white/80 text-slate-700 hover:bg-white hover:text-indigo-700'
                            }`}
                          >
                            <span>#{idx + 1}</span>
                            <span className="text-[10px] opacity-80">
                              {item.ex.center.slice(0, 4)} {item.ex.year}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                    <MathText
                      inline
                      content={currentArchetype?.title ?? currentUnit.primaryArchetypeId}
                    />
                  </span>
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
            </div>
          )}

          {/* APMEP mandatory attribution footer */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            {exercise.apmepSourceLabel} —{' '}
            <a
              href={exercise.apmepUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-indigo-600 underline"
            >
              Consulter le portail des annales APMEP
            </a>
          </div>
        </div>

        {/* Right pane: Answer input + Feedback */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">Ta réponse</h2>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setModality('online')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    modality === 'online'
                      ? 'bg-white text-indigo-700 shadow-2xs'
                      : 'text-slate-600'
                  }`}
                >
                  <PenTool className="h-3.5 w-3.5" />
                  Écrire en ligne
                </button>
                <button
                  type="button"
                  onClick={() => setModality('paper_photo')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                    modality === 'paper_photo'
                      ? 'bg-white text-indigo-700 shadow-2xs'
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
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:from-purple-700 hover:to-indigo-700"
                >
                  <ArrowRight className="h-4 w-4" />
                  Enchaîner : question #{currentArchetypePos + 2} ({nextArchetypeUnit.ex.center} {nextArchetypeUnit.ex.year})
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
    </div>
  );
}

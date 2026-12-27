'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { Save, ZoomIn } from 'lucide-react';
import type { Attempt, UnitEvaluation } from '@/domain/types';
import { MathText } from '@/components/math/MathText';

export default function TeacherCopyReviewPage() {
  const params = useParams<{ attemptId: string }>();
  const router = useRouter();

  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [unitEvals, setUnitEvals] = useState<UnitEvaluation[]>([]);
  const [comment, setComment] = useState('');
  const [zoomPhoto, setZoomPhoto] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/submissions/${encodeURIComponent(params.attemptId)}`)
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          router.push('/prof/connexion');
          return;
        }
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.error || 'Impossible de charger cette copie.');
        }
        const loaded = json.attempt as Attempt;
        setAttempt(loaded);
        const source = loaded.teacherOverride ?? loaded.aiEvaluation;
        setUnitEvals(source?.unitEvaluations ? [...source.unitEvaluations] : []);
        setComment(loaded.teacherOverride?.comment ?? '');
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, [params.attemptId, router]);

  const updateUnitScore = (idx: number, rawPoints: number) => {
    setUnitEvals((prev) =>
      prev.map((u, i) => {
        if (i !== idx) return u;
        const clamped = Math.max(0, Math.min(u.maxPoints, rawPoints));
        const pct = Math.round((clamped / u.maxPoints) * 100);
        return { ...u, scorePoints: clamped, scorePercent: pct };
      }),
    );
  };

  const toggleCriterion = (unitIdx: number, critIdx: number) => {
    setUnitEvals((prev) =>
      prev.map((u, i) => {
        if (i !== unitIdx) return u;
        const nextCriteria = u.criteriaVerdicts.map((c, j) =>
          j === critIdx ? { ...c, met: !c.met } : c,
        );
        return { ...u, criteriaVerdicts: nextCriteria };
      }),
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!attempt) return;
    setSaving(true);
    setSavedMsg(null);
    setError(null);
    try {
      const res = await fetch(
        `/api/teacher/attempts/${encodeURIComponent(attempt.id)}/override`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ comment, unitEvaluations: unitEvals }),
        },
      );
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Échec de l’enregistrement.');
      }
      setAttempt(json.attempt as Attempt);
      setSavedMsg(
        'Retouche enregistrée : la note, la maîtrise et les stats élève ont été recalculées immédiatement.',
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur d’enregistrement.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        Chargement de la copie…
      </main>
    );
  }

  if (!attempt) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 text-sm text-rose-700">
        Copie introuvable.
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex items-center justify-between">
        <Link
          href={`/prof/eleves/${encodeURIComponent(attempt.studentId)}`}
          className="text-xs font-semibold text-indigo-600 hover:underline"
        >
          ← Retour à la fiche élève
        </Link>
        <span className="text-xs text-slate-500">
          Soumise le {new Date(attempt.createdAt).toLocaleString('fr-FR')}
        </span>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {savedMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          {savedMsg}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left: Copy content (photos or online text + AI transcription) */}
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h1 className="text-lg font-bold text-slate-900">
            Copie de l’élève ({attempt.modality === 'paper_photo' ? 'Photo papier' : 'Rédaction en ligne'})
          </h1>

          {attempt.photoUrls.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {attempt.photoUrls.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setZoomPhoto(url)}
                  className="group relative overflow-hidden rounded-xl border border-slate-200"
                >
                  <img
                    src={url}
                    alt={`Page ${idx + 1}`}
                    className="h-56 w-full object-cover transition group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Page {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          )}

          {attempt.onlineAnswer && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="mb-1 text-xs font-bold uppercase text-slate-500">
                Réponse tapée en ligne
              </div>
              <MathText content={attempt.onlineAnswer} />
            </div>
          )}

          {attempt.aiEvaluation && (
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 text-xs text-slate-700">
              <div className="mb-1 font-bold uppercase text-indigo-700">
                Évaluation IA d’origine (conservée pour traçabilité) :{' '}
                {attempt.aiEvaluation.totalScorePoints} /{' '}
                {attempt.aiEvaluation.totalMaxPoints} pts (
                {attempt.aiEvaluation.scorePercent} %)
              </div>
              <MathText content={attempt.aiEvaluation.overallFeedback} />
              {attempt.aiEvaluation.transcription && (
                <div className="mt-2 border-t border-indigo-100 pt-2">
                  <strong>Transcription IA :</strong>{' '}
                  <MathText content={attempt.aiEvaluation.transcription} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Teacher Override Form */}
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Relecture & Retouche enseignant
          </h2>

          {unitEvals.map((u, uIdx) => (
            <div
              key={u.unitId}
              className="space-y-3 rounded-xl border border-slate-200 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-bold text-slate-900">{u.unitLabel}</div>
                <div className="flex items-center gap-1.5 text-xs">
                  <input
                    type="number"
                    step="0.25"
                    min={0}
                    max={u.maxPoints}
                    value={u.scorePoints}
                    onChange={(e) =>
                      updateUnitScore(uIdx, Number.parseFloat(e.target.value) || 0)
                    }
                    className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-right font-bold"
                  />
                  <span className="font-semibold text-slate-600">
                    / {u.maxPoints} pts ({u.scorePercent} %)
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                {u.criteriaVerdicts.map((c, cIdx) => (
                  <label
                    key={c.criterionId}
                    className="flex cursor-pointer items-start gap-2 text-xs text-slate-700"
                  >
                    <input
                      type="checkbox"
                      checked={c.met}
                      onChange={() => toggleCriterion(uIdx, cIdx)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"
                    />
                    <span>
                      <MathText inline content={c.label} />
                      {c.blocking && (
                        <span className="ml-1 rounded bg-rose-100 px-1 py-0.5 text-[10px] font-bold text-rose-800">
                          Bloquant
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-600">
              Commentaire enseignant (affiché à l’élève)
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Ajoute un conseil personnalisé ou explique ton ajustement de barème…"
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving || unitEvals.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Enregistrement...' : 'Enregistrer ma retouche'}
          </button>
        </form>
      </div>

      {zoomPhoto && (
        <div
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-6"
        >
          <img
            src={zoomPhoto}
            alt="Zoom copie élève"
            className="max-h-[90vh] max-w-[90vw] rounded-xl bg-white shadow-2xl"
          />
        </div>
      )}
    </main>
  );
}

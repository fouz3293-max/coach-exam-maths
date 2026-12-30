'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  BookOpen,
  UserCheck,
  ArrowRight,
  BookMarked,
} from 'lucide-react';
import Link from 'next/link';
import type { Attempt } from '@/domain/types';
import { MathText } from '@/components/math/MathText';
import { formatCenterName, extractQuestionTag } from './ExerciseRunner';
import { JepModal } from './JepModal';

interface FeedbackCardProps {
  readonly attempt: Attempt;
  readonly officialSolution?: string;
  readonly nextArchetypeUnit?: {
    readonly ex: { center: string; year: number };
    readonly u: { id: string; label: string };
  } | null;
  readonly currentArchetypePos?: number;
  readonly archetypeTotalCount?: number;
  readonly onRetryUnreadable?: () => void;
}

export function FeedbackCard({
  attempt,
  officialSolution,
  nextArchetypeUnit,
  currentArchetypePos,
  archetypeTotalCount,
  onRetryUnreadable,
}: FeedbackCardProps) {
  const [showSolution, setShowSolution] = useState(false);
  const [jepOpen, setJepOpen] = useState(false);
  const [jepUnitData, setJepUnitData] = useState<{
    unitId?: string;
    unitLabel?: string;
    archetypeId?: string;
    detectedErrors?: readonly string[];
    feedbackSummary?: string;
  } | undefined>(undefined);

  if (attempt.status === 'pending' || attempt.status === 'processing') {
    return (
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5 text-sm text-indigo-900">
        <div className="flex items-center gap-3">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" />
          <span className="font-semibold">
            Correction en cours par l’IA selon la grille Bac et le corrigé officiel Annales…
          </span>
        </div>
      </div>
    );
  }

  if (attempt.status === 'unreadable') {
    return (
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div className="space-y-2 text-sm text-amber-950">
            <p className="font-semibold">
              Photo illisible — ta maîtrise n’est pas pénalisée
            </p>
            <p>
              {attempt.aiEvaluation?.overallFeedback ||
                'L’écriture ou le cadrage n’ont pas permis une lecture fiable. Reprends une photo bien éclairée et nette.'}
            </p>
            {onRetryUnreadable && (
              <button
                type="button"
                onClick={onRetryUnreadable}
                className="rounded-lg bg-amber-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
              >
                Reprendre une photo
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (attempt.status === 'error') {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-900">
        <p className="font-semibold">Erreur technique lors de la correction</p>
        <p className="mt-1">{attempt.errorMessage || 'Réessaie dans un instant.'}</p>
      </div>
    );
  }

  const effective = attempt.teacherOverride ?? attempt.aiEvaluation;
  if (!effective) return null;

  const isOverridden = Boolean(attempt.teacherOverride);
  const unitEvals = effective.unitEvaluations;

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900">
              Bilan de correction
            </h3>
            {isOverridden && (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-800">
                <UserCheck className="h-3.5 w-3.5" />
                Relu par ton professeur
              </span>
            )}
            {attempt.isLate && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                En retard
              </span>
            )}
          </div>
          <div className="mt-1 text-sm text-slate-600">
            <MathText
              content={
                attempt.teacherOverride?.comment ||
                attempt.aiEvaluation?.overallFeedback ||
                ''
              }
            />
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 px-4 py-2 text-right text-white">
          <div className="text-lg font-bold">
            {effective.totalScorePoints} / {effective.totalMaxPoints} pts
          </div>
          <div className="text-xs text-slate-300">{effective.scorePercent} %</div>
        </div>
      </div>

      {attempt.aiEvaluation?.transcription && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
          <div className="mb-1 font-semibold uppercase tracking-wide text-slate-500">
            Transcription lue sur ta copie
          </div>
          <MathText content={attempt.aiEvaluation.transcription} />
        </div>
      )}

      <div className="space-y-4">
        {unitEvals.map((ue) => {
          const hasErrors = ue.scorePercent < 100 || ue.criteriaVerdicts.some((c) => !c.met);
          return (
            <div
              key={ue.unitId}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-semibold text-slate-900">{ue.unitLabel}</div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      ue.scorePercent >= 80
                        ? 'bg-emerald-100 text-emerald-800'
                        : ue.scorePercent >= 50
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {ue.scorePoints} / {ue.maxPoints} pts ({ue.scorePercent} %)
                  </span>

                  {hasErrors && (
                    <button
                      type="button"
                      onClick={() => {
                        setJepUnitData({
                          unitId: ue.unitId,
                          unitLabel: ue.unitLabel,
                          archetypeId: ue.archetypeId,
                          detectedErrors: ue.errorCodes,
                          feedbackSummary: ue.feedback,
                        });
                        setJepOpen(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 transition hover:bg-amber-100"
                      title="Ajouter cette erreur à mon Journal d'Erreurs et de Progrès"
                    >
                      <BookMarked className="h-3.5 w-3.5" />
                      Consigner dans mon JEP
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-1 text-sm text-slate-700">{ue.feedback}</p>

              {ue.criteriaVerdicts.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {ue.criteriaVerdicts.map((cv) => (
                    <li
                      key={cv.criterionId}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      {cv.met ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      )}
                      <div>
                        <span className="font-medium text-slate-900">
                          <MathText inline content={cv.label} />
                        </span>
                        {cv.blocking && !cv.met && (
                          <span className="ml-1.5 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-rose-800">
                            Critère bloquant
                          </span>
                        )}
                        {cv.comment && (
                          <span className="ml-1 text-slate-500">
                            — <MathText inline content={cv.comment} />
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      {officialSolution && (
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <BookOpen className="h-4 w-4 text-indigo-600" />
            {showSolution
              ? 'Masquer le corrigé officiel Annales'
              : 'Voir le corrigé officiel Annales'}
          </button>
          {showSolution && (
            <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 text-sm text-slate-900">
              <div className="mb-1 text-xs font-bold uppercase tracking-wide text-emerald-800">
                Corrigé officiel Annales
              </div>
              <MathText content={officialSolution} />
            </div>
          )}
        </div>
      )}

      {nextArchetypeUnit && (
        <div className="rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-indigo-700">
                Archétype récurrent dans les annales
                {archetypeTotalCount && typeof currentArchetypePos === 'number'
                  ? ` · Sujet ${currentArchetypePos + 1} sur ${archetypeTotalCount}`
                  : ''}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-slate-900">
                Sujet suivant : {formatCenterName(nextArchetypeUnit.ex.center)} {nextArchetypeUnit.ex.year} — {nextArchetypeUnit.u.label}
              </div>
            </div>
            <Link
              href={`/eleve/entrainement/${encodeURIComponent(nextArchetypeUnit.u.id)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700"
            >
              Traiter ce sujet ({extractQuestionTag(nextArchetypeUnit.u.label)})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* JEP Modal */}
      <JepModal
        isOpen={jepOpen}
        onClose={() => setJepOpen(false)}
        initialData={{
          exerciseId: attempt.exerciseId,
          unitId: jepUnitData?.unitId,
          unitLabel: jepUnitData?.unitLabel,
          archetypeId: jepUnitData?.archetypeId,
          detectedErrors: jepUnitData?.detectedErrors,
          feedbackSummary: jepUnitData?.feedbackSummary,
        }}
      />
    </div>
  );
}

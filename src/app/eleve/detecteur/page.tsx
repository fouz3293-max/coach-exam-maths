'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, XCircle, Search, HelpCircle, Trophy, BookOpen } from 'lucide-react';
import { ERROR_DETECTIVE_CASES } from '@/lib/detective/cases';
import { MathText } from '@/components/math/MathText';

export default function ErrorDetectivePage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentCase = ERROR_DETECTIVE_CASES[currentIdx];
  const isCorrect = currentCase.options.find((o) => o.id === selectedOptId)?.isCorrect ?? false;

  const handleSelect = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptId(optId);
  };

  const handleValidate = () => {
    if (!selectedOptId || isAnswered) return;
    setIsAnswered(true);
    if (isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < ERROR_DETECTIVE_CASES.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOptId(null);
      setIsAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptId(null);
    setIsAnswered(false);
    setScore(0);
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      {/* Navigation & Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/eleve"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à mon tableau de bord
          </Link>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600 text-white shadow-xs">
              <Search className="h-4 w-4" />
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Mode Détecteur d’Erreurs
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Tu es le correcteur officiel du Bac ! Débusque le piège ou l’oubli fatal dans la copie de cet élève.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-purple-200 bg-purple-50/70 px-3.5 py-2 text-xs font-bold text-purple-900">
          <Trophy className="h-4 w-4 text-purple-600" />
          <span>Score : {score} / {ERROR_DETECTIVE_CASES.length}</span>
        </div>
      </div>

      {/* Case Container */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-800">
              Affaire #{currentIdx + 1} / {ERROR_DETECTIVE_CASES.length}
            </span>
            <span className="text-xs font-semibold text-slate-600">
              {currentCase.theme} · {currentCase.sourceContext}
            </span>
          </div>
          <span className="text-xs font-bold text-indigo-700">
            {currentCase.archetypeTitle}
          </span>
        </div>

        {/* The Question Prompt */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
            Énoncé du sujet
          </div>
          <div className="text-sm font-medium text-slate-900">
            <MathText content={currentCase.questionPrompt} />
          </div>
        </div>

        {/* The Student Copy (with simulated flaw) */}
        <div className="rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/40 p-5">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-900 mb-2">
            <span>Extrait de la copie d'élève (à examiner attentivement)</span>
            <span className="text-[11px] font-semibold text-amber-800/80">⚠️ Contient un piège classique</span>
          </div>
          <div className="font-serif text-sm leading-relaxed text-slate-900 bg-white/90 rounded-lg p-4 border border-amber-200 shadow-2xs">
            <MathText content={currentCase.studentCopyLatex} />
          </div>
        </div>

        {/* Options to find the bug */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Selon toi, quel est le problème rédhibitoire dans cette rédaction ?
          </div>

          <div className="space-y-2.5">
            {currentCase.options.map((opt) => {
              const isSelected = selectedOptId === opt.id;
              let btnClass = 'border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/30 text-slate-800';

              if (isAnswered) {
                if (opt.isCorrect) {
                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-300';
                } else if (isSelected && !opt.isCorrect) {
                  btnClass = 'border-rose-400 bg-rose-50 text-rose-950 ring-2 ring-rose-300';
                } else {
                  btnClass = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                }
              } else if (isSelected) {
                btnClass = 'border-purple-600 bg-purple-50/80 text-purple-950 ring-2 ring-purple-300';
              }

              return (
                <div key={opt.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => handleSelect(opt.id)}
                    disabled={isAnswered}
                    className={`w-full text-left rounded-xl border p-4 text-xs font-medium transition ${btnClass}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">
                        {isAnswered && opt.isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : isAnswered && isSelected && !opt.isCorrect ? (
                          <XCircle className="h-4 w-4 text-rose-600" />
                        ) : (
                          <div className={`h-4 w-4 rounded-full border-2 ${isSelected ? 'border-purple-600 bg-purple-600' : 'border-slate-300'}`} />
                        )}
                      </div>
                      <div className="flex-1 leading-normal font-semibold">
                        <MathText inline content={opt.text} />
                      </div>
                    </div>
                  </button>

                  {/* Feedback on this option */}
                  {isAnswered && (isSelected || opt.isCorrect) && (
                    <p className={`pl-7 text-[11px] font-medium ${opt.isCorrect ? 'text-emerald-800' : 'text-rose-700'}`}>
                      {opt.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Validation Button / Model solution */}
        {!isAnswered ? (
          <div className="pt-2">
            <button
              type="button"
              disabled={!selectedOptId}
              onClick={handleValidate}
              className="w-full rounded-xl bg-purple-600 py-3 text-xs font-bold text-white shadow-xs transition hover:bg-purple-700 disabled:opacity-50"
            >
              Valider mon diagnostic de correcteur
            </button>
          </div>
        ) : (
          <div className="space-y-4 pt-3 border-t border-slate-100">
            <div className={`rounded-xl p-4 text-xs ${isCorrect ? 'border border-emerald-200 bg-emerald-50 text-emerald-950' : 'border border-rose-200 bg-rose-50 text-rose-950'}`}>
              <div className="font-bold text-sm mb-1">
                {isCorrect ? '🎯 Bravo, piège débusqué !' : '❌ Aïe, le piège a fonctionné !'}
              </div>
              <p>{currentCase.hiddenErrorDescription}</p>
            </div>

            {/* Model Solution Box */}
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs text-slate-900">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-indigo-900 mb-2">
                <BookOpen className="h-4 w-4 text-indigo-600" />
                <span>La rédaction modèle 100 % conforme aux attendus du Bac</span>
              </div>
              <div className="text-sm font-sans leading-relaxed bg-white rounded-lg p-3 border border-indigo-100">
                <MathText content={currentCase.correctionModelLatex} />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {currentIdx + 1 < ERROR_DETECTIVE_CASES.length ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 shadow-xs"
                >
                  Affaire suivante →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="rounded-xl bg-purple-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-purple-700 shadow-xs"
                >
                  Recommencer le défi (Score : {score} / {ERROR_DETECTIVE_CASES.length})
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

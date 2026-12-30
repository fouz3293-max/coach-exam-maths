'use client';

import React, { useState } from 'react';
import { Calculator, CheckCircle2, XCircle, ArrowRight, Table } from 'lucide-react';
import { compileFunction, numericalDerivative, checkEquivalence, evaluateSafe } from '@/lib/math/evaluator';
import { MathText } from './MathText';

function formatNumberFr(val: number): string {
  if (Number.isInteger(val)) return String(val);
  const rounded = parseFloat(val.toFixed(4));
  return String(rounded).replace('.', ',');
}

export function SymbolicMathCalculator() {
  const [toolMode, setToolMode] = useState<'derivative_check' | 'sequence_table'>('derivative_check');

  // Derivative check state
  const [funcExpr, setFuncExpr] = useState('x * exp(-x)');
  const [candidateDerivative, setCandidateDerivative] = useState('(1 - x) * exp(-x)');
  const [checkResult, setCheckResult] = useState<{ isMatch: boolean; details: string } | null>(null);

  // Sequence table state
  const [seqMode, setSeqMode] = useState<'recursive' | 'explicit'>('recursive');
  const [seqExpr, setSeqExpr] = useState('0.8 * x + 1.2');
  const [seqU0, setSeqU0] = useState(2);
  const [terms, setTerms] = useState<Array<{ n: number; val: number }>>([]);

  const handleCheckDerivative = () => {
    try {
      // Test numerical derivative vs candidate over test points
      const testPoints = [0.2, 0.5, 1, 1.5, 2, 3];
      const candidateFn = compileFunction(candidateDerivative, 'x');

      let allMatch = true;
      let evaluatedCount = 0;

      for (const x of testPoints) {
        const numDeriv = numericalDerivative(funcExpr, x);
        const candVal = candidateFn(x);

        if (Number.isFinite(numDeriv) && Number.isFinite(candVal)) {
          evaluatedCount++;
          if (Math.abs(numDeriv - candVal) > 1e-3) {
            allMatch = false;
            break;
          }
        }
      }

      if (evaluatedCount >= 2 && allMatch) {
        setCheckResult({
          isMatch: true,
          details: 'Parfait ! Ton expression est mathématiquement équivalente à la dérivée exacte de f(x).',
        });
      } else {
        setCheckResult({
          isMatch: false,
          details: 'Attention : ton expression ne correspond pas à la dérivée de f(x). Vérifie tes règles (u·v, u/v, eᵘ ou uⁿ).',
        });
      }
    } catch (err) {
      setCheckResult({
        isMatch: false,
        details: err instanceof Error ? err.message : 'Erreur dans la saisie des formules.',
      });
    }
  };

  const handleComputeSequence = () => {
    try {
      const generated: Array<{ n: number; val: number }> = [];
      if (seqMode === 'recursive') {
        const fn = compileFunction(seqExpr, 'x');
        let current = seqU0;
        generated.push({ n: 0, val: current });
        for (let n = 1; n <= 8; n++) {
          current = fn(current);
          if (!Number.isFinite(current)) break;
          generated.push({ n, val: current });
        }
      } else {
        const fn = compileFunction(seqExpr, 'n');
        for (let n = 0; n <= 8; n++) {
          const val = fn(n);
          if (Number.isFinite(val)) {
            generated.push({ n, val });
          }
        }
      }
      setTerms(generated);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-white">
            <Calculator className="h-3.5 w-3.5" />
          </span>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Calculateur Formel & Vérificateur de Dérivée
          </h3>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setToolMode('derivative_check')}
            className={`rounded-md px-2.5 py-1 transition ${
              toolMode === 'derivative_check'
                ? 'bg-white text-emerald-700 shadow-2xs'
                : 'text-slate-600'
            }`}
          >
            Vérifier ma dérivée f'(x)
          </button>
          <button
            type="button"
            onClick={() => setToolMode('sequence_table')}
            className={`rounded-md px-2.5 py-1 transition ${
              toolMode === 'sequence_table'
                ? 'bg-white text-emerald-700 shadow-2xs'
                : 'text-slate-600'
            }`}
          >
            Table de valeurs de la suite
          </button>
        </div>
      </div>

      {toolMode === 'derivative_check' ? (
        <div className="space-y-3">
          <p className="text-xs text-slate-600">
            <MathText inline content="Saisis ta fonction $f(x)$ et ta dérivée candidate pour vérifier tes calculs avant de rédiger :" />
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-700">
                Fonction de l'énoncé f(x)
              </label>
              <input
                type="text"
                value={funcExpr}
                onChange={(e) => setFuncExpr(e.target.value)}
                placeholder="ex. x * exp(-x) ou (2x+1)/(x+2)"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700">
                Ta dérivée trouvée f'(x)
              </label>
              <input
                type="text"
                value={candidateDerivative}
                onChange={(e) => setCandidateDerivative(e.target.value)}
                placeholder="ex. (1 - x) * exp(-x)"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckDerivative}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition"
          >
            <CheckCircle2 className="h-4 w-4" />
            Vérifier la validité de ma dérivée
          </button>

          {checkResult && (
            <div
              className={`rounded-xl p-3.5 text-xs flex items-start gap-2.5 ${
                checkResult.isMatch
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border border-rose-300 bg-rose-50 text-rose-950'
              }`}
            >
              {checkResult.isMatch ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div>
                <strong className="block text-sm mb-0.5">
                  {checkResult.isMatch ? 'Calcul de dérivée exact !' : 'Erreur de calcul détectée'}
                </strong>
                <p>{checkResult.details}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <input
                type="radio"
                checked={seqMode === 'recursive'}
                onChange={() => setSeqMode('recursive')}
              />
              Récurrence uₙ₊₁ = f(uₙ)
            </label>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <input
                type="radio"
                checked={seqMode === 'explicit'}
                onChange={() => setSeqMode('explicit')}
              />
              Forme explicite uₙ = f(n)
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-slate-700">
                {seqMode === 'recursive' ? 'Formule f(x) où uₙ₊₁ = f(uₙ)' : 'Formule f(n) en fonction de n'}
              </label>
              <input
                type="text"
                value={seqExpr}
                onChange={(e) => setSeqExpr(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono"
              />
            </div>

            {seqMode === 'recursive' && (
              <div>
                <label className="block text-[11px] font-bold text-slate-700">
                  Valeur de u₀
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={seqU0}
                  onChange={(e) => setSeqU0(parseFloat(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono"
                />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleComputeSequence}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-700 transition"
          >
            <Table className="h-4 w-4" />
            Générer la table des valeurs de u₀ à u₈
          </button>

          {terms.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-2 pt-2">
              {terms.map((t) => (
                <div key={t.n} className="rounded-lg border border-slate-200 bg-slate-50 p-2 text-center text-xs">
                  <div className="text-[10px] text-slate-500 font-bold uppercase mb-0.5">
                    <MathText inline content={`$u_{${t.n}}$`} />
                  </div>
                  <div className="font-bold text-slate-900">
                    {formatNumberFr(t.val)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Calculator,
  CheckSquare,
  Eye,
  Compass,
  Clock,
  Sparkles,
  Save,
  CheckCircle,
} from 'lucide-react';
import { JEP_CATEGORIES, type JepCategory } from '@/domain/types';

interface JepModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly initialData?: {
    readonly exerciseId?: string;
    readonly unitId?: string;
    readonly unitLabel?: string;
    readonly archetypeId?: string;
    readonly detectedErrors?: readonly string[];
    readonly feedbackSummary?: string;
  };
  readonly onSaved?: () => void;
}

export function JepModal({
  isOpen,
  onClose,
  initialData,
  onSaved,
}: JepModalProps) {
  // Suggest a category based on detected errors or default to 'redaction_theoreme' / 'cours_non_su'
  const defaultCategory: JepCategory = initialData?.detectedErrors?.some((e) =>
    e.includes('calc') || e.includes('signe'),
  )
    ? 'erreur_calcul'
    : initialData?.detectedErrors?.some((e) => e.includes('hyp') || e.includes('redact'))
      ? 'redaction_theoreme'
      : 'cours_non_su';

  const [category, setCategory] = useState<JepCategory>(defaultCategory);
  const [errorDescription, setErrorDescription] = useState(
    initialData?.feedbackSummary
      ? `Sur ${initialData.unitLabel || 'la question'} : ${initialData.feedbackSummary.slice(0, 150)}`
      : '',
  );
  const [actionPlan, setActionPlan] = useState(
    JEP_CATEGORIES[defaultCategory].defaultAction,
  );
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCategorySelect = (cat: JepCategory) => {
    setCategory(cat);
    // If user hasn't heavily customized the action plan, update with the category default
    setActionPlan(JEP_CATEGORIES[cat].defaultAction);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!errorDescription.trim() || !actionPlan.trim()) {
      setError('Veuillez remplir la description de votre erreur et la méthode pour progresser.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/student/jep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          errorDescription: errorDescription.trim(),
          actionPlan: actionPlan.trim(),
          exerciseId: initialData?.exerciseId,
          unitId: initialData?.unitId,
          unitLabel: initialData?.unitLabel,
          archetypeId: initialData?.archetypeId,
          date: new Date().toISOString().slice(0, 10),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Erreur lors de l’enregistrement');
      }

      setSuccess(true);
      setTimeout(() => {
        onSaved?.();
        onClose();
      }, 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de connexion');
    } finally {
      setSaving(false);
    }
  };

  const getCategoryIcon = (cat: JepCategory) => {
    switch (cat) {
      case 'cours_non_su':
        return <BookOpen className="h-4 w-4" />;
      case 'erreur_calcul':
        return <Calculator className="h-4 w-4" />;
      case 'redaction_theoreme':
        return <CheckSquare className="h-4 w-4" />;
      case 'lecture_enonce':
        return <Eye className="h-4 w-4" />;
      case 'methode_inadaptee':
        return <Compass className="h-4 w-4" />;
      case 'gestion_temps':
        return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-2xs">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Journal d’Erreurs et de Progrès (JEP)
            </h2>
            <p className="text-xs text-slate-500">
              Transformer chaque erreur en réflexe pour le jour du Bac
            </p>
          </div>
        </div>

        {initialData?.unitLabel && (
          <div className="mt-3 rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
            Exercice concerné : <span className="font-semibold text-slate-900">{initialData.unitLabel}</span>
          </div>
        )}

        {success ? (
          <div className="my-8 flex flex-col items-center justify-center text-center">
            <CheckCircle className="h-12 w-12 text-emerald-500" />
            <p className="mt-3 text-base font-bold text-slate-900">
              Erreur consignée dans ton JEP !
            </p>
            <p className="text-xs text-slate-500">
              Elle est désormais enregistrée dans ton carnet d’entraînement.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Category selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Type d’erreur constatée
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(Object.keys(JEP_CATEGORIES) as JepCategory[]).map((cat) => {
                  const item = JEP_CATEGORIES[cat];
                  const selected = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategorySelect(cat)}
                      className={`flex flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left transition ${
                        selected
                          ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-semibold text-xs">
                        <span className={selected ? 'text-indigo-600' : 'text-slate-500'}>
                          {getCategoryIcon(cat)}
                        </span>
                        <span className="line-clamp-1">{item.label.split('/')[0]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Error Description (Col 2) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Je décris mon erreur avec précision
              </label>
              <textarea
                value={errorDescription}
                onChange={(e) => setErrorDescription(e.target.value)}
                rows={2}
                placeholder="Exemple : J’ai appliqué le TVI sans préciser que la fonction f était strictement monotone sur l’intervalle..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Action plan (Col 3) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                3. Comment je fais pour m’améliorer la prochaine fois ?
              </label>
              <textarea
                value={actionPlan}
                onChange={(e) => setActionPlan(e.target.value)}
                rows={2}
                placeholder="Exemple : Dès que je vois 'démontrer une unique solution', j’écris d’abord ma checklist en 3 points (continuité, stricte monotonie, encadrement de la valeur)..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-700">
                {error}
              </div>
            )}

            {/* Action buttons */}
            <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                {saving ? 'Enregistrement...' : 'Enregistrer dans mon JEP'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckSquare,
  Eye,
  Compass,
  Clock,
  Plus,
  CheckCircle2,
  Trash2,
  Sparkles,
  Printer,
} from 'lucide-react';
import { JEP_CATEGORIES, type JepCategory, type JepEntry } from '@/domain/types';
import { JepModal } from './JepModal';

interface JepTableProps {
  readonly entries: JepEntry[];
  readonly onEntryUpdated?: () => void;
}

export function JepTable({ entries, onEntryUpdated }: JepTableProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const getCategoryBadge = (cat: JepCategory) => {
    const config = JEP_CATEGORIES[cat] || JEP_CATEGORIES.cours_non_su;
    const icons = {
      cours_non_su: <BookOpen className="h-3.5 w-3.5" />,
      erreur_calcul: <Calculator className="h-3.5 w-3.5" />,
      redaction_theoreme: <CheckSquare className="h-3.5 w-3.5" />,
      lecture_enonce: <Eye className="h-3.5 w-3.5" />,
      methode_inadaptee: <Compass className="h-3.5 w-3.5" />,
      gestion_temps: <Clock className="h-3.5 w-3.5" />,
    };

    return (
      <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-800">
        {icons[cat]}
        <span>{config.label.split('/')[0]}</span>
      </span>
    );
  };

  const handleToggleResolved = async (entry: JepEntry) => {
    setTogglingId(entry.id);
    try {
      await fetch(`/api/student/jep/${entry.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolved: !entry.resolved }),
      });
      onEntryUpdated?.();
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (entryId: string) => {
    if (!confirm('Supprimer cette entrée du JEP ?')) return;
    try {
      await fetch(`/api/student/jep/${entryId}`, { method: 'DELETE' });
      onEntryUpdated?.();
    } catch {
      // Ignore
    }
  };

  const resolvedCount = entries.filter((e) => e.resolved).length;

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">
              Mon Journal d’Erreurs et de Progrès (JEP)
            </h2>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
              {entries.length} entrée(s)
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Trois colonnes d'auto-analyse : consigne chaque erreur pour transformer tes hésitations en réflexes Bac.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {entries.length > 0 && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
              title="Imprimer ou enregistrer en PDF ma fiche anti-erreurs pour le Bac"
            >
              <Printer className="h-4 w-4 text-slate-600" />
              <span>Fiche Anti-Erreurs Bac (PDF)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-amber-700"
          >
            <Plus className="h-4 w-4" />
            Ajouter une erreur analysée
          </button>
        </div>
      </div>

      {/* Progress banner */}
      {entries.length > 0 && (
        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          <span>
            Réflexes assimilés : <strong>{resolvedCount}</strong> sur <strong>{entries.length}</strong>
          </span>
          <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{
                width: `${entries.length > 0 ? (resolvedCount / entries.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* 3-Column Table */}
      {entries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 py-10 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-amber-500" />
          <h3 className="mt-2 text-sm font-bold text-slate-800">
            Ton Journal d’Erreurs est vierge
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
            Après chaque correction d’exercice, clique sur « Consigner dans mon JEP » pour noter ce qui a manqué (calcul, cours non su, hypothèse de théorème oubliée).
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Plus className="h-3.5 w-3.5" />
            Créer ma 1ère entrée
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th scope="col" className="w-36 px-4 py-3">
                  Date & Contexte
                </th>
                <th scope="col" className="px-4 py-3">
                  Je décris mon erreur
                </th>
                <th scope="col" className="px-4 py-3">
                  Comment je fais pour m’améliorer
                </th>
                <th scope="col" className="w-24 px-4 py-3 text-right">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entries.map((entry) => (
                <tr
                  key={entry.id}
                  className={`transition hover:bg-slate-50/70 ${
                    entry.resolved ? 'bg-emerald-50/30 opacity-75' : ''
                  }`}
                >
                  {/* Col 1: Date & Type */}
                  <td className="px-4 py-3 align-top">
                    <div className="font-semibold text-slate-900">
                      {new Date(entry.date).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </div>
                    <div className="mt-1.5">{getCategoryBadge(entry.category)}</div>
                    {entry.unitLabel && (
                      <div className="mt-1 line-clamp-1 text-[10px] text-slate-500" title={entry.unitLabel}>
                        {entry.unitLabel}
                      </div>
                    )}
                  </td>

                  {/* Col 2: Je décris mon erreur */}
                  <td className="px-4 py-3 align-top">
                    <div className="font-medium text-slate-900">
                      {entry.errorDescription}
                    </div>
                  </td>

                  {/* Col 3: Comment je fais pour m'améliorer */}
                  <td className="px-4 py-3 align-top">
                    <div className="rounded-lg bg-indigo-50/50 p-2.5 font-medium text-indigo-950">
                      {entry.actionPlan}
                    </div>
                  </td>

                  {/* Col 4: Action / Statut */}
                  <td className="px-4 py-3 align-top text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        disabled={togglingId === entry.id}
                        onClick={() => void handleToggleResolved(entry)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          entry.resolved
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                        title={entry.resolved ? 'Marquer comme à revoir' : 'Marquer comme réflexe acquis'}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {entry.resolved ? 'Acquis' : 'À ancrer'}
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleDelete(entry.id)}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        title="Supprimer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      <JepModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSaved={onEntryUpdated}
      />
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save } from 'lucide-react';
import { getThemeLevel, THEME_LABELS, type Archetype, type ExamLevel } from '@/domain/types';
import { MathText } from '@/components/math/MathText';

export default function TeacherRubricsPage() {
  const router = useRouter();
  const [archetypes, setArchetypes] = useState<Archetype[]>([]);
  const [levelFilter, setLevelFilter] = useState<ExamLevel | 'all'>('all');
  const [selectedId, setSelectedId] = useState<string>('');
  const [draft, setDraft] = useState<Archetype | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/teacher/rubrics')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          router.push('/prof/connexion');
          return;
        }
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Impossible de charger les grilles.');
        setArchetypes(json.archetypes as Archetype[]);
        if (json.archetypes[0]) {
          setSelectedId(json.archetypes[0].id);
          setDraft(json.archetypes[0]);
        }
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      });
  }, [router]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const found = archetypes.find((a) => a.id === id) ?? null;
    setDraft(found ? JSON.parse(JSON.stringify(found)) : null);
    setMessage(null);
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch('/api/teacher/rubrics', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Échec de mise à jour de la grille.');
      setArchetypes((prev) =>
        prev.map((a) => (a.id === json.archetype.id ? json.archetype : a)),
      );
      setMessage('Grille d’évaluation mise à jour pour les prochaines corrections IA.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Éditeur des {archetypes.length} grilles méthodologiques (Bac & Brevet)
          </h1>
          <p className="text-sm text-slate-600">
            Ajuste les critères, leur poids, leur caractère bloquant et les rappels d’erreurs sans toucher au code.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-semibold">
          {([
            ['all', 'Toutes'],
            ['brevet', '3ème Brevet'],
            ['premiere_gen', '1ère Générale'],
            ['premiere_techno', '1ère Techno'],
            ['bac', 'Terminale Spé'],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setLevelFilter(val)}
              className={`rounded-md px-3 py-1.5 transition ${
                levelFilter === val
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-800">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
          {message}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="max-h-[75vh] space-y-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs">
          {archetypes
            .filter((a) => levelFilter === 'all' || getThemeLevel(a.theme) === levelFilter)
            .map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => handleSelect(a.id)}
              className={`block w-full rounded-lg px-3 py-2 text-left text-xs transition ${
                a.id === selectedId
                  ? 'bg-indigo-600 font-semibold text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div className="opacity-75">{THEME_LABELS[a.theme]}</div>
              <div>
                <MathText inline content={a.title} />
              </div>
            </button>
          ))}
        </div>

        {draft && (
          <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs lg:col-span-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                <MathText inline content={draft.title} />
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                <MathText inline content={draft.description} />
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-800">
                Critères méthodologiques attendus au Bac
              </h3>
              {draft.criteria.map((c, idx) => (
                <div
                  key={c.id}
                  className="grid gap-2 rounded-xl border border-slate-200 p-3 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    value={c.label}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        criteria: draft.criteria.map((item, j) =>
                          j === idx ? { ...item, label: e.target.value } : item,
                        ),
                      })
                    }
                    className="rounded border border-slate-300 px-2.5 py-1.5 text-xs sm:col-span-7"
                  />
                  <input
                    type="number"
                    min={5}
                    max={100}
                    value={c.weight}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        criteria: draft.criteria.map((item, j) =>
                          j === idx
                            ? { ...item, weight: Number(e.target.value) || 10 }
                            : item,
                        ),
                      })
                    }
                    className="rounded border border-slate-300 px-2 py-1.5 text-xs sm:col-span-2"
                    title="Poids %"
                  />
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 sm:col-span-3">
                    <input
                      type="checkbox"
                      checked={c.blocking}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          criteria: draft.criteria.map((item, j) =>
                            j === idx
                              ? { ...item, blocking: e.target.checked }
                              : item,
                          ),
                        })
                      }
                    />
                    Bloquant
                  </label>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800">
                Codes d’erreurs normalisés & rappels élève
              </h3>
              {draft.errorCodes.map((err, idx) => (
                <div
                  key={err.code}
                  className="space-y-1.5 rounded-xl border border-slate-200 p-3 text-xs"
                >
                  <div className="font-mono font-bold text-indigo-700">{err.code}</div>
                  <input
                    type="text"
                    value={err.label}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        errorCodes: draft.errorCodes.map((ec, j) =>
                          j === idx ? { ...ec, label: e.target.value } : ec,
                        ),
                      })
                    }
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                  />
                  <input
                    type="text"
                    value={err.reminder}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        errorCodes: draft.errorCodes.map((ec, j) =>
                          j === idx ? { ...ec, reminder: e.target.value } : ec,
                        ),
                      })
                    }
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 text-slate-600"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Enregistrement...' : 'Enregistrer la grille'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

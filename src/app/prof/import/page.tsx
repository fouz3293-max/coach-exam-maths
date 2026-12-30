'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { THEME_LABELS, type Archetype, type ThemeId } from '@/domain/types';
import { MathText } from '@/components/math/MathText';
import { SAMPLE_ANNALES_TEX } from '@/lib/generic/sample-tex';

interface ParsedSection {
  index: number;
  title: string;
  pointsHint?: number;
  cleanSubject: string;
  cleanSolution: string;
  figurePlaceholders: string[];
}

interface DraftUnit {
  label: string;
  prompt: string;
  admittedPrerequisites: string;
  primaryArchetypeId: string;
  maxPoints: number;
  hints: string[];
  officialSolution: string;
}

export default function TeacherApmepImportPage() {
  const router = useRouter();
  const [archetypes, setArchetypes] = useState<Archetype[]>([]);
  const [subjectTex, setSubjectTex] = useState('');
  const [solutionTex, setSolutionTex] = useState('');
  const [year, setYear] = useState(2025);
  const [center, setCenter] = useState('Métropole');
  const [day, setDay] = useState('Jour 1');
  const [genericUrl, setApmepUrl] = useState(
    'https://www.generic.fr/Annales-Terminale-Generale',
  );

  const [parsedExercises, setParsedExercises] = useState<ParsedSection[]>([]);
  const [selectedSection, setSelectedSection] = useState<ParsedSection | null>(null);

  const [draftTitle, setDraftTitle] = useState('');
  const [draftTheme, setDraftTheme] = useState<ThemeId>('suites');
  const [draftContext, setDraftContext] = useState('');
  const [draftUnits, setDraftUnits] = useState<DraftUnit[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [publishedMsg, setPublishedMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/teacher/rubrics').then(async (res) => {
      if (res.status === 401 || res.status === 403) {
        router.push('/prof/connexion');
        return;
      }
      const json = (await res.json()) as { archetypes: Archetype[] };
      setArchetypes(json.archetypes);
    });
  }, [router]);

  const readFileInto = async (file: File | undefined, setter: (s: string) => void) => {
    if (!file) return;
    const text = await file.text();
    setter(text);
  };

  const handleParse = async () => {
    setLoading(true);
    setError(null);
    setPublishedMsg(null);
    try {
      const res = await fetch('/api/teacher/import-tex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'parse', subjectTex, solutionTex }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Échec du parsing .tex');
      setParsedExercises(json.exercises);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de lecture .tex');
    } finally {
      setLoading(false);
    }
  };

  const handleSegment = async (sec: ParsedSection) => {
    setSelectedSection(sec);
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/teacher/import-tex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'segment',
          cleanSubject: sec.cleanSubject,
          cleanSolution: sec.cleanSolution,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Échec du découpage assisté.');
      setDraftTitle(`${center} ${year} (${day}) — ${sec.title}`);
      setDraftTheme(json.proposal.theme ?? 'suites');
      setDraftContext(json.proposal.context ?? sec.cleanSubject.slice(0, 260));
      setDraftUnits(json.proposal.units ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de découpage.');
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!selectedSection || draftUnits.length === 0) return;
    setLoading(true);
    setError(null);
    try {
      const totalPoints = Number(
        draftUnits.reduce((s, u) => s + u.maxPoints, 0).toFixed(2),
      );
      const res = await fetch('/api/teacher/import-tex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'publish',
          exercise: {
            title: draftTitle,
            year,
            center,
            day,
            exerciseNumber: selectedSection.index,
            theme: draftTheme,
            totalPoints,
            recommendedMinutes: 45,
            genericSourceLabel: `Source : Annales — Annales Terminale Générale (${center} ${year}, ${day})`,
            genericUrl,
            context: draftContext,
            units: draftUnits,
          },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Publication refusée.');
      setPublishedMsg(
        `Exercice « ${json.exercise.title} » publié dans la banque Annales !`,
      );
      setSelectedSection(null);
      setDraftUnits([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de publication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Studio d’import Annales (`.tex`)
        </h1>
        <p className="text-sm text-slate-600">
          Dépose un sujet complet + corrigé `.tex` téléchargés depuis{' '}
          <a
            href="https://www.generic.fr/Annales-Terminale-Generale"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 underline"
          >
            generic.fr/Annales-Terminale-Generale
          </a>
          . Le préprocesseur nettoie les macros Annales et prépare le classement par archétypes.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}
      {publishedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          <CheckCircle2 className="h-4 w-4" />
          {publishedMsg}
        </div>
      )}

      {/* Step 1: Upload / paste Annales .tex files */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">
            1. Fichiers `.tex` Annales & métadonnées
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
            Compatible formats Pstricks / TikZ / LaTeX
          </span>
        </div>

        {/* GitHub / Open-source Annales repository presets */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-slate-800">
                Bibliothèque de sujets d’annales GitHub (`.tex`)
              </p>
              <p className="text-[11px] text-slate-500">
                Charge en 1 clic un sujet et son corrigé officiel issu des dépôts LaTeX
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {SAMPLE_ANNALES_TEX.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setSubjectTex(sample.subjectTex);
                  setSolutionTex(sample.solutionTex);
                  setYear(sample.year);
                  setCenter(sample.center);
                  setDay(sample.day);
                }}
                className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-medium text-indigo-700 shadow-2xs hover:bg-indigo-50 transition-colors"
                title={sample.title}
              >
                + {sample.center} {sample.year}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-4">
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value) || 2025)}
            placeholder="Année"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={center}
            onChange={(e) => setCenter(e.target.value)}
            placeholder="Centre (ex. Métropole)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            placeholder="Jour (ex. Jour 1)"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="url"
            value={genericUrl}
            onChange={(e) => setApmepUrl(e.target.value)}
            placeholder="Lien source Annales"
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Sujet `.tex` Annales</span>
              <label className="cursor-pointer text-indigo-600 underline">
                Charger fichier .tex
                <input
                  type="file"
                  accept=".tex,.txt"
                  onChange={(e) => void readFileInto(e.target.files?.[0], setSubjectTex)}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={6}
              value={subjectTex}
              onChange={(e) => setSubjectTex(e.target.value)}
              placeholder="Colle ou charge le contenu du sujet .tex Annales..."
              className="w-full rounded-lg border border-slate-300 p-2.5 font-mono text-xs"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Corrigé `.tex` Annales (recommandé)</span>
              <label className="cursor-pointer text-indigo-600 underline">
                Charger fichier .tex
                <input
                  type="file"
                  accept=".tex,.txt"
                  onChange={(e) => void readFileInto(e.target.files?.[0], setSolutionTex)}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={6}
              value={solutionTex}
              onChange={(e) => setSolutionTex(e.target.value)}
              placeholder="Colle ou charge le contenu du corrigé .tex Annales..."
              className="w-full rounded-lg border border-slate-300 p-2.5 font-mono text-xs"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={loading || !subjectTex.trim()}
          onClick={() => void handleParse()}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          <FileUp className="h-4 w-4" />
          Découper le sujet Annales par exercice
        </button>
      </section>

      {/* Step 2: Select exercise from exam */}
      {parsedExercises.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h2 className="text-base font-bold text-slate-900">
            2. Exercices détectés ({parsedExercises.length}) — choisir lequel préparer
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {parsedExercises.map((sec) => (
              <div
                key={sec.index}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-700">
                    <span>{sec.title}</span>
                    {sec.pointsHint && <span>{sec.pointsHint} pts</span>}
                  </div>
                  <p className="mt-1 line-clamp-3 text-xs text-slate-600">
                    {sec.cleanSubject}
                  </p>
                  {sec.figurePlaceholders.length > 0 && (
                    <div className="mt-2 text-[11px] text-amber-700">
                      {sec.figurePlaceholders.length} figure(s) TikZ/PSTricks détectée(s)
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => void handleSegment(sec)}
                  className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Découper en questions & pré-étiqueter
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Step 3: Review & Publish */}
      {selectedSection && draftUnits.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">
            3. Relecture KaTeX & Publication dans la banque
          </h2>

          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
            />
            <select
              value={draftTheme}
              onChange={(e) => setDraftTheme(e.target.value as ThemeId)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {(['suites', 'analyse', 'probabilites', 'espace'] as const).map((t) => (
                <option key={t} value={t}>
                  {THEME_LABELS[t]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Contexte général
            </label>
            <textarea
              rows={3}
              value={draftContext}
              onChange={(e) => setDraftContext(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 p-2.5 text-xs"
            />
          </div>

          <div className="space-y-3">
            {draftUnits.map((u, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs"
              >
                <div className="grid gap-2 sm:grid-cols-12">
                  <input
                    type="text"
                    value={u.label}
                    onChange={(e) =>
                      setDraftUnits((prev) =>
                        prev.map((item, j) =>
                          j === idx ? { ...item, label: e.target.value } : item,
                        ),
                      )
                    }
                    className="rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold sm:col-span-4"
                  />
                  <select
                    value={u.primaryArchetypeId}
                    onChange={(e) =>
                      setDraftUnits((prev) =>
                        prev.map((item, j) =>
                          j === idx
                            ? { ...item, primaryArchetypeId: e.target.value }
                            : item,
                        ),
                      )
                    }
                    className="rounded border border-slate-300 bg-white px-2.5 py-1.5 sm:col-span-6"
                  >
                    {archetypes.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    step="0.5"
                    min={0.5}
                    value={u.maxPoints}
                    onChange={(e) =>
                      setDraftUnits((prev) =>
                        prev.map((item, j) =>
                          j === idx
                            ? { ...item, maxPoints: Number(e.target.value) || 1 }
                            : item,
                        ),
                      )
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1.5 sm:col-span-2"
                  />
                </div>

                <textarea
                  rows={2}
                  value={u.prompt}
                  onChange={(e) =>
                    setDraftUnits((prev) =>
                      prev.map((item, j) =>
                        j === idx ? { ...item, prompt: e.target.value } : item,
                      ),
                    )
                  }
                  className="w-full rounded border border-slate-300 bg-white p-2"
                />

                <div className="rounded border border-indigo-100 bg-white p-2.5">
                  <div className="mb-1 text-[10px] font-bold uppercase text-indigo-600">
                    Aperçu KaTeX
                  </div>
                  <MathText content={u.prompt} />
                </div>

                <input
                  type="text"
                  value={u.admittedPrerequisites}
                  onChange={(e) =>
                    setDraftUnits((prev) =>
                      prev.map((item, j) =>
                        j === idx
                          ? { ...item, admittedPrerequisites: e.target.value }
                          : item,
                      ),
                    )
                  }
                  placeholder="Résultats admis des questions précédentes..."
                  className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void handlePublish()}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            Publier dans la banque Annales
          </button>
        </section>
      )}
    </main>
  );
}

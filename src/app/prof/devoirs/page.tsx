'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  ALL_THEMES,
  getClassroomLevel,
  getThemeLevel,
  THEME_LABELS,
  type Archetype,
  type Assignment,
  type Classroom,
  type ExamLevel,
  type Exercise,
  type ExerciseMode,
  type Student,
  type ThemeId,
} from '@/domain/types';
import { MathText } from '@/components/math/MathText';

const LEVEL_OPTIONS: ReadonlyArray<{ id: ExamLevel | 'all'; label: string }> = [
  { id: 'bac', label: 'Terminale Spé' },
  { id: 'premiere_gen', label: '1ère Générale' },
  { id: 'premiere_techno', label: '1ère Techno' },
  { id: 'brevet', label: '3ème Brevet' },
  { id: 'all', label: 'Tous les niveaux' },
];

interface AssignmentProgress {
  studentId: string;
  displayName: string;
  status: 'completed' | 'in_progress' | 'not_started';
  scorePercent: number | null;
  isLate: boolean;
}

export default function TeacherAssignmentsPage() {
  const router = useRouter();
  const [classes, setClasses] = useState<Classroom[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [archetypes, setArchetypes] = useState<Archetype[]>([]);
  const [assignments, setAssignments] = useState<
    Array<Assignment & { progress: AssignmentProgress[] }>
  >([]);

  const [title, setTitle] = useState('');
  const [targetType, setTargetType] = useState<'archetypes' | 'exercise'>('archetypes');
  const [exerciseId, setExerciseId] = useState('');
  const [mode, setMode] = useState<ExerciseMode>('step_by_step');
  const [selectedArchetypes, setSelectedArchetypes] = useState<string[]>([
    'suites_rec_type3',
  ]);
  const [assigneeMode, setAssigneeMode] = useState<'all' | 'specific'>('all');
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  );
  const [blockAfterDueDate, setBlockAfterDueDate] = useState(false);
  const [levelFilter, setLevelFilter] = useState<ExamLevel | 'all'>('bac');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadData = async (clsId?: string) => {
    setError(null);
    try {
      const query = clsId ? `?classId=${encodeURIComponent(clsId)}` : '';
      const [asgRes, exRes] = await Promise.all([
        fetch(`/api/teacher/assignments${query}`),
        fetch('/api/exercises'),
      ]);
      if (asgRes.status === 401 || asgRes.status === 403) {
        router.push('/prof/connexion');
        return;
      }
      const asgJson = await asgRes.json();
      const exJson = await exRes.json();
      if (!asgRes.ok) throw new Error(asgJson.error || 'Impossible de charger les devoirs.');
      if (!exRes.ok) throw new Error(exJson.error || 'Impossible de charger les exercices.');
      setClasses(asgJson.classes ?? []);
      if (asgJson.selectedClass?.id) {
        setSelectedClassId(asgJson.selectedClass.id);
        setLevelFilter(getClassroomLevel(asgJson.selectedClass));
      }
      setStudents(asgJson.students ?? []);
      setAssignments(asgJson.assignments ?? []);
      setExercises(exJson.exercises ?? []);
      setArchetypes(exJson.archetypes ?? []);
      if (!exerciseId && exJson.exercises?.[0]) {
        setExerciseId(exJson.exercises[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau.');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const toggleArch = (id: string) => {
    setSelectedArchetypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const toggleThemeArchetypes = (themeArchIds: string[]) => {
    const allSelected = themeArchIds.every((id) => selectedArchetypes.includes(id));
    if (allSelected) {
      setSelectedArchetypes((prev) => prev.filter((id) => !themeArchIds.includes(id)));
    } else {
      setSelectedArchetypes((prev) => Array.from(new Set([...prev, ...themeArchIds])));
    }
  };

  const normalizedSearch = catalogSearch.trim().toLowerCase();

  const groupedArchetypes = useMemo(() => {
    const groups: Array<{
      theme: ThemeId;
      label: string;
      items: Archetype[];
    }> = [];

    for (const theme of ALL_THEMES) {
      if (levelFilter !== 'all' && getThemeLevel(theme) !== levelFilter) {
        continue;
      }
      const themeLabel = THEME_LABELS[theme] ?? theme;
      const items = archetypes.filter((a) => {
        if (a.theme !== theme) return false;
        if (!normalizedSearch) return true;
        return (
          a.shortTitle.toLowerCase().includes(normalizedSearch) ||
          a.title.toLowerCase().includes(normalizedSearch) ||
          themeLabel.toLowerCase().includes(normalizedSearch)
        );
      });
      if (items.length > 0) {
        groups.push({ theme, label: themeLabel, items });
      }
    }
    return groups;
  }, [archetypes, levelFilter, normalizedSearch]);

  const filteredExercises = useMemo(() => {
    return exercises.filter((ex) => {
      if (levelFilter !== 'all' && getThemeLevel(ex.theme) !== levelFilter) return false;
      if (!normalizedSearch) return true;
      return (
        ex.title.toLowerCase().includes(normalizedSearch) ||
        ex.center.toLowerCase().includes(normalizedSearch) ||
        String(ex.year).includes(normalizedSearch)
      );
    });
  }, [exercises, levelFilter, normalizedSearch]);

  useEffect(() => {
    if (
      filteredExercises.length > 0 &&
      !filteredExercises.some((ex) => ex.id === exerciseId)
    ) {
      setExerciseId(filteredExercises[0].id);
    }
  }, [filteredExercises, exerciseId]);

  const toggleStudent = (id: string) => {
    setSelectedStudentIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const selectAllStudents = () => {
    setSelectedStudentIds(students.map((s) => s.id));
  };

  const clearStudents = () => {
    setSelectedStudentIds([]);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || !title.trim()) return;
    const res = await fetch('/api/teacher/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        classId: selectedClassId,
        title,
        targetType,
        exerciseId: targetType === 'exercise' ? exerciseId : undefined,
        mode,
        archetypeIds: targetType === 'archetypes' ? selectedArchetypes : [],
        studentIds: assigneeMode === 'specific' ? selectedStudentIds : [],
        dueAt: new Date(`${dueDate}T23:59:00.000Z`).toISOString(),
        blockAfterDueDate,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Impossible de créer le devoir.');
      return;
    }
    setTitle('');
    setMessage(
      assigneeMode === 'specific'
        ? `Devoir différencié assigné à ${selectedStudentIds.length} élève(s) sélectionné(s) !`
        : 'Devoir assigné à toute la classe !',
    );
    await loadData(selectedClassId);
  };

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Devoirs & Missions ciblées
          </h1>
          <p className="text-sm text-slate-600">
            Assigner une série d’archétypes précis ou un exercice complet Annales (Pas à pas ou Bac blanc).
          </p>
        </div>

        {classes.length > 0 && (
          <select
            value={selectedClassId}
            onChange={(e) => {
              const nextId = e.target.value;
              setSelectedClassId(nextId);
              setMessage(null);
              void loadData(nextId);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
          >
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
        )}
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

      {/* Creation Form */}
      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
      >
        <h2 className="text-base font-bold text-slate-900">
          Créer un nouveau devoir {assigneeMode === 'all' ? `(toute la classe · ${students.length} élèves)` : `(différencié · ${selectedStudentIds.length} sélectionné(s))`}
        </h2>

        {/* Audience / Cible du devoir */}
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wide">
              Destinataires du devoir (Différenciation pédagogique)
            </span>
            <div className="inline-flex rounded-lg border border-indigo-200 bg-white p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAssigneeMode('all')}
                className={`rounded-md px-3 py-1 transition ${
                  assigneeMode === 'all'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Toute la classe ({students.length})
              </button>
              <button
                type="button"
                onClick={() => setAssigneeMode('specific')}
                className={`rounded-md px-3 py-1 transition ${
                  assigneeMode === 'specific'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Élèves ciblés ({selectedStudentIds.length})
              </button>
            </div>
          </div>

          {assigneeMode === 'specific' && (
            <div className="pt-2 border-t border-indigo-200/60">
              <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
                <span>Sélectionne les élèves concernés par cette remédiation ou ce parcours avancé :</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={selectAllStudents}
                    className="font-semibold text-indigo-600 hover:underline"
                  >
                    Tout cocher
                  </button>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={clearStudents}
                    className="font-semibold text-slate-500 hover:underline"
                  >
                    Effacer
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {students.map((stu) => {
                  const isChecked = selectedStudentIds.includes(stu.id);
                  return (
                    <button
                      key={stu.id}
                      type="button"
                      onClick={() => toggleStudent(stu.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        isChecked
                          ? 'border border-indigo-500 bg-indigo-600 text-white shadow-2xs'
                          : 'border border-slate-300 bg-white text-slate-700 hover:border-indigo-300'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full ${isChecked ? 'bg-white' : 'bg-slate-300'}`} />
                      {stu.displayName}
                    </button>
                  );
                })}
              </div>
              {selectedStudentIds.length === 0 && (
                <p className="mt-1.5 text-xs text-amber-700 font-medium">
                  ⚠️ Sélectionne au moins un élève pour créer ce devoir différencié.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600">
              Titre du devoir
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ex. DM n°4 — Récurrence Type 3 & Suite géométrique"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Date limite
            </label>
            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <label className="inline-flex items-center gap-1.5">
            <input
              type="radio"
              checked={targetType === 'archetypes'}
              onChange={() => setTargetType('archetypes')}
            />
            Par archétypes ciblés
          </label>
          <label className="inline-flex items-center gap-1.5">
            <input
              type="radio"
              checked={targetType === 'exercise'}
              onChange={() => setTargetType('exercise')}
            />
            Exercice complet Annales
          </label>

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as ExerciseMode)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5"
          >
            <option value="step_by_step">Mode Pas à pas</option>
            <option value="bac_blanc">Mode Bac blanc (copie entière)</option>
          </select>

          <label className="inline-flex items-center gap-1.5 text-slate-700">
            <input
              type="checkbox"
              checked={blockAfterDueDate}
              onChange={(e) => setBlockAfterDueDate(e.target.checked)}
            />
            Bloquer les envois après l’échéance (sinon badge « En retard »)
          </label>
        </div>

        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          {/* Level Tabs & Search */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {LEVEL_OPTIONS.map((opt) => {
                const active = levelFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLevelFilter(opt.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'bg-slate-900 text-white shadow-2xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder={
                  targetType === 'archetypes'
                    ? 'Filtrer un archétype ou thème…'
                    : 'Filtrer une annale (ex. Polynésie 2025)…'
                }
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-7 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
              />
              {catalogSearch && (
                <button
                  type="button"
                  onClick={() => setCatalogSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Effacer la recherche"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {targetType === 'exercise' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  {filteredExercises.length} exercice{filteredExercises.length > 1 ? 's' : ''} disponible{filteredExercises.length > 1 ? 's' : ''}
                </span>
              </div>
              {filteredExercises.length > 0 ? (
                <select
                  value={exerciseId}
                  onChange={(e) => setExerciseId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {filteredExercises.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.title} ({ex.totalPoints} pts)
                    </option>
                  ))}
                </select>
              ) : (
                <p className="rounded-lg border border-dashed border-slate-300 bg-white px-3 py-4 text-center text-xs text-slate-500">
                  Aucun exercice ne correspond à ce filtre.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {/* Selection summary */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-700">
                  {selectedArchetypes.length} archétype{selectedArchetypes.length > 1 ? 's' : ''} sélectionné{selectedArchetypes.length > 1 ? 's' : ''}
                </span>
                {selectedArchetypes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedArchetypes([])}
                    className="font-semibold text-slate-500 hover:text-rose-600 hover:underline"
                  >
                    Tout désélectionner
                  </button>
                )}
              </div>

              {groupedArchetypes.length === 0 ? (
                <p className="rounded-lg border border-dashed border-slate-300 bg-white px-3 py-4 text-center text-xs text-slate-500">
                  Aucun archétype ne correspond à cette recherche.
                </p>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {groupedArchetypes.map((group) => {
                    const groupIds = group.items.map((a) => a.id);
                    const selectedInGroup = groupIds.filter((id) =>
                      selectedArchetypes.includes(id),
                    ).length;
                    const allSelected = selectedInGroup === groupIds.length;

                    return (
                      <div
                        key={group.theme}
                        className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs"
                      >
                        <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                          <div className="flex items-center gap-2">
                            <h3 className="text-xs font-bold text-slate-900">
                              {group.label}
                            </h3>
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                              {selectedInGroup}/{group.items.length}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleThemeArchetypes(groupIds)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:underline"
                          >
                            {allSelected ? 'Tout retirer' : 'Tout cocher'}
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((arch) => {
                            const active = selectedArchetypes.includes(arch.id);
                            return (
                              <button
                                key={arch.id}
                                type="button"
                                onClick={() => toggleArch(arch.id)}
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                                  active
                                    ? 'bg-indigo-600 text-white shadow-2xs'
                                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/40'
                                }`}
                              >
                                {active && <Check className="h-3 w-3 shrink-0" />}
                                <MathText inline content={arch.shortTitle} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Assigner ce devoir
        </button>
      </form>

      {/* Active Assignments & Completion Tracking */}
      <section className="space-y-4">
        {assignments.map((asg) => (
          <div
            key={asg.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    <MathText inline content={asg.title} />
                  </h3>
                  {asg.studentIds && asg.studentIds.length > 0 ? (
                    <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
                      Différencié ({asg.studentIds.length} élève{asg.studentIds.length > 1 ? 's' : ''})
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      Classe entière
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const url = `${window.location.origin}/eleve/connexion`;
                      void navigator.clipboard?.writeText(
                        `${asg.title} — Connexion élève : ${url}`,
                      );
                    }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Copier lien Cahier de texte
                  </button>
                </div>
                <div className="text-xs text-slate-500">
                  Échéance : {new Date(asg.dueAt).toLocaleDateString('fr-FR')} ·{' '}
                  {asg.mode === 'bac_blanc' ? 'Bac blanc' : 'Pas à pas'} ·{' '}
                  {asg.blockAfterDueDate
                    ? 'Bloqué après échéance'
                    : 'Retards acceptés avec badge'}
                </div>
              </div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                {asg.progress.filter((p) => p.status === 'completed').length} /{' '}
                {asg.progress.length} terminé(s)
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {asg.progress.map((p) => (
                <div
                  key={p.studentId}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                    p.status === 'completed'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : p.status === 'in_progress'
                        ? 'border-amber-200 bg-amber-50 text-amber-900'
                        : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  <span className="font-semibold">{p.displayName}</span>
                  {p.scorePercent !== null && (
                    <span className="ml-1.5 font-bold">{p.scorePercent}%</span>
                  )}
                  {p.isLate && (
                    <span className="ml-1 rounded bg-amber-200 px-1 text-[10px] font-bold">
                      Retard
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

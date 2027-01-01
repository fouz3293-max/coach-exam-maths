'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Printer, Plus, RefreshCw, Trash2 } from 'lucide-react';
import type { Classroom, Student } from '@/domain/types';

type ClassWithStudents = Classroom & { students: Student[] };

export default function TeacherClassesPage() {
  const router = useRouter();
  const [classes, setClasses] = useState<ClassWithStudents[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [newClassName, setNewClassName] = useState('');
  const [bulkNames, setBulkNames] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadClasses = async () => {
    try {
      const res = await fetch('/api/teacher/classes');
      if (res.status === 401 || res.status === 403) {
        router.push('/prof/connexion');
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Impossible de charger les classes.');
      setClasses(json.classes as ClassWithStudents[]);
      if (!selectedId && json.classes[0]) {
        setSelectedId(json.classes[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadClasses();
  }, []);

  const selectedClass = classes.find((c) => c.id === selectedId) ?? classes[0];

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    setError(null);
    const res = await fetch('/api/teacher/classes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newClassName }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Impossible de créer la classe.');
      return;
    }
    setNewClassName('');
    setSelectedId(data.class.id);
    setMessage(`Classe « ${data.class.name} » créée (code : ${data.class.code}).`);
    await loadClasses();
  };

  const handleBulkAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) return;
    setError(null);
    const names = bulkNames
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (names.length === 0) return;
    const res = await fetch(
      `/api/teacher/classes/${encodeURIComponent(selectedClass.id)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'bulk_add_students', names }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Impossible d’ajouter les élèves.');
      return;
    }
    setBulkNames('');
    setMessage(`${names.length} élève(s) ajouté(s) avec codes PIN générés.`);
    await loadClasses();
  };

  const handleResetPin = async (studentId: string) => {
    if (!selectedClass) return;
    setError(null);
    const res = await fetch(
      `/api/teacher/classes/${encodeURIComponent(selectedClass.id)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset_pin', studentId }),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Échec de réinitialisation du PIN.');
      return;
    }
    setMessage('Nouveau code PIN généré.');
    await loadClasses();
  };

  const handlePurgeClass = async () => {
    if (!selectedClass) return;
    if (
      !window.confirm(
        `Supprimer définitivement la classe ${selectedClass.name} et toutes les copies de ses élèves (purge RGPD fin d'année) ?`,
      )
    ) {
      return;
    }
    setError(null);
    const res = await fetch(
      `/api/teacher/classes/${encodeURIComponent(selectedClass.id)}`,
      { method: 'DELETE' },
    );
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Échec de la purge de la classe.');
      return;
    }
    setSelectedId('');
    setMessage('Classe et données élèves purgées.');
    await loadClasses();
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        Chargement des classes…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Classes & Cartes PIN élèves (sans email)
          </h1>
          <p className="text-sm text-slate-600">
            Ajoute tes élèves en lot et imprime leurs cartes d’accès à découper.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <Printer className="h-4 w-4" />
          Imprimer les cartes PIN
        </button>
      </div>

      {error && (
        <div className="no-print rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-800">
          {error}
        </div>
      )}

      {message && (
        <div className="no-print rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900">
          {message}
        </div>
      )}

      {/* Class creator & selector */}
      <section className="no-print grid gap-4 md:grid-cols-2">
        <form
          onSubmit={handleCreateClass}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
        >
          <h2 className="text-sm font-bold text-slate-900">Créer une nouvelle classe</h2>
          <div className="mt-3 flex gap-2">
            <input
              type="text"
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              placeholder="ex. Terminale Spé G2"
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" />
              Créer
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {classes.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedId(c.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  selectedClass?.id === c.id
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {c.name} ({c.code}) · {c.students.length}
              </button>
            ))}
          </div>
        </form>

        <form
          onSubmit={handleBulkAdd}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
        >
          <h2 className="text-sm font-bold text-slate-900">
            Ajout en lot dans {selectedClass?.name ?? '…'}
          </h2>
          <textarea
            rows={3}
            value={bulkNames}
            onChange={(e) => setBulkNames(e.target.value)}
            placeholder={'Colle un élève par ligne :\nCamille D.\nMehdi A.\nLéa P.'}
            className="mt-2 w-full rounded-lg border border-slate-300 p-2.5 text-sm"
          />
          <div className="mt-2 flex items-center justify-between">
            <button
              type="submit"
              disabled={!selectedClass}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Générer les accès PIN
            </button>
            {selectedClass && (
              <button
                type="button"
                onClick={() => void handlePurgeClass()}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Purger fin d’année (RGPD)
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Printable PIN cards grid */}
      {selectedClass && (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Cartes d’accès — {selectedClass.name} (Code classe : {selectedClass.code})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {selectedClass.students.map((s) => (
              <div
                key={s.id}
                className="print-break-avoid rounded-xl border-2 border-dashed border-slate-300 bg-white p-4"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wide text-blue-600">
                      Coach Maths · {selectedClass.name}
                    </div>
                    <Link
                      href={`/prof/eleves/${encodeURIComponent(s.id)}`}
                      className="mt-1 block text-base font-bold text-slate-900 hover:underline"
                    >
                      {s.displayName}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleResetPin(s.id)}
                    title="Regénérer le PIN"
                    className="no-print rounded p-1.5 text-slate-500 hover:bg-slate-100"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-3 space-y-2 rounded-lg bg-slate-50 p-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase text-slate-500">Classe</div>
                      <div className="font-mono font-bold text-slate-900">
                        {selectedClass.code}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-[10px] uppercase text-slate-500">PIN</div>
                      <div className="font-mono text-sm font-extrabold text-blue-700">
                        {s.pin}
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-slate-200/80 pt-1.5">
                    <div className="text-[10px] uppercase text-slate-500">Identifiant</div>
                    <div className="break-all font-mono font-bold text-slate-900">
                      {s.identifier}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

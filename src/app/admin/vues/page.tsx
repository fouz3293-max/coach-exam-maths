'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, UserCircle, GraduationCap } from 'lucide-react';
import type { Classroom, Student } from '@/domain/types';

type ViewMode = 'classes' | 'eleve' | 'enseignant';

interface StudentWithStats extends Student {
  attemptsCount: number;
  lastAttemptAt: string | null;
}

interface ClassWithStudents extends Classroom {
  students: StudentWithStats[];
}

export default function AdminViewsPage() {
  const router = useRouter();
  const [mode, setMode] = useState<ViewMode>('classes');
  const [classes, setClasses] = useState<ClassWithStudents[]>([]);
  const [loading, setLoading] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImpersonate = async (
    payload: { target: 'teacher'; teacherId?: string } | { target: 'student'; studentId: string },
  ) => {
    setSwitching(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/impersonate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { redirectTo?: string; error?: string };
      if (!res.ok || !json.redirectTo) {
        throw new Error(json.error || 'Impossible de basculer de vue.');
      }
      router.push(json.redirectTo);
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur réseau.');
      setSwitching(false);
    }
  };

  useEffect(() => {
    fetch('/api/admin/classes')
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          window.location.href = '/admin/connexion';
          return;
        }
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Impossible de charger les classes.');
        setClasses((json.classes as Classroom[]).map((c) => ({ ...c, students: [] })));
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Erreur réseau.');
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetch('/api/admin/students')
      .then(async (res) => {
        if (!res.ok) return;
        const json = await res.json();
        const allStudents = (json.students as Student[]).map((s) => ({
          ...s,
          attemptsCount: 0,
          lastAttemptAt: null,
        }));
        setClasses((prev) =>
          prev.map((c) => ({
            ...c,
            students: allStudents.filter((s) => s.classId === c.id),
          })),
        );
      })
      .catch(() => {});
  }, []);

  const totalStudents = classes.reduce((sum, c) => sum + c.students.length, 0);

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Vues Élève & Enseignant
          </h1>
          <p className="text-sm text-slate-600">
            Basculez entre la vue élève et la vue enseignant pour chaque classe
            de l’établissement.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setMode('classes')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'classes'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <User className="h-3 w-3 mr-1.5" />
            Classes
          </button>
          <button
            onClick={() => setMode('eleve')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'eleve'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <UserCircle className="h-3 w-3 mr-1.5" />
            Vue Élève
          </button>
          <button
            onClick={() => setMode('enseignant')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'enseignant'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="h-3 w-3 mr-1.5" />
            Vue Enseignant
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      {loading && (
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-slate-600">
          Chargement…
        </div>
      )}

      {!loading && !error && (
        <>
          {mode === 'classes' && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-slate-900">
                Classes de l’établissement
              </h2>
              {classes.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Aucune classe enregistrée.
                </p>
              ) : (
                <>
                  <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                            Nom
                          </th>
                          <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                            Code
                          </th>
                          <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                            Élèves
                          </th>
                          <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                            Professeur
                          </th>
                          <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {classes.map((c) => (
                          <tr key={c.id} className="hover:bg-slate-50/50">
                            <td className="px-4 py-3 font-medium text-slate-900">
                              {c.name}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {c.code}
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-slate-900">
                              {c.students.length}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-600">
                              {c.teacherId}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <Link
                                href={`/admin/eleves?class=${c.id}`}
                                className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                              >
                                Voir élèves
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    {totalStudents} élève(s) au total dans l’établissement.
                  </p>
                </>
              )}
            </section>
          )}

          {mode === 'eleve' && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">
                  Vue Élève — Tous les apprenants
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
                  {totalStudents} élèves
                </span>
              </div>
              <p className="text-sm text-slate-600">
                Accès à la vue élève de chaque apprenant (données complètes,
                copie, suivi, JEP).
              </p>
              {classes.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Aucun élève pour le moment.
                </p>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          Élève
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          Identifiant
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          PIN
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                          Classe
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                          Copies
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {classes
                        .flatMap((c) =>
                          c.students.map((s) => ({ ...s, className: c.name })),
                        )
                        .map((s) => (
                          <tr key={s.id} className="hover:bg-slate-50/50">
                            <td className="px-4 py-3 font-medium text-slate-900">
                              {s.displayName}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {s.identifier}
                            </td>
                            <td className="px-4 py-3 text-slate-600 font-mono text-[11px]">
                              {s.pin}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-600">
                              {s.className}
                            </td>
                            <td className="px-4 py-3 text-right text-slate-600">
                              {s.attemptsCount}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                disabled={switching}
                                onClick={() => void handleImpersonate({ target: 'student', studentId: s.id })}
                                className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                              >
                                Ouvrir vue élève
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {mode === 'enseignant' && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-slate-900">
                Vue Enseignant — Toutes les classes
              </h2>
              <p className="text-sm text-slate-600">
                Accès à la vue enseignant de chaque professeur (classes, copies,
                grilles, devoirs).
              </p>
              {classes.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Aucune classe pour le moment.
                </p>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          Classe
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          Code
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                          Élèves
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                          Professeur
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b text-right">
                          Quota horaire
                        </th>
                        <th className="px-4 py-3 font-semibold text-slate-600 border-b">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {classes.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3 font-medium text-slate-900">
                            {c.name}
                          </td>
                          <td className="px-4 py-3 text-slate-600">
                            {c.code}
                          </td>
                          <td className="px-4 py-3 text-right font-medium text-slate-900">
                            {c.students.length}
                          </td>
                          <td className="px-4 py-3 text-right text-slate-600">
                            {c.teacherId}
                          </td>
                          <td className="px-4 py-3 text-right text-slate-600">
                            {c.hourlyQuotaPerStudent} h
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              type="button"
                              disabled={switching}
                              onClick={() => void handleImpersonate({ target: 'teacher', teacherId: c.teacherId })}
                              className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                            >
                              Ouvrir vue enseignant
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </>
      )}
    </main>
  );
}

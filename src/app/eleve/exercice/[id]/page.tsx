'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import type { Archetype, Exercise, ExerciseMode } from '@/domain/types';
import { ExerciseRunner } from '@/components/student/ExerciseRunner';

function StudentExerciseContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  const [archetypes, setArchetypes] = useState<Archetype[]>([]);
  const [loading, setLoading] = useState(true);

  const initialMode: ExerciseMode =
    searchParams.get('mode') === 'bac_blanc' ? 'bac_blanc' : 'step_by_step';
  const assignmentId = searchParams.get('assignmentId') ?? undefined;

  useEffect(() => {
    fetch('/api/exercises')
      .then(async (res) => {
        if (res.status === 401) {
          router.push('/eleve/connexion');
          return;
        }
        const json = (await res.json()) as {
          exercises: Exercise[];
          archetypes: Archetype[];
        };
        setArchetypes(json.archetypes);
        setAllExercises(json.exercises);
        const found = json.exercises.find((e) => e.id === params.id) ?? null;
        setExercise(found);
      })
      .finally(() => setLoading(false));
  }, [params.id, router]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-4">
        <Link
          href="/eleve"
          className="text-xs font-semibold text-indigo-600 hover:underline"
        >
          ← Retour à mon tableau de bord
        </Link>
      </div>

      {loading ? (
        <div className="text-sm text-slate-600">Chargement de l’exercice Annales…</div>
      ) : !exercise ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          Exercice introuvable.
        </div>
      ) : (
        <ExerciseRunner
          exercise={exercise}
          allExercises={allExercises}
          archetypes={archetypes}
          initialMode={initialMode}
          assignmentId={assignmentId}
        />
      )}
    </main>
  );
}

export default function StudentExercisePage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-600">Chargement…</div>}>
      <StudentExerciseContent />
    </Suspense>
  );
}

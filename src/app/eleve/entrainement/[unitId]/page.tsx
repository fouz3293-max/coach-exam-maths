'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import type { Archetype, Exercise } from '@/domain/types';
import { ExerciseRunner } from '@/components/student/ExerciseRunner';

function TargetedArchetypeDrillContent() {
  const params = useParams<{ unitId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [allExercises, setAllExercises] = useState<Exercise[]>([]);
  const [archetypes, setArchetypes] = useState<Archetype[]>([]);
  const [loading, setLoading] = useState(true);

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
        const owner =
          json.exercises.find((ex) =>
            ex.units.some((u) => u.id === params.unitId),
          ) ?? null;
        setExercise(owner);
      })
      .finally(() => setLoading(false));
  }, [params.unitId, router]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/eleve"
          className="text-xs font-semibold text-indigo-600 hover:underline"
        >
          ← Retour à mon tableau de bord
        </Link>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-800">
          Entraînement ciblé par archétype (résultats précédents admis)
        </span>
      </div>

      {loading ? (
        <div className="text-sm text-slate-600">Chargement de la question ciblée…</div>
      ) : !exercise ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800">
          Question Annales introuvable.
        </div>
      ) : (
        <ExerciseRunner
          exercise={exercise}
          allExercises={allExercises}
          archetypes={archetypes}
          initialMode="step_by_step"
          lockedUnitId={params.unitId}
          assignmentId={assignmentId}
        />
      )}
    </main>
  );
}

export default function TargetedArchetypeDrillPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-600">Chargement…</div>}>
      <TargetedArchetypeDrillContent />
    </Suspense>
  );
}

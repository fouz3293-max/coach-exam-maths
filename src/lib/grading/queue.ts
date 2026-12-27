import { evaluateRemediationUpdate } from '@/domain/remediation';
import type {
  AiEvaluation,
  Archetype,
  Attempt,
  ExerciseMode,
  SubmissionModality,
  UnitSnapshot,
} from '@/domain/types';
import type { DataStore } from '@/lib/storage/types';
import {
  getGradingProvider,
  type GradingProvider,
  type PhotoPayload,
} from './providers';
import { AiGradingOutputSchema } from './schema';

export interface EnqueueSubmissionParams {
  readonly studentId: string;
  readonly classId: string;
  readonly exerciseId: string;
  readonly unitId?: string;
  readonly assignmentId?: string;
  readonly mode: ExerciseMode;
  readonly modality: SubmissionModality;
  readonly onlineAnswer?: string;
  readonly photoUrls: readonly string[];
  readonly hintsUsedCount: number;
  readonly scaffoldUsed: boolean;
  readonly durationSeconds?: number;
  readonly isLate: boolean;
}

export class QuotaExceededError extends Error {
  constructor(limit: number) {
    super(`Quota horaire atteint (${limit} soumissions max par heure). Réessaie un peu plus tard.`);
    this.name = 'QuotaExceededError';
  }
}

const MAX_CONCURRENT_JOBS = 5;
let activeWorkers = 0;
const pendingTaskQueue: Array<() => void> = [];

function scheduleWithConcurrency(task: () => Promise<void>): void {
  const run = () => {
    activeWorkers += 1;
    task()
      .catch((err) => {
        console.error('[grading-queue] unhandled job error:', err);
      })
      .finally(() => {
        activeWorkers -= 1;
        const next = pendingTaskQueue.shift();
        if (next) next();
      });
  };

  if (activeWorkers < MAX_CONCURRENT_JOBS) {
    run();
  } else {
    pendingTaskQueue.push(run);
  }
}

export async function enqueueSubmissionForGrading(
  store: DataStore,
  params: EnqueueSubmissionParams,
  options: { autoProcess?: boolean; provider?: GradingProvider } = {},
): Promise<{ attempt: Attempt; jobId: string }> {
  const cls = await store.getClassById(params.classId);
  const hourlyQuota = cls?.hourlyQuotaPerStudent ?? 20;
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const recentCount = await store.countRecentJobsForStudent(
    params.studentId,
    oneHourAgo,
  );
  if (recentCount >= hourlyQuota) {
    throw new QuotaExceededError(hourlyQuota);
  }

  const exercise = await store.getExerciseById(params.exerciseId);
  if (!exercise) {
    throw new Error(`Exercice introuvable : ${params.exerciseId}`);
  }

  const targetUnits =
    params.mode === 'step_by_step' && params.unitId
      ? exercise.units.filter((u) => u.id === params.unitId)
      : exercise.units;

  if (targetUnits.length === 0) {
    throw new Error('Aucune unité évaluable trouvée pour cet exercice.');
  }

  const unitSnapshots: UnitSnapshot[] = targetUnits.map((u) => ({
    unitId: u.id,
    label: u.label,
    prompt: u.prompt,
    maxPoints: u.maxPoints,
    primaryArchetypeId: u.primaryArchetypeId,
    officialSolution: u.officialSolution,
  }));

  const attempt = await store.createAttempt({
    studentId: params.studentId,
    classId: params.classId,
    exerciseId: params.exerciseId,
    unitId: params.unitId,
    assignmentId: params.assignmentId,
    mode: params.mode,
    modality: params.modality,
    onlineAnswer: params.onlineAnswer,
    photoUrls: params.photoUrls,
    hintsUsedCount: params.hintsUsedCount,
    scaffoldUsed: params.scaffoldUsed,
    durationSeconds: params.durationSeconds,
    isLate: params.isLate,
    status: 'pending',
    unitSnapshots,
  });

  const job = await store.createGradingJob(attempt.id, params.studentId);

  if (options.autoProcess !== false) {
    const provider = options.provider ?? getGradingProvider();
    scheduleWithConcurrency(async () => {
      await processGradingJob(store, provider, job.id);
    });
  }

  return { attempt, jobId: job.id };
}

export async function processGradingJob(
  store: DataStore,
  provider: GradingProvider,
  jobId: string,
): Promise<Attempt> {
  const job = await store.getGradingJobById(jobId);
  if (!job) {
    throw new Error(`Job introuvable : ${jobId}`);
  }

  const attempt = await store.getAttemptById(job.attemptId);
  if (!attempt) {
    throw new Error(`Tentative introuvable : ${job.attemptId}`);
  }

  await store.updateGradingJob(jobId, {
    status: 'processing',
    attemptsCount: job.attemptsCount + 1,
  });
  await store.updateAttemptGrading(attempt.id, { status: 'processing' });

  try {
    const [exercise, archetypes, allExercises] = await Promise.all([
      store.getExerciseById(attempt.exerciseId),
      store.listArchetypes(),
      store.listExercises(),
    ]);

    if (!exercise) {
      throw new Error(`Exercice introuvable : ${attempt.exerciseId}`);
    }

    const targetUnits =
      attempt.mode === 'step_by_step' && attempt.unitId
        ? exercise.units.filter((u) => u.id === attempt.unitId)
        : exercise.units;

    const archetypesById = new Map<string, Archetype>();
    for (const a of archetypes) {
      archetypesById.set(a.id, a);
    }

    const photos: PhotoPayload[] = [];
    for (const photoUrl of attempt.photoUrls) {
      const loaded = await store.readCopyPhoto(photoUrl);
      if (loaded) {
        photos.push({
          base64: loaded.buffer.toString('base64'),
          mimeType: loaded.mimeType,
        });
      }
    }

    const rawOutput = await provider.gradeSubmission(
      {
        exercise,
        targetUnits,
        archetypesById,
        mode: attempt.mode,
        onlineAnswer: attempt.onlineAnswer,
        hasPhotos: attempt.photoUrls.length > 0,
      },
      photos,
    );

    const parsed = AiGradingOutputSchema.safeParse(rawOutput);
    if (!parsed.success) {
      throw new Error(
        `Sortie IA invalide (schéma JSON non respecté) : ${parsed.error.issues[0]?.message ?? 'erreur de format'}`,
      );
    }

    const aiData = parsed.data;
    const aiEvaluation: AiEvaluation = {
      ...aiData,
      modelUsed: provider.name,
      gradedAt: new Date().toISOString(),
    };

    if (aiData.legibility === 'unreadable') {
      await store.updateGradingJob(jobId, { status: 'unreadable' });
      const updated = await store.updateAttemptGrading(attempt.id, {
        status: 'unreadable',
        aiEvaluation,
      });
      if (!updated) throw new Error('Échec de mise à jour de la tentative.');
      return updated;
    }

    await store.updateGradingJob(jobId, { status: 'graded' });
    const gradedAttempt = await store.updateAttemptGrading(attempt.id, {
      status: 'graded',
      aiEvaluation,
    });
    if (!gradedAttempt) throw new Error('Échec de mise à jour de la tentative.');

    // Trigger adaptive remediation & spaced repetition update
    const [studentAttempts, existingQueue] = await Promise.all([
      store.listAttemptsByStudent(attempt.studentId),
      store.listRemediationByStudent(attempt.studentId),
    ]);

    const now = new Date();
    const remUpdate = evaluateRemediationUpdate({
      attempt: gradedAttempt,
      allExercises,
      studentAttempts,
      existingQueue,
      now,
    });

    await store.completeRemediationItems(
      remUpdate.toCompleteIds,
      now.toISOString(),
    );
    await store.addRemediationItems([
      ...remUpdate.toAdd,
      ...remUpdate.spacedReviewsToSchedule,
    ]);

    return gradedAttempt;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Erreur inattendue lors de la correction IA.';
    await store.updateGradingJob(jobId, {
      status: 'error',
      lastError: message,
    });
    const failed = await store.updateAttemptGrading(attempt.id, {
      status: 'error',
      errorMessage: message,
    });
    if (!failed) throw err;
    return failed;
  }
}

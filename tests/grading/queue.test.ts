import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LocalJsonDataStore } from '@/lib/storage/local-store';
import {
  enqueueSubmissionForGrading,
  processGradingJob,
} from '@/lib/grading/queue';
import {
  MockDeterministicGradingProvider,
  type GradingProvider,
} from '@/lib/grading/providers';

function createTempStore() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-queue-'));
  return new LocalJsonDataStore(dir);
}

describe('Async AI Grading Queue & Providers (Review Focus #2 & #4)', () => {
  it('handles unreadable photo response by setting status=unreadable without triggering remediation', async () => {
    const store = createTempStore();
    const unreadableProvider: GradingProvider = {
      name: 'test-unreadable',
      async gradeSubmission() {
        return {
          legibility: 'unreadable',
          transcription: '',
          totalScorePoints: 0,
          totalMaxPoints: 2.5,
          scorePercent: 0,
          overallFeedback: 'La photo est trop floue pour lire la démonstration.',
          unitEvaluations: [],
        };
      },
      async segmentApmepExercise() {
        return { units: [] };
      },
    };

    const blurryPhotoUrl = await store.saveCopyPhoto({
      studentId: 'stu-demo-2',
      buffer: Buffer.from('fake-blurry-jpeg-bytes'),
      mimeType: 'image/jpeg',
    });

    const { attempt, jobId } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: 'stu-demo-2',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
        unitId: 'generic-2024-ce-j1-ex1-u1',
        mode: 'step_by_step',
        modality: 'paper_photo',
        photoUrls: [blurryPhotoUrl],
        hintsUsedCount: 0,
        scaffoldUsed: false,
        isLate: false,
      },
      { autoProcess: false },
    );

    const processed = await processGradingJob(store, unreadableProvider, jobId);
    expect(processed.id).toBe(attempt.id);
    expect(processed.status).toBe('unreadable');

    const rem = await store.listRemediationByStudent('stu-demo-2');
    expect(rem).toHaveLength(0);
  });

  it('catches malformed non-JSON AI output via Zod and transitions job/attempt to status=error cleanly', async () => {
    const store = createTempStore();
    const brokenProvider: GradingProvider = {
      name: 'test-broken',
      async gradeSubmission() {
        return { invalid: 'garbage-missing-required-fields' };
      },
      async segmentApmepExercise() {
        return { units: [] };
      },
    };

    const { jobId } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: 'stu-demo-3',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        unitId: 'generic-2024-metropole-j1-ex2-u1',
        mode: 'step_by_step',
        modality: 'online',
        onlineAnswer: 'v_{n+1} = 0,8 v_n',
        photoUrls: [],
        hintsUsedCount: 0,
        scaffoldUsed: false,
        isLate: false,
      },
      { autoProcess: false },
    );

    const processed = await processGradingJob(store, brokenProvider, jobId);
    expect(processed.status).toBe('error');
    expect(processed.errorMessage).toBeTruthy();

    const job = await store.getGradingJobById(jobId);
    expect(job?.status).toBe('error');
  });

  it('enforces per-student hourly rate limit when quota is exceeded', async () => {
    const store = createTempStore();
    const cls = await store.createClass('teacher-demo-1', 'Quota Test', 2);
    const [student] = await store.bulkCreateStudents(cls.id, ['Quota Student']);

    for (let i = 0; i < 2; i++) {
      await enqueueSubmissionForGrading(
        store,
        {
          studentId: student.id,
          classId: cls.id,
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'réponse test',
          photoUrls: [],
          hintsUsedCount: 0,
          scaffoldUsed: false,
          isLate: false,
        },
        { autoProcess: false },
      );
    }

    await expect(
      enqueueSubmissionForGrading(
        store,
        {
          studentId: student.id,
          classId: cls.id,
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: '3e réponse bloquée',
          photoUrls: [],
          hintsUsedCount: 0,
          scaffoldUsed: false,
          isLate: false,
        },
        { autoProcess: false },
      ),
    ).rejects.toThrow(/quota/i);
  });

  it(
    'handles 35 concurrent student submissions cleanly without dropping jobs or corrupting store state',
    async () => {
      const store = createTempStore();
      const cls = await store.createClass('teacher-demo-1', 'Classe 35', 20);
    const names = Array.from({ length: 35 }, (_, i) => `Eleve ${i + 1}`);
    const students = await store.bulkCreateStudents(cls.id, names);
    const provider = new MockDeterministicGradingProvider();

    const enqueued = await Promise.all(
      students.map((s) =>
        enqueueSubmissionForGrading(
          store,
          {
            studentId: s.id,
            classId: cls.id,
            exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
            unitId: 'generic-2024-ce-j1-ex1-u1',
            mode: 'step_by_step',
            modality: 'online',
            onlineAnswer:
              'Initialisation n=0 : u_0 = 1 <= u_1 = 7/3 <= 3. Hérédité : soit k fixé, comme f est croissante sur [1;3], on obtient P(k+1). Conclusion par récurrence.',
            photoUrls: [],
            hintsUsedCount: 0,
            scaffoldUsed: false,
            isLate: false,
          },
          { autoProcess: false },
        ),
      ),
    );

    expect(enqueued).toHaveLength(35);

    const results = await Promise.all(
      enqueued.map(({ jobId }) => processGradingJob(store, provider, jobId)),
    );

    expect(results.every((r) => r.status === 'graded')).toBe(true);
    const classAttempts = await store.listAttemptsByClass(cls.id);
    expect(classAttempts).toHaveLength(35);
  }, 60000);

  it('updates student remediation queue automatically when a blocking criterion fails', async () => {
    const store = createTempStore();
    const cls = await store.createClass('teacher-demo-1', 'Remediation Test', 20);
    const [student] = await store.bulkCreateStudents(cls.id, ['Nadia T.']);
    const provider = new MockDeterministicGradingProvider();

    // Missing initialisation AND missing monotonicity of f
    const { jobId } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: student.id,
        classId: cls.id,
        exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
        unitId: 'generic-2024-ce-j1-ex1-u1',
        mode: 'step_by_step',
        modality: 'online',
        onlineAnswer: 'Pour tout n, 1 <= u_n <= 3 donc vrai.',
        photoUrls: [],
        hintsUsedCount: 0,
        scaffoldUsed: false,
        isLate: false,
      },
      { autoProcess: false },
    );

    const graded = await processGradingJob(store, provider, jobId);
    expect(graded.status).toBe('graded');
    expect(graded.aiEvaluation?.scorePercent).toBeLessThan(60);

    const queue = await store.listRemediationByStudent(student.id);
    expect(queue.length).toBeGreaterThanOrEqual(1);
    expect(queue[0].archetypeId).toBe('suites_rec_type3');
    expect(queue[0].unitId).not.toBe('generic-2024-ce-j1-ex1-u1');
  });

  it('penalizes an elliptic suites_aux_geom copy that skips v_n = v_0 * q^n or lim(q^n) = 0', async () => {
    const store = createTempStore();
    const provider = new MockDeterministicGradingProvider();

    const { jobId } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: 'stu-demo-3',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        unitId: 'generic-2024-metropole-j1-ex2-u1',
        mode: 'step_by_step',
        modality: 'online',
        onlineAnswer:
          'Pour tout n ∈ ℕ, v_{n+1} = u_{n+1} - 6 = 0,8 u_n - 4,8 = 0,8 v_n. Donc (v_n) est géométrique de raison 0,8 et v_0 = -4. Donc u_n = 6 - 4 × 0,8^n et lim u_n = 6 car -1 < 0,8 < 1.',
        photoUrls: [],
        hintsUsedCount: 0,
        scaffoldUsed: false,
        isLate: false,
      },
      { autoProcess: false },
    );

    const graded = await processGradingJob(store, provider, jobId);
    expect(graded.status).toBe('graded');
    // Must flag missing intermediate v_n = ... expression and missing lim(0,8^n) = 0
    expect(graded.aiEvaluation?.scorePercent).toBeLessThan(80);
  });
});

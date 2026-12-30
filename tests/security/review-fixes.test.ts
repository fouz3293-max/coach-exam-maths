import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { LocalJsonDataStore } from '@/lib/storage/local-store';
import { setDataStoreForTests } from '@/lib/storage';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth/session';
import { issueQrUploadToken, validateAndAttachQrPhoto } from '@/lib/auth/qr-tokens';
import { preprocessApmepLatex } from '@/lib/generic/latex-preprocessor';
import { splitApmepExamTex } from '@/lib/generic/tex-splitter';
import { AiGradingOutputSchema } from '@/lib/grading/schema';
import { enqueueSubmissionForGrading, processGradingJob } from '@/lib/grading/queue';
import type { GradingProvider } from '@/lib/grading/providers';
import { evaluateRemediationUpdate } from '@/domain/remediation';
import { SEED_EXERCISES } from '@/lib/generic/seed-bank';

import { POST as studentLogin } from '@/app/api/auth/student/route';
import { POST as submitAttempt } from '@/app/api/submissions/route';
import { GET as getUpload } from '@/app/api/uploads/[filename]/route';
import { GET as getTeacherAnalytics } from '@/app/api/teacher/analytics/route';
import { POST as createAssignment } from '@/app/api/teacher/assignments/route';
import { GET as getStudentDashboard } from '@/app/api/student/dashboard/route';
import { POST as overrideAttempt } from '@/app/api/teacher/attempts/[id]/override/route';
import { POST as importTex } from '@/app/api/teacher/import-tex/route';

function makeReq(
  url: string,
  options: { method?: string; body?: unknown; cookie?: string; ip?: string } = {},
): NextRequest {
  const headers = new Headers();
  if (options.body !== undefined) headers.set('content-type', 'application/json');
  if (options.cookie) headers.set('cookie', `${SESSION_COOKIE_NAME}=${options.cookie}`);
  if (options.ip) headers.set('x-forwarded-for', options.ip);
  return new NextRequest(url, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

describe('Final Review Critical & Important Fixes (TDD Regression Suite)', () => {
  let store: LocalJsonDataStore;
  let tempDir: string;
  let student1Cookie: string;
  let student2Cookie: string;
  let teacherCookie: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-review-'));
    store = new LocalJsonDataStore(tempDir);
    setDataStoreForTests(store);

    student1Cookie = createSessionToken({
      role: 'student',
      studentId: 'stu-demo-1',
      classId: 'cls-demo-1',
      displayName: 'Lucas M.',
    });
    student2Cookie = createSessionToken({
      role: 'student',
      studentId: 'stu-demo-2',
      classId: 'cls-demo-1',
      displayName: 'Sarah B.',
    });
    teacherCookie = createSessionToken({
      role: 'teacher',
      teacherId: 'teacher-demo-1',
      name: 'Prof Maths',
      email: 'prof@lycee.fr',
    });
  });

  afterEach(() => {
    setDataStoreForTests(null);
  });

  it('C1: blocks cross-student photoUrls IDOR in POST /api/submissions with 403', async () => {
    const res = await submitAttempt(
      makeReq('http://localhost/api/submissions', {
        method: 'POST',
        cookie: student2Cookie,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          mode: 'step_by_step',
          modality: 'paper_photo',
          photoUrls: ['/api/uploads/stu-demo-1_1700000000000_deadbeef.jpg'],
          hintsUsedCount: 0,
          scaffoldUsed: false,
        },
      }),
    );
    expect(res.status).toBe(403);
  });

  it('C3: fails closed (403) when teacher requests orphaned/unknown upload and purges copy files on purgeClass', async () => {
    const savedUrl = await store.saveCopyPhoto({
      studentId: 'stu-demo-1',
      buffer: Buffer.from('handwritten-copy'),
      mimeType: 'image/jpeg',
    });
    const fileName = path.basename(savedUrl);
    const diskPath = path.join(tempDir, 'uploads', fileName);
    expect(fs.existsSync(diskPath)).toBe(true);

    await store.purgeClass('cls-demo-1', 'teacher-demo-1');
    expect(fs.existsSync(diskPath)).toBe(false);

    // Even if a stray file existed for a non-existent student, teacher must get 403 (fail closed)
    const strayName = 'stu-ghost-99_1700000000000_abcd1234.jpg';
    fs.writeFileSync(path.join(tempDir, 'uploads', strayName), Buffer.from('stray'));
    const res = await getUpload(
      makeReq(`http://localhost/api/uploads/${strayName}`, {
        cookie: teacherCookie,
      }),
      { params: Promise.resolve({ filename: strayName }) },
    );
    expect(res.status).toBe(403);
  });

  it('C4/I14/I12/I15: retries transient AI error once, fails cleanly when photos missing on disk, sanitizes provider errors, and enforces strict Zod schema', async () => {
    // Zod rejects non-unreadable with empty unitEvaluations or score > maxPoints
    expect(
      AiGradingOutputSchema.safeParse({
        legibility: 'clear',
        transcription: 'ok',
        totalScorePoints: 2,
        totalMaxPoints: 2,
        scorePercent: 100,
        overallFeedback: 'ok',
        unitEvaluations: [],
      }).success,
    ).toBe(false);

    expect(
      AiGradingOutputSchema.safeParse({
        legibility: 'clear',
        transcription: 'ok',
        totalScorePoints: 5,
        totalMaxPoints: 2,
        scorePercent: 100,
        overallFeedback: 'ok',
        unitEvaluations: [
          {
            unitId: 'u1',
            unitLabel: 'Q1',
            archetypeId: 'suites_rec_type1',
            scorePoints: 5,
            maxPoints: 2,
            scorePercent: 100,
            criteriaVerdicts: [],
            errorCodes: [],
            feedback: 'ok',
          },
        ],
      }).success,
    ).toBe(false);

    // Transient 503 retry succeeds on 2nd call
    let calls = 0;
    const flakyProvider: GradingProvider = {
      name: 'test-flaky',
      async gradeSubmission() {
        calls += 1;
        if (calls === 1) {
          throw new Error('Gemini API HTTP 503: Service Unavailable (internal quota token xyz)');
        }
        return {
          legibility: 'clear',
          transcription: 'v_{n+1} = 0,8 v_n',
          totalScorePoints: 2.5,
          totalMaxPoints: 2.5,
          scorePercent: 100,
          overallFeedback: 'Parfait',
          unitEvaluations: [
            {
              unitId: 'generic-2024-metropole-j1-ex2-u1',
              unitLabel: 'Q1',
              archetypeId: 'suites_aux_geom',
              scorePoints: 2.5,
              maxPoints: 2.5,
              scorePercent: 100,
              criteriaVerdicts: [],
              errorCodes: [],
              feedback: 'OK',
            },
          ],
        };
      },
      async segmentApmepExercise() {
        return { units: [] };
      },
    };

    const { jobId } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: 'stu-demo-2',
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

    const graded = await processGradingJob(store, flakyProvider, jobId);
    expect(calls).toBe(2);
    expect(graded.status).toBe('graded');

    // Missing photo file on disk fails with error (never calls provider with 0 images)
    let calledOnMissing = false;
    const spyProvider: GradingProvider = {
      name: 'spy',
      async gradeSubmission() {
        calledOnMissing = true;
        throw new Error('Gemini API HTTP 500: secret billing key leak');
      },
      async segmentApmepExercise() {
        return { units: [] };
      },
    };
    const { jobId: missingJob } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: 'stu-demo-2',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        unitId: 'generic-2024-metropole-j1-ex2-u1',
        mode: 'step_by_step',
        modality: 'paper_photo',
        photoUrls: ['/api/uploads/stu-demo-2_1700000000000_00000000.jpg'],
        hintsUsedCount: 0,
        scaffoldUsed: false,
        isLate: false,
      },
      { autoProcess: false },
    );
    const missingRes = await processGradingJob(store, spyProvider, missingJob);
    expect(missingRes.status).toBe('error');
    expect(calledOnMissing).toBe(false);

    // Persistent upstream error is sanitized (never leaks raw upstream body)
    const { jobId: errJob } = await enqueueSubmissionForGrading(
      store,
      {
        studentId: 'stu-demo-2',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        unitId: 'generic-2024-metropole-j1-ex2-u1',
        mode: 'step_by_step',
        modality: 'online',
        onlineAnswer: 'test',
        photoUrls: [],
        hintsUsedCount: 0,
        scaffoldUsed: false,
        isLate: false,
      },
      { autoProcess: false },
    );
    const errRes = await processGradingJob(store, spyProvider, errJob);
    expect(errRes.status).toBe('error');
    expect(errRes.errorMessage).not.toContain('secret billing key');
  });

  it('I5: preserves both photos on concurrent multi-page QR uploads without dropping pages', async () => {
    const issued = await issueQrUploadToken(store, {
      studentId: 'stu-demo-1',
      classId: 'cls-demo-1',
      exerciseId: 'generic-2024-metropole-j1-ex2',
      mode: 'bac_blanc',
      maxPages: 4,
    });

    const [r1, r2] = await Promise.all([
      validateAndAttachQrPhoto(store, issued.token, Buffer.from('p1'), 'image/jpeg', false),
      validateAndAttachQrPhoto(store, issued.token, Buffer.from('p2'), 'image/jpeg', false),
    ]);
    expect(r1.ok).toBe(true);
    expect(r2.ok).toBe(true);

    const record = await store.getQrToken(issued.token);
    expect(record?.uploadedPhotoUrls).toHaveLength(2);
  });

  it('I7: neutralizes CSV formula injection prefixes in teacher analytics export', async () => {
    await store.bulkCreateStudents('cls-demo-1', ["=CMD|'/C calc'!A0"]);
    const csvRes = await getTeacherAnalytics(
      makeReq('http://localhost/api/teacher/analytics?classId=cls-demo-1&format=csv', {
        cookie: teacherCookie,
      }),
    );
    const text = await csvRes.text();
    expect(text).toContain("'=CMD");
    expect(text).not.toMatch(/(^|\n)"?=CMD/);
  });

  it('I8: enforces assignment target exercise/unit, validates dueAt datetime, and tracks multi-unit completion', async () => {
    // Rejects invalid dueAt
    const badDateRes = await createAssignment(
      makeReq('http://localhost/api/teacher/assignments', {
        method: 'POST',
        cookie: teacherCookie,
        body: {
          classId: 'cls-demo-1',
          title: 'Bad Date DM',
          targetType: 'exercise',
          exerciseId: 'generic-2024-metropole-j1-ex2',
          mode: 'step_by_step',
          dueAt: 'not-a-valid-date',
          blockAfterDueDate: true,
        },
      }),
    );
    expect(badDateRes.status).toBe(400);

    // Multi-unit assignment (2 target units)
    const asg = await store.createAssignment({
      teacherId: 'teacher-demo-1',
      classId: 'cls-demo-1',
      title: 'DM 2 unités',
      targetType: 'archetypes',
      mode: 'step_by_step',
      archetypeIds: ['suites_rec_type3', 'suites_aux_geom'],
      targetUnitIds: ['generic-2024-ce-j1-ex1-u1', 'generic-2024-an-j1-ex3-u2'],
      studentIds: [],
      dueAt: new Date(Date.now() + 86400000).toISOString(),
      blockAfterDueDate: false,
    });

    // Submitting an unrelated unit against this assignment must fail (400)
    const wrongUnitRes = await submitAttempt(
      makeReq('http://localhost/api/submissions', {
        method: 'POST',
        cookie: student2Cookie,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex4',
          unitId: 'generic-2024-met-j1-ex4-u2',
          assignmentId: asg.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'x + y + z - 3 = 0',
          hintsUsedCount: 0,
          scaffoldUsed: false,
        },
      }),
    );
    expect(wrongUnitRes.status).toBe(400);

    // Completing only 1 of 2 target units must NOT mark assignment completed
    const firstUnitRes = await submitAttempt(
      makeReq('http://localhost/api/submissions', {
        method: 'POST',
        cookie: student2Cookie,
        body: {
          exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
          unitId: 'generic-2024-ce-j1-ex1-u1',
          assignmentId: asg.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'Initialisation n=0, hérédité rang k fixé, f croissante, conclusion récurrence.',
          hintsUsedCount: 0,
          scaffoldUsed: false,
          sync: true,
        },
      }),
    );
    expect(firstUnitRes.status).toBe(201);

    const dashRes = await getStudentDashboard(
      makeReq('http://localhost/api/student/dashboard', { cookie: student2Cookie }),
    );
    const dash = (await dashRes.json()) as {
      assignments: Array<{ id: string; completed: boolean }>;
    };
    const found = dash.assignments.find((a) => a.id === asg.id);
    expect(found?.completed).toBe(false);
  });

  it('I9: handles \\np in prose cleanly, cleans tabular blocks, and avoids false Exercise splits in comments/prose', () => {
    const raw =
      'Il y a \\np{12500} habitants et $N = \\np{2500}$.\n\\begin{tabular}{|c|c|}\\hline x & 0 \\\\\\hline f(x) & 1 \\\\\\hline\\end{tabular}';
    const { content } = preprocessApmepLatex(raw);
    expect(content).toContain('12\u202f500');
    expect(content).toContain('$N = 2\\,500$');
    expect(content).not.toContain('\\begin{tabular}');
    expect(content).not.toContain('\\hline');

    const examWithProseMention = `
\\documentclass{article}
% Exercice 99 comment should be ignored
\\begin{document}
\\textbf{\\textsc{Exercice 1} \\hfill 5 points}
On reprend la suite de l'exercice 2 précédent : $u_0 = 1$.
\\textbf{\\textsc{Exercice 2} \\hfill 5 points}
Soit $f(x) = \\e^x$.
\\end{document}
`;
    const sections = splitApmepExamTex(examWithProseMention);
    expect(sections).toHaveLength(2);
    expect(sections[0].index).toBe(1);
    expect(sections[1].index).toBe(2);
  });

  it('I10: throttles brute-force attempts on 4-digit student PIN login with 429', async () => {
    for (let i = 0; i < 5; i++) {
      const res = await studentLogin(
        makeReq('http://localhost/api/auth/student', {
          method: 'POST',
          ip: '10.0.0.42',
          body: { classCode: 'TERM-G1', identifier: 'lucas', pin: `999${i}` },
        }),
      );
      expect(res.status).toBe(401);
    }
    const sixth = await studentLogin(
      makeReq('http://localhost/api/auth/student', {
        method: 'POST',
        ip: '10.0.0.42',
        body: { classCode: 'TERM-G1', identifier: 'lucas', pin: '1234' },
      }),
    );
    expect(sixth.status).toBe(429);
  });

  it('I12/I17: clamps override per-unit scorePercent server-side, reconciles remediation, and schedules J+5 on first autonomous pass', async () => {
    // Override att-demo-2 (originally 36% with open remediation rem-demo-1) with unclamped input
    const ovRes = await overrideAttempt(
      makeReq('http://localhost/api/teacher/attempts/att-demo-2/override', {
        method: 'POST',
        cookie: teacherCookie,
        body: {
          comment: 'Validé',
          unitEvaluations: [
            {
              unitId: 'generic-2024-ce-j1-ex1-u1',
              unitLabel: 'Question 1',
              archetypeId: 'suites_rec_type3',
              scorePoints: 99,
              maxPoints: 2.5,
              scorePercent: 5, // Bogus client-supplied percent — server must recompute 100%
              criteriaVerdicts: [
                { criterionId: 'c2', label: 'Init', met: true, blocking: true, comment: 'OK' },
              ],
              errorCodes: [],
              feedback: 'Parfait',
            },
          ],
        },
      }),
      { params: Promise.resolve({ id: 'att-demo-2' }) },
    );
    expect(ovRes.status).toBe(200);
    const updated = await store.getAttemptById('att-demo-2');
    expect(updated?.teacherOverride?.unitEvaluations[0].scorePoints).toBe(2.5);
    expect(updated?.teacherOverride?.unitEvaluations[0].scorePercent).toBe(100);

    // Remediation for suites_rec_type3 should be reconciled/completed
    const remAfter = await store.listRemediationByStudent('stu-demo-1');
    const openRec3 = remAfter.filter(
      (r) => r.archetypeId === 'suites_rec_type3' && !r.completedAt && r.reason !== 'spaced_review',
    );
    expect(openRec3).toHaveLength(0);

    // First autonomous pass in free training schedules J+5 spaced review even with empty queue
    const now = new Date('2026-12-27T12:00:00.000Z');
    const freePass = await store.getAttemptById('att-demo-1');
    expect(freePass).not.toBeNull();
    const remUpdate = evaluateRemediationUpdate({
      attempt: freePass!,
      allExercises: SEED_EXERCISES,
      studentAttempts: [freePass!],
      existingQueue: [],
      now,
    });
    expect(remUpdate.spacedReviewsToSchedule).toHaveLength(1);
    expect(remUpdate.spacedReviewsToSchedule[0].reviewStage).toBe(1);
  });

  it('I13: rejects non-Annales or javascript: URLs in /api/teacher/import-tex', async () => {
    const res = await importTex(
      makeReq('http://localhost/api/teacher/import-tex', {
        method: 'POST',
        cookie: teacherCookie,
        body: {
          action: 'publish',
          exercise: {
            title: 'XSS Test',
            year: 2025,
            center: 'Métropole',
            day: 'J1',
            exerciseNumber: 1,
            theme: 'suites',
            totalPoints: 5,
            recommendedMinutes: 45,
            genericSourceLabel: 'Source : Annales',
            genericUrl: 'javascript:alert(1)',
            context: 'Contexte valide',
            units: [
              {
                label: 'Q1',
                prompt: 'Énoncé valide',
                admittedPrerequisites: '',
                primaryArchetypeId: 'suites_rec_type1',
                maxPoints: 2,
                hints: [],
                officialSolution: 'Corrigé valide',
              },
            ],
          },
        },
      }),
    );
    expect(res.status).toBe(400);
  });
});

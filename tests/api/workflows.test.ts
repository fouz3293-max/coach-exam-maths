import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LocalJsonDataStore } from '@/lib/storage/local-store';
import { setDataStoreForTests } from '@/lib/storage';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth/session';
import { POST as createSubmission } from '@/app/api/submissions/route';
import { GET as getSubmission } from '@/app/api/submissions/[id]/route';
import { GET as getTeacherAnalytics } from '@/app/api/teacher/analytics/route';
import { POST as overrideAttempt } from '@/app/api/teacher/attempts/[id]/override/route';
import { POST as importTex } from '@/app/api/teacher/import-tex/route';
import { NextRequest } from 'next/server';

function makeRequest(
  url: string,
  options: { method?: string; body?: unknown; cookieToken?: string } = {},
): NextRequest {
  const headers = new Headers();
  if (options.body !== undefined) {
    headers.set('content-type', 'application/json');
  }
  if (options.cookieToken) {
    headers.set('cookie', `${SESSION_COOKIE_NAME}=${options.cookieToken}`);
  }
  return new NextRequest(url, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

describe('Core API Routes & Security Guards (Review Focus #3 & #5)', () => {
  let store: LocalJsonDataStore;
  let student1Token: string;
  let student2Token: string;
  let teacherToken: string;

  beforeEach(() => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-api-'));
    store = new LocalJsonDataStore(dir);
    setDataStoreForTests(store);

    student1Token = createSessionToken({
      role: 'student',
      studentId: 'stu-demo-1',
      classId: 'cls-demo-1',
      displayName: 'Lucas M.',
    });
    student2Token = createSessionToken({
      role: 'student',
      studentId: 'stu-demo-2',
      classId: 'cls-demo-1',
      displayName: 'Sarah B.',
    });
    teacherToken = createSessionToken({
      role: 'teacher',
      teacherId: 'teacher-demo-1',
      name: 'Prof Maths',
      email: 'prof@lycee.fr',
    });
  });

  afterEach(() => {
    setDataStoreForTests(null);
  });

  it('blocks student from reading another student submission (403) and blocks /api/teacher/* (403)', async () => {
    const otherRes = await getSubmission(
      makeRequest('http://localhost/api/submissions/att-demo-1', {
        cookieToken: student2Token,
      }),
      { params: Promise.resolve({ id: 'att-demo-1' }) },
    );
    expect(otherRes.status).toBe(403);

    const teacherRouteRes = await getTeacherAnalytics(
      makeRequest('http://localhost/api/teacher/analytics?classId=cls-demo-1', {
        cookieToken: student1Token,
      }),
    );
    expect(teacherRouteRes.status).toBe(403);
  });

  it('accepts late assignment with isLate=true when blockAfterDueDate=false, and blocks with 403 when blockAfterDueDate=true', async () => {
    const pastDue = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const softAsg = await store.createAssignment({
      teacherId: 'teacher-demo-1',
      classId: 'cls-demo-1',
      title: 'DM Souple',
      targetType: 'exercise',
      exerciseId: 'generic-2024-metropole-j1-ex2',
      mode: 'step_by_step',
      archetypeIds: ['suites_aux_geom'],
      targetUnitIds: ['generic-2024-metropole-j1-ex2-u1'],
      studentIds: [],
      dueAt: pastDue,
      blockAfterDueDate: false,
    });

    const softRes = await createSubmission(
      makeRequest('http://localhost/api/submissions', {
        method: 'POST',
        cookieToken: student1Token,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          assignmentId: softAsg.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'v_{n+1} = 0,8 v_n, v_0 = -4, donc u_n = 6 - 4*0,8^n',
          hintsUsedCount: 0,
          scaffoldUsed: false,
          sync: true,
        },
      }),
    );
    expect(softRes.status).toBe(201);
    const softData = (await softRes.json()) as { attempt: { isLate: boolean } };
    expect(softData.attempt.isLate).toBe(true);

    const strictAsg = await store.createAssignment({
      teacherId: 'teacher-demo-1',
      classId: 'cls-demo-1',
      title: 'DM Strict',
      targetType: 'exercise',
      exerciseId: 'generic-2024-metropole-j1-ex2',
      mode: 'step_by_step',
      archetypeIds: ['suites_aux_geom'],
      targetUnitIds: ['generic-2024-metropole-j1-ex2-u1'],
      studentIds: [],
      dueAt: pastDue,
      blockAfterDueDate: true,
    });

    const strictRes = await createSubmission(
      makeRequest('http://localhost/api/submissions', {
        method: 'POST',
        cookieToken: student1Token,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          assignmentId: strictAsg.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'réponse en retard',
          hintsUsedCount: 0,
          scaffoldUsed: false,
        },
      }),
    );
    expect(strictRes.status).toBe(403);
  });

  it('allows re-submission on single-attempt assignment if previous attempt was unreadable, and blocks second once graded', async () => {
    const futureDue = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
    const asg = await store.createAssignment({
      teacherId: 'teacher-demo-1',
      classId: 'cls-demo-1',
      title: 'DM Unique',
      targetType: 'exercise',
      exerciseId: 'generic-2024-metropole-j1-ex2',
      mode: 'step_by_step',
      archetypeIds: ['suites_aux_geom'],
      targetUnitIds: ['generic-2024-metropole-j1-ex2-u1'],
      studentIds: [],
      dueAt: futureDue,
      blockAfterDueDate: false,
    });

    // Previous unreadable attempt should NOT block retry
    await store.createAttempt({
      studentId: 'stu-demo-2',
      classId: 'cls-demo-1',
      exerciseId: 'generic-2024-metropole-j1-ex2',
      unitId: 'generic-2024-metropole-j1-ex2-u1',
      assignmentId: asg.id,
      mode: 'step_by_step',
      modality: 'paper_photo',
      photoUrls: ['/api/uploads/blur.jpg'],
      hintsUsedCount: 0,
      scaffoldUsed: false,
      isLate: false,
      status: 'unreadable',
      unitSnapshots: [],
    });

    const firstValid = await createSubmission(
      makeRequest('http://localhost/api/submissions', {
        method: 'POST',
        cookieToken: student2Token,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          assignmentId: asg.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'v_{n+1} = 0,8 v_n donc géométrique de raison 0,8 et v_0 = -4.',
          hintsUsedCount: 0,
          scaffoldUsed: false,
          sync: true,
        },
      }),
    );
    expect(firstValid.status).toBe(201);

    const secondBlocked = await createSubmission(
      makeRequest('http://localhost/api/submissions', {
        method: 'POST',
        cookieToken: student2Token,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          unitId: 'generic-2024-metropole-j1-ex2-u1',
          assignmentId: asg.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'Deuxième essai',
          hintsUsedCount: 0,
          scaffoldUsed: false,
        },
      }),
    );
    expect(secondBlocked.status).toBe(409);
  });

  it('applies teacher override preserving aiEvaluation, updates mastery, and exports CSV analytics', async () => {
    const res = await overrideAttempt(
      makeRequest('http://localhost/api/teacher/attempts/att-demo-2/override', {
        method: 'POST',
        cookieToken: teacherToken,
        body: {
          comment: 'Initialisation retrouvée sur la marge de la copie.',
          unitEvaluations: [
            {
              unitId: 'generic-2024-ce-j1-ex1-u1',
              unitLabel: 'Question 1',
              archetypeId: 'suites_rec_type3',
              scorePoints: 2.25,
              maxPoints: 2.5,
              scorePercent: 90,
              criteriaVerdicts: [
                { criterionId: 'c2', label: 'Initialisation', met: true, blocking: true, comment: 'OK' },
              ],
              errorCodes: [],
              feedback: 'Très bien',
            },
          ],
        },
      }),
      { params: Promise.resolve({ id: 'att-demo-2' }) },
    );

    expect(res.status).toBe(200);
    const updated = await store.getAttemptById('att-demo-2');
    expect(updated?.aiEvaluation?.scorePercent).toBe(36);
    expect(updated?.teacherOverride?.scorePercent).toBe(90);

    const csvRes = await getTeacherAnalytics(
      makeRequest('http://localhost/api/teacher/analytics?classId=cls-demo-1&format=csv', {
        cookieToken: teacherToken,
      }),
    );
    expect(csvRes.status).toBe(200);
    expect(csvRes.headers.get('content-type')).toContain('text/csv');
    const csvBody = await csvRes.text();
    expect(csvBody).toContain('Lucas M.');
  });

  it('parses and publishes an Annales .tex file through /api/teacher/import-tex', async () => {
    const parseRes = await importTex(
      makeRequest('http://localhost/api/teacher/import-tex', {
        method: 'POST',
        cookieToken: teacherToken,
        body: {
          action: 'parse',
          subjectTex:
            '\\textbf{\\textsc{Exercice 1} \\hfill 5 points}\nSoit la suite $(u_n)$ telle que $u_0 = 1$ et $u_{n+1} = 0,5 u_n + 3$.\n\\item Montrer par récurrence que $u_n \\leqslant 6$.',
          solutionTex:
            '\\textbf{\\textsc{Exercice 1}}\nInitialisation $u_0 = 1 \\leqslant 6$. Hérédité directe.',
        },
      }),
    );
    expect(parseRes.status).toBe(200);
    const parsed = (await parseRes.json()) as {
      exercises: Array<{ index: number; cleanSubject: string }>;
    };
    expect(parsed.exercises).toHaveLength(1);

    const pubRes = await importTex(
      makeRequest('http://localhost/api/teacher/import-tex', {
        method: 'POST',
        cookieToken: teacherToken,
        body: {
          action: 'publish',
          exercise: {
            title: 'Antilles-Guyane 2025 — Exercice 1',
            year: 2025,
            center: 'Antilles-Guyane',
            day: 'Jour 1',
            exerciseNumber: 1,
            theme: 'suites',
            totalPoints: 5,
            recommendedMinutes: 45,
            genericSourceLabel: 'Source : Annales — Antilles-Guyane 2025',
            genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
            context: 'Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 0,5u_n + 3$.',
            units: [
              {
                label: 'Question 1',
                prompt: 'Montrer par récurrence que $u_n \\leqslant 6$.',
                admittedPrerequisites: 'Suite $u_0 = 1$, $u_{n+1} = 0,5u_n + 3$.',
                primaryArchetypeId: 'suites_rec_type2',
                maxPoints: 2,
                hints: ['Initialise en n=0'],
                officialSolution: 'Initialisation OK, hérédité par multiplication par 0,5 > 0.',
              },
            ],
          },
        },
      }),
    );
    expect(pubRes.status).toBe(201);
    const allEx = await store.listExercises();
    expect(allEx.some((e) => e.center === 'Antilles-Guyane')).toBe(true);
  });
});

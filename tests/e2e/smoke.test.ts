import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { LocalJsonDataStore } from '@/lib/storage/local-store';
import { setDataStoreForTests } from '@/lib/storage';
import { SESSION_COOKIE_NAME } from '@/lib/auth/session';

import { POST as teacherLogin } from '@/app/api/auth/teacher/route';
import { POST as studentLogin } from '@/app/api/auth/student/route';
import { POST as createClass } from '@/app/api/teacher/classes/route';
import { POST as classAction } from '@/app/api/teacher/classes/[id]/route';
import { POST as createAssignment } from '@/app/api/teacher/assignments/route';
import { POST as submitAttempt } from '@/app/api/submissions/route';
import { POST as createQr } from '@/app/api/qr-bridge/route';
import { POST as uploadQrPhoto } from '@/app/api/qr-bridge/[token]/upload/route';
import { GET as getStudentDashboard } from '@/app/api/student/dashboard/route';
import { GET as getTeacherAnalytics } from '@/app/api/teacher/analytics/route';
import { POST as overrideAttempt } from '@/app/api/teacher/attempts/[id]/override/route';
import { POST as importTex } from '@/app/api/teacher/import-tex/route';

function req(
  url: string,
  options: { method?: string; body?: unknown; cookie?: string } = {},
): NextRequest {
  const headers = new Headers();
  if (options.body !== undefined) headers.set('content-type', 'application/json');
  if (options.cookie) headers.set('cookie', `${SESSION_COOKIE_NAME}=${options.cookie}`);
  return new NextRequest(url, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

describe('End-to-End Vertical Slice Smoke Test', () => {
  let store: LocalJsonDataStore;

  beforeEach(() => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-e2e-'));
    store = new LocalJsonDataStore(dir);
    setDataStoreForTests(store);
  });

  afterEach(() => {
    setDataStoreForTests(null);
  });

  it('completes full classroom lifecycle: teacher setup -> student online + QR Bac blanc -> remediation -> teacher analytics/override -> Annales .tex import', async () => {
    // 1. Teacher login, create class, bulk import 2 students, assign Recurrence Type 3
    const tLoginRes = await teacherLogin(
      req('http://localhost/api/auth/teacher', {
        method: 'POST',
        body: { email: 'prof@lycee.fr', password: 'demo1234' },
      }),
    );
    expect(tLoginRes.status).toBe(200);
    const teacherCookie = tLoginRes.cookies.get(SESSION_COOKIE_NAME)?.value;
    expect(teacherCookie).toBeTruthy();

    const clsRes = await createClass(
      req('http://localhost/api/teacher/classes', {
        method: 'POST',
        cookie: teacherCookie,
        body: { name: 'Terminale Spé E2E' },
      }),
    );
    expect(clsRes.status).toBe(201);
    const { class: createdClass } = (await clsRes.json()) as {
      class: { id: string; code: string };
    };

    const bulkRes = await classAction(
      req(`http://localhost/api/teacher/classes/${createdClass.id}`, {
        method: 'POST',
        cookie: teacherCookie,
        body: { action: 'bulk_add_students', names: ['Inès B.', 'Théo V.'] },
      }),
      { params: Promise.resolve({ id: createdClass.id }) },
    );
    expect(bulkRes.status).toBe(201);
    const { students } = (await bulkRes.json()) as {
      students: Array<{ id: string; identifier: string; pin: string }>;
    };
    const ines = students[0];

    const asgRes = await createAssignment(
      req('http://localhost/api/teacher/assignments', {
        method: 'POST',
        cookie: teacherCookie,
        body: {
          classId: createdClass.id,
          title: 'Mission Récurrence Type 3',
          targetType: 'archetypes',
          mode: 'step_by_step',
          archetypeIds: ['suites_rec_type3'],
          dueAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        },
      }),
    );
    expect(asgRes.status).toBe(201);

    // 2. Student login (email-free: classCode + identifier + PIN)
    const sLoginRes = await studentLogin(
      req('http://localhost/api/auth/student', {
        method: 'POST',
        body: {
          classCode: createdClass.code,
          identifier: ines.identifier,
          pin: ines.pin,
        },
      }),
    );
    expect(sLoginRes.status).toBe(200);
    const studentCookie = sLoginRes.cookies.get(SESSION_COOKIE_NAME)?.value;
    expect(studentCookie).toBeTruthy();

    // 3. Student submits online answer missing monotonicity -> triggers remediation
    const sub1Res = await submitAttempt(
      req('http://localhost/api/submissions', {
        method: 'POST',
        cookie: studentCookie,
        body: {
          exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
          unitId: 'generic-2024-ce-j1-ex1-u1',
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'Pour tout n, 1 <= u_n <= 3 donc vrai.',
          hintsUsedCount: 0,
          scaffoldUsed: false,
          sync: true,
        },
      }),
    );
    expect(sub1Res.status).toBe(201);
    const sub1Data = (await sub1Res.json()) as {
      attempt: { id: string; status: string };
    };
    expect(sub1Data.attempt.status).toBe('graded');

    // 4. Student uses QR bridge to upload 2 handwritten pages for a Bac blanc full exercise
    const qrRes = await createQr(
      req('http://localhost/api/qr-bridge', {
        method: 'POST',
        cookie: studentCookie,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          mode: 'bac_blanc',
          maxPages: 4,
        },
      }),
    );
    expect(qrRes.status).toBe(201);
    const { token: qrToken } = (await qrRes.json()) as { token: string };

    const tinyJpeg = `data:image/jpeg;base64,${Buffer.from('mock-jpeg-page').toString('base64')}`;
    const up1 = await uploadQrPhoto(
      req(`http://localhost/api/qr-bridge/${qrToken}/upload`, {
        method: 'POST',
        body: { photoDataUrl: tinyJpeg, finalize: false },
      }),
      { params: Promise.resolve({ token: qrToken }) },
    );
    expect(up1.status).toBe(201);

    const up2 = await uploadQrPhoto(
      req(`http://localhost/api/qr-bridge/${qrToken}/upload`, {
        method: 'POST',
        body: { photoDataUrl: tinyJpeg, finalize: true },
      }),
      { params: Promise.resolve({ token: qrToken }) },
    );
    expect(up2.status).toBe(201);
    const { uploadedPhotoUrls } = (await up2.json()) as {
      uploadedPhotoUrls: string[];
    };
    expect(uploadedPhotoUrls).toHaveLength(2);

    const bacRes = await submitAttempt(
      req('http://localhost/api/submissions', {
        method: 'POST',
        cookie: studentCookie,
        body: {
          exerciseId: 'generic-2024-metropole-j1-ex2',
          mode: 'bac_blanc',
          modality: 'paper_photo',
          photoUrls: uploadedPhotoUrls,
          durationSeconds: 1800,
          sync: true,
        },
      }),
    );
    expect(bacRes.status).toBe(201);

    // Check student dashboard shows remediation + estimated Bac score
    const dashRes = await getStudentDashboard(
      req('http://localhost/api/student/dashboard', { cookie: studentCookie }),
    );
    expect(dashRes.status).toBe(200);
    const dash = (await dashRes.json()) as {
      stats: { estimatedBacScore: number | null };
      remediationQueue: Array<{ archetypeId: string }>;
    };
    expect(dash.stats.estimatedBacScore).not.toBeNull();
    expect(
      dash.remediationQueue.some((r) => r.archetypeId === 'suites_rec_type3'),
    ).toBe(true);

    // 5. Teacher views analytics + CSV + applies override on sub1
    const analyticsRes = await getTeacherAnalytics(
      req(`http://localhost/api/teacher/analytics?classId=${createdClass.id}`, {
        cookie: teacherCookie,
      }),
    );
    expect(analyticsRes.status).toBe(200);

    const ovRes = await overrideAttempt(
      req(`http://localhost/api/teacher/attempts/${sub1Data.attempt.id}/override`, {
        method: 'POST',
        cookie: teacherCookie,
        body: {
          comment: 'Rédaction vérifiée en classe.',
          unitEvaluations: [
            {
              unitId: 'generic-2024-ce-j1-ex1-u1',
              unitLabel: 'Question 1',
              archetypeId: 'suites_rec_type3',
              scorePoints: 2.0,
              maxPoints: 2.5,
              scorePercent: 80,
              criteriaVerdicts: [],
              errorCodes: [],
              feedback: 'Validé par le prof',
            },
          ],
        },
      }),
      { params: Promise.resolve({ id: sub1Data.attempt.id }) },
    );
    expect(ovRes.status).toBe(200);

    // 6. Teacher imports & publishes a new Annales .tex exam
    const pubRes = await importTex(
      req('http://localhost/api/teacher/import-tex', {
        method: 'POST',
        cookie: teacherCookie,
        body: {
          action: 'publish',
          exercise: {
            title: 'La Réunion 2025 — Exercice 1',
            year: 2025,
            center: 'La Réunion',
            day: 'Jour 1',
            exerciseNumber: 1,
            theme: 'suites',
            totalPoints: 5,
            recommendedMinutes: 45,
            genericSourceLabel: 'Source : Annales — La Réunion 2025',
            genericUrl: 'https://www.generic.fr/Annales-Terminale-Generale',
            context: 'On considère la suite $(u_n)$ définie par $u_0 = 3$.',
            units: [
              {
                label: 'Question 1',
                prompt: 'Montrer par récurrence que $u_n \\geqslant 1$.',
                admittedPrerequisites: 'Suite $u_0 = 3$.',
                primaryArchetypeId: 'suites_rec_type2',
                maxPoints: 2.5,
                hints: ['Initialise pour n=0'],
                officialSolution: 'Initialisation et hérédité directe.',
              },
            ],
          },
        },
      }),
    );
    expect(pubRes.status).toBe(201);
  }, 15000);
});

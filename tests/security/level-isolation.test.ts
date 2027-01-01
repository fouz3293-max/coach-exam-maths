import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest } from 'next/server';
import { LocalJsonDataStore } from '@/lib/storage/local-store';
import { setDataStoreForTests } from '@/lib/storage';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth/session';
import { getThemeLevel, type Archetype, type Exercise } from '@/domain/types';

import { GET as getStudentDashboard } from '@/app/api/student/dashboard/route';
import { GET as getExercises } from '@/app/api/exercises/route';
import { POST as submitAttempt } from '@/app/api/submissions/route';

function makeReq(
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

describe('Unified Student Access (Bac & Brevet without level lock)', () => {
  let tempDir: string;
  let store: LocalJsonDataStore;
  let bacStudentCookie: string;
  let brevetStudentCookie: string;

  beforeEach(async () => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'coach-level-open-'));
    store = new LocalJsonDataStore(
      path.join(tempDir, 'store.json'),
      path.join(tempDir, 'uploads'),
    );
    setDataStoreForTests(store);

    const bacClass = await store.createClass('teacher-demo-1', 'Terminale Spé Test', 20);
    const brevetClass = await store.createClass('teacher-demo-1', '3ème Brevet A', 20);

    const [bacStudent] = await store.bulkCreateStudents(bacClass.id, ['Alice Term']);
    const [brevetStudent] = await store.bulkCreateStudents(brevetClass.id, ['Léo 3e']);

    bacStudentCookie = createSessionToken({
      role: 'student',
      studentId: bacStudent.id,
      classId: bacClass.id,
      displayName: bacStudent.displayName,
    });
    brevetStudentCookie = createSessionToken({
      role: 'student',
      studentId: brevetStudent.id,
      classId: brevetClass.id,
      displayName: brevetStudent.displayName,
    });
  });

  afterEach(() => {
    setDataStoreForTests(null);
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('returns both Bac and Brevet exercises/archetypes to 3ème and Terminale students', async () => {
    for (const [cookie, expectedDefault] of [
      [brevetStudentCookie, 'brevet'],
      [bacStudentCookie, 'bac'],
    ] as const) {
      const dashRes = await getStudentDashboard(
        makeReq('http://localhost/api/student/dashboard', { cookie }),
      );
      expect(dashRes.status).toBe(200);
      const dash = (await dashRes.json()) as {
        student: { level: string };
        exercises: Exercise[];
        archetypes: Archetype[];
      };
      expect(dash.student.level).toBe(expectedDefault);
      expect(dash.archetypes).toHaveLength(81);
      expect(dash.exercises.some((e) => getThemeLevel(e.theme) === 'bac')).toBe(true);
      expect(dash.exercises.some((e) => getThemeLevel(e.theme) === 'brevet')).toBe(true);

      const exRes = await getExercises(
        makeReq('http://localhost/api/exercises', { cookie }),
      );
      expect(exRes.status).toBe(200);
      const exJson = (await exRes.json()) as { exercises: Exercise[]; archetypes: Archetype[] };
      expect(exJson.archetypes).toHaveLength(81);
    }
  });

  it('allows cross-level submissions (3ème -> Bac and Terminale -> Brevet)', async () => {
    const all = await store.listExercises();
    const bacEx = all.find((e) => getThemeLevel(e.theme) === 'bac');
    const brevetEx = all.find((e) => getThemeLevel(e.theme) === 'brevet');
    expect(bacEx).toBeDefined();
    expect(brevetEx).toBeDefined();

    const r1 = await submitAttempt(
      makeReq('http://localhost/api/submissions', {
        method: 'POST',
        cookie: brevetStudentCookie,
        body: {
          exerciseId: bacEx!.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'Tentative libre sur un exercice du Bac',
        },
      }),
    );
    expect(r1.status).toBe(201);

    const r2 = await submitAttempt(
      makeReq('http://localhost/api/submissions', {
        method: 'POST',
        cookie: bacStudentCookie,
        body: {
          exerciseId: brevetEx!.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'Tentative libre sur un exercice du Brevet',
        },
      }),
    );
    expect(r2.status).toBe(201);
  });
});

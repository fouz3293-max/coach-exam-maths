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

describe('Student Level Isolation (3ème, 1ère G, 1ère Techno, Terminale Spé)', () => {
  let tempDir: string;
  let store: LocalJsonDataStore;
  let bacStudentCookie: string;
  let pgenStudentCookie: string;
  let ptechStudentCookie: string;
  let brevetStudentCookie: string;

  beforeEach(async () => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'coach-level-iso-'));
    store = new LocalJsonDataStore(
      path.join(tempDir, 'store.json'),
      path.join(tempDir, 'uploads'),
    );
    setDataStoreForTests(store);

    const bacClass = await store.createClass('teacher-demo-1', 'Terminale Spé Test', 20);
    const pgenClass = await store.createClass('teacher-demo-1', 'Première Générale Test', 20);
    const ptechClass = await store.createClass('teacher-demo-1', 'Première Techno STMG', 20);
    const brevetClass = await store.createClass('teacher-demo-1', '3ème Brevet A', 20);

    const [bacStudent] = await store.bulkCreateStudents(bacClass.id, ['Alice Term']);
    const [pgenStudent] = await store.bulkCreateStudents(pgenClass.id, ['Clara 1G']);
    const [ptechStudent] = await store.bulkCreateStudents(ptechClass.id, ['Inès 1T']);
    const [brevetStudent] = await store.bulkCreateStudents(brevetClass.id, ['Léo 3e']);

    bacStudentCookie = createSessionToken({
      role: 'student',
      studentId: bacStudent.id,
      classId: bacClass.id,
      displayName: bacStudent.displayName,
    });
    pgenStudentCookie = createSessionToken({
      role: 'student',
      studentId: pgenStudent.id,
      classId: pgenClass.id,
      displayName: pgenStudent.displayName,
    });
    ptechStudentCookie = createSessionToken({
      role: 'student',
      studentId: ptechStudent.id,
      classId: ptechClass.id,
      displayName: ptechStudent.displayName,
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

  it('returns only matching level exercises & archetypes on dashboard and /api/exercises', async () => {
    const cases = [
      { cookie: brevetStudentCookie, level: 'brevet', archCount: 28 },
      { cookie: pgenStudentCookie, level: 'premiere_gen', archCount: 14 },
      { cookie: ptechStudentCookie, level: 'premiere_techno', archCount: 10 },
      { cookie: bacStudentCookie, level: 'bac', archCount: 29 },
    ] as const;

    for (const c of cases) {
      const dashRes = await getStudentDashboard(
        makeReq('http://localhost/api/student/dashboard', { cookie: c.cookie }),
      );
      expect(dashRes.status).toBe(200);
      const dash = (await dashRes.json()) as {
        student: { level: string };
        exercises: Exercise[];
        archetypes: Archetype[];
      };
      expect(dash.student.level).toBe(c.level);
      expect(dash.archetypes).toHaveLength(c.archCount);
      expect(dash.exercises.length).toBeGreaterThan(20);
      expect(dash.exercises.every((e) => getThemeLevel(e.theme) === c.level)).toBe(true);
      expect(dash.archetypes.every((a) => getThemeLevel(a.theme) === c.level)).toBe(true);

      const exRes = await getExercises(
        makeReq('http://localhost/api/exercises', { cookie: c.cookie }),
      );
      expect(exRes.status).toBe(200);
      const exJson = (await exRes.json()) as { exercises: Exercise[]; archetypes: Archetype[] };
      expect(exJson.exercises.every((e) => getThemeLevel(e.theme) === c.level)).toBe(true);
      expect(exJson.archetypes.every((a) => getThemeLevel(a.theme) === c.level)).toBe(true);
    }
  });

  it('blocks cross-level submissions with HTTP 403', async () => {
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
          onlineAnswer: 'Tentative sur un exercice du Bac',
        },
      }),
    );
    expect(r1.status).toBe(403);

    const r2 = await submitAttempt(
      makeReq('http://localhost/api/submissions', {
        method: 'POST',
        cookie: bacStudentCookie,
        body: {
          exerciseId: brevetEx!.id,
          mode: 'step_by_step',
          modality: 'online',
          onlineAnswer: 'Tentative sur un exercice du Brevet',
        },
      }),
    );
    expect(r2.status).toBe(403);
  });
});

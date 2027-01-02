import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { NextRequest } from 'next/server';
import { LocalJsonDataStore } from '@/lib/storage/local-store';
import { setDataStoreForTests } from '@/lib/storage';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth/session';
import {
  getFreeArchetypeIdForLevel,
  hasStudentFullAccess,
  hasTeacherFullAccess,
  isArchetypeUnlockedForStudent,
} from '@/lib/billing/access';
import { verifyStripeWebhookSignature } from '@/lib/billing/stripe';
import { POST as submitAttempt } from '@/app/api/submissions/route';

function makeStudentReq(studentId: string, classId: string, body: unknown): NextRequest {
  const token = createSessionToken({
    role: 'student',
    studentId,
    classId,
    displayName: 'Test Student',
  });
  return new NextRequest('http://localhost/api/submissions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Cookie: `${SESSION_COOKIE_NAME}=${token}`,
    },
    body: JSON.stringify(body),
  });
}

describe('Billing access control, free trial paywall, and Stripe webhook security', () => {
  let tmpDir: string;
  let store: LocalJsonDataStore;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'coach-billing-'));
    store = new LocalJsonDataStore(tmpDir);
    setDataStoreForTests(store);
  });

  afterEach(() => {
    setDataStoreForTests(null);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('grants full access to school-licensed teachers & students, and restricts unpaid students to 1st archetype (402 on locked)', async () => {
    const school = await store.createSchool({
      name: 'Lycée Test',
      city: 'Lyon',
      contactEmail: 'dir@lycee-test.fr',
      inviteCode: 'LYCEE-TEST-26',
      licenseStatus: 'active',
      maxStudents: 100,
      maxTeachers: 10,
    });

    const paidTeacher = await store.createTeacher(
      'paid@lycee-test.fr',
      'Prof Licence',
      'pass1234',
    );
    await store.updateTeacherBilling(paidTeacher.id, {
      schoolId: school.id,
      plan: 'school_license',
      subscriptionStatus: 'active',
    });
    const updatedPaidTeacher = await store.getTeacherById(paidTeacher.id);
    expect(hasTeacherFullAccess(updatedPaidTeacher, school)).toBe(true);

    // Unpaid teacher & unpaid student
    const freeTeacher = await store.createTeacher(
      'free@autre.fr',
      'Prof Essai',
      'pass1234',
    );
    expect(hasTeacherFullAccess(freeTeacher, null)).toBe(false);

    const cls = await store.createClass(freeTeacher.id, 'Term Essai');
    const student = await store.registerStudentWithPin(cls.id, 'Alice Free', '1234');
    expect(hasStudentFullAccess(student, freeTeacher, null)).toBe(false);

    const allArchetypes = await store.listArchetypes();
    const bacArchetypes = allArchetypes.filter((a) =>
      ['suites', 'analyse', 'probabilites', 'espace'].includes(a.theme),
    );
    const freeId = getFreeArchetypeIdForLevel('bac', bacArchetypes);
    expect(freeId).toBeTruthy();
    expect(isArchetypeUnlockedForStudent(freeId!, 'bac', bacArchetypes, false)).toBe(
      true,
    );

    const allExercises = await store.listExercises();
    const lockedExercise = allExercises.find(
      (ex) =>
        ex.theme === 'analyse' &&
        ex.units.some((u) => u.primaryArchetypeId !== freeId),
    )!;
    const lockedUnit = lockedExercise.units.find(
      (u) => u.primaryArchetypeId !== freeId,
    )!;

    // Submitting a locked exercise returns 402 Payment Required
    const blockedRes = await submitAttempt(
      makeStudentReq(student.id, cls.id, {
        exerciseId: lockedExercise.id,
        unitId: lockedUnit.id,
        mode: 'step_by_step',
        modality: 'online',
        onlineAnswer: 'Ma réponse de test',
      }),
    );
    expect(blockedRes.status).toBe(402);

    // Activating individual student subscription unlocks access
    const paidStudent = await store.updateStudentBilling(student.id, {
      billingType: 'individual',
      subscriptionStatus: 'active',
      plan: 'student_monthly',
    });
    expect(hasStudentFullAccess(paidStudent, freeTeacher, null)).toBe(true);
  });

  it('verifies Stripe webhook HMAC-SHA256 signatures strictly', () => {
    const secret = 'whsec_test_secret_123';
    const payload = JSON.stringify({ id: 'evt_1', type: 'checkout.session.completed' });
    const ts = '1700000000';
    const sigHex = crypto
      .createHmac('sha256', secret)
      .update(`${ts}.${payload}`, 'utf8')
      .digest('hex');

    expect(
      verifyStripeWebhookSignature(payload, `t=${ts},v1=${sigHex}`, secret),
    ).toBe(true);
    expect(
      verifyStripeWebhookSignature(`${payload} `, `t=${ts},v1=${sigHex}`, secret),
    ).toBe(false);
    expect(verifyStripeWebhookSignature(payload, null, secret)).toBe(false);
  });
});

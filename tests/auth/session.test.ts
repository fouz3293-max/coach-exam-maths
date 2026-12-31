import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createSessionToken, verifySessionToken } from '@/lib/auth/session';
import { issueQrUploadToken, validateAndAttachQrPhoto } from '@/lib/auth/qr-tokens';
import { LocalJsonDataStore } from '@/lib/storage/local-store';

describe('HMAC Session & QR Upload Bridge Tokens (Review Focus #3)', () => {
  it('signs and verifies student session without email and rejects tampered tokens', () => {
    const token = createSessionToken({
      role: 'student',
      studentId: 'stu-1',
      classId: 'cls-1',
      displayName: 'Lucas M.',
    });
    const decoded = verifySessionToken(token);
    expect(decoded).toMatchObject({
      role: 'student',
      studentId: 'stu-1',
      classId: 'cls-1',
      displayName: 'Lucas M.',
    });

    const tampered = `${token.slice(0, -4)}AAAA`;
    expect(verifySessionToken(tampered)).toBeNull();
  });

  it('works in NODE_ENV=production without SESSION_SECRET and sets Secure based on HTTPS vs localhost HTTP while preserving SameSite=Lax', async () => {
    const prevEnv = process.env.NODE_ENV;
    const prevSecret = process.env.SESSION_SECRET;
    try {
      (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
      delete process.env.SESSION_SECRET;

      const { buildSessionCookieHeader } = await import('@/lib/auth/session');
      const token = createSessionToken({
        role: 'teacher',
        teacherId: 'teacher-demo-1',
        name: 'Prof',
        email: 'prof@lycee.fr',
      });
      expect(verifySessionToken(token)?.role).toBe('teacher');

      const httpsHeader = buildSessionCookieHeader(token, { isSecureRequest: true });
      expect(httpsHeader.secure).toBe(true);
      expect(httpsHeader.sameSite).toBe('lax');

      const localhostHttpHeader = buildSessionCookieHeader(token, { isSecureRequest: false });
      expect(localhostHttpHeader.secure).toBe(false);
      expect(localhostHttpHeader.sameSite).toBe('lax');

      const { isRequestSecure } = await import('@/lib/auth/session');
      // Remote production host must stay Secure=true even if client spoofs X-Forwarded-Proto: http
      const spoofedRemote = isRequestSecure({
        headers: new Headers({
          host: 'fouz3293-max-coach-e-8pv0.bolt.host',
          'x-forwarded-proto': 'http',
        }),
        url: 'http://fouz3293-max-coach-e-8pv0.bolt.host/api/auth/student',
      });
      expect(spoofedRemote).toBe(true);

      // Localhost HTTP in production (local next start) is allowed Secure=false
      const localStart = isRequestSecure({
        headers: new Headers({ host: 'localhost:3000' }),
        url: 'http://localhost:3000/api/auth/student',
      });
      expect(localStart).toBe(false);
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = prevEnv;
      if (prevSecret !== undefined) {
        process.env.SESSION_SECRET = prevSecret;
      }
    }
  });

  it('does not crash in NODE_ENV=production when real Supabase is configured without SESSION_SECRET (uses demo fallback key)', () => {
    const prevEnv = process.env.NODE_ENV;
    const prevSecret = process.env.SESSION_SECRET;
    const prevUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const prevAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    const prevService = process.env.SUPABASE_SERVICE_ROLE_KEY;
    try {
      (process.env as Record<string, string | undefined>).NODE_ENV = 'production';
      delete process.env.SESSION_SECRET;
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon-key';
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'service-key';

      // Should not throw: fall back to the demo key so login never 500s on
      // deployments (e.g. Bolt) that don't set SESSION_SECRET.
      const token = createSessionToken({
        role: 'teacher',
        teacherId: 't-1',
        name: 'Prof',
        email: 'prof@lycee.fr',
      });
      expect(token).toBeTruthy();
      expect(verifySessionToken(token)?.role).toBe('teacher');
    } finally {
      (process.env as Record<string, string | undefined>).NODE_ENV = prevEnv;
      if (prevSecret !== undefined) process.env.SESSION_SECRET = prevSecret;
      else delete process.env.SESSION_SECRET;
      if (prevUrl !== undefined) process.env.NEXT_PUBLIC_SUPABASE_URL = prevUrl;
      else delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      if (prevAnon !== undefined) process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = prevAnon;
      else delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (prevService !== undefined) process.env.SUPABASE_SERVICE_ROLE_KEY = prevService;
      else delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    }
  });

  it('rejects expired (>10 min) QR upload tokens with code expired', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-qr-exp-'));
    const store = new LocalJsonDataStore(dir);
    const issued = await issueQrUploadToken(
      store,
      {
        studentId: 'stu-demo-1',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        unitId: 'generic-2024-metropole-j1-ex2-u1',
        mode: 'step_by_step',
        maxPages: 1,
      },
      new Date('2026-12-27T10:00:00.000Z'),
    );

    const res = await validateAndAttachQrPhoto(
      store,
      issued.token,
      Buffer.from('fake-jpeg-bytes'),
      'image/jpeg',
      true,
      new Date('2026-12-27T10:11:00.000Z'),
    );

    expect(res).toEqual({ ok: false, code: 'expired' });
  });

  it('rejects already-consumed single-use QR upload tokens with code used', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-qr-used-'));
    const store = new LocalJsonDataStore(dir);
    const now = new Date('2026-12-27T10:00:00.000Z');
    const issued = await issueQrUploadToken(
      store,
      {
        studentId: 'stu-demo-1',
        classId: 'cls-demo-1',
        exerciseId: 'generic-2024-metropole-j1-ex2',
        mode: 'step_by_step',
        maxPages: 1,
      },
      now,
    );

    const first = await validateAndAttachQrPhoto(
      store,
      issued.token,
      Buffer.from('page-1-bytes'),
      'image/jpeg',
      true,
      new Date('2026-12-27T10:02:00.000Z'),
    );
    expect(first.ok).toBe(true);

    const second = await validateAndAttachQrPhoto(
      store,
      issued.token,
      Buffer.from('page-2-bytes'),
      'image/jpeg',
      true,
      new Date('2026-12-27T10:03:00.000Z'),
    );
    expect(second).toEqual({ ok: false, code: 'used' });
  });

  it('returns actionable JSON error instead of unhandled 500 crash when storage throws during login', async () => {
    const { NextRequest } = await import('next/server');
    const { setDataStoreForTests } = await import('@/lib/storage');
    const { POST: teacherLogin } = await import('@/app/api/auth/teacher/route');

    const brokenStore = new LocalJsonDataStore(
      fs.mkdtempSync(path.join(os.tmpdir(), 'bac-broken-')),
    );
    brokenStore.authenticateTeacher = async () => {
      throw new Error('Could not find the table public.teachers in the schema cache (PGRST205)');
    };
    setDataStoreForTests(brokenStore);

    try {
      const req = new NextRequest('https://fouz3293-max-coach-e-8pv0.bolt.host/api/auth/teacher', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: 'prof@lycee.fr', password: 'demo1234' }),
      });
      const res = await teacherLogin(req);
      expect(res.status).toBe(503);
      const body = (await res.json()) as { error?: string };
      expect(body.error).toContain('Base de données non initialisée');
      expect(body.error).not.toContain('001_initial_schema.sql');
    } finally {
      setDataStoreForTests(null);
    }
  });
});

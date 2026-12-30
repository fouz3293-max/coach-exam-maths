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
});

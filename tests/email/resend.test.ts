import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  sendTeacherCredentialsEmail,
  sendStudentCredentialsEmail,
} from '@/lib/email/resend';

describe('Resend transactional email helper', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('degrades gracefully when RESEND_API_KEY is not set', async () => {
    delete process.env.RESEND_API_KEY;
    const res = await sendTeacherCredentialsEmail({
      email: 'prof@lycee.fr',
      name: 'Mme Dupont',
      teacherId: 'teacher-123',
    });
    expect(res.sent).toBe(false);
    expect(res.reason).toContain('RESEND_API_KEY');
  });

  it('sends teacher credentials email via Resend REST API with escaped HTML', async () => {
    process.env.RESEND_API_KEY = 're_test_123';
    process.env.NEXT_PUBLIC_APP_URL = 'https://coach-exam.bolt.host';

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: 'email_abc' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await sendTeacherCredentialsEmail({
      email: 'prof@lycee.fr',
      name: 'M. <Script>Test',
      teacherId: 'teacher-42',
    });

    expect(res).toEqual({ sent: true, id: 'email_abc' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    const body = JSON.parse(init.body as string);
    expect(body.to).toEqual(['prof@lycee.fr']);
    expect(body.html).toContain('M. &lt;Script&gt;Test');
    expect(body.html).toContain('prof@lycee.fr');
    expect(body.html).toContain('teacher-42');
    expect(body.html).toContain('https://coach-exam.bolt.host/prof/connexion');
  });

  it('sends student credentials email with classCode, identifier, and PIN', async () => {
    process.env.RESEND_API_KEY = 're_test_123';
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ id: 'email_stu_1' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await sendStudentCredentialsEmail({
      email: 'lucas@exemple.fr',
      displayName: 'Lucas Martin',
      identifier: 'lucas.martin',
      classCode: 'TERM-G1',
      className: 'Terminale G1',
      pin: '4821',
    });

    expect(res).toEqual({ sent: true, id: 'email_stu_1' });
    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body.to).toEqual(['lucas@exemple.fr']);
    expect(body.html).toContain('TERM-G1');
    expect(body.html).toContain('lucas.martin');
    expect(body.html).toContain('4821');
  });
});

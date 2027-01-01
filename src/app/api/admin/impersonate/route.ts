import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  isRequestSecure,
  verifySessionToken,
} from '@/lib/auth/session';
import { jsonError, requireAdmin } from '@/lib/api/guards';

const ADMIN_RETURN_COOKIE_NAME = 'coach_admin_return';

const ImpersonateSchema = z.discriminatedUnion('target', [
  z.object({
    target: z.literal('teacher'),
    teacherId: z.string().optional(),
  }),
  z.object({
    target: z.literal('student'),
    studentId: z.string().min(1),
  }),
  z.object({
    target: z.literal('admin'),
  }),
]);

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const parsed = ImpersonateSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError('Requête invalide.', 400);
  }

  const secure = isRequestSecure(req);
  const input = parsed.data;

  if (input.target === 'admin') {
    const returnToken = req.cookies.get(ADMIN_RETURN_COOKIE_NAME)?.value;
    const adminSession = verifySessionToken(returnToken);
    if (!adminSession || adminSession.role !== 'admin') {
      return jsonError('Session administrateur de retour introuvable.', 403);
    }
    const res = NextResponse.json({ ok: true, redirectTo: '/admin' });
    res.cookies.set(SESSION_COOKIE_NAME, returnToken!, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      secure,
    });
    res.cookies.set(ADMIN_RETURN_COOKIE_NAME, '', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
      secure,
    });
    return res;
  }

  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const currentAdminToken = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!currentAdminToken) {
    return jsonError('Jeton administrateur manquant.', 401);
  }

  const store = getDataStore();

  if (input.target === 'teacher') {
    const classes = await store.listAllClasses();
    const targetTeacherId =
      input.teacherId?.trim() || classes[0]?.teacherId || 'teacher-demo-1';

    const teacherToken = createSessionToken({
      role: 'teacher',
      teacherId: targetTeacherId,
      name: `Admin → Vue Enseignant`,
      email: auth.session.email,
    });

    const res = NextResponse.json({ ok: true, redirectTo: '/prof' });
    res.cookies.set(ADMIN_RETURN_COOKIE_NAME, currentAdminToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      secure,
    });
    res.cookies.set(SESSION_COOKIE_NAME, teacherToken, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
      secure,
    });
    return res;
  }

  const student = await store.getStudentById(input.studentId);
  if (!student) {
    return jsonError('Élève introuvable.', 404);
  }

  const studentToken = createSessionToken({
    role: 'student',
    studentId: student.id,
    classId: student.classId,
    displayName: student.displayName,
  });

  const res = NextResponse.json({ ok: true, redirectTo: '/eleve' });
  res.cookies.set(ADMIN_RETURN_COOKIE_NAME, currentAdminToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    secure,
  });
  res.cookies.set(SESSION_COOKIE_NAME, studentToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    secure,
  });
  return res;
}

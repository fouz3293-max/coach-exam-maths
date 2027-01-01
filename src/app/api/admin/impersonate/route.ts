import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getClassroomLevel } from '@/domain/types';
import { getDataStore } from '@/lib/storage';
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  isRequestSecure,
  verifySessionToken,
} from '@/lib/auth/session';
import { getSessionFromRequest, jsonError } from '@/lib/api/guards';

const ADMIN_RETURN_COOKIE_NAME = 'coach_admin_return';

const ImpersonateSchema = z.discriminatedUnion('target', [
  z.object({
    target: z.literal('teacher'),
    teacherId: z.string().optional(),
  }),
  z.object({
    target: z.literal('student'),
    studentId: z.string().optional(),
    level: z.enum(['brevet', 'premiere_gen', 'premiere_techno', 'bac']).optional(),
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

  const currentSession = getSessionFromRequest(req);
  const returnToken = req.cookies.get(ADMIN_RETURN_COOKIE_NAME)?.value;
  const returnAdminSession = verifySessionToken(returnToken);
  const isCurrentAdmin = currentSession?.role === 'admin';
  const hasValidReturnAdmin = returnAdminSession?.role === 'admin';

  if (!isCurrentAdmin && !hasValidReturnAdmin) {
    return jsonError('Accès réservé aux administrateurs.', 403);
  }

  const adminTokenToPreserve = isCurrentAdmin
    ? req.cookies.get(SESSION_COOKIE_NAME)?.value
    : returnToken;
  const adminEmail =
    currentSession?.role === 'admin'
      ? currentSession.email
      : returnAdminSession?.role === 'admin'
        ? returnAdminSession.email
        : '';

  if (!adminTokenToPreserve) {
    return jsonError('Jeton administrateur manquant.', 401);
  }

  if (input.target === 'admin') {
    const res = NextResponse.json({ ok: true, redirectTo: '/admin' });
    res.cookies.set(SESSION_COOKIE_NAME, adminTokenToPreserve, {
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

  const store = getDataStore();

  if (input.target === 'teacher') {
    const classes = await store.listAllClasses();
    const targetTeacherId =
      input.teacherId?.trim() || classes[0]?.teacherId || 'teacher-demo-1';

    const teacherToken = createSessionToken({
      role: 'teacher',
      teacherId: targetTeacherId,
      name: 'Admin → Vue Enseignant',
      email: adminEmail,
    });

    const res = NextResponse.json({ ok: true, redirectTo: '/prof' });
    res.cookies.set(ADMIN_RETURN_COOKIE_NAME, adminTokenToPreserve, {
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

  let student = input.studentId
    ? await store.getStudentById(input.studentId)
    : undefined;

  if (!student && input.level) {
    const [allClasses, allStudents] = await Promise.all([
      store.listAllClasses(),
      store.listAllStudents(),
    ]);
    const matchingClassIds = new Set(
      allClasses
        .filter((c) => getClassroomLevel(c) === input.level)
        .map((c) => c.id),
    );
    student = allStudents.find((s) => matchingClassIds.has(s.classId));
  }

  if (!student) {
    student = (await store.listAllStudents())[0];
  }
  if (!student) {
    return jsonError('Aucun élève disponible dans la base.', 404);
  }

  const studentToken = createSessionToken({
    role: 'student',
    studentId: student.id,
    classId: student.classId,
    displayName: student.displayName,
  });

  const res = NextResponse.json({ ok: true, redirectTo: '/eleve' });
  res.cookies.set(ADMIN_RETURN_COOKIE_NAME, adminTokenToPreserve, {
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

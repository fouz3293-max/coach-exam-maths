import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import {
  buildSessionCookieHeader,
  createSessionToken,
} from '@/lib/auth/session';
import {
  clearAuthFailures,
  isRateLimited,
  recordAuthFailure,
} from '@/lib/auth/rate-limit';
import { jsonError } from '@/lib/api/guards';

const TeacherLoginSchema = z.object({
  email: z.string().email('Adresse email invalide.'),
  password: z.string().min(4),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const parsed = TeacherLoginSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Identifiants invalides.',
      400,
    );
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const rateKey = `teacher:${ip}:${parsed.data.email.trim().toLowerCase()}`;
  if (isRateLimited(rateKey)) {
    return jsonError(
      'Trop de tentatives de connexion échouées. Réessaie dans 15 minutes.',
      429,
    );
  }

  const store = getDataStore();
  const teacher = await store.authenticateTeacher(
    parsed.data.email,
    parsed.data.password,
  );
  if (!teacher) {
    recordAuthFailure(rateKey);
    return jsonError('Email ou mot de passe enseignant incorrect.', 401);
  }
  clearAuthFailures(rateKey);

  const token = createSessionToken({
    role: 'teacher',
    teacherId: teacher.id,
    name: teacher.name,
    email: teacher.email,
  });

  const res = NextResponse.json({
    teacher: {
      id: teacher.id,
      name: teacher.name,
      email: teacher.email,
    },
  });
  res.cookies.set(buildSessionCookieHeader(token));
  return res;
}

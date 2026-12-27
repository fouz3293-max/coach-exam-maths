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

const StudentLoginSchema = z.object({
  classCode: z.string().min(2).max(32),
  identifier: z.string().min(1).max(64),
  pin: z.string().regex(/^\d{4}$/, 'Le code PIN doit comporter 4 chiffres.'),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const parsed = StudentLoginSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Identifiants invalides.',
      400,
    );
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const rateKey = `student:${ip}:${parsed.data.classCode.trim().toUpperCase()}:${parsed.data.identifier.trim().toLowerCase()}`;
  if (isRateLimited(rateKey)) {
    return jsonError(
      'Trop de tentatives de connexion échouées. Réessaie dans 15 minutes ou demande un nouveau PIN à ton professeur.',
      429,
    );
  }

  const store = getDataStore();
  const student = await store.authenticateStudent(
    parsed.data.classCode,
    parsed.data.identifier,
    parsed.data.pin,
  );
  if (!student) {
    recordAuthFailure(rateKey);
    return jsonError(
      'Code classe, identifiant ou PIN incorrect. Vérifie ta carte d’accès.',
      401,
    );
  }
  clearAuthFailures(rateKey);

  const token = createSessionToken({
    role: 'student',
    studentId: student.id,
    classId: student.classId,
    displayName: student.displayName,
  });

  const res = NextResponse.json({
    student: {
      id: student.id,
      classId: student.classId,
      identifier: student.identifier,
      displayName: student.displayName,
    },
  });
  res.cookies.set(buildSessionCookieHeader(token));
  return res;
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import {
  buildSessionCookieHeader,
  createSessionToken,
  isRequestSecure,
} from '@/lib/auth/session';
import {
  clearAuthFailures,
  isRateLimited,
  recordAuthFailure,
} from '@/lib/auth/rate-limit';
import { jsonError } from '@/lib/api/guards';

const StudentLoginSchema = z
  .object({
    classCode: z.string().min(2).max(32),
    identifier: z.string().min(1).max(64),
    password: z.string().min(4).max(128).optional(),
    pin: z.string().min(4).max(128).optional(),
  })
  .refine((d) => Boolean(d.password || d.pin), {
    message: 'Mot de passe requis.',
  });

function formatAuthBackendError(err: unknown): { message: string; status: number } {
  const raw = err instanceof Error ? err.message : String(err);
  console.error('[api/auth/student] authentication backend error:', err);
  if (
    raw.includes('PGRST205') ||
    raw.includes('42P01') ||
    raw.includes('Could not find the table') ||
    raw.includes('SESSION_SECRET')
  ) {
    return {
      message:
        'Base de données non initialisée ou configuration serveur incomplète. Vérifiez la configuration du déploiement.',
      status: 503,
    };
  }
  return {
    message:
      'Service d’authentification temporairement indisponible. Vérifiez la configuration du serveur.',
    status: 500,
  };
}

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

  const secret = (parsed.data.password ?? parsed.data.pin ?? '').trim();
  let student;
  try {
    const store = getDataStore();
    student = await store.authenticateStudent(
      parsed.data.classCode,
      parsed.data.identifier,
      secret,
    );
  } catch (err) {
    const formatted = formatAuthBackendError(err);
    return jsonError(formatted.message, formatted.status);
  }

  if (!student) {
    recordAuthFailure(rateKey);
    return jsonError(
      'Code classe, identifiant ou mot de passe incorrect.',
      401,
    );
  }
  clearAuthFailures(rateKey);

  let token: string;
  try {
    token = createSessionToken({
      role: 'student',
      studentId: student.id,
      classId: student.classId,
      displayName: student.displayName,
    });
  } catch (err) {
    const formatted = formatAuthBackendError(err);
    return jsonError(formatted.message, formatted.status);
  }

  const res = NextResponse.json({
    student: {
      id: student.id,
      classId: student.classId,
      identifier: student.identifier,
      displayName: student.displayName,
    },
  });
  res.cookies.set(
    buildSessionCookieHeader(token, { isSecureRequest: isRequestSecure(req) }),
  );
  return res;
}

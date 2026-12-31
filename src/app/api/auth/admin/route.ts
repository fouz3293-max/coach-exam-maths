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

const AdminLoginSchema = z.object({
  email: z.string().email('Adresse email invalide.'),
  password: z.string().min(4),
});

function formatAuthBackendError(err: unknown): { message: string; status: number } {
  const raw = err instanceof Error ? err.message : String(err);
  console.error('[api/auth/admin] authentication backend error:', err);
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
  const parsed = AdminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Identifiants invalides.',
      400,
    );
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const rateKey = `admin:${ip}:${parsed.data.email.trim().toLowerCase()}`;
  if (isRateLimited(rateKey)) {
    return jsonError(
      'Trop de tentatives de connexion échouées. Réessaie dans 15 minutes.',
      429,
    );
  }

  let admin;
  try {
    const store = getDataStore();
    admin = await store.authenticateAdmin(
      parsed.data.email,
      parsed.data.password,
    );
  } catch (err) {
    const formatted = formatAuthBackendError(err);
    return jsonError(formatted.message, formatted.status);
  }

  if (!admin) {
    recordAuthFailure(rateKey);
    return jsonError('Email ou mot de passe administrateur incorrect.', 401);
  }
  clearAuthFailures(rateKey);

  let token: string;
  try {
    token = createSessionToken({
      role: 'admin',
      adminId: admin.id,
      name: admin.name,
      email: admin.email,
    });
  } catch (err) {
    const formatted = formatAuthBackendError(err);
    return jsonError(formatted.message, formatted.status);
  }

  const res = NextResponse.json({
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
    },
  });
  res.cookies.set(
    buildSessionCookieHeader(token, { isSecureRequest: isRequestSecure(req) }),
  );
  return res;
}

import { NextRequest, NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
  type SessionPayload,
} from '@/lib/auth/session';

export function jsonError(message: string, status: number): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

export function getSessionFromRequest(req: NextRequest): SessionPayload | null {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function requireSession(
  req: NextRequest,
): { ok: true; session: SessionPayload } | { ok: false; response: NextResponse } {
  const session = getSessionFromRequest(req);
  if (!session) {
    return {
      ok: false,
      response: jsonError('Authentification requise.', 401),
    };
  }
  return { ok: true, session };
}

export function requireStudent(
  req: NextRequest,
):
  | { ok: true; session: Extract<SessionPayload, { role: 'student' }> }
  | { ok: false; response: NextResponse } {
  const auth = requireSession(req);
  if (!auth.ok) return auth;
  if (auth.session.role !== 'student') {
    return {
      ok: false,
      response: jsonError('Accès réservé aux élèves.', 403),
    };
  }
  return { ok: true, session: auth.session };
}

export function requireTeacher(
  req: NextRequest,
):
  | { ok: true; session: Extract<SessionPayload, { role: 'teacher' }> }
  | { ok: false; response: NextResponse } {
  const auth = requireSession(req);
  if (!auth.ok) return auth;
  if (auth.session.role !== 'teacher') {
    return {
      ok: false,
      response: jsonError('Accès réservé aux enseignants.', 403),
    };
  }
  return { ok: true, session: auth.session };
}

export function requireAdmin(
  req: NextRequest,
):
  | { ok: true; session: Extract<SessionPayload, { role: 'admin' }> }
  | { ok: false; response: NextResponse } {
  const auth = requireSession(req);
  if (!auth.ok) return auth;
  if (auth.session.role !== 'admin') {
    return {
      ok: false,
      response: jsonError('Accès réservé aux administrateurs.', 403),
    };
  }
  return { ok: true, session: auth.session };
}

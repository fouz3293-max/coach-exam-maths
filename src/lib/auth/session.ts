import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'bac_maths_session';

export type SessionPayload =
  | {
      readonly role: 'student';
      readonly studentId: string;
      readonly classId: string;
      readonly displayName: string;
      readonly exp: number;
    }
  | {
      readonly role: 'teacher';
      readonly teacherId: string;
      readonly name: string;
      readonly email: string;
      readonly exp: number;
    };

type UnsignedSession =
  | Omit<Extract<SessionPayload, { role: 'student' }>, 'exp'>
  | Omit<Extract<SessionPayload, { role: 'teacher' }>, 'exp'>;

let warnedMissingSecret = false;

function hasSupabaseConfig(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

function getSessionSecret(): string {
  const configured = process.env.SESSION_SECRET;
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (process.env.NODE_ENV === 'production' && hasSupabaseConfig()) {
    throw new Error(
      'SESSION_SECRET must be set (>= 16 chars) in production when Supabase is configured.',
    );
  }
  if (process.env.NODE_ENV === 'production' && !warnedMissingSecret) {
    warnedMissingSecret = true;
    console.warn(
      '[auth/session] SESSION_SECRET is not set; using demo fallback key because no Supabase database is configured.',
    );
  }
  return 'dev-only-bac-maths-generic-session-secret-key';
}

function sign(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(
  payload: UnsignedSession,
  ttlSeconds = 60 * 60 * 24 * 7,
): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const sig = sign(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expected = sign(encoded);
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8'),
    ) as SessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getSessionFromCookies(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(raw);
}

function extractHostname(req: {
  headers: Pick<Headers, 'get'>;
  nextUrl?: { hostname?: string };
  url?: string;
}): string {
  if (req.nextUrl?.hostname) {
    return req.nextUrl.hostname.toLowerCase();
  }
  const hostHeader =
    req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (hostHeader) {
    const first = hostHeader.split(',')[0]?.trim().toLowerCase() ?? '';
    if (first.startsWith('[')) {
      const end = first.indexOf(']');
      return end !== -1 ? first.slice(0, end + 1) : first;
    }
    return first.split(':')[0] ?? '';
  }
  if (req.url) {
    try {
      return new URL(req.url).hostname.toLowerCase();
    } catch {
      return '';
    }
  }
  return '';
}

function isLoopbackHostname(hostname: string): boolean {
  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '[::1]' ||
    hostname === '::1'
  );
}

export function isRequestSecure(req: {
  headers: Pick<Headers, 'get'>;
  nextUrl?: { protocol?: string; hostname?: string };
  url?: string;
}): boolean {
  const forwardedProto = req.headers
    .get('x-forwarded-proto')
    ?.split(',')[0]
    ?.trim()
    .toLowerCase();
  if (
    req.nextUrl?.protocol === 'https:' ||
    req.url?.startsWith('https://') ||
    forwardedProto === 'https'
  ) {
    return true;
  }
  if (process.env.NODE_ENV === 'production') {
    const hostname = extractHostname(req);
    return !isLoopbackHostname(hostname);
  }
  return false;
}

export function buildSessionCookieHeader(
  token: string,
  options?: { isSecureRequest?: boolean },
): {
  name: string;
  value: string;
  httpOnly: boolean;
  sameSite: 'lax';
  secure: boolean;
  path: string;
  maxAge: number;
} {
  const secure =
    options?.isSecureRequest ?? process.env.NODE_ENV === 'production';
  return {
    name: SESSION_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  };
}

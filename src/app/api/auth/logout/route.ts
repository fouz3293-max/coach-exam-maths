import { NextRequest, NextResponse } from 'next/server';
import { isRequestSecure, SESSION_COOKIE_NAME } from '@/lib/auth/session';

export async function POST(req: NextRequest): Promise<NextResponse> {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: isRequestSecure(req),
    path: '/',
    maxAge: 0,
  });
  return res;
}

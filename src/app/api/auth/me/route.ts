import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest } from '@/lib/api/guards';
import { verifySessionToken } from '@/lib/auth/session';
import { isLocalDemoMode } from '@/lib/storage';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const session = getSessionFromRequest(req);
  const returnToken = req.cookies.get('coach_admin_return')?.value;
  const returnSession = verifySessionToken(returnToken);
  return NextResponse.json({
    session,
    canReturnToAdmin: returnSession?.role === 'admin',
    localDemoMode: isLocalDemoMode(),
  });
}

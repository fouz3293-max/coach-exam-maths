import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest } from '@/lib/api/guards';
import { isLocalDemoMode } from '@/lib/storage';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const session = getSessionFromRequest(req);
  return NextResponse.json({
    session,
    localDemoMode: isLocalDemoMode(),
  });
}

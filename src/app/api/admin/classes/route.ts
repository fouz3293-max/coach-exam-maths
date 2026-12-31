import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { requireAdmin, jsonError } from '@/lib/api/guards';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const classes = await store.listAllClasses();

  return NextResponse.json({ classes });
}

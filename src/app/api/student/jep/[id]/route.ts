import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { requireStudent } from '@/lib/api/guards';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const body = (await req.json()) as {
    resolved?: boolean;
    errorDescription?: string;
    actionPlan?: string;
    category?: any;
  };

  const store = getDataStore();
  const patch: Record<string, unknown> = {};
  if (typeof body.resolved === 'boolean') {
    patch.resolved = body.resolved;
    patch.resolvedAt = body.resolved ? new Date().toISOString() : undefined;
  }
  if (body.errorDescription !== undefined) patch.errorDescription = body.errorDescription;
  if (body.actionPlan !== undefined) patch.actionPlan = body.actionPlan;
  if (body.category !== undefined) patch.category = body.category;

  const updated = await store.updateJepEntry(id, patch);
  if (!updated) {
    return NextResponse.json({ error: 'Entrée introuvable.' }, { status: 404 });
  }

  return NextResponse.json({ entry: updated });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const { id } = await params;
  const store = getDataStore();
  const ok = await store.deleteJepEntry(id, auth.session.studentId);
  return NextResponse.json({ success: ok });
}

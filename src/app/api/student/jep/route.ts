import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { requireStudent } from '@/lib/api/guards';
import type { JepCategory } from '@/domain/types';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const entries = await store.listJepEntriesByStudent(auth.session.studentId);
  return NextResponse.json({ entries });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  try {
    const body = (await req.json()) as {
      date?: string;
      category?: JepCategory;
      errorDescription?: string;
      actionPlan?: string;
      exerciseId?: string;
      unitId?: string;
      unitLabel?: string;
      archetypeId?: string;
    };

    if (!body.errorDescription?.trim() || !body.actionPlan?.trim()) {
      return NextResponse.json(
        { error: 'La description de l’erreur et le plan de progression sont obligatoires.' },
        { status: 400 },
      );
    }

    const store = getDataStore();
    const entry = await store.createJepEntry({
      studentId: auth.session.studentId,
      date: body.date?.trim() || new Date().toISOString().slice(0, 10),
      category: body.category || 'cours_non_su',
      errorDescription: body.errorDescription.trim(),
      actionPlan: body.actionPlan.trim(),
      exerciseId: body.exerciseId,
      unitId: body.unitId,
      unitLabel: body.unitLabel,
      archetypeId: body.archetypeId,
      resolved: false,
    });

    return NextResponse.json({ entry }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Erreur interne' },
      { status: 500 },
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { jsonError, requireAdmin } from '@/lib/api/guards';

const CreateTeacherSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  password: z.string().min(6).max(128),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const teachers = await store.listTeachers();
  return NextResponse.json({
    teachers,
    inviteCode: process.env.TEACHER_INVITE_CODE?.trim() || 'PROF-2026',
  });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = CreateTeacherSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données invalides.',
      400,
    );
  }

  const store = getDataStore();
  try {
    const teacher = await store.createTeacher(
      parsed.data.email,
      parsed.data.name,
      parsed.data.password,
    );
    return NextResponse.json({ teacher }, { status: 201 });
  } catch (err) {
    return jsonError(
      err instanceof Error ? err.message : 'Impossible de créer le compte.',
      409,
    );
  }
}

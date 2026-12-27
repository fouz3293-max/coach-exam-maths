import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

const CreateClassSchema = z.object({
  name: z.string().min(2).max(80),
  hourlyQuotaPerStudent: z.number().int().min(1).max(200).optional(),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const classes = await store.listClassesByTeacher(auth.session.teacherId);
  const enriched = await Promise.all(
    classes.map(async (cls) => {
      const students = await store.listStudentsByClass(cls.id);
      return { ...cls, students };
    }),
  );

  return NextResponse.json({ classes: enriched });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = CreateClassSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError('Nom de classe invalide.', 400);
  }

  const store = getDataStore();
  const cls = await store.createClass(
    auth.session.teacherId,
    parsed.data.name,
    parsed.data.hourlyQuotaPerStudent,
  );
  return NextResponse.json({ class: { ...cls, students: [] } }, { status: 201 });
}

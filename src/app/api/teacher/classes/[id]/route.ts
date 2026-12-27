import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

const ClassActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('bulk_add_students'),
    names: z.array(z.string().min(1).max(80)).min(1).max(60),
  }),
  z.object({
    action: z.literal('reset_pin'),
    studentId: z.string().min(1),
  }),
]);

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const { id: classId } = await context.params;
  const store = getDataStore();
  const cls = await store.getClassById(classId);
  if (!cls || cls.teacherId !== auth.session.teacherId) {
    return jsonError('Classe introuvable.', 404);
  }

  const body = await req.json().catch(() => null);
  const parsed = ClassActionSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError('Requête invalide.', 400);
  }

  if (parsed.data.action === 'bulk_add_students') {
    const created = await store.bulkCreateStudents(classId, parsed.data.names);
    return NextResponse.json({ students: created }, { status: 201 });
  }

  const targetStudent = await store.getStudentById(parsed.data.studentId);
  if (!targetStudent || targetStudent.classId !== classId) {
    return jsonError('Élève introuvable dans cette classe.', 404);
  }
  const updated = await store.resetStudentPin(targetStudent.id);
  return NextResponse.json({ student: updated });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const { id: classId } = await context.params;
  const store = getDataStore();
  const purged = await store.purgeClass(classId, auth.session.teacherId);
  if (!purged) {
    return jsonError('Classe introuvable ou non autorisée.', 404);
  }
  return NextResponse.json({ ok: true });
}

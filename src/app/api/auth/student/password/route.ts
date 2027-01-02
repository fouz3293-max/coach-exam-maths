import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireStudent, jsonError } from '@/lib/api/guards';
import { getDataStore } from '@/lib/storage';
import { hashPassword } from '@/lib/storage/local-store';

const ChangePasswordSchema = z.object({
  newPassword: z
    .string()
    .min(6, 'Le mot de passe doit contenir au moins 6 caractères.')
    .max(128),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = ChangePasswordSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Mot de passe invalide.',
      400,
    );
  }

  const store = getDataStore();
  const updated = await store.updateStudentPassword(
    auth.session.studentId,
    hashPassword(parsed.data.newPassword),
    false,
  );
  if (!updated) {
    return jsonError('Élève introuvable.', 404);
  }

  return NextResponse.json({ ok: true, mustChangePassword: false });
}

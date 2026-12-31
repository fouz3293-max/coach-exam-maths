import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { requireSession, jsonError } from '@/lib/api/guards';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const auth = requireSession(req);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const store = getDataStore();
  const attempt = await store.getAttemptById(id);
  if (!attempt) {
    return jsonError('Tentative introuvable.', 404);
  }

  if (auth.session.role === 'student') {
    if (attempt.studentId !== auth.session.studentId) {
      return jsonError('Accès interdit à la copie d’un autre élève.', 403);
    }
  } else if (auth.session.role === 'teacher') {
    const cls = await store.getClassById(attempt.classId);
    if (!cls || cls.teacherId !== auth.session.teacherId) {
      return jsonError('Accès interdit à cette classe.', 403);
    }
  }

  return NextResponse.json({ attempt });
}

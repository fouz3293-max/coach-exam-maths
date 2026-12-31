import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { requireSession, jsonError } from '@/lib/api/guards';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ filename: string }> },
): Promise<NextResponse> {
  const auth = requireSession(req);
  if (!auth.ok) return auth.response;

  const { filename } = await context.params;
  if (!filename || filename.includes('..') || filename.includes('/')) {
    return jsonError('Nom de fichier invalide.', 400);
  }

  const store = getDataStore();
  // Enforce ownership: local photo filenames are prefixed with `<studentId>_...`
  const ownerStudentId = filename.split('_')[0];
  if (auth.session.role === 'student') {
    if (ownerStudentId !== auth.session.studentId) {
      return jsonError('Accès interdit à cette image.', 403);
    }
  } else if (auth.session.role === 'teacher') {
    const student = await store.getStudentById(ownerStudentId);
    if (!student) {
      return jsonError('Accès interdit à cette image.', 403);
    }
    const cls = await store.getClassById(student.classId);
    if (!cls || cls.teacherId !== auth.session.teacherId) {
      return jsonError('Accès interdit à cette image.', 403);
    }
  }

  const file = await store.readCopyPhoto(`/api/uploads/${filename}`);
  if (!file) {
    return jsonError('Photo introuvable.', 404);
  }

  return new NextResponse(new Uint8Array(file.buffer), {
    status: 200,
    headers: {
      'Content-Type': file.mimeType,
      'Cache-Control': 'private, max-age=3600',
    },
  });
}

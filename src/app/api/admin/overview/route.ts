import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { requireAdmin, jsonError } from '@/lib/api/guards';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const classes = await store.listAllClasses();
  const students = await store.listAllStudents();
  const attempts = await store.listAllAttempts();
  const admins = await store.listAdmins();

  return NextResponse.json({
    adminsCount: admins.length,
    classesCount: classes.length,
    studentsCount: students.length,
    attemptsCount: attempts.length,
    recentAttempts: attempts
      .slice()
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 10),
  });
}

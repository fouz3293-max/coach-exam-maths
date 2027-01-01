import { NextRequest, NextResponse } from 'next/server';
import { getClassroomLevel, getThemeLevel } from '@/domain/types';
import { getDataStore } from '@/lib/storage';
import { requireSession } from '@/lib/api/guards';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireSession(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const [rawExercises, rawArchetypes] = await Promise.all([
    store.listExercises(),
    store.listArchetypes(),
  ]);

  let studentLevel: ReturnType<typeof getClassroomLevel> | null = null;
  if (auth.session.role === 'student') {
    const cls = await store.getClassById(auth.session.classId);
    studentLevel = getClassroomLevel(cls);
  }

  const exercises = studentLevel
    ? rawExercises.filter((ex) => getThemeLevel(ex.theme) === studentLevel)
    : rawExercises;
  const archetypes = studentLevel
    ? rawArchetypes.filter((a) => getThemeLevel(a.theme) === studentLevel)
    : rawArchetypes;

  const themeFilter = req.nextUrl.searchParams.get('theme');
  const archetypeFilter = req.nextUrl.searchParams.get('archetypeId');

  const filtered = exercises.filter((ex) => {
    if (themeFilter && ex.theme !== themeFilter) return false;
    if (
      archetypeFilter &&
      !ex.units.some(
        (u) =>
          u.primaryArchetypeId === archetypeFilter ||
          u.secondaryArchetypeId === archetypeFilter,
      )
    ) {
      return false;
    }
    return true;
  });

  return NextResponse.json({
    exercises: filtered,
    archetypes,
  });
}

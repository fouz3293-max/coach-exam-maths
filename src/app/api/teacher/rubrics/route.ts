import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';

const UpdateArchetypeSchema = z.object({
  id: z.string().min(1),
  theme: z.enum([
    'suites',
    'analyse',
    'probabilites',
    'espace',
    'nombres',
    'donnees_fonctions',
    'geometrie',
    'algo',
  ]),
  title: z.string().min(3),
  shortTitle: z.string().min(2),
  typicalPoints: z.number().positive(),
  description: z.string(),
  scaffoldTemplate: z.string(),
  criteria: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(2),
        weight: z.number().positive(),
        blocking: z.boolean(),
      }),
    )
    .min(1),
  errorCodes: z
    .array(
      z.object({
        code: z.string().min(2),
        label: z.string().min(2),
        reminder: z.string().min(2),
      }),
    )
    .min(1),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  return NextResponse.json({ archetypes: await store.listArchetypes() });
}

export async function PUT(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = UpdateArchetypeSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Grille invalide.',
      400,
    );
  }

  const store = getDataStore();
  const updated = await store.updateArchetype(parsed.data);
  return NextResponse.json({ archetype: updated });
}

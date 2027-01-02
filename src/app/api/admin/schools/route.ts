import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin, jsonError } from '@/lib/api/guards';
import { getDataStore } from '@/lib/storage';

const CreateSchoolSchema = z.object({
  name: z.string().trim().min(2, 'Nom de l’établissement requis.').max(120),
  city: z.string().trim().max(80).default(''),
  rne: z.string().trim().max(16).optional(),
  contactEmail: z.string().trim().email('Email de contact invalide.'),
  inviteCode: z
    .string()
    .trim()
    .min(4, 'Code d’invitation (4 caractères min.)')
    .max(32)
    .optional(),
  maxStudents: z.number().int().min(5).max(10000).default(250),
  maxTeachers: z.number().int().min(1).max(200).default(20),
  expiresAt: z.string().optional(),
});

const UpdateSchoolSchema = z.object({
  id: z.string().min(1),
  licenseStatus: z.enum(['active', 'trialing', 'past_due', 'canceled', 'none']).optional(),
  maxStudents: z.number().int().min(5).max(10000).optional(),
  maxTeachers: z.number().int().min(1).max(200).optional(),
  expiresAt: z.string().optional(),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const store = getDataStore();
  const [schools, quotes] = await Promise.all([
    store.listSchools(),
    store.listSchoolQuoteRequests(),
  ]);

  return NextResponse.json({ schools, quotes });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = CreateSchoolSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données établissement invalides.',
      400,
    );
  }

  const slug = parsed.data.name
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 14);
  const inviteCode =
    parsed.data.inviteCode?.trim().toUpperCase() ||
    `${slug || 'ETAB'}-${new Date().getFullYear().toString().slice(-2)}`;

  const store = getDataStore();
  try {
    const school = await store.createSchool({
      name: parsed.data.name,
      city: parsed.data.city,
      rne: parsed.data.rne || undefined,
      contactEmail: parsed.data.contactEmail,
      inviteCode,
      licenseStatus: 'active',
      maxStudents: parsed.data.maxStudents,
      maxTeachers: parsed.data.maxTeachers,
      expiresAt: parsed.data.expiresAt,
    });
    return NextResponse.json({ school }, { status: 201 });
  } catch (err) {
    return jsonError(
      err instanceof Error ? err.message : 'Impossible de créer l’établissement.',
      409,
    );
  }
}

export async function PATCH(req: NextRequest): Promise<NextResponse> {
  const auth = requireAdmin(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = UpdateSchoolSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Mise à jour invalide.',
      400,
    );
  }

  const store = getDataStore();
  const { id, ...patch } = parsed.data;
  const school = await store.updateSchoolLicense(id, patch);
  if (!school) {
    return jsonError('Établissement introuvable.', 404);
  }
  return NextResponse.json({ school });
}

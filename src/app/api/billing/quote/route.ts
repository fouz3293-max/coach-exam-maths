import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { jsonError } from '@/lib/api/guards';
import { getDataStore } from '@/lib/storage';

const QuoteSchema = z.object({
  schoolName: z.string().trim().min(2, 'Nom de l’établissement requis.').max(120),
  contactName: z.string().trim().min(2, 'Nom du contact requis.').max(80),
  contactEmail: z.string().trim().email('Email professionnel invalide.'),
  phone: z.string().trim().max(32).optional(),
  studentCount: z.number().int().min(5).max(5000),
  notes: z.string().trim().max(1000).optional(),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const parsed = QuoteSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données de demande invalides.',
      400,
    );
  }

  const store = getDataStore();
  const quote = await store.createSchoolQuoteRequest(parsed.data);

  return NextResponse.json({ quote }, { status: 201 });
}

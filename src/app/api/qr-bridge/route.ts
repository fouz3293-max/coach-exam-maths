import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import QRCode from 'qrcode';
import { getDataStore } from '@/lib/storage';
import { requireStudent, jsonError } from '@/lib/api/guards';
import { issueQrUploadToken } from '@/lib/auth/qr-tokens';

const CreateQrSchema = z.object({
  exerciseId: z.string().min(1),
  unitId: z.string().optional(),
  mode: z.enum(['step_by_step', 'bac_blanc']),
  maxPages: z.number().int().min(1).max(4).optional(),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  const parsed = CreateQrSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError('Paramètres QR invalides.', 400);
  }

  const store = getDataStore();
  const record = await issueQrUploadToken(store, {
    studentId: auth.session.studentId,
    classId: auth.session.classId,
    exerciseId: parsed.data.exerciseId,
    unitId: parsed.data.unitId,
    mode: parsed.data.mode,
    maxPages: parsed.data.maxPages,
  });

  const origin =
    process.env.NEXT_PUBLIC_APP_URL ||
    req.headers.get('origin') ||
    'http://localhost:3000';
  const uploadUrl = `${origin.replace(/\/$/, '')}/upload/${record.token}`;
  const qrDataUrl = await QRCode.toDataURL(uploadUrl, { width: 240, margin: 1 });

  return NextResponse.json(
    {
      token: record.token,
      uploadUrl,
      qrDataUrl,
      expiresAt: record.expiresAt,
      maxPages: record.maxPages,
    },
    { status: 201 },
  );
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  const auth = requireStudent(req);
  if (!auth.ok) return auth.response;

  const token = req.nextUrl.searchParams.get('token');
  if (!token) return jsonError('Token manquant.', 400);

  const store = getDataStore();
  const record = await store.getQrToken(token);
  if (!record || record.studentId !== auth.session.studentId) {
    return jsonError('Token QR introuvable.', 404);
  }

  return NextResponse.json({
    token: record.token,
    uploadedPhotoUrls: record.uploadedPhotoUrls,
    consumed: record.consumed,
    expiresAt: record.expiresAt,
  });
}

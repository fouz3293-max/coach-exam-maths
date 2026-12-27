import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { finalizeQrToken, validateAndAttachQrPhoto } from '@/lib/auth/qr-tokens';
import { jsonError } from '@/lib/api/guards';

const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const MAX_DATA_URL_LEN = Math.ceil((MAX_PHOTO_BYTES * 4) / 3) + 128;

const QrUploadBodySchema = z.union([
  z.object({
    finalizeOnly: z.literal(true),
  }),
  z.object({
    photoDataUrl: z.string().min(20).max(MAX_DATA_URL_LEN),
    finalize: z.boolean().default(true),
  }),
]);

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ token: string }> },
): Promise<NextResponse> {
  const { token } = await context.params;
  const store = getDataStore();
  const record = await store.getQrToken(token);
  if (!record) return jsonError('Lien QR introuvable.', 404);
  if (record.consumed) return jsonError('Ce QR code a déjà été utilisé.', 410);
  if (new Date(record.expiresAt).getTime() < Date.now()) {
    return jsonError('Ce QR code a expiré (validité 10 minutes).', 410);
  }

  return NextResponse.json({
    valid: true,
    mode: record.mode,
    maxPages: record.maxPages,
    uploadedCount: record.uploadedPhotoUrls.length,
    expiresAt: record.expiresAt,
  });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ token: string }> },
): Promise<NextResponse> {
  const { token } = await context.params;
  const body = await req.json().catch(() => null);
  const parsed = QrUploadBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonError('Image invalide ou trop volumineuse.', 400);
  }

  const store = getDataStore();

  if ('finalizeOnly' in parsed.data) {
    const finalized = await finalizeQrToken(store, token);
    if (!finalized.ok) {
      return jsonError(`Finalisation refusée (${finalized.code}).`, finalized.code === 'not_found' ? 404 : 410);
    }
    return NextResponse.json(finalized, { status: 200 });
  }

  const match = parsed.data.photoDataUrl.match(
    /^data:(image\/(?:jpeg|jpg|png|webp));base64,(.+)$/i,
  );
  if (!match) {
    return jsonError('Format d’image non supporté (JPEG, PNG ou WebP).', 400);
  }

  const mimeType =
    match[1].toLowerCase() === 'image/jpg' ? 'image/jpeg' : match[1].toLowerCase();
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.byteLength > MAX_PHOTO_BYTES) {
    return jsonError('Photo trop lourde (max 8 Mo).', 400);
  }

  const result = await validateAndAttachQrPhoto(
    store,
    token,
    buffer,
    mimeType,
    parsed.data.finalize,
  );

  if (!result.ok) {
    const statusMap = {
      not_found: 404,
      expired: 410,
      used: 410,
      max_pages: 400,
    };
    return jsonError(`Upload QR refusé (${result.code}).`, statusMap[result.code]);
  }

  return NextResponse.json(result, { status: 201 });
}

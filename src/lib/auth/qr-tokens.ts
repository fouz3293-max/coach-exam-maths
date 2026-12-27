import crypto from 'node:crypto';
import type { ExerciseMode, QrUploadToken } from '@/domain/types';
import type { DataStore } from '@/lib/storage/types';

const QR_TTL_MS = 10 * 60 * 1000; // 10 minutes

export async function issueQrUploadToken(
  store: DataStore,
  params: {
    studentId: string;
    classId: string;
    exerciseId: string;
    unitId?: string;
    mode: ExerciseMode;
    maxPages?: number;
  },
  now: Date = new Date(),
): Promise<QrUploadToken> {
  const token = crypto.randomBytes(24).toString('base64url');
  const maxPages = Math.min(
    4,
    Math.max(1, params.maxPages ?? (params.mode === 'bac_blanc' ? 4 : 1)),
  );
  const record: QrUploadToken = {
    token,
    studentId: params.studentId,
    classId: params.classId,
    exerciseId: params.exerciseId,
    unitId: params.unitId,
    mode: params.mode,
    maxPages,
    uploadedPhotoUrls: [],
    consumed: false,
    expiresAt: new Date(now.getTime() + QR_TTL_MS).toISOString(),
    createdAt: now.toISOString(),
  };
  return store.createQrToken(record);
}

export async function validateAndAttachQrPhoto(
  store: DataStore,
  token: string,
  imageBuffer: Buffer,
  mimeType: string,
  finalize = true,
  now: Date = new Date(),
): Promise<
  | {
      ok: true;
      photoUrl: string;
      uploadedPhotoUrls: readonly string[];
      consumed: boolean;
    }
  | { ok: false; code: 'not_found' | 'expired' | 'used' | 'max_pages' }
> {
  // Pre-check before writing blob to avoid saving blobs for invalid/expired tokens
  const record = await store.getQrToken(token);
  if (!record) return { ok: false, code: 'not_found' };
  if (record.consumed) return { ok: false, code: 'used' };
  if (new Date(record.expiresAt).getTime() < now.getTime()) {
    return { ok: false, code: 'expired' };
  }
  if (record.uploadedPhotoUrls.length >= record.maxPages) {
    return { ok: false, code: 'max_pages' };
  }

  const photoUrl = await store.saveCopyPhoto({
    studentId: record.studentId,
    buffer: imageBuffer,
    mimeType,
  });

  // Atomic check + append + consume inside the DataStore
  const attached = await store.attachPhotoToQrToken({
    token,
    photoUrl,
    finalize,
    nowIso: now.toISOString(),
  });
  if (!attached.ok) {
    return attached;
  }

  return {
    ok: true,
    photoUrl,
    uploadedPhotoUrls: attached.uploadedPhotoUrls,
    consumed: attached.consumed,
  };
}

export async function finalizeQrToken(
  store: DataStore,
  token: string,
  now: Date = new Date(),
): Promise<
  | { ok: true; uploadedPhotoUrls: readonly string[]; consumed: true }
  | { ok: false; code: 'not_found' | 'expired' | 'used' }
> {
  const record = await store.getQrToken(token);
  if (!record) return { ok: false, code: 'not_found' };
  if (record.consumed) return { ok: false, code: 'used' };
  if (new Date(record.expiresAt).getTime() < now.getTime()) {
    return { ok: false, code: 'expired' };
  }
  await store.updateQrToken(token, { consumed: true });
  return {
    ok: true,
    uploadedPhotoUrls: record.uploadedPhotoUrls,
    consumed: true,
  };
}

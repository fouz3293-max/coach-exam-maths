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
  const maxPages = Math.min(4, Math.max(1, params.maxPages ?? (params.mode === 'bac_blanc' ? 4 : 1)));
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
  | { ok: true; photoUrl: string; uploadedPhotoUrls: readonly string[]; consumed: boolean }
  | { ok: false; code: 'not_found' | 'expired' | 'used' | 'max_pages' }
> {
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

  const nextUrls = [...record.uploadedPhotoUrls, photoUrl];
  const consumed = finalize || nextUrls.length >= record.maxPages;

  await store.updateQrToken(token, {
    uploadedPhotoUrls: nextUrls,
    consumed,
  });

  return { ok: true, photoUrl, uploadedPhotoUrls: nextUrls, consumed };
}

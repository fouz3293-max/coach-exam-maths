'use client';

import React, { useEffect, useState } from 'react';
import { Camera, QrCode, Trash2, Upload, ArrowUp, ArrowDown } from 'lucide-react';
import type { ExerciseMode } from '@/domain/types';

export interface UploadedPhotoItem {
  readonly id: string;
  readonly previewSrc: string;
  readonly dataUrl?: string;
  readonly serverUrl?: string;
}

interface PhotoUploadPanelProps {
  readonly maxPages: 1 | 4;
  readonly photos: readonly UploadedPhotoItem[];
  readonly onPhotosChange: (next: UploadedPhotoItem[]) => void;
  readonly qrContext: {
    readonly exerciseId: string;
    readonly unitId?: string;
    readonly mode: ExerciseMode;
  };
  readonly disabled?: boolean;
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Impossible de lire le fichier image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format image invalide.'));
      img.onload = () => {
        const maxDim = 1600;
        let width = img.width;
        let height = img.height;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function PhotoUploadPanel({
  maxPages,
  photos,
  onPhotosChange,
  qrContext,
  disabled = false,
}: PhotoUploadPanelProps) {
  const [qrState, setQrState] = useState<{
    token: string;
    qrDataUrl: string;
    uploadUrl: string;
    expiresAt: string;
  } | null>(null);
  const [qrLoading, setQrLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    const remaining = maxPages - photos.length;
    if (remaining <= 0) {
      setError(`Maximum ${maxPages} page(s) autorisée(s).`);
      return;
    }

    try {
      const added: UploadedPhotoItem[] = [];
      for (const file of Array.from(files).slice(0, remaining)) {
        const dataUrl = await compressImageFile(file);
        added.push({
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          previewSrc: dataUrl,
          dataUrl,
        });
      }
      onPhotosChange([...photos, ...added]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors du traitement de la photo.');
    }
  };

  const openQrBridge = async () => {
    setQrLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/qr-bridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseId: qrContext.exerciseId,
          unitId: qrContext.unitId,
          mode: qrContext.mode,
          maxPages,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Impossible de générer le QR code.');
      setQrState(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur QR code.');
    } finally {
      setQrLoading(false);
    }
  };

  // Poll QR bridge every 2s while modal is open
  useEffect(() => {
    if (!qrState) return;
    let active = true;
    const timer = setInterval(async () => {
      try {
        const res = await fetch(
          `/api/qr-bridge?token=${encodeURIComponent(qrState.token)}`,
        );
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          uploadedPhotoUrls: string[];
          consumed: boolean;
        };
        if (data.uploadedPhotoUrls.length > 0) {
          const existingServer = new Set(photos.map((p) => p.serverUrl));
          const incoming: UploadedPhotoItem[] = data.uploadedPhotoUrls
            .filter((u) => !existingServer.has(u))
            .map((url) => ({
              id: `qr-${url}`,
              previewSrc: url,
              serverUrl: url,
            }));
          if (incoming.length > 0) {
            onPhotosChange([...photos, ...incoming].slice(0, maxPages));
          }
          if (data.consumed) {
            setQrState(null);
          }
        }
      } catch {
        // Ignore transient poll glitches
      }
    }, 2000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [qrState, photos, onPhotosChange, maxPages]);

  const movePhoto = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= photos.length) return;
    const copy = [...photos];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    onPhotosChange(copy);
  };

  const removePhoto = (id: string) => {
    onPhotosChange(photos.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700">
          <Camera className="h-4 w-4" />
          Prendre en photo
          <input
            type="file"
            accept="image/*"
            capture="environment"
            multiple={maxPages > 1}
            disabled={disabled || photos.length >= maxPages}
            onChange={(e) => void handleFiles(e.target.files)}
            className="hidden"
          />
        </label>

        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 shadow-2xs transition hover:bg-slate-50">
          <Upload className="h-4 w-4" />
          Importer une image ({photos.length}/{maxPages})
          <input
            type="file"
            accept="image/*"
            multiple={maxPages > 1}
            disabled={disabled || photos.length >= maxPages}
            onChange={(e) => void handleFiles(e.target.files)}
            className="hidden"
          />
        </label>

        <button
          type="button"
          disabled={disabled || qrLoading || photos.length >= maxPages}
          onClick={() => void openQrBridge()}
          className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-sm font-medium text-indigo-800 transition hover:bg-indigo-100 disabled:opacity-50"
        >
          <QrCode className="h-4 w-4" />
          {qrLoading ? 'Génération...' : 'Scanner depuis mon téléphone (QR)'}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
          {error}
        </div>
      )}

      {qrState && (
        <div className="rounded-xl border border-indigo-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <img
              src={qrState.qrDataUrl}
              alt="QR code d'envoi photo depuis le téléphone"
              className="h-44 w-44 rounded-lg border border-slate-200"
            />
            <div className="space-y-2 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                Scanne ce QR code avec ton téléphone
              </p>
              <p>
                Prends ta copie papier en photo ({maxPages > 1 ? `jusqu'à ${maxPages} pages` : '1 page'}) sans avoir besoin de te reconnecter. Elle apparaîtra automatiquement ici !
              </p>
              <p className="text-xs text-slate-500">
                Lien sécurisé à usage unique (valable 10 min) :{' '}
                <a
                  href={qrState.uploadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-600 underline"
                >
                  ouvrir le lien mobile
                </a>
              </p>
              <button
                type="button"
                onClick={() => setQrState(null)}
                className="rounded border border-slate-300 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Fermer le QR code
              </button>
            </div>
          </div>
        </div>
      )}

      {photos.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xs"
            >
              <img
                src={photo.previewSrc}
                alt={`Page ${idx + 1} de la copie`}
                className="h-36 w-full object-cover"
              />
              <div className="flex items-center justify-between bg-slate-50 px-2 py-1.5 text-xs">
                <span className="font-semibold text-slate-700">Page {idx + 1}</span>
                <div className="flex items-center gap-1">
                  {maxPages > 1 && idx > 0 && (
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, -1)}
                      className="rounded p-1 hover:bg-slate-200"
                      title="Monter"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {maxPages > 1 && idx < photos.length - 1 && (
                    <button
                      type="button"
                      onClick={() => movePhoto(idx, 1)}
                      className="rounded p-1 hover:bg-slate-200"
                      title="Descendre"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    className="rounded p-1 text-rose-600 hover:bg-rose-100"
                    title="Supprimer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

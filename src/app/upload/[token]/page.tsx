'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Camera, CheckCircle2, AlertTriangle } from 'lucide-react';

async function compressMobilePhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Lecture impossible'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Image invalide'));
      img.onload = () => {
        const maxDim = 1600;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(reader.result as string);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function MobileQrUploadPage() {
  const params = useParams<{ token: string }>();
  const token = params.token;

  const [info, setInfo] = useState<{
    maxPages: number;
    uploadedCount: number;
    mode: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetch(`/api/qr-bridge/${encodeURIComponent(token)}/upload`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'QR code invalide ou expiré.');
        setInfo(data);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'QR code expiré.');
      });
  }, [token]);

  const handleCapture = async (files: FileList | null) => {
    if (!files || files.length === 0 || !info) return;
    setUploading(true);
    setError(null);
    try {
      const remaining = info.maxPages - info.uploadedCount;
      const selected = Array.from(files).slice(0, remaining);
      let currentCount = info.uploadedCount;
      let consumed = false;

      for (let i = 0; i < selected.length; i++) {
        const dataUrl = await compressMobilePhoto(selected[i]);
        const nextCount = currentCount + 1;
        // Only finalize automatically if single-page mode OR maxPages reached
        const shouldFinalize = info.maxPages === 1 || nextCount >= info.maxPages;
        const res = await fetch(
          `/api/qr-bridge/${encodeURIComponent(token)}/upload`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ photoDataUrl: dataUrl, finalize: shouldFinalize }),
          },
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Échec de l’envoi.');
        currentCount = data.uploadedPhotoUrls?.length ?? nextCount;
        consumed = Boolean(data.consumed);
      }

      setInfo((prev) => (prev ? { ...prev, uploadedCount: currentCount } : prev));
      if (consumed) {
        setDone(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur d’envoi.');
    } finally {
      setUploading(false);
    }
  };

  const handleFinalize = async () => {
    setUploading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/qr-bridge/${encodeURIComponent(token)}/upload`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ finalizeOnly: true }),
        },
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Impossible de finaliser.');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de finalisation.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">
          Envoi photo de ta copie
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Coach Bac Maths — Pont PC → Téléphone
        </p>

        {error && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {done ? (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <CheckCircle2 className="h-12 w-12 text-emerald-600" />
            <p className="font-semibold text-emerald-900">
              Photo(s) envoyée(s) avec succès !
            </p>
            <p className="text-sm text-emerald-800">
              Tu peux retourner sur ton ordinateur : ta copie apparaît automatiquement pour la correction.
            </p>
          </div>
        ) : (
          info && (
            <div className="mt-6 space-y-4">
              <p className="text-sm text-slate-700">
                Mode :{' '}
                <strong>
                  {info.mode === 'bac_blanc'
                    ? `Bac blanc (${info.uploadedCount} / ${info.maxPages} pages envoyées)`
                    : 'Pas à pas (1 photo)'}
                </strong>
              </p>
              <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                <Camera className="h-5 w-5" />
                {uploading
                  ? 'Envoi en cours...'
                  : info.uploadedCount > 0
                    ? `Ajouter la page ${info.uploadedCount + 1}`
                    : 'Prendre ma feuille en photo'}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  multiple={info.maxPages > 1}
                  disabled={uploading}
                  onChange={(e) => void handleCapture(e.target.files)}
                  className="hidden"
                />
              </label>
              {info.maxPages > 1 && info.uploadedCount > 0 && (
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => void handleFinalize()}
                  className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  Terminer l’envoi ({info.uploadedCount} page{info.uploadedCount > 1 ? 's' : ''})
                </button>
              )}
              <p className="text-center text-xs text-slate-500">
                Assure-toi que la feuille soit bien éclairée et bien cadrée.
              </p>
            </div>
          )
        )}
      </div>
    </main>
  );
}

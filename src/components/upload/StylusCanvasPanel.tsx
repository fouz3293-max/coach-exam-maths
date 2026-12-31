'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Eraser,
  Pen,
  RotateCcw,
  Trash2,
  Plus,
  Grid3X3,
  CheckCircle2,
  PencilLine,
} from 'lucide-react';
import type { UploadedPhotoItem } from './PhotoUploadPanel';

interface StylusCanvasPanelProps {
  readonly maxPages: 1 | 4;
  readonly photos: readonly UploadedPhotoItem[];
  readonly onPhotosChange: (next: UploadedPhotoItem[]) => void;
  readonly disabled?: boolean;
}

type PaperPattern = 'grid' | 'lined' | 'blank';
type PenColor = '#0b132b' | '#2563eb' | '#dc2626' | '#059669';

interface Stroke {
  readonly color: string;
  readonly width: number;
  readonly isEraser: boolean;
  readonly points: ReadonlyArray<{ x: number; y: number; pressure: number }>;
}

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 820;

const COLORS: ReadonlyArray<{ hex: PenColor; label: string }> = [
  { hex: '#0b132b', label: 'Encre nuit' },
  { hex: '#2563eb', label: 'Bleu' },
  { hex: '#dc2626', label: 'Rouge' },
  { hex: '#059669', label: 'Vert' },
];

function drawPaperBackground(
  ctx: CanvasRenderingContext2D,
  pattern: PaperPattern,
) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  if (pattern === 'grid') {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = step; x < CANVAS_WIDTH; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_HEIGHT);
      ctx.stroke();
    }
    for (let y = step; y < CANVAS_HEIGHT; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_WIDTH, y);
      ctx.stroke();
    }
  } else if (pattern === 'lined') {
    ctx.strokeStyle = '#dbeafe';
    ctx.lineWidth = 1.2;
    const step = 44;
    for (let y = step; y < CANVAS_HEIGHT; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_WIDTH, y);
      ctx.stroke();
    }
    // Left margin
    ctx.strokeStyle = '#fecaca';
    ctx.beginPath();
    ctx.moveTo(88, 0);
    ctx.lineTo(88, CANVAS_HEIGHT);
    ctx.stroke();
  }
}

function renderStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: readonly Stroke[],
  pattern: PaperPattern,
) {
  drawPaperBackground(ctx, pattern);

  for (const stroke of strokes) {
    if (stroke.points.length === 0) continue;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke.isEraser ? '#ffffff' : stroke.color;

    if (stroke.points.length === 1) {
      const p = stroke.points[0];
      ctx.fillStyle = stroke.isEraser ? '#ffffff' : stroke.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, (stroke.width * (0.7 + p.pressure * 0.6)) / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      continue;
    }

    for (let i = 1; i < stroke.points.length; i++) {
      const prev = stroke.points[i - 1];
      const curr = stroke.points[i];
      const pressureFactor = stroke.isEraser ? 1 : 0.65 + curr.pressure * 0.7;
      ctx.lineWidth = stroke.width * pressureFactor;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.stroke();
    }
    ctx.restore();
  }
}

export function StylusCanvasPanel({
  maxPages,
  photos,
  onPhotosChange,
  disabled = false,
}: StylusCanvasPanelProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pagesStrokes, setPagesStrokes] = useState<Stroke[][]>([[]]);
  const [activePage, setActivePage] = useState(0);
  const [penColor, setPenColor] = useState<PenColor>('#0b132b');
  const [strokeWidth, setStrokeWidth] = useState<number>(3);
  const [isEraser, setIsEraser] = useState(false);
  const [penOnly, setPenOnly] = useState(false);
  const [pattern, setPattern] = useState<PaperPattern>('grid');
  const [savedNotice, setSavedNotice] = useState(false);

  const activeStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef(false);

  const redraw = useCallback(
    (strokesOverride?: readonly Stroke[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const list = strokesOverride ?? pagesStrokes[activePage] ?? [];
      renderStrokes(ctx, list, pattern);
    },
    [activePage, pagesStrokes, pattern],
  );

  useEffect(() => {
    redraw();
  }, [redraw]);

  const syncToPhotos = useCallback(
    (updatedPages: Stroke[][]) => {
      const nextPhotos: UploadedPhotoItem[] = [];
      const offscreen = document.createElement('canvas');
      offscreen.width = CANVAS_WIDTH;
      offscreen.height = CANVAS_HEIGHT;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      updatedPages.forEach((strokes, idx) => {
        if (strokes.length === 0) return;
        renderStrokes(offCtx, strokes, pattern);
        const dataUrl = offscreen.toDataURL('image/jpeg', 0.88);
        nextPhotos.push({
          id: `stylus-page-${idx + 1}`,
          previewSrc: dataUrl,
          dataUrl,
        });
      });

      // Preserve any previously uploaded non-stylus photos if needed? No, stylus mode owns the pages cleanly.
      onPhotosChange(nextPhotos);
      if (nextPhotos.length > 0) {
        setSavedNotice(true);
      }
    },
    [onPhotosChange, pattern],
  );

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0, pressure: 0.5 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      pressure: e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (disabled) return;
    if (penOnly && e.pointerType === 'touch') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    activeStrokeRef.current = {
      color: penColor,
      width: isEraser ? 22 : strokeWidth,
      isEraser,
      points: [pt],
    };
    redraw([...(pagesStrokes[activePage] ?? []), activeStrokeRef.current]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    if (penOnly && e.pointerType === 'touch') return;
    const pt = getCanvasPoint(e);
    activeStrokeRef.current = {
      ...activeStrokeRef.current,
      points: [...activeStrokeRef.current.points, pt],
    };
    redraw([...(pagesStrokes[activePage] ?? []), activeStrokeRef.current]);
  };

  const finishStroke = () => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    const nextPages = pagesStrokes.map((pg, idx) =>
      idx === activePage ? [...pg, finished] : pg,
    );
    setPagesStrokes(nextPages);
    syncToPhotos(nextPages);
  };

  const handleUndo = () => {
    const current = pagesStrokes[activePage] ?? [];
    if (current.length === 0) return;
    const nextPages = pagesStrokes.map((pg, idx) =>
      idx === activePage ? pg.slice(0, -1) : pg,
    );
    setPagesStrokes(nextPages);
    syncToPhotos(nextPages);
  };

  const handleClearPage = () => {
    const nextPages = pagesStrokes.map((pg, idx) =>
      idx === activePage ? [] : pg,
    );
    setPagesStrokes(nextPages);
    syncToPhotos(nextPages);
  };

  const handleAddPage = () => {
    if (pagesStrokes.length >= maxPages) return;
    setPagesStrokes((prev) => [...prev, []]);
    setActivePage(pagesStrokes.length);
  };

  return (
    <div className="space-y-3">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* Colors */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1">
            {COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => {
                  setPenColor(c.hex);
                  setIsEraser(false);
                }}
                title={c.label}
                className={`h-5 w-5 rounded-full border-2 transition ${
                  !isEraser && penColor === c.hex
                    ? 'scale-110 border-blue-500 ring-2 ring-blue-200'
                    : 'border-slate-200'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          {/* Width */}
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 text-xs">
            {[
              { w: 2, label: 'Fin' },
              { w: 3, label: 'Moyen' },
              { w: 5, label: 'Épais' },
            ].map((item) => (
              <button
                key={item.w}
                type="button"
                onClick={() => {
                  setStrokeWidth(item.w);
                  setIsEraser(false);
                }}
                className={`rounded px-2 py-0.5 font-semibold transition ${
                  !isEraser && strokeWidth === item.w
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Pen / Eraser */}
          <button
            type="button"
            onClick={() => setIsEraser((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              isEraser
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {isEraser ? <Pen className="h-3.5 w-3.5" /> : <Eraser className="h-3.5 w-3.5" />}
            {isEraser ? 'Stylo' : 'Gomme'}
          </button>

          {/* Paper pattern */}
          <button
            type="button"
            onClick={() =>
              setPattern((p) =>
                p === 'grid' ? 'lined' : p === 'lined' ? 'blank' : 'grid',
              )
            }
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            title="Changer le fond de feuille"
          >
            <Grid3X3 className="h-3.5 w-3.5 text-blue-600" />
            {pattern === 'grid'
              ? 'Quadrillé'
              : pattern === 'lined'
                ? 'Ligné'
                : 'Blanc'}
          </button>

          {/* Apple Pencil Palm Rejection */}
          <button
            type="button"
            onClick={() => setPenOnly((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
              penOnly
                ? 'border-teal-600 bg-teal-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
            title="Active ce mode sur iPad pour poser la main sans laisser de trace"
          >
            <PencilLine className="h-3.5 w-3.5" />
            {penOnly ? 'Apple Pencil seul (Anti-paume)' : 'Stylet + Doigt'}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Annuler
          </button>
          <button
            type="button"
            onClick={handleClearPage}
            className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Effacer
          </button>
        </div>
      </div>

      {/* Multi-page tabs if maxPages > 1 */}
      {maxPages > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {pagesStrokes.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActivePage(idx)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                activePage === idx
                  ? 'bg-[#0b132b] text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              Page {idx + 1}
            </button>
          ))}
          {pagesStrokes.length < maxPages && (
            <button
              type="button"
              onClick={handleAddPage}
              className="inline-flex items-center gap-1 rounded-lg border border-dashed border-blue-300 bg-blue-50/70 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter une page ({pagesStrokes.length}/{maxPages})
            </button>
          )}
        </div>
      )}

      {/* Canvas */}
      <div className="overflow-hidden rounded-xl border-2 border-slate-300 bg-white shadow-inner">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          className="block h-auto w-full cursor-crosshair touch-none select-none"
          style={{ touchAction: 'none' }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          Astuce iPad : active <strong>« Apple Pencil seul »</strong> pour poser la paume de ta main sur l’écran sans tracer.
        </span>
        {savedNotice && photos.length > 0 && (
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {photos.length} page(s) prête(s) pour la correction
          </span>
        )}
      </div>
    </div>
  );
}

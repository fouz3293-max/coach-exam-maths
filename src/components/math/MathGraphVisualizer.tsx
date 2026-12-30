'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Play, Sparkles } from 'lucide-react';
import { compileFunction, computeCobweb, numericalDerivative } from '@/lib/math/evaluator';
import { MathText } from './MathText';

function formatNumberFr(val: number): string {
  if (Number.isInteger(val)) return String(val);
  const rounded = parseFloat(val.toFixed(4));
  return String(rounded).replace('.', ',');
}

interface MathGraphVisualizerProps {
  readonly initialFunction?: string;
  readonly defaultU0?: number;
  readonly isSequenceMode?: boolean;
}

export function MathGraphVisualizer({
  initialFunction = '0.8x + 1.2',
  defaultU0 = 1,
  isSequenceMode = true,
}: MathGraphVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [funcExpr, setFuncExpr] = useState(initialFunction);
  const [mode, setMode] = useState<'function' | 'sequence'>(isSequenceMode ? 'sequence' : 'function');
  const [u0, setU0] = useState<number>(defaultU0);
  const [stepsCount, setStepsCount] = useState<number>(6);
  const [showTangent, setShowTangent] = useState<boolean>(false);
  const [tangentX, setTangentX] = useState<number>(1);

  // Viewport bounds [xMin, xMax, yMin, yMax]
  const [bounds, setBounds] = useState({ xMin: -1, xMax: 6, yMin: -1, yMax: 6 });
  const [cobwebValues, setCobwebValues] = useState<number[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Redraw canvas on dependencies change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.resetTransform?.();
    ctx.scale(dpr, dpr);

    const { xMin, xMax, yMin, yMax } = bounds;

    const toCanvasX = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
    const toCanvasY = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height;

    // Clear background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Draw light grid
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#f1f5f9';
    ctx.beginPath();
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      const cx = toCanvasX(x);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      const cy = toCanvasY(y);
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
    }
    ctx.stroke();

    // Draw Axes (X and Y)
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    // X Axis
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toCanvasY(0);
      ctx.moveTo(0, y0);
      ctx.lineTo(width, y0);
    }
    // Y Axis
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toCanvasX(0);
      ctx.moveTo(x0, 0);
      ctx.lineTo(x0, height);
    }
    ctx.stroke();

    // Axis labels / tick marks
    ctx.fillStyle = '#64748b';
    ctx.font = '10px sans-serif';
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      if (x === 0) continue;
      const cx = toCanvasX(x);
      const cy = yMin <= 0 && yMax >= 0 ? toCanvasY(0) + 12 : height - 4;
      ctx.fillText(String(x), cx - 4, Math.min(height - 4, Math.max(12, cy)));
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      if (y === 0) continue;
      const cy = toCanvasY(y);
      const cx = xMin <= 0 && xMax >= 0 ? toCanvasX(0) + 4 : 4;
      ctx.fillText(String(y), Math.min(width - 16, Math.max(4, cx)), cy + 3);
    }

    // Draw line y = x (first bisector)
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    const diagStart = Math.max(xMin, yMin);
    const diagEnd = Math.min(xMax, yMax);
    ctx.moveTo(toCanvasX(diagStart), toCanvasY(diagStart));
    ctx.lineTo(toCanvasX(diagEnd), toCanvasY(diagEnd));
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Function f(x)
    try {
      const fn = compileFunction(funcExpr, 'x');
      setErrorMsg(null);

      ctx.strokeStyle = '#4f46e5'; // Indigo
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      const pixelStep = 2;
      let isFirst = true;

      for (let px = 0; px <= width; px += pixelStep) {
        const x = xMin + (px / width) * (xMax - xMin);
        const y = fn(x);

        if (Number.isFinite(y) && y >= yMin - 10 && y <= yMax + 10) {
          const cy = toCanvasY(y);
          if (isFirst) {
            ctx.moveTo(px, cy);
            isFirst = false;
          } else {
            ctx.lineTo(px, cy);
          }
        } else {
          isFirst = true;
        }
      }
      ctx.stroke();

      // Tangent line at tangentX
      if (showTangent) {
        const yTan = fn(tangentX);
        const slope = numericalDerivative(funcExpr, tangentX);
        if (Number.isFinite(yTan) && Number.isFinite(slope)) {
          ctx.strokeStyle = '#f59e0b'; // Amber
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          const xT1 = xMin;
          const yT1 = slope * (xT1 - tangentX) + yTan;
          const xT2 = xMax;
          const yT2 = slope * (xT2 - tangentX) + yTan;
          ctx.moveTo(toCanvasX(xT1), toCanvasY(yT1));
          ctx.lineTo(toCanvasX(xT2), toCanvasY(yT2));
          ctx.stroke();

          // Tangent point
          ctx.fillStyle = '#d97706';
          ctx.beginPath();
          ctx.arc(toCanvasX(tangentX), toCanvasY(yTan), 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cobweb Sequence Mode
      if (mode === 'sequence') {
        const { steps, values } = computeCobweb(funcExpr, u0, stepsCount);
        setCobwebValues(values);

        ctx.strokeStyle = '#e11d48'; // Rose
        ctx.lineWidth = 2;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();

        if (steps.length > 0) {
          ctx.moveTo(toCanvasX(steps[0].x), toCanvasY(steps[0].y));
          for (let i = 1; i < steps.length; i++) {
            ctx.lineTo(toCanvasX(steps[i].x), toCanvasY(steps[i].y));
          }
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Highlight terms on x-axis
        values.forEach((v, idx) => {
          if (idx <= stepsCount && v >= xMin && v <= xMax) {
            const cx = toCanvasX(v);
            const cy = toCanvasY(0);
            const isU0 = idx === 0;
            const dotColor = isU0 ? '#4f46e5' : '#e11d48';

            // Point on axis
            ctx.fillStyle = dotColor;
            ctx.beginPath();
            ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
            ctx.fill();

            // Position label above the axis (cy - 8) so it never collides with tick numbers below (cy + 12)
            const labelY = cy - 8;
            // Draw a subtle pill background for readability
            ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
            ctx.fillRect(cx - 9, labelY - 11, 20, 14);

            ctx.fillStyle = isU0 ? '#312e81' : '#9f1239';
            ctx.font = 'italic 11px Cambria, "Times New Roman", serif';
            ctx.fillText('u', cx - 7, labelY);
            ctx.font = '9px sans-serif';
            ctx.fillText(String(idx), cx + 1, labelY + 3);
          }
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur dans la formule.');
    }
  }, [funcExpr, mode, u0, stepsCount, bounds, showTangent, tangentX]);

  const zoomIn = () => {
    setBounds((b) => ({
      xMin: b.xMin * 0.8,
      xMax: b.xMax * 0.8,
      yMin: b.yMin * 0.8,
      yMax: b.yMax * 0.8,
    }));
  };

  const zoomOut = () => {
    setBounds((b) => ({
      xMin: b.xMin * 1.25,
      xMax: b.xMax * 1.25,
      yMin: b.yMin * 1.25,
      yMax: b.yMax * 1.25,
    }));
  };

  const resetView = () => {
    setBounds({ xMin: -1, xMax: 6, yMin: -1, yMax: 6 });
  };

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
      {/* Controls header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-600 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
            Graphiqueur & Visualiseur de Suites Bac
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode('sequence')}
              className={`rounded-md px-2.5 py-1 transition ${
                mode === 'sequence' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Suite en toile d'araignée uₙ₊₁ = f(uₙ)
            </button>
            <button
              type="button"
              onClick={() => setMode('function')}
              className={`rounded-md px-2.5 py-1 transition ${
                mode === 'function' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Courbe f(x)
            </button>
          </div>

          <div className="flex items-center gap-1 pl-2">
            <button
              type="button"
              onClick={zoomIn}
              title="Zoomer"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={zoomOut}
              title="Dézoomer"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetView}
              title="Réinitialiser la vue"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Input f(x) */}
      <div className="grid gap-2 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold text-slate-600">
            Fonction f(x) ou relation uₙ₊₁ = f(uₙ)
          </label>
          <input
            type="text"
            value={funcExpr}
            onChange={(e) => setFuncExpr(e.target.value)}
            placeholder="ex. 0.8x + 1.2 ou sqrt(2x + 3)"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono"
          />
        </div>

        {mode === 'sequence' ? (
          <>
            <div>
              <label className="block text-[11px] font-bold text-slate-600">
                Premier terme u₀
              </label>
              <input
                type="number"
                step="0.5"
                value={u0}
                onChange={(e) => setU0(parseFloat(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600">
                Nombre de termes : {stepsCount}
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={stepsCount}
                onChange={(e) => setStepsCount(parseInt(e.target.value, 10))}
                className="mt-2.5 w-full accent-indigo-600"
              />
            </div>
          </>
        ) : (
          <div className="sm:col-span-2 flex items-center gap-3 pt-4">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={showTangent}
                onChange={(e) => setShowTangent(e.target.checked)}
              />
              Afficher la tangente en x =
            </label>
            <input
              type="number"
              step="0.5"
              value={tangentX}
              onChange={(e) => setTangentX(parseFloat(e.target.value) || 0)}
              className="w-16 rounded-lg border border-slate-300 px-2 py-1 text-xs font-mono"
            />
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-rose-50 p-2 text-xs text-rose-700 font-medium">
          {errorMsg}
        </div>
      )}

      {/* Canvas */}
      <div className="relative h-64 w-full rounded-xl border border-slate-200 bg-white overflow-hidden shadow-inner">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>

      {/* Numerical Sequence Output Banner */}
      {mode === 'sequence' && cobwebValues.length > 0 && (
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-900 mb-2">
            Valeurs calculées des premiers termes
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {cobwebValues.slice(0, stepsCount + 1).map((val, idx) => (
              <span
                key={idx}
                className="inline-flex items-center rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-slate-800 shadow-2xs"
              >
                <MathText inline content={`$u_{${idx}} = ${formatNumberFr(val)}$`} />
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

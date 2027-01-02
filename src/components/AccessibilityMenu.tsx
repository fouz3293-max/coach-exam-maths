'use client';

import React, { useEffect, useState } from 'react';
import { Accessibility, RotateCcw, X } from 'lucide-react';

type FontChoice = 'default' | 'dyslexic' | 'arial';
type SizeChoice = 'normal' | 'large' | 'xlarge';
type ThemeChoice = 'light' | 'contrast' | 'dark';

interface A11yPrefs {
  font: FontChoice;
  size: SizeChoice;
  theme: ThemeChoice;
}

const DEFAULT_PREFS: A11yPrefs = {
  font: 'default',
  size: 'normal',
  theme: 'light',
};

const STORAGE_KEY = 'examath_a11y_prefs_v1';

function applyPrefsToHtml(prefs: A11yPrefs) {
  const root = document.documentElement;
  root.classList.remove(
    'a11y-font-dyslexic',
    'a11y-font-arial',
    'a11y-size-large',
    'a11y-size-xlarge',
    'a11y-theme-contrast',
    'a11y-theme-dark',
  );
  if (prefs.font === 'dyslexic') root.classList.add('a11y-font-dyslexic');
  if (prefs.font === 'arial') root.classList.add('a11y-font-arial');
  if (prefs.size === 'large') root.classList.add('a11y-size-large');
  if (prefs.size === 'xlarge') root.classList.add('a11y-size-xlarge');
  if (prefs.theme === 'contrast') root.classList.add('a11y-theme-contrast');
  if (prefs.theme === 'dark') root.classList.add('a11y-theme-dark');
}

export function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
        const merged: A11yPrefs = {
          font: parsed.font ?? 'default',
          size: parsed.size ?? 'normal',
          theme: parsed.theme ?? 'light',
        };
        setPrefs(merged);
        applyPrefsToHtml(merged);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const updatePrefs = (next: A11yPrefs) => {
    setPrefs(next);
    applyPrefsToHtml(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="print:hidden fixed bottom-4 right-4 z-50">
      {open && (
        <div className="mb-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-800 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="font-bold text-slate-900">Accessibilité & Confort</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => updatePrefs(DEFAULT_PREFS)}
                title="Réinitialiser"
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            <div>
              <div className="mb-1 font-semibold text-slate-600">Police d’écriture</div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    ['default', 'Standard'],
                    ['dyslexic', 'Dyslexie'],
                    ['arial', 'Arial'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updatePrefs({ ...prefs, font: val })}
                    className={`rounded-lg border px-2 py-1.5 font-medium ${
                      prefs.font === val
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1 font-semibold text-slate-600">Taille du texte</div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    ['normal', 'Normale'],
                    ['large', 'Grande'],
                    ['xlarge', 'Très grande'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updatePrefs({ ...prefs, size: val })}
                    className={`rounded-lg border px-2 py-1.5 font-medium ${
                      prefs.size === val
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1 font-semibold text-slate-600">Contraste & Thème</div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    ['light', 'Clair'],
                    ['contrast', 'Contraste +'],
                    ['dark', 'Sombre'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => updatePrefs({ ...prefs, theme: val })}
                    className={`rounded-lg border px-2 py-1.5 font-medium ${
                      prefs.theme === val
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Options d’accessibilité"
        className="flex items-center gap-1.5 rounded-full border border-slate-300 bg-white/95 px-3 py-2 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur transition hover:border-blue-500 hover:text-blue-700"
      >
        <Accessibility className="h-4 w-4 text-blue-600" />
        <span className="hidden sm:inline">Accessibilité</span>
      </button>
    </div>
  );
}

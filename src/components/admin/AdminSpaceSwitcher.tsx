'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GraduationCap, Shield, UserCircle } from 'lucide-react';

interface AdminSpaceSwitcherProps {
  readonly activeSpace: 'student' | 'teacher' | 'admin';
}

export function AdminSpaceSwitcher({ activeSpace }: AdminSpaceSwitcherProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const switchTo = async (target: 'student' | 'teacher' | 'admin') => {
    if (busy || target === activeSpace) return;
    setBusy(true);
    try {
      const res = await fetch('/api/admin/impersonate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target }),
      });
      if (res.ok) {
        const json = (await res.json()) as { redirectTo: string };
        router.push(json.redirectTo);
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="inline-flex items-center rounded-xl border border-white/15 bg-white/10 p-0.5 text-xs font-semibold backdrop-blur-xs"
      role="tablist"
      aria-label="Changer d’espace"
    >
      <button
        type="button"
        disabled={busy}
        onClick={() => void switchTo('student')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition ${
          activeSpace === 'student'
            ? 'bg-blue-600 text-white shadow-xs'
            : 'text-slate-200 hover:bg-white/10 hover:text-white'
        }`}
      >
        <UserCircle className="h-3.5 w-3.5" />
        Élève
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => void switchTo('teacher')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition ${
          activeSpace === 'teacher'
            ? 'bg-teal-600 text-white shadow-xs'
            : 'text-slate-200 hover:bg-white/10 hover:text-white'
        }`}
      >
        <GraduationCap className="h-3.5 w-3.5" />
        Enseignant
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => void switchTo('admin')}
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition ${
          activeSpace === 'admin'
            ? 'bg-amber-500 text-[#0b132b] shadow-xs'
            : 'text-slate-200 hover:bg-white/10 hover:text-white'
        }`}
      >
        <Shield className="h-3.5 w-3.5" />
        Administration
      </button>
    </div>
  );
}

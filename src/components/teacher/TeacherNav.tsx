'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  Users,
  ClipboardList,
  Sliders,
  FileUp,
  LogOut,
} from 'lucide-react';
import { AdminSpaceSwitcher } from '@/components/admin/AdminSpaceSwitcher';

const NAV_ITEMS = [
  { href: '/prof', label: 'Analytique & Matrice', icon: BarChart3 },
  { href: '/prof/classes', label: 'Classes & Cartes PIN', icon: Users },
  { href: '/prof/devoirs', label: 'Devoirs & Missions', icon: ClipboardList },
  { href: '/prof/grilles', label: 'Grilles Bac & Brevet', icon: Sliders },
  { href: '/prof/import', label: 'Studio Import Sujets', icon: FileUp },
] as const;

export function TeacherNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [canReturnToAdmin, setCanReturnToAdmin] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { canReturnToAdmin?: boolean } | null) => {
        if (json?.canReturnToAdmin) setCanReturnToAdmin(true);
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <header className="no-print border-b border-white/10 bg-[#0b132b] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/prof" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 font-editorial text-sm font-bold text-white shadow-xs">
              ∫
            </span>
            <span className="font-editorial text-xl font-bold tracking-tight text-white">
              Coach Maths
            </span>
            <span className="rounded-md bg-blue-500/20 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-blue-300">
              Professeur
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/prof'
                  ? pathname === '/prof'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {canReturnToAdmin && <AdminSpaceSwitcher activeSpace="teacher" />}
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Déconnexion
          </button>
        </div>
      </div>
    </header>
  );
}

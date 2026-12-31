'use client';

import React from 'react';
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

const NAV_ITEMS = [
  { href: '/prof', label: 'Analytique & Matrice', icon: BarChart3 },
  { href: '/prof/classes', label: 'Classes & Cartes PIN', icon: Users },
  { href: '/prof/devoirs', label: 'Devoirs & Missions', icon: ClipboardList },
  { href: '/prof/grilles', label: 'Grilles Bac & Brevet', icon: Sliders },
  { href: '/prof/import', label: 'Studio Import APMEP', icon: FileUp },
] as const;

export function TeacherNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <header className="no-print border-b border-slate-200 bg-[#fbfbf9]/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/prof" className="flex items-baseline gap-2">
            <span className="font-editorial text-xl font-semibold text-slate-900">
              Coach Maths
            </span>
            <span className="rounded bg-[#1e3a8a]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
              Professeur
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1">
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
                      ? 'bg-[#1e3a8a] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => void handleLogout()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
        >
          <LogOut className="h-3.5 w-3.5" />
          Déconnexion
        </button>
      </div>
    </header>
  );
}

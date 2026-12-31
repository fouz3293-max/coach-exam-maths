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
    <header className="no-print border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-6">
          <Link href="/prof" className="text-base font-extrabold text-slate-900">
            Coach Maths <span className="text-indigo-600">Prof</span>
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
                      ? 'bg-slate-900 text-white'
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
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Déconnexion
        </button>
      </div>
    </header>
  );
}

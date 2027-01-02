'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  Users,
  ClipboardList,
  Shield,
  LogOut,
  UserCircle,
  Maximize,
  GraduationCap,
  Building2,
} from 'lucide-react';
import { AdminSpaceSwitcher } from './AdminSpaceSwitcher';

const NAV_ITEMS = [
  { href: '/admin', label: 'Vue d’ensemble', icon: BarChart3 },
  { href: '/admin/etablissements', label: 'Établissements & Licences', icon: Building2 },
  { href: '/admin/enseignants', label: 'Enseignants', icon: GraduationCap },
  { href: '/admin/classes', label: 'Toutes les classes', icon: Users },
  { href: '/admin/eleves', label: 'Tous les élèves', icon: UserCircle },
  { href: '/admin/copies', label: 'Toutes les copies', icon: ClipboardList },
  { href: '/admin/vues', label: 'Vues élève & enseignant', icon: Maximize },
] as const;

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <header className="no-print border-b border-white/10 bg-[#0b132b] text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="flex items-center gap-2.5 font-editorial text-lg font-bold tracking-tight text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 font-editorial text-sm font-bold text-white shadow-xs">
              ∫
            </span>
            <span>Coach Maths</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-blue-400">Admin</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/admin'
                  ? pathname === '/admin'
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
          <AdminSpaceSwitcher activeSpace="admin" />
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

'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { AdminNav } from '@/components/admin/AdminNav';

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isLogin = pathname === '/admin/connexion';

  return (
    <div className="min-h-screen bg-slate-50">
      {!isLogin && <AdminNav />}
      {children}
    </div>
  );
}

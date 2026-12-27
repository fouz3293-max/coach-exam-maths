'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { TeacherNav } from '@/components/teacher/TeacherNav';

export default function TeacherLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isLogin = pathname === '/prof/connexion';

  return (
    <div className="min-h-screen bg-slate-50">
      {!isLogin && <TeacherNav />}
      {children}
    </div>
  );
}

import React from 'react';

interface ExamathLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export function ExamathMark({ className = 'h-9 w-9' }: { className?: string }) {
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
        <linearGradient id={`${uid}-stroke`} x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${uid}-bg)`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="rgba(255,255,255,0.24)"
        strokeWidth="1.5"
      />
      <path
        d="M16 46H48M16 18V46"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M44 19H21L33 32L21 45H44"
        stroke={`url(#${uid}-stroke)`}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="19" r="3.5" fill="#fbbf24" />
    </svg>
  );
}

export function ExamathLogo({ size = 'md', showSubtitle = false }: ExamathLogoProps) {
  const markSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-9 w-9';
  const titleSize =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-xl';

  return (
    <span className="inline-flex items-center gap-3">
      <ExamathMark className={`${markSize} shrink-0 drop-shadow-sm`} />
      <span className="flex flex-col leading-none">
        <span className={`font-editorial ${titleSize} font-bold tracking-tight text-white`}>
          EXA<span className="text-sky-300">MATH</span>
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[11px] font-medium text-slate-400">
            Troisième · Première · Terminale
          </span>
        )}
      </span>
    </span>
  );
}

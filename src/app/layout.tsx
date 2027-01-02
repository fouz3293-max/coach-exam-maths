import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import './globals.css';
import { AccessibilityMenu } from '@/components/AccessibilityMenu';

export const metadata: Metadata = {
  title: 'Coach Maths — Bac Terminale & Brevet 3ème',
  description:
    'Entraînement adaptatif au Brevet (3ème), aux épreuves anticipées de Première (Générale & Technologique) et au Baccalauréat (Terminale Spé), correction IA et ardoise stylet.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f4f7fb] text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        {children}
        <AccessibilityMenu />
      </body>
    </html>
  );
}

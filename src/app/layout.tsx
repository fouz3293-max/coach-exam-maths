import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coach Maths — Bac Terminale & Brevet 3ème',
  description:
    'Entraînement adaptatif au Brevet (3ème), aux épreuves anticipées de Première (Générale & Technologique) et au Baccalauréat (Terminale Spé), avec correction détaillée et ardoise stylet.',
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
      <body className="min-h-screen bg-[#f7f6f2] text-[#111827] antialiased selection:bg-[#1d4ed8] selection:text-white">
        {children}
      </body>
    </html>
  );
}

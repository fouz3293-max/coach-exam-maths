import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coach Maths — Bac Terminale & Brevet 3ème (Annales APMEP)',
  description:
    'Entraînement adaptatif au Baccalauréat (Terminale Spé) et au Brevet (3ème), correction IA (en ligne ou photo papier) et suivi personnalisé basés sur les annales officielles APMEP.',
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
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#fbfbf9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-950">
        {children}
      </body>
    </html>
  );
}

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
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}

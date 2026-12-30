import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coach Bac Maths — Terminale Générale (Annales)',
  description:
    'Entraînement adaptatif, correction IA (en ligne ou photo papier) et suivi personnalisé basés exclusivement sur les annales du Bac Terminale Générale (Annales).',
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

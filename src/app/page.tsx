import Link from 'next/link';
import { GraduationCap, ShieldCheck, BookOpenCheck, Camera } from 'lucide-react';
import { isLocalDemoMode } from '@/lib/storage';

export default function HomePage() {
  const localDemo = isLocalDemoMode();

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-14">
      <div className="space-y-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
          Spécialité Mathématiques · Terminale Générale · 100 % Annales officielles
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Coach Bac Maths
        </h1>
        <p className="mx-auto max-w-2xl text-base text-slate-600">
          Entraîne-toi exclusivement sur de vraies annales du Bac rangées par archétypes de méthode
          (les 3 types de récurrence, suites auxiliaires géométriques, TVI, probabilités, espace).
          Rédige en ligne ou photographie ta copie papier pour obtenir une correction immédiate.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Link
          href="/eleve/connexion"
          className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition hover:border-indigo-400 hover:shadow-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-indigo-700">
            Espace Élève
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Connexion rapide par code classe et PIN à 4 chiffres (sans email). Parcours pas à pas,
            mode Bac blanc, file de remédiation automatique et carte de maîtrise des 28 archétypes.
          </p>
          <div className="mt-5 text-sm font-semibold text-indigo-600">
            Accéder à mon entraînement →
          </div>
        </Link>

        <Link
          href="/prof/connexion"
          className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition hover:border-slate-900 hover:shadow-md"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900">
            Espace Enseignant
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Matrice thermique Élèves × Archétypes, top erreurs de la classe, revue et retouche des
            copies photo/texte, devoirs ciblés, éditeur de grilles et Studio d’import `.tex` Annales.
          </p>
          <div className="mt-5 text-sm font-semibold text-slate-900">
            Ouvrir le tableau de bord prof →
          </div>
        </Link>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
          <BookOpenCheck className="h-5 w-5 text-indigo-600" />
          <div className="mt-2 font-semibold text-slate-900">28 archétypes du Bac</div>
          <p className="mt-1 text-xs text-slate-600">
            Chaque question Annales est évaluée sur sa grille rédactionnelle exacte (critères bloquants inclus).
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
          <Camera className="h-5 w-5 text-indigo-600" />
          <div className="mt-2 font-semibold text-slate-900">Papier + En ligne + Pont QR</div>
          <p className="mt-1 text-xs text-slate-600">
            Travaille sur PC et scanne ta copie papier au téléphone via QR code sécurisé (1 à 4 pages).
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
          <ShieldCheck className="h-5 w-5 text-indigo-600" />
          <div className="mt-2 font-semibold text-slate-900">RGPD Lycée & Annales</div>
          <p className="mt-1 text-xs text-slate-600">
            Zéro email élève, usage pédagogique non commercial citant systématiquement les Annales.
          </p>
        </div>
      </div>

      {localDemo && (
        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-center text-xs text-amber-950">
          <strong>Mode démonstration local actif :</strong> Élève test : classe{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-bold">TERM-G1</code> · identifiant{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-bold">lucas</code> · PIN{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-bold">1234</code> — Prof test :{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-bold">prof@lycee.fr</code> /{' '}
          <code className="rounded bg-white px-1.5 py-0.5 font-bold">demo1234</code>
        </div>
      )}
    </main>
  );
}

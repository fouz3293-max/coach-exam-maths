import Link from 'next/link';
import {
  GraduationCap,
  ShieldCheck,
  BookOpenCheck,
  Camera,
  CheckCircle2,
  Compass,
  FileCheck2,
  Sparkles,
  Lock,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      {/* Dark Midnight Navy Hero */}
      <div className="bg-atelier-hero text-white">
        <header className="border-b border-white/10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-serif text-lg font-bold text-white shadow-sm">
                ∑
              </div>
              <div>
                <div className="font-editorial text-xl font-semibold tracking-tight text-white">
                  Coach Maths
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                  Terminale Spé &amp; Brevet 3ème
                </div>
              </div>
            </Link>

            <nav className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/eleve/connexion"
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                Espace Élève
              </Link>
              <Link
                href="/prof/connexion"
                className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Espace Enseignant
              </Link>
              <Link
                href="/admin/connexion"
                className="rounded-lg border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
              >
                Administration
              </Link>
            </nav>
          </div>
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
          {/* Left Hero Copy */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs font-semibold text-blue-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Terminale Spé · 1ère Générale · 1ère Techno · 3ème Brevet
            </div>

            <h1 className="font-editorial text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Maîtrise les maths du Brevet au Bac par archétypes.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              Accède librement à toute la banque d’exercices (Troisième Brevet, Première Générale,
              Première Technologique et Terminale Spécialité) classée sur 81 archétypes de méthode.
              Rédige en ligne, au stylet sur iPad ou scanne ta copie papier pour obtenir une correction immédiate.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/eleve/connexion"
                className="inline-flex items-center gap-2.5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-500"
              >
                <GraduationCap className="h-4 w-4" />
                Accéder à mon entraînement
              </Link>
              <Link
                href="/prof/connexion"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <ShieldCheck className="h-4 w-4 text-teal-300" />
                Tableau de bord Enseignant
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
              <div>
                <dt className="text-xs text-slate-400">Sujets d’entraînement</dt>
                <dd className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-white">
                  693
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Questions corrigées</dt>
                <dd className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-white">
                  898
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Archétypes ciblés</dt>
                <dd className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-white">
                  81
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Bento Showcase Panel */}
          <div className="space-y-4 lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/15 bg-[#131e3d]/90 p-4 shadow-xl backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-500/20 px-2.5 py-0.5 text-xs font-semibold text-blue-200">
                    Terminale Spécialité
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    234 ex. · 29 archétypes
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Suites &amp; récurrences, convexité, log/exp, intégrales &amp; IPP, lois binomiales,
                  Bienaymé-Tchebychev et géométrie dans l’espace.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#131e3d]/90 p-4 shadow-xl backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-500/20 px-2.5 py-0.5 text-xs font-semibold text-indigo-200">
                    Première Générale (Épreuve anticipée)
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    235 ex. · 14 archétypes
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Automatismes, second degré, dérivation, exponentielle, suites &amp; Python,
                  probabilités conditionnelles, trigonométrie et produit scalaire.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#131e3d]/90 p-4 shadow-xl backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/20 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                    Première Technologique (Épreuve anticipée)
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    79 ex. · 10 archétypes
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Automatismes (proportions &amp; évolutions), suites &amp; tableur, polynômes degré 2/3,
                  dérivation, tableaux croisés, arbres pondérés et stats.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#131e3d]/90 p-4 shadow-xl backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-500/20 px-2.5 py-0.5 text-xs font-semibold text-teal-200">
                    Troisième · DNB
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    145 ex. · 28 archétypes
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Automatismes sans calculatrice, arithmétique PGCD, calcul littéral,
                  fonctions, Pythagore, Thalès, trigonométrie et Scratch.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Lower Light Bento Grid */}
      <section className="mx-auto max-w-6xl space-y-8 px-6 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/eleve/connexion"
            className="bento-card group flex flex-col justify-between p-7 transition duration-200 hover:-translate-y-0.5 hover:border-blue-500"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
                  Code classe + PIN
                </span>
              </div>
              <h2 className="mt-5 font-editorial text-2xl font-semibold text-slate-900 group-hover:text-blue-700">
                Espace Élève
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Connexion instantanée sans email. Parcours pas à pas ou examen blanc, remédiation
                espacée automatique, détecteur d’erreurs et carte de maîtrise.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              <Compass className="h-4 w-4" />
              Entrer dans l’espace élève
            </div>
          </Link>

          <Link
            href="/prof/connexion"
            className="bento-card group flex flex-col justify-between p-7 transition duration-200 hover:-translate-y-0.5 hover:border-slate-900"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b132b] text-white shadow-sm">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                  Suivi &amp; Analytique
                </span>
              </div>
              <h2 className="mt-5 font-editorial text-2xl font-semibold text-slate-900">
                Espace Enseignant
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Matrice thermique Élèves × Archétypes, top erreurs de la classe, revue des copies
                photo/texte, devoirs ciblés, éditeur de grilles et Studio d’import `.tex`.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileCheck2 className="h-4 w-4" />
              Ouvrir le tableau de bord prof
            </div>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="bento-card p-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              Grilles officielles &amp; critères bloquants
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Chaque question repère les oublis classiques (initialisation, monotonie de{' '}
              <em>f</em>, réciproque, unités) et déclenche une remédiation ciblée.
            </p>
          </div>
          <div className="bento-card p-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <Camera className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              Rédaction en ligne ou copie papier QR
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Rédige avec la palette mathématique intégrée ou photographie ta feuille (1 à 4 pages)
              depuis ton téléphone via un QR code sécurisé.
            </p>
          </div>
          <div className="bento-card p-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              RGPD établissement &amp; conformité
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Aucun email élève collecté (cartes PIN imprimables). Usage pédagogique non commercial
              conçu pour les classes de 3ème et Terminale.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

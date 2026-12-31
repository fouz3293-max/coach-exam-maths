import Link from 'next/link';
import {
  GraduationCap,
  ShieldCheck,
  BookOpenCheck,
  Camera,
  CheckCircle2,
  Compass,
  FileCheck2,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fbfbf9] text-slate-900">
      {/* Top Navigation */}
      <header className="border-b border-slate-200/90 bg-[#fbfbf9]/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-baseline gap-2.5">
            <span className="font-editorial text-2xl font-semibold tracking-tight text-slate-900">
              Coach Maths
            </span>
            <span className="hidden text-xs font-medium text-slate-500 sm:inline">
              Annales officielles APMEP
            </span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/eleve/connexion"
              className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Espace Élève
            </Link>
            <Link
              href="/prof/connexion"
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:border-slate-900"
            >
              Espace Enseignant
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero: Asymmetric Split with Millimeter Paper Grid */}
      <section className="bg-math-grid border-b border-slate-200">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-800" />
              Terminale Spécialité &amp; Troisième Brevet (2022–2026)
            </div>

            <h1 className="font-editorial text-4xl leading-[1.08] font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem]">
              Maîtrise les annales de maths par archétypes de méthode.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              Chaque sujet officiel du Bac et du Brevet est découpé en questions ciblées, corrigé
              sur sa grille rédactionnelle exacte (critères bloquants inclus) et relié à un suivi
              personnalisé de tes progrès.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/eleve/connexion"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#1e3a8a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-950"
              >
                <GraduationCap className="h-4 w-4" />
                Accéder à mon entraînement
              </Link>
              <Link
                href="/prof/connexion"
                className="inline-flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900 hover:bg-slate-50"
              >
                <ShieldCheck className="h-4 w-4 text-slate-700" />
                Ouvrir le tableau de bord prof
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-slate-300/80 pt-6 sm:max-w-lg">
              <div>
                <dt className="text-xs text-slate-500">Exercices APMEP</dt>
                <dd className="mt-0.5 font-mono text-xl font-bold text-slate-900">379</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Unités corrigées</dt>
                <dd className="mt-0.5 font-mono text-xl font-bold text-slate-900">584</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Archétypes ciblés</dt>
                <dd className="mt-0.5 font-mono text-xl font-bold text-slate-900">56</dd>
              </div>
            </dl>
          </div>

          {/* Right Dual-Track Academic Notebook Panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
                <span className="text-xs font-semibold text-slate-700">
                  Deux parcours sur une même plateforme
                </span>
                <span className="font-mono text-[11px] text-slate-500">2022–2026</span>
              </div>

              {/* Track 1: Terminale Bac */}
              <div className="border-b border-slate-200 p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#1e3a8a]">
                    Terminale Spécialité
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    234 exercices · 28 archétypes
                  </span>
                </div>
                <h2 className="mt-2.5 font-editorial text-xl font-semibold text-slate-900">
                  Baccalauréat Général
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Les 3 types de récurrence, suites auxiliaires, TVI, convexité, équations
                  différentielles, intégration par parties, Bienaymé-Tchebychev et espace.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                  <span className="rounded bg-slate-100 px-2 py-0.5">Suites</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Analyse &amp; IPP</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Probabilités</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Espace</span>
                </div>
              </div>

              {/* Track 2: Brevet 3ème */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded border border-teal-200 bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-[#0f766e]">
                    Troisième · DNB 2026
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    145 exercices · 28 archétypes
                  </span>
                </div>
                <h2 className="mt-2.5 font-editorial text-xl font-semibold text-slate-900">
                  Diplôme National du Brevet
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Nouveaux sujets Automatismes sans calculatrice, arithmétique PGCD, calcul
                  littéral, fonctions &amp; tableur, Pythagore, Thalès, trigonométrie et Scratch.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-600">
                  <span className="rounded bg-slate-100 px-2 py-0.5">Nombres</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Fonctions &amp; Probas</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Géométrie</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5">Scratch &amp; Auto</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Entry Cards + Key Pillars */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/eleve/connexion"
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition hover:border-[#1e3a8a]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1e3a8a] text-white">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-slate-400">Code classe + PIN</span>
              </div>
              <h2 className="mt-5 font-editorial text-2xl font-semibold text-slate-900 group-hover:text-[#1e3a8a]">
                Espace Élève
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Connexion instantanée sans email. Travaille en mode pas à pas ou examen blanc,
                envoie ta copie rédigée ou photographiée, et suis ta carte de maîtrise.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1e3a8a]">
              <Compass className="h-4 w-4" />
              Entrer dans l’espace élève
            </div>
          </Link>

          <Link
            href="/prof/connexion"
            className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition hover:border-slate-900"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-slate-400">Tableau de bord classe</span>
              </div>
              <h2 className="mt-5 font-editorial text-2xl font-semibold text-slate-900">
                Espace Enseignant
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Matrice thermique Élèves × Archétypes, top erreurs de la classe, revue et retouche
                des copies, devoirs ciblés, éditeur de grilles et Studio d’import LaTeX APMEP.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileCheck2 className="h-4 w-4" />
              Ouvrir le suivi enseignant
            </div>
          </Link>
        </div>

        {/* Hairline 3-column principles */}
        <div className="mt-10 grid divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-6">
            <BookOpenCheck className="h-5 w-5 text-[#1e3a8a]" />
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              Grilles officielles &amp; critères bloquants
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Chaque question repère les oublis classiques (initialisation, monotonie de{' '}
              <em>f</em>, réciproque, unités) et déclenche une remédiation ciblée.
            </p>
          </div>
          <div className="p-6">
            <Camera className="h-5 w-5 text-[#0f766e]" />
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              Rédaction en ligne ou copie papier QR
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Rédige avec la palette mathématique intégrée ou photographie ta feuille (1 à 4 pages)
              depuis ton téléphone via un QR code sécurisé.
            </p>
          </div>
          <div className="p-6">
            <CheckCircle2 className="h-5 w-5 text-slate-700" />
            <h3 className="mt-3 text-sm font-bold text-slate-900">
              RGPD établissement &amp; source APMEP
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Aucun email élève collecté (cartes PIN imprimables). Usage pédagogique non commercial
              citant systématiquement les annales APMEP.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  GitFork,
  GraduationCap,
  PencilLine,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';

const LEVEL_CARDS = [
  {
    badge: 'Terminale Spécialité',
    title: 'Baccalauréat Général',
    count: '234 ex. · 29 archétypes',
    summary: 'Récurrences, Python, TVI, convexité, intégrales, lois binomiales et géométrie dans l’espace.',
    pillClass: 'bg-blue-500/20 text-blue-200 border-blue-400/20',
  },
  {
    badge: 'Première Générale',
    title: 'Épreuve anticipée',
    count: '235 ex. · 14 archétypes',
    summary: 'Automatismes sans calculatrice, second degré, dérivation, exponentielle, suites et probabilités.',
    pillClass: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/20',
  },
  {
    badge: 'Première Technologique',
    title: 'Épreuve anticipée Techno',
    count: '84 ex. · 10 archétypes',
    summary: 'Proportions & évolutions, suites & tableur, polynômes degré 2/3, tableaux croisés et ajustement.',
    pillClass: 'bg-amber-500/20 text-amber-200 border-amber-400/20',
  },
  {
    badge: 'Troisième · DNB',
    title: 'Diplôme National du Brevet',
    count: '145 ex. · 28 archétypes',
    summary: 'Automatismes, arithmétique PGCD, calcul littéral, fonctions, Pythagore, Thalès et Scratch.',
    pillClass: 'bg-teal-500/20 text-teal-200 border-teal-400/20',
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      {/* Top Midnight Navy Hero */}
      <div className="bg-atelier-hero text-white">
        <header className="border-b border-white/10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-editorial text-lg font-bold text-white shadow-sm shadow-blue-950/50">
                ∫
              </div>
              <div>
                <div className="font-editorial text-xl font-semibold tracking-tight text-white">
                  Coach Maths
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                  Troisième · Première · Terminale
                </div>
              </div>
            </Link>

            <nav className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/tarifs"
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-blue-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                Tarifs & Établissements
              </Link>
              <Link
                href="/eleve/connexion"
                className="rounded-lg px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                Espace Élève
              </Link>
              <Link
                href="/prof/connexion"
                className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                Espace Enseignant
              </Link>
              <Link
                href="/admin/connexion"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </Link>
            </nav>
          </div>
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
          {/* Left Hero Copy */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs font-semibold text-blue-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              4 niveaux complets · Correction &amp; suivi en temps réel
            </div>

            <h1 className="font-editorial text-4xl leading-[1.06] font-semibold text-white sm:text-5xl lg:text-[3.4rem]">
              Maîtrise les maths du Brevet au Bac par archétypes.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              Rédige en ligne avec la palette LaTeX, écris au stylet sur iPad ou photographie ta
              copie papier. Chaque étape est évaluée sur grille officielle avec remédiation
              automatique.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/eleve/connexion"
                className="inline-flex items-center gap-2.5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-colors hover:bg-blue-500"
              >
                <GraduationCap className="h-4 w-4" />
                Accéder à mon entraînement
              </Link>
              <Link
                href="/prof/connexion"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <ShieldCheck className="h-4 w-4 text-teal-300" />
                Tableau de bord Enseignant
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:max-w-lg">
              <div>
                <dt className="text-xs text-slate-400">Sujets d’entraînement</dt>
                <dd className="mt-0.5 font-mono text-2xl font-bold tabular-nums text-white">
                  698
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
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {LEVEL_CARDS.map((card) => (
              <div
                key={card.badge}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#131e3d]/90 p-5 shadow-xl backdrop-blur-xs transition-colors hover:border-white/30"
              >
                <div>
                  <span
                    className={`inline-flex rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${card.pillClass}`}
                  >
                    {card.badge}
                  </span>
                  <h2 className="mt-3 font-editorial text-lg font-semibold text-white">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{card.summary}</p>
                </div>
                <div className="mt-4 border-t border-white/10 pt-2.5 font-mono text-[11px] font-semibold tabular-nums text-slate-400">
                  {card.count}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lower Ice-Slate Bento Section */}
      <section className="mx-auto max-w-6xl space-y-10 px-6 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/eleve/connexion"
            className="bento-card group flex flex-col justify-between p-7 transition-colors hover:border-blue-500"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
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
                Connexion instantanée sans email (ou inscription par code classe dès la 1ère
                visite). Entraînement pas à pas, examens blancs, remédiation espacée et carte de
                maîtrise.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
              <Compass className="h-4 w-4" />
              <span>Entrer dans l’espace élève</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            href="/prof/connexion"
            className="bento-card group flex flex-col justify-between p-7 transition-colors hover:border-slate-900"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b132b] text-white shadow-xs">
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
                Matrice thermique Élèves × Archétypes, cartes PIN imprimables, devoirs ciblés par
                groupe, relecture des copies photo/stylet et éditeur de grilles méthodologiques.
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <span>Ouvrir le tableau de bord prof</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>

        {/* Capabilities Strip */}
        <div className="grid gap-5 md:grid-cols-4">
          <div className="bento-card p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <PencilLine className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">Ardoise Stylet iPad</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Écriture manuscrite à l’Apple Pencil avec mode anti-paume, fond quadrillé et copie
              multi-pages.
            </p>
          </div>

          <div className="bento-card p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
              <GitFork className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">Arbres &amp; Variations</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Constructeur d’arbre pondéré SVG et de tableau de variations avec vérification des
              sommes et signes.
            </p>
          </div>

          <div className="bento-card p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
              <Terminal className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">Python &amp; Automatismes</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Scripts Python indentés en colonne, épreuves d’automatismes sans calculatrice et pont
              photo QR.
            </p>
          </div>

          <div className="bento-card p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-sm font-bold text-slate-900">RGPD Établissement</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Zéro email collecté côté élève, cartes PIN imprimables et purge instantanée des
              données de classe.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

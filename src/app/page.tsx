import Link from 'next/link';
import {
  BookOpen,
  Camera,
  Check,
  Compass,
  GitFork,
  GraduationCap,
  PencilLine,
  Shield,
  Sliders,
} from 'lucide-react';

const SYLLABUS_TRACKS = [
  {
    level: 'Troisième',
    exam: 'Diplôme National du Brevet',
    exercises: 145,
    archetypes: 28,
    topics: 'Automatismes, arithmétique, fonctions, géométrie, Scratch',
    accent: 'bg-[#0f766e]',
  },
  {
    level: 'Première Générale',
    exam: 'Épreuve anticipée de mathématiques',
    exercises: 235,
    archetypes: 14,
    topics: 'Automatismes, second degré, dérivation, suites, probabilités',
    accent: 'bg-[#1d4ed8]',
  },
  {
    level: 'Première Technologique',
    exam: 'Épreuve anticipée (STMG, STI2D, STL…)',
    exercises: 84,
    archetypes: 10,
    topics: 'Proportions & évolutions, suites & tableur, dérivation, stats',
    accent: 'bg-[#b45309]',
  },
  {
    level: 'Terminale Spécialité',
    exam: 'Baccalauréat Général',
    exercises: 234,
    archetypes: 29,
    topics: 'Récurrences, Python, TVI, convexité, intégrales, espace',
    accent: 'bg-[#111827]',
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#111827]">
      {/* Architectural Top Bar */}
      <header className="border-b border-[#e4e1d8] bg-[#f7f6f2]/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#111827] bg-[#111827] font-editorial text-lg font-semibold text-white">
              ∫
            </span>
            <span className="font-editorial text-xl font-semibold tracking-tight text-[#111827]">
              Coach Maths
            </span>
          </Link>

          <nav className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/eleve/connexion"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-[#4b5563] transition-colors hover:text-[#111827]"
            >
              Espace élève
            </Link>
            <Link
              href="/prof/connexion"
              className="rounded-lg border border-[#d6d2c7] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#111827] transition-colors hover:border-[#111827]"
            >
              Enseignant
            </Link>
            <Link
              href="/admin/connexion"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#6b7280] transition-colors hover:bg-[#ebe8df] hover:text-[#111827]"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Millimeter Graph-Paper Editorial Hero */}
      <section className="bg-graph-paper border-b border-[#e4e1d8]">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-14 lg:grid-cols-12 lg:py-20">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-6 lg:pt-2">
            <h1 className="font-editorial text-4xl leading-[1.06] font-semibold text-[#111827] sm:text-5xl lg:text-[3.35rem]">
              Rédiger, s’entraîner et progresser sur les vraies méthodes d’examen.
            </h1>

            <p className="max-w-lg text-[16px] leading-relaxed text-[#4b5563]">
              Une plateforme dédiée aux mathématiques du secondaire, de la Troisième à la
              Terminale. Chaque exercice est découpé par méthode rédactionnelle, corrigé étape par
              étape et relié à un suivi de classe complet.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/eleve/connexion"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1e40af]"
              >
                <GraduationCap className="h-4 w-4" />
                Accéder à l’espace élève
              </Link>
              <Link
                href="/prof/connexion"
                className="inline-flex items-center gap-2 rounded-lg border border-[#d6d2c7] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#111827]"
              >
                Ouvrir l’espace enseignant
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-[#e4e1d8] pt-6 sm:max-w-md">
              <div>
                <div className="font-mono text-2xl font-bold tabular-nums text-[#111827]">
                  698
                </div>
                <div className="mt-0.5 text-xs text-[#6b7280]">Sujets d’entraînement</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold tabular-nums text-[#111827]">
                  898
                </div>
                <div className="mt-0.5 text-xs text-[#6b7280]">Questions corrigées</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold tabular-nums text-[#111827]">
                  81
                </div>
                <div className="mt-0.5 text-xs text-[#6b7280]">Archétypes ciblés</div>
              </div>
            </div>
          </div>

          {/* Right Syllabus Sheet Specimen */}
          <div className="lg:col-span-6">
            <div className="paper-surface overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#e4e1d8] bg-[#faf9f5] px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                  <BookOpen className="h-4 w-4 text-[#1d4ed8]" />
                  <span>Programme couvert sur les 4 niveaux</span>
                </div>
                <span className="font-mono text-[11px] text-[#6b7280]">
                  Accès libre multi-niveaux
                </span>
              </div>

              <div className="divide-y divide-[#efede6]">
                {SYLLABUS_TRACKS.map((track) => (
                  <div
                    key={track.level}
                    className="flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#faf9f5]"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${track.accent}`}
                      />
                      <div>
                        <div className="text-sm font-bold text-[#111827]">{track.level}</div>
                        <div className="text-xs font-medium text-[#4b5563]">{track.exam}</div>
                        <div className="mt-1 text-xs text-[#6b7280]">{track.topics}</div>
                      </div>
                    </div>
                    <div className="shrink-0 text-right font-mono text-xs tabular-nums">
                      <div className="font-bold text-[#111827]">{track.exercises} ex.</div>
                      <div className="text-[#6b7280]">{track.archetypes} arch.</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini Copy Preview Footer */}
              <div className="border-t border-[#e4e1d8] bg-[#faf9f5] px-5 py-3.5 text-xs text-[#4b5563]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Outils intégrés : éditeur LaTeX, ardoise Apple Pencil, arbre pondéré &amp; tableau de variations.
                  </span>
                  <Link
                    href="/eleve/connexion"
                    className="font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Tester un exercice
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Two-Column Breakdown */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Student Experience */}
          <div className="paper-surface p-7 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#efede6] pb-4">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#111827]">
                  Pour l’élève
                </h2>
                <p className="mt-1 text-sm text-[#4b5563]">
                  Connexion sans email par code classe et code PIN à 4 chiffres.
                </p>
              </div>
              <Compass className="h-6 w-6 text-[#1d4ed8]" />
            </div>

            <ul className="mt-6 space-y-4 text-sm text-[#374151]">
              <li className="flex items-start gap-3">
                <PencilLine className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Ardoise stylet iPad</strong> :
                  écriture manuscrite avec détection Apple Pencil anti-paume, fond quadrillé ou ligné et multi-pages.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <GitFork className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Outils mathématiques intégrés</strong> :
                  constructeur d’arbre pondéré, tableau de variations, graphiqueur et programmes Python en colonne.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Camera className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Pont photo QR</strong> :
                  rédaction sur papier puis envoi immédiat de 1 à 4 pages depuis un téléphone pour correction.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Remédiation espacée</strong> :
                  relance ciblée à J+5 et J+14 dès qu’un critère bloquant échoue, avec journal d’erreurs personnel.
                </span>
              </li>
            </ul>

            <div className="mt-7 border-t border-[#efede6] pt-5">
              <Link
                href="/eleve/connexion"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1d4ed8] hover:underline"
              >
                Rejoindre une classe ou se connecter
              </Link>
            </div>
          </div>

          {/* Teacher Experience */}
          <div className="paper-surface p-7 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#efede6] pb-4">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#111827]">
                  Pour l’enseignant
                </h2>
                <p className="mt-1 text-sm text-[#4b5563]">
                  Pilotage fin des classes, différenciation et correction assistée.
                </p>
              </div>
              <Sliders className="h-6 w-6 text-[#0f766e]" />
            </div>

            <ul className="mt-6 space-y-4 text-sm text-[#374151]">
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Matrice Élèves × Archétypes</strong> :
                  repérage immédiat des méthodes acquises, en cours ou à retravailler dans chaque classe.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Cartes d’accès PIN imprimables</strong> :
                  import d’une liste de classe en un copier-coller ou inscription autonome par code classe.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Devoirs ciblés &amp; différenciés</strong> :
                  assignation par archétype ou exercice complet à toute la classe ou à un groupe d’élèves.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0f766e]" />
                <span>
                  <strong className="font-semibold text-[#111827]">Grilles éditables &amp; import LaTeX</strong> :
                  ajustement des critères, poids et rappels d’erreurs sans modifier le code.
                </span>
              </li>
            </ul>

            <div className="mt-7 border-t border-[#efede6] pt-5">
              <Link
                href="/prof/connexion"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] hover:underline"
              >
                Accéder au tableau de bord enseignant
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e4e1d8] bg-[#f2f0ea]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-[#6b7280]">
          <span>Coach Maths — Troisième, Première Générale &amp; Technologique, Terminale Spécialité</span>
          <span>Conformité RGPD établissement : aucune adresse email collectée côté élève</span>
        </div>
      </footer>
    </div>
  );
}

# Coach Bac Maths Terminale Générale (Annales) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a full-stack adaptive Baccalauréat Terminale Spécialité Mathématiques training, AI grading (online + handwritten photo), and personalized analytics web application grounded exclusively in official Annales `.tex` past exams.

**Architecture:** Next.js App Router (TypeScript + Tailwind CSS) application with KaTeX math rendering, a clean `DataStore` abstraction (Supabase EU PostgreSQL + RLS + private Storage in production, local JSON + disk uploads automatically in local dev/demo mode), and an asynchronous `GradingQueue` backed by a pluggable AI `GradingProvider` (Gemini paid API / Vertex EU / Mistral EU + deterministic mock for tests/local demo). Every Annales exercise is modeled as an ordered set of gradable `ExerciseUnit` blocks (single question or linked multi-subquestion archetype block) carrying `admitted_prerequisites` so students can practice either full chained exams (step-by-step or Bac blanc) or isolated archetype/remediation drills.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS, KaTeX, Zod, Supabase (`@supabase/supabase-js`), `qrcode` (QR bridge), Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-27-bac-maths-coach-design.md`

## Global Constraints

- **100 % Annales content:** Every exercise in the bank must originate from official Annales Terminale Générale annales with attribution `"Source : Annales — Annales Terminale Générale"` and a source link; never generate synthetic exercises.
- **No student emails (RGPD):** Student authentication uses `classCode + identifier + 4-digit PIN` with HttpOnly HMAC-signed cookies; no personal email collection.
- **EU hosting & zero-training AI:** Supabase project targets EU region; copy photos stay in a private bucket accessed via signed URLs; AI calls run server-side only with zero-training providers (`GEMINI_API_KEY` paid tier / Vertex EU / Mistral EU) and strict Zod JSON validation.
- **Closed teacher team:** Teacher accounts are invite/admin-provisioned only (no public open signup); Annales bank is shared across the teacher team, and historical attempts keep immutable snapshots of unit text/rubrics.
- **Immediate AI feedback + teacher override:** Students see results as soon as async grading finishes; teachers can override scores, criteria, and comments (`teacher_override`) with instant stats recalculation while preserving `aiEvaluation`.
- **Exact domain weights & thresholds:** Theme weights = Suites `25%`, Fonctions & Analyse `35%`, Probabilités `20%`, Géométrie dans l'espace `20%`; `mastered` = score `>= 80%` across `>= 2` distinct `exercise_unit_id` with `>= 1` no-hint attempt; hint-assisted attempts capped at `75%`; Bac blanc weight `1.2`, step-by-step no-hint `1.0`; remediation triggered on score `< 60%` OR any blocking criterion failed (queues up to `2` unmastered distinct units of same archetype); spaced review scheduled at `J+5` then `J+14` after autonomous pass (`>= 75%` without hints).
- **Engineering guardrails:** Strict TypeScript (`noImplicitAny`, no `any`), no hardcoded secrets, no empty `catch {}`, `npm run typecheck` and `npm run build` green before finishing.

## Review Focus

1. **Annales LaTeX macros & figures** — Real Annales `.tex` files contain `\np{...}`, `\vect{...}`, `\e`, `\R`, `\N`, `tabular` variation tables, and `pspicture`/`tikzpicture` blocks; the preprocessor must convert macros to valid KaTeX and replace raw graphics blocks with clean `[Figure]` markers without crashing or dropping formulas (pinned in **Task 2**).
2. **Mastery gaming & unreadable photos** — Retrying the same Annales unit twice after viewing the official solution must stay `in_progress` (never `mastered`), and an `unreadable` photo must neither reduce mastery nor consume a single-attempt homework slot (pinned in **Task 3** and **Task 5**).
3. **QR bridge security & strict isolation** — Expired (>10 min) or already-used single-use QR tokens must fail with `401`/`410`, and a student session must never read another student's copies/stats or hit `/api/teacher/*` (pinned in **Task 4** and **Task 6**).
4. **Classroom burst load (35 simultaneous students) & malformed AI JSON** — 35 concurrent submissions must enqueue without loss, enforce per-student hourly quotas, and recover cleanly (`status: "error"`) when an AI provider returns invalid JSON (pinned in **Task 5**).
5. **Homework deadlines & teacher override recalculation** — Late homework submissions must be accepted with `isLate: true` when `blockAfterDueDate: false` and blocked (`403`) when `blockAfterDueDate: true`; teacher overrides must immediately recompute student mastery while keeping original `aiEvaluation` intact (pinned in **Task 6**).

---

## File Structure Overview

- `supabase/migrations/001_initial_schema.sql` — PostgreSQL schema, indexes, RLS policies, private `copies` bucket.
- `src/domain/types.ts` — Shared immutable domain types (themes, archetypes, exercises, units, attempts, grading results, assignments, stats).
- `src/domain/archetypes.ts` — All 28 Terminale Spé archetypes with criteria, blocking flags, error codes, and theme weights.
- `src/domain/mastery.ts` — Exponential recency mastery scoring, distinct-unit uniqueness, estimated `/20` Bac score + coverage, recurring error aggregation.
- `src/domain/remediation.ts` — Remediation queue selection (up to 2 distinct unmastered Annales units) and `J+5` / `J+14` spaced review scheduler.
- `src/lib/generic/latex-preprocessor.ts` — Deterministic Annales LaTeX-to-KaTeX macro normalizer & figure marker extractor.
- `src/lib/generic/tex-splitter.ts` — Full Annales `.tex` exam splitter (separating Exercice 1..4 and matching solution sections).
- `src/lib/generic/seed-bank.ts` — 10 verified real Annales 2023–2025 Terminale Générale exercises covering all 4 themes (including ≥2 units per recurrence type 1/2/3 and ≥2 auxiliary geometric sequences).
- `src/lib/storage/{types,local-store,supabase-store,index}.ts` — `DataStore` contract + local JSON/disk store (instant local run) + Supabase EU production store.
- `src/lib/auth/{session,qr-tokens}.ts` — HMAC-SHA256 HttpOnly cookie sessions + single-use 10-min QR upload tokens.
- `src/lib/grading/{schema,prompts,providers,queue}.ts` — Zod grading schemas, Bac-rubric prompts, pluggable AI providers, async `GradingQueue` with rate limits & retries.
- `src/app/api/**` — REST endpoints for auth, exercises, submissions, QR upload bridge, teacher analytics, overrides, classes, assignments, rubrics, and `.tex` import studio.
- `src/components/math/{MathText,MathEditor}.tsx` — KaTeX renderer and toolbar-driven math input without raw LaTeX knowledge.
- `src/components/upload/PhotoUploadPanel.tsx` & `src/app/upload/[token]/page.tsx` — Client-compressed multi-page (1–4) photo capture + QR PC→mobile bridge.
- `src/app/eleve/**` & `src/components/student/**` — Student login, adaptive dashboard, mastery map, dual-mode exercise runner (Pas à pas + Bac blanc), isolated archetype drill view.
- `src/app/prof/**` & `src/components/teacher/**` — Teacher login, class heatmap & analytics, class/PIN card manager, student profile, side-by-side copy review & override, assignment manager, rubric editor, Annales `.tex` Import Studio.

---

### Task 1: Project Scaffold, Domain Types, 28 Archetype Rubrics & Supabase EU Schema

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `.env.example`, `.gitignore`
- Create: `src/domain/types.ts`
- Create: `src/domain/archetypes.ts`
- Create: `supabase/migrations/001_initial_schema.sql`
- Test: `tests/domain/archetypes.test.ts`

**Interfaces:**
- Consumes: none (foundation task).
- Produces:
  - `src/domain/types.ts`: `ThemeId` (`'suites' | 'analyse' | 'probabilites' | 'espace'`), `THEME_WEIGHTS`, `RubricCriterion`, `ErrorCodeDef`, `Archetype`, `Exercise`, `ExerciseUnit`, `ExerciseMode` (`'step_by_step' | 'bac_blanc'`), `SubmissionModality` (`'online' | 'paper_photo'`), `GradingStatus` (`'pending' | 'processing' | 'graded' | 'unreadable' | 'error'`), `CriterionVerdict`, `AiEvaluation`, `TeacherOverride`, `Attempt`, `RemediationItem`, `Assignment`, `Classroom`, `Student`, `Teacher`, `MasteryStatus` (`'not_started' | 'to_review' | 'in_progress' | 'mastered'`), `ArchetypeMastery`, `StudentStats`.
  - `src/domain/archetypes.ts`: `DEFAULT_ARCHETYPES: readonly Archetype[]`, `getArchetypeById(id: string): Archetype | undefined`, `getArchetypesByTheme(theme: ThemeId): Archetype[]`.

- [ ] **Step 1: Initialize git repo & scaffold Next.js + Vitest configuration**

Create `package.json` with scripts `dev`, `build`, `start`, `typecheck` (`tsc --noEmit`), `test` (`vitest run`), dependencies (`next`, `react`, `react-dom`, `katex`, `zod`, `@supabase/supabase-js`, `qrcode`, `lucide-react`), and devDependencies (`typescript`, `@types/node`, `@types/react`, `@types/katex`, `@types/qrcode`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`). Run `npm install`.

- [ ] **Step 2: Write the failing test `tests/domain/archetypes.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { DEFAULT_ARCHETYPES, getArchetypeById } from '@/domain/archetypes';
import { THEME_WEIGHTS } from '@/domain/types';

describe('Terminale Spe Archetypes & Theme Weights', () => {
  it('defines exact Bac theme weights summing to 100', () => {
    expect(THEME_WEIGHTS).toEqual({
      suites: 25,
      analyse: 35,
      probabilites: 20,
      espace: 20,
    });
    const total = Object.values(THEME_WEIGHTS).reduce((a, b) => a + b, 0);
    expect(total).toBe(100);
  });

  it('provides all 28 archetypes across the 4 themes with valid rubrics', () => {
    expect(DEFAULT_ARCHETYPES).toHaveLength(28);
    expect(getArchetypeById('suites_rec_type1')).toBeDefined();
    expect(getArchetypeById('suites_rec_type2')).toBeDefined();
    expect(getArchetypeById('suites_rec_type3')).toBeDefined();
    expect(getArchetypeById('suites_aux_geom')).toBeDefined();
    for (const arch of DEFAULT_ARCHETYPES) {
      expect(arch.criteria.length).toBeGreaterThanOrEqual(3);
      expect(arch.criteria.length).toBeLessThanOrEqual(5);
      expect(arch.criteria.some((c) => c.blocking)).toBe(true);
      expect(arch.errorCodes.length).toBeGreaterThanOrEqual(2);
    }
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/domain/archetypes.test.ts`
Expected: FAIL (cannot resolve `@/domain/archetypes`).

- [ ] **Step 4: Implement `src/domain/types.ts`, `src/domain/archetypes.ts`, and `supabase/migrations/001_initial_schema.sql`**

Define strict TypeScript interfaces in `src/domain/types.ts`, populate all 28 French Terminale Spé archetypes (7 Suites, 9 Analyse, 6 Probabilités, 6 Espace — matching Spec §6.2, including the exact criteria & error codes for `suites_rec_type3` such as `REC_NO_INIT`, `REC_QUANTIF_ALL_N`, `REC_CONFUSION_PN_UN`, `REC_MISSING_MONOTONY_F`, `REC_NO_CONCLUSION`), and author `supabase/migrations/001_initial_schema.sql` with all tables (`teachers`, `classes`, `students`, `archetypes`, `exercises`, `exercise_units`, `assignments`, `attempts`, `grading_jobs`, `remediation_items`, `qr_upload_tokens`), indexes, RLS policies enforcing class/student isolation, and private `copies` bucket SQL setup.

- [ ] **Step 5: Run tests & typecheck**

Run: `npx vitest run tests/domain/archetypes.test.ts && npm run typecheck`
Expected: PASS (2 tests passing, 0 TS errors).

- [ ] **Step 6: Commit**

```bash
git init && git add . && git commit -m "feat: scaffold project, domain types, 28 Bac archetypes, and Supabase schema"
```

---

### Task 2: Annales LaTeX Preprocessor, Full-Exam `.tex` Splitter & Verified Seed Bank (10 Real Annales Exercises)

**Files:**
- Create: `src/lib/generic/latex-preprocessor.ts`
- Create: `src/lib/generic/tex-splitter.ts`
- Create: `src/lib/generic/seed-bank.ts`
- Test: `tests/generic/latex-preprocessor.test.ts`
- Test: `tests/generic/seed-bank.test.ts`

**Interfaces:**
- Consumes: `Exercise`, `ExerciseUnit`, `ThemeId` from `src/domain/types.ts`; `getArchetypeById` from `src/domain/archetypes.ts`.
- Produces:
  - `preprocessApmepLatex(rawTex: string): { content: string; figurePlaceholders: string[] }`
  - `splitApmepExamTex(subjectTex: string, solutionTex?: string): ParsedExamExercise[]` where `ParsedExamExercise = { index: number; title: string; pointsHint?: number; rawSubjectTex: string; rawSolutionTex: string; cleanSubject: string; cleanSolution: string; figurePlaceholders: string[] }`
  - `SEED_EXERCISES: readonly Exercise[]`

- [ ] **Step 1: Write failing tests for preprocessor, splitter, and seed bank (pinning Review Focus #1)**

In `tests/generic/latex-preprocessor.test.ts`:
- `converts Annales macros (\np, \vect, \e, \R, \N, \ds, \og...\fg) to KaTeX-safe LaTeX` (assert `\np{12500}` -> `12\,500`, `\vect{AB}` -> `\overrightarrow{AB}`, `\e` -> `\text{e}`, `\R` -> `\mathbb{R}`, `\N` -> `\mathbb{N}`).
- `extracts pspicture and tikzpicture blocks into figurePlaceholders without dropping surrounding math` (assert placeholder `[Figure 1]` inserted, `figurePlaceholders` length 1, surrounding `$u_{n+1} = f(u_n)$` preserved).
- `splits a full 4-exercise Annales .tex exam and matches each exercise with its solution section`.

In `tests/generic/seed-bank.test.ts`:
- `contains 8 to 12 real Annales 2023-2025 exercises covering all 4 themes with attribution and valid archetype IDs`.
- `includes at least 2 distinct Annales units for each recurrence type (1, 2, 3) and auxiliary geometric sequences` (assert every `primaryArchetypeId` exists in `DEFAULT_ARCHETYPES`, every exercise includes `genericUrl` starting with `https://www.generic.fr/`, and every chained unit after index 0 has `admittedPrerequisites` string defined).

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/generic/`
Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `latex-preprocessor.ts`, `tex-splitter.ts`, and `seed-bank.ts`**

- `preprocessApmepLatex`: deterministic macro replacer for Annales conventions (`\np{}`, `\num{}`, `\vect{}`, `\e`, `\R`, `\N`, `\Z`, `\Q`, `\ds`, `\og`/`\fg`, `\textbf{}`, `\emph{}`, `enumerate`/`itemize` to readable markdown lists, `tabular` cleanup) + regex extraction of `\begin{pspicture}...\end{pspicture}` and `\begin{tikzpicture}...\end{tikzpicture}` into numbered `[Figure N]` placeholders.
- `splitApmepExamTex`: splits full Annales `.tex` files by `\textsc{Exercice` / `Exercice \d` headers and aligns corresponding solution blocks by exercise number.
- `seed-bank.ts`: 10 verified real Terminale Générale Annales exercises (2023–2025 sessions: Métropole, Amérique du Nord, Centres étrangers, Polynésie, Asie) covering all 4 themes: 4 Suites exercises (ensuring ≥2 distinct units each for Recurrence Types 1, 2, 3 and Auxiliary Geometric Sequences), 2 Analyse/Fonctions exercises (variations, TVI, convexité, tangente, équa diff, intégrales/IPP), 2 Probabilités exercises (arbre, Bayes, binomiale, seuil `ln`, Bienaymé-Tchebychev), 2 Géométrie dans l'espace exercises (orthogonalité, plan cartésien, droite paramétrique, projeté & volume). Each exercise carries full official Annales context, chained `ExerciseUnit`s (including multi-subquestion blocks where appropriate), `admittedPrerequisites`, progressive hints, structure scaffold, official Annales solution, and Annales source URL.

- [ ] **Step 4: Run tests & typecheck**

Run: `npx vitest run tests/generic/ && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/generic tests/generic && git commit -m "feat: add Annales LaTeX preprocessor, exam splitter, and 10-exercise verified seed bank"
```

---

### Task 3: Mastery Engine, Adaptive Remediation, Spaced Repetition & Estimated Bac Score

**Files:**
- Create: `src/domain/mastery.ts`
- Create: `src/domain/remediation.ts`
- Test: `tests/domain/mastery.test.ts`
- Test: `tests/domain/remediation.test.ts`

**Interfaces:**
- Consumes: `Attempt`, `Archetype`, `ArchetypeMastery`, `Exercise`, `ExerciseUnit`, `RemediationItem`, `StudentStats`, `THEME_WEIGHTS` from `src/domain/types.ts`.
- Produces:
  - `getEffectiveScorePercent(attempt: Attempt): number | null` (uses `teacherOverride` if present, else `aiEvaluation`, returns `null` if `status !== 'graded'`; applies hint cap `75%` for `step_by_step` with hints used).
  - `computeArchetypeMastery(archetypeId: string, attempts: readonly Attempt[]): ArchetypeMastery`
  - `computeStudentStats(studentId: string, attempts: readonly Attempt[], archetypes: readonly Archetype[]): StudentStats` (includes `estimatedBacScore: number | null`, `coveredArchetypesCount: number`, `totalArchetypesCount: number`, `masteryByArchetype`, `recurringErrors` sorted by frequency over last 30 days, `weeklySessions`).
  - `evaluateRemediationUpdate(params: { attempt: Attempt; allExercises: readonly Exercise[]; studentAttempts: readonly Attempt[]; existingQueue: readonly RemediationItem[]; now: Date }): { toAdd: Omit<RemediationItem, 'id'>[]; toCompleteIds: string[]; spacedReviewsToSchedule: Omit<RemediationItem, 'id'>[] }`

- [ ] **Step 1: Write failing tests in `tests/domain/mastery.test.ts` and `tests/domain/remediation.test.ts` (pinning Review Focus #2)**

In `tests/domain/mastery.test.ts`:
- `caps hint-assisted step-by-step attempts at 75% and boosts bac_blanc weight by 1.2`.
- `does NOT grant mastered when retrying the exact same exerciseUnitId twice after viewing solution` (assert status stays `'in_progress'` with 2 attempts on `unit-1` scoring 95%).
- `grants mastered at >= 80% across 2 distinct exerciseUnitIds with at least 1 no-hint attempt`.
- `ignores unreadable, pending, and error attempts so they never lower mastery`.
- `uses teacherOverride score and criteria immediately when present`.
- `computes estimated Bac score /20 weighted 25/35/20/20 alongside coverage count`.

In `tests/domain/remediation.test.ts`:
- `triggers remediation with up to 2 distinct unmastered Annales units when score < 60% or a blocking criterion fails`.
- `schedules spaced review at J+5 on first autonomous pass (>= 75% no hints) and J+14 on second pass`.
- `does not enqueue remediation on unreadable photo attempts`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/domain/mastery.test.ts tests/domain/remediation.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `src/domain/mastery.ts` and `src/domain/remediation.ts`**

Implement exponential recency decay (`decay = 0.75 ** ageIndex` from newest to oldest), mode weight (`bac_blanc: 1.2`, `step_by_step: 1.0`), hint cap `75`, distinct-unit check, blocking-criterion detection against `aiEvaluation`/`teacherOverride`, and `J+5` / `J+14` scheduling.

- [ ] **Step 4: Run tests & typecheck**

Run: `npx vitest run tests/domain/ && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/domain/mastery.ts src/domain/remediation.ts tests/domain/ && git commit -m "feat: implement mastery engine, remediation selector, and spaced repetition"
```

---

### Task 4: Data Store Layer (Local JSON Store + Supabase EU Adapter) & Auth / QR Bridge Tokens

**Files:**
- Create: `src/lib/storage/types.ts`
- Create: `src/lib/storage/local-store.ts`
- Create: `src/lib/storage/supabase-store.ts`
- Create: `src/lib/storage/index.ts`
- Create: `src/lib/auth/session.ts`
- Create: `src/lib/auth/qr-tokens.ts`
- Test: `tests/storage/local-store.test.ts`
- Test: `tests/auth/session.test.ts`

**Interfaces:**
- Consumes: all types from `src/domain/types.ts`; `DEFAULT_ARCHETYPES`; `SEED_EXERCISES`.
- Produces:
  - `getDataStore(): DataStore` (selects `SupabaseDataStore` when `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` exist, else `LocalJsonDataStore` pre-seeded with demo teacher `prof@lycee.fr` / `demo1234`, class `TERM-G1`, 4 demo students with PINs + realistic sample attempts, all 28 archetypes, and 10 Annales exercises).
  - `DataStore`: typed methods for teachers, classes (bulk create students with 4-digit PINs, reset PIN, purge class), exercises/units (create/update with snapshot safety), rubrics (list/update), attempts (create, list by student/class, apply `teacherOverride`), grading jobs (enqueue, claim next, update status), remediation queue (list/upsert/complete), assignments (create/list/progress), photo blob storage (`saveCopyPhoto`, `getCopyPhotoUrl`), and QR tokens (`createQrToken`, `consumeQrToken`, `getQrTokenUploads`).
  - `createSessionToken(payload: SessionPayload): string`, `verifySessionToken(token: string): SessionPayload | null`, `getSessionFromCookies(): Promise<SessionPayload | null>`, `setSessionCookie`, `clearSessionCookie`.
  - `issueQrUploadToken(store, params): Promise<{ token: string; expiresAt: string }>`, `validateAndAttachQrPhoto(store, token, imageBuffer, mimeType): Promise<{ ok: true; photoUrl: string } | { ok: false; code: 'expired' | 'used' | 'not_found' }>`.

- [ ] **Step 1: Write failing tests in `tests/storage/local-store.test.ts` and `tests/auth/session.test.ts` (pinning Review Focus #3)**

In `tests/auth/session.test.ts`:
- `signs and verifies student session without email and rejects tampered tokens`.
- `rejects expired (>10 min) QR upload tokens with code 'expired'`.
- `rejects already-consumed single-use QR upload tokens with code 'used'` (supporting up to 4 pages in one upload batch before marking consumed).

In `tests/storage/local-store.test.ts`:
- `bootstraps demo class TERM-G1, 28 archetypes, and 10 Annales exercises`.
- `bulk-creates students with unique 4-digit PINs and authenticates by classCode + identifier + PIN`.
- `preserves attempt unitSnapshot even after exercise text is updated`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/storage/ tests/auth/`
Expected: FAIL.

- [ ] **Step 3: Implement storage adapters and auth/QR modules**

Implement `LocalJsonDataStore` (persisting atomically to `.local-data/store.json` + `.local-data/uploads/` and allowing a custom `dataDir` in tests), `SupabaseDataStore` (mapped cleanly to `001_initial_schema.sql` with private bucket signed URLs), HMAC-SHA256 `session.ts` using `SESSION_SECRET` env var (with safe dev fallback only when `NODE_ENV !== 'production'`), and `qr-tokens.ts` with 10-minute TTL and atomic consumption.

- [ ] **Step 4: Run tests & typecheck**

Run: `npx vitest run tests/storage/ tests/auth/ && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/storage src/lib/auth tests/storage tests/auth && git commit -m "feat: add DataStore abstraction (local + Supabase EU), HMAC sessions, and QR upload tokens"
```

---

### Task 5: Asynchronous AI Grading Queue & Multi-Provider Grading Engine

**Files:**
- Create: `src/lib/grading/schema.ts`
- Create: `src/lib/grading/prompts.ts`
- Create: `src/lib/grading/providers.ts`
- Create: `src/lib/grading/queue.ts`
- Test: `tests/grading/queue.test.ts`

**Interfaces:**
- Consumes: `DataStore`, `Attempt`, `Exercise`, `ExerciseUnit`, `Archetype`, `AiEvaluation`; `evaluateRemediationUpdate` from `src/domain/remediation.ts`.
- Produces:
  - `AiUnitGradingOutputSchema`, `AiBacBlancGradingOutputSchema` (Zod schemas).
  - `GradingProvider` interface: `gradeUnit(input): Promise<unknown>`, `gradeBacBlanc(input): Promise<unknown>`, `segmentApmepExercise(input): Promise<unknown>`.
  - `getGradingProvider(): GradingProvider` (chooses `GeminiGradingProvider` if `GEMINI_API_KEY` set, `MistralGradingProvider` if `MISTRAL_API_KEY` set, else `MockDeterministicGradingProvider`).
  - `enqueueSubmissionForGrading(store: DataStore, params: EnqueueParams): Promise<{ attempt: Attempt; jobId: string }>` (checks hourly per-student quota, stores immutable `unitSnapshot`, creates `pending` attempt & job, triggers non-blocking async processing).
  - `processGradingJob(store: DataStore, provider: GradingProvider, jobId: string): Promise<Attempt>`

- [ ] **Step 1: Write failing tests in `tests/grading/queue.test.ts` (pinning Review Focus #2 and #4)**

- `handles unreadable photo response by setting status='unreadable' without triggering remediation or consuming assignment slot`.
- `catches malformed non-JSON AI output via Zod and transitions job/attempt to status='error' without crashing`.
- `enforces per-student hourly rate limit when quota is exceeded`.
- `handles 35 concurrent student submissions cleanly without dropping jobs or corrupting store state`.
- `updates student remediation queue automatically when a blocking criterion fails`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/grading/queue.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `schema.ts`, `prompts.ts`, `providers.ts`, and `queue.ts`**

- Prompts explicitly inject: (1) exercise context + `admittedPrerequisites` + unit prompt, (2) official Annales solution, (3) archetype criteria list (marking blocking criteria) + exact allowed error codes, (4) explicit instruction to return `legibility: "unreadable"` instead of guessing on blurry handwriting.
- `GeminiGradingProvider` calls Gemini REST API (`gemini-2.5-flash` configurable via `GEMINI_MODEL`) with inline base64 images + `responseMimeType: "application/json"`.
- `MistralGradingProvider` calls Mistral EU API (`pixtral-large-latest` / `mistral-large-latest`) for strict EU deployments.
- `MockDeterministicGradingProvider` analyzes text/photo metadata deterministically so local demo and tests produce realistic, rubric-aligned French Bac feedback (e.g. detecting missing initialisation or monotonicity in recurrence answers).
- `queue.ts` serializes local writes safely, runs up to configurable concurrency (`MAX_CONCURRENT_GRADINGS = 5`), retries transient errors once, and triggers `evaluateRemediationUpdate` upon `graded`.

- [ ] **Step 4: Run tests & typecheck**

Run: `npx vitest run tests/grading/ && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/grading tests/grading && git commit -m "feat: add async AI grading queue, Zod validation, and multi-provider grading engine"
```

---

### Task 6: Core API Routes (Student, QR Bridge, Grading Poll, Teacher Analytics, Overrides & Annales Import)

**Files:**
- Create: `src/app/api/auth/student/route.ts`
- Create: `src/app/api/auth/teacher/route.ts`
- Create: `src/app/api/auth/logout/route.ts`
- Create: `src/app/api/auth/me/route.ts`
- Create: `src/app/api/exercises/route.ts`
- Create: `src/app/api/student/dashboard/route.ts`
- Create: `src/app/api/submissions/route.ts`
- Create: `src/app/api/submissions/[id]/route.ts`
- Create: `src/app/api/uploads/[...path]/route.ts` (authenticated signed/session-checked photo serving for local store)
- Create: `src/app/api/qr-bridge/route.ts`
- Create: `src/app/api/qr-bridge/[token]/upload/route.ts`
- Create: `src/app/api/teacher/classes/route.ts`
- Create: `src/app/api/teacher/classes/[id]/route.ts` (bulk students, reset PIN, purge class)
- Create: `src/app/api/teacher/analytics/route.ts` (heatmap, top 30d errors, engagement, `?format=csv`)
- Create: `src/app/api/teacher/students/[id]/route.ts`
- Create: `src/app/api/teacher/attempts/[id]/override/route.ts`
- Create: `src/app/api/teacher/assignments/route.ts`
- Create: `src/app/api/teacher/rubrics/route.ts`
- Create: `src/app/api/teacher/import-tex/route.ts` (action `parse` -> deterministic split + AI unit proposal; action `publish` -> persists new Annales exercise)
- Test: `tests/api/workflows.test.ts`

**Interfaces:**
- Consumes: `getDataStore`, `session`, `qr-tokens`, `enqueueSubmissionForGrading`, `computeStudentStats`, `splitApmepExamTex`, `preprocessApmepLatex`.
- Produces: typed JSON REST API handlers with Zod request validation and role guards (`requireStudent`, `requireTeacher`).

- [ ] **Step 1: Write failing API tests in `tests/api/workflows.test.ts` (pinning Review Focus #3 and #5)**

- `blocks student session from reading another student's submission (403) and blocks /api/teacher/* routes (403)`.
- `accepts late assignment submission with isLate=true when blockAfterDueDate=false, and returns 403 when blockAfterDueDate=true`.
- `allows re-submission on single-attempt assignment if previous attempt was unreadable, and blocks second submission once graded`.
- `applies teacher override on attempt, immediately updates student mastery, preserves aiEvaluation, and exports CSV from teacher analytics`.
- `parses and publishes an Annales .tex file through /api/teacher/import-tex`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/api/workflows.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement all API routes with Zod validation and strict authorization guards**

Create a shared `src/lib/api/guards.ts` (`requireStudent`, `requireTeacher`, `jsonError`) so every route enforces authentication, role, and ownership (student owns submission; teacher owns class) before any read/mutation.

- [ ] **Step 4: Run tests & typecheck**

Run: `npx vitest run tests/api/ && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/api src/app/api tests/api && git commit -m "feat: add authenticated API routes for students, grading, QR bridge, and teacher workflows"
```

---

### Task 7: Shared Math UI Components (KaTeX Renderer, Visual Math Editor & Photo/QR Upload Panel)

**Files:**
- Create: `src/components/math/MathText.tsx`
- Create: `src/components/math/MathEditor.tsx`
- Create: `src/components/upload/PhotoUploadPanel.tsx`
- Create: `src/app/upload/[token]/page.tsx`
- Test: `tests/components/math-text.test.tsx`

**Interfaces:**
- Consumes: `katex`, `qrcode`, `/api/qr-bridge`, `/api/qr-bridge/[token]/upload`.
- Produces:
  - `<MathText content={string} className? />` (parses `$...$`, `$$...$$`, `\(...\)`, `\[...\]` safely with KaTeX `throwOnError: false`).
  - `<MathEditor value={string} onChange={(v: string) => void} placeholder? scaffoldTemplate? />` (visual symbol buttons inserting clean math snippets: `uₙ`, `uₙ₊₁`, `vₙ`, `≤`, `≥`, `∈ ℕ`, `∑`, `∫`, `lim`, `ln`, `eˣ`, `√`, fraction `a/b`, vecteur + live KaTeX preview pane + optional structure starter button).
  - `<PhotoUploadPanel maxPages={1 | 4} onPhotosChange={(dataUrls: string[]) => void} qrContext={{ exerciseId, unitId?, mode }} />` (client-side canvas resize/JPEG compression <= 1600px, page reorder/remove, live QR code modal polling `/api/qr-bridge?token=...` every 2s to pull phone-captured photos straight onto desktop).

- [ ] **Step 1: Write failing component tests in `tests/components/math-text.test.tsx`**

- `renders inline and display KaTeX math alongside French prose without crashing on malformed LaTeX`.
- `MathEditor inserts symbol snippet when clicking a quick-math button and updates live preview`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/math-text.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `MathText.tsx`, `MathEditor.tsx`, `PhotoUploadPanel.tsx`, and `/upload/[token]/page.tsx`**

Include KaTeX CSS in `src/app/layout.tsx`. Make `/upload/[token]/page.tsx` mobile-first with `capture="environment"` camera button, multi-page preview (up to 4 pages in Bac blanc), compression before POST, and clear French confirmation screen (« Photo envoyée ! Tu peux retourner sur ton ordinateur. »).

- [ ] **Step 4: Run tests & typecheck**

Run: `npx vitest run tests/components/ && npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/math src/components/upload src/app/upload src/app/layout.tsx tests/components && git commit -m "feat: add KaTeX MathText, toolbar MathEditor, and QR-bridged PhotoUploadPanel"
```

---

### Task 8: Student Experience — Auth, Personalized Dashboard, Adaptive Queue & Dual-Mode Exercise Runner

**Files:**
- Create: `src/app/page.tsx`
- Create: `src/app/eleve/connexion/page.tsx`
- Create: `src/app/eleve/page.tsx`
- Create: `src/app/eleve/exercice/[id]/page.tsx`
- Create: `src/app/eleve/entrainement/[unitId]/page.tsx`
- Create: `src/components/student/MasteryMap.tsx`
- Create: `src/components/student/FeedbackCard.tsx`
- Create: `src/components/student/ExerciseRunner.tsx`

**Interfaces:**
- Consumes: `/api/auth/student`, `/api/student/dashboard`, `/api/exercises`, `/api/submissions`, `/api/submissions/[id]`; `MathText`, `MathEditor`, `PhotoUploadPanel`.
- Produces: complete student UX in French covering:
  - Landing page with clear Student / Teacher entry (and local demo quick-fill hints when running in local dev mode).
  - Student login (`Code classe` + `Prénom/Identifiant` + `PIN 4 chiffres`, zero email).
  - Student dashboard: priority « À retravailler » queue (teacher assignments + auto-remediation + due spaced reviews), estimated Bac score `/20` + coverage (`X / 28 archétypes`), top 3 recurring error alerts with method reminders, expandable 4-theme `MasteryMap`, and dual catalog filter (*Par archétype* vs *Exercices complets Annales*).
  - Dual-mode `ExerciseRunner`:
    - *Pas à pas*: question/block stepper, progressive hints (*Indice méthode* → *Structure attendue*), online/photo switcher, async grading loader polling `/api/submissions/[id]`, detailed `FeedbackCard` (transcription if photo, criterion-by-criterion checks, score, normalized errors, teacher comment if overridden, toggleable official Annales solution), and Annales attribution + source link.
    - *Bac blanc*: full exercise view, informative timer (`elapsed / recommendedMinutes`), zero hints, multi-page (1–4) photo or structured online copy, full Bac-style score breakdown per question + archetype updates + remediation trigger notification.
  - Isolated archetype drill (`/eleve/entrainement/[unitId]`): prominently displays `admittedPrerequisites` (*« Contexte et résultats admis des questions précédentes »*) above the targeted unit.

- [ ] **Step 1: Implement `MasteryMap.tsx`, `FeedbackCard.tsx`, and `ExerciseRunner.tsx`**

Build clean, high-contrast academic UI (slate/indigo/emerald/amber/rose palette, clear mathematical readability, mobile-responsive layout). Ensure `FeedbackCard` explicitly displays the unreadable-photo recovery action (« Photo illisible — reprends une photo plus nette, ta maîtrise n'est pas pénalisée ») and teacher override badge when modified by the teacher.

- [ ] **Step 2: Implement student pages (`page.tsx`, `/eleve/connexion`, `/eleve`, `/eleve/exercice/[id]`, `/eleve/entrainement/[unitId]`)**

Wire every page to live API routes with proper loading/error states and Annales attribution footers.

- [ ] **Step 3: Verify typecheck & production build**

Run: `npm run typecheck && npm run build`
Expected: PASS with zero TypeScript or Next.js build errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx src/app/eleve src/components/student && git commit -m "feat: build student portal, mastery map, and dual-mode Annales exercise runner"
```

---

### Task 9: Teacher Experience — Analytics Heatmap, Classes/PIN Cards, Copy Review/Override, Assignments, Rubric Editor & Annales `.tex` Import Studio

**Files:**
- Create: `src/app/prof/connexion/page.tsx`
- Create: `src/app/prof/layout.tsx` (teacher sidebar/nav)
- Create: `src/app/prof/page.tsx` (analytics dashboard: *Élèves × Archétypes* heatmap, top 30d class errors, engagement KPIs, CSV export)
- Create: `src/app/prof/classes/page.tsx` (class manager, bulk student import → generated 4-digit PINs + printable access cards sheet, PIN reset, end-of-year purge)
- Create: `src/app/prof/eleves/[id]/page.tsx` (individual student profile, progression curve SVG, 28-archetype breakdown, recurring errors, clickable copy history)
- Create: `src/app/prof/copies/[attemptId]/page.tsx` (side-by-side zoomable photo(s)/text + AI transcription + rubric criteria checkboxes + score/comment override form)
- Create: `src/app/prof/devoirs/page.tsx` (create targeted assignments by archetype or full exercise for class or subgroup + completion matrix + late badge)
- Create: `src/app/prof/grilles/page.tsx` (28-archetype rubric & error-code editor)
- Create: `src/app/prof/import/page.tsx` (Annales `.tex` full exam Subject + Solution upload → deterministic Exercice 1..4 checkboxes → AI split/pre-tag → KaTeX preview + `admittedPrerequisites` editor + figure image uploader → Publish)
- Create: `src/components/teacher/{HeatmapMatrix,TeacherNav}.tsx`

**Interfaces:**
- Consumes: `/api/auth/teacher`, `/api/teacher/*`, `MathText`.
- Produces: complete teacher command center matching Spec §6.5.

- [ ] **Step 1: Implement `TeacherNav.tsx`, `HeatmapMatrix.tsx`, `/prof/connexion`, `/prof/layout`, and `/prof/page.tsx`**

`HeatmapMatrix` renders color-coded cells (green `>=80%` mastered, amber `50-79%`, rose `<50%`, neutral not started) filterable by theme, with click-through to `/prof/eleves/[id]`. Add CSV export button hitting `/api/teacher/analytics?format=csv`.

- [ ] **Step 2: Implement `/prof/classes`, `/prof/eleves/[id]`, `/prof/copies/[attemptId]`, `/prof/devoirs`, `/prof/grilles`, and `/prof/import`**

- `/prof/classes`: includes `@media print` styled printable PIN card grid so the teacher can print and cut class login cards in one click.
- `/prof/copies/[attemptId]`: shows original AI score vs teacher override clearly, lets teacher toggle criteria, edit points, add comment, and save (immediately reflecting in analytics).
- `/prof/import`: 3-step studio (*1. Déposer Sujet `.tex` + Corrigé `.tex` & métadonnées Annales → 2. Choisir les exercices détectés → 3. Relire le rendu KaTeX, archétypes, résultats admis & figures → Publier*).

- [ ] **Step 3: Verify typecheck & production build**

Run: `npm run typecheck && npm run build`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/app/prof src/components/teacher && git commit -m "feat: build teacher dashboard, heatmap, copy review override, assignments, rubric editor, and Annales import studio"
```

---

### Task 10: End-to-End Integration Verification & Deployment Documentation

**Files:**
- Create: `tests/e2e/smoke.test.ts`
- Create: `README.md`

**Interfaces:**
- Consumes: all API handlers, storage, grading queue, mastery/remediation engines.
- Produces: verified end-to-end test suite + French setup/deployment guide (`README.md`) covering local run (with demo credentials `TERM-G1` & `prof@lycee.fr`), Supabase EU migration & private storage setup, Gemini/Vertex EU/Mistral EU env vars, and Vercel deployment.

- [ ] **Step 1: Write vertical-slice end-to-end test `tests/e2e/smoke.test.ts`**

Exercises full real flow against an isolated temp `LocalJsonDataStore`:
1. Teacher logs in, creates class + bulk imports 2 students, creates an archetype assignment.
2. Student logs in with `classCode + identifier + PIN` (no email).
3. Student submits an online answer on a Type 3 recurrence missing monotonicity → async queue grades it → remediation automatically queues 2 distinct Type 3 Annales units.
4. Student completes Bac blanc multi-page submission via QR upload token → graded per question → estimated Bac score `/20` updates.
5. Teacher fetches analytics heatmap & CSV, opens student copy, applies `teacherOverride` → mastery updates while `aiEvaluation` remains preserved.
6. Teacher imports a sample Annales `.tex` exam via Import Studio and publishes it to the bank.

- [ ] **Step 2: Run full test suite, typecheck, and production build**

Run: `npm test && npm run typecheck && npm run build`
Expected: All tests PASS, 0 TypeScript errors, clean Next.js production build.

- [ ] **Step 3: Write `README.md` and commit**

```bash
git add tests/e2e README.md && git commit -m "test: add end-to-end vertical-slice smoke suite and deployment docs"
```

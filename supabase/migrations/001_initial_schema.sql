-- Coach Bac Maths Terminale Generale (APMEP) — Supabase EU Schema
-- Target region: EU (e.g. eu-west-3 Paris / eu-central-1 Frankfurt)
-- Applies Postgres best practices: explicit FK indexes, RLS on all tables,
-- (select auth.uid()) initPlan optimization, private storage bucket for copies.

create extension if not exists pgcrypto;

-- 1. Teachers (closed invite-only team, linked to Supabase auth.users)
create table if not exists public.teachers (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);

-- 2. Classes
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  name text not null,
  code text not null unique,
  hourly_quota_per_student int not null default 20 check (hourly_quota_per_student > 0),
  created_at timestamptz not null default now()
);
create index if not exists idx_classes_teacher_id on public.classes(teacher_id);

-- 3. Students (RGPD-friendly: no personal email, code + identifier + 4-digit PIN)
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  identifier text not null,
  display_name text not null,
  pin text not null check (pin ~ '^[0-9]{4}$'),
  created_at timestamptz not null default now(),
  unique (class_id, identifier)
);
create index if not exists idx_students_class_id on public.students(class_id);

-- 4. Archetypes & editable rubrics (shared across teacher team)
create table if not exists public.archetypes (
  id text primary key,
  theme text not null check (theme in ('suites', 'analyse', 'probabilites', 'espace')),
  title text not null,
  short_title text not null,
  typical_points numeric(4,2) not null default 1.5,
  description text not null,
  scaffold_template text not null default '',
  criteria jsonb not null,
  error_codes jsonb not null,
  updated_at timestamptz not null default now()
);
create index if not exists idx_archetypes_theme on public.archetypes(theme);

-- 5. APMEP Exercises (100% official APMEP past exams)
create table if not exists public.exercises (
  id text primary key,
  title text not null,
  year int not null,
  center text not null,
  day text not null default '',
  exercise_number int not null,
  theme text not null check (theme in ('suites', 'analyse', 'probabilites', 'espace')),
  total_points numeric(4,2) not null,
  recommended_minutes int not null default 45,
  apmep_source_label text not null,
  apmep_url text not null,
  context text not null,
  figure_urls jsonb not null default '[]'::jsonb,
  created_by uuid references public.teachers(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_exercises_theme_year on public.exercises(theme, year desc);

-- 6. Gradable Exercise Units (atomic question or grouped multi-subquestion archetype block)
create table if not exists public.exercise_units (
  id text primary key,
  exercise_id text not null references public.exercises(id) on delete cascade,
  order_index int not null,
  label text not null,
  prompt text not null,
  admitted_prerequisites text not null default '',
  primary_archetype_id text not null references public.archetypes(id),
  secondary_archetype_id text references public.archetypes(id),
  max_points numeric(4,2) not null,
  hints jsonb not null default '[]'::jsonb,
  official_solution text not null,
  figure_urls jsonb not null default '[]'::jsonb
);
create index if not exists idx_exercise_units_exercise_id on public.exercise_units(exercise_id, order_index);
create index if not exists idx_exercise_units_primary_arch on public.exercise_units(primary_archetype_id);

-- 7. Assignments (homework / targeted class or subgroup missions)
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  title text not null,
  target_type text not null check (target_type in ('exercise', 'archetypes')),
  exercise_id text references public.exercises(id) on delete set null,
  mode text not null check (mode in ('step_by_step', 'bac_blanc')),
  archetype_ids jsonb not null default '[]'::jsonb,
  target_unit_ids jsonb not null default '[]'::jsonb,
  student_ids jsonb not null default '[]'::jsonb,
  due_at timestamptz not null,
  block_after_due_date boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists idx_assignments_class_due on public.assignments(class_id, due_at);

-- 8. Student Attempts (keeps immutable unit_snapshots & both AI evaluation + teacher_override)
create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  exercise_id text not null references public.exercises(id) on delete restrict,
  unit_id text references public.exercise_units(id) on delete set null,
  assignment_id uuid references public.assignments(id) on delete set null,
  mode text not null check (mode in ('step_by_step', 'bac_blanc')),
  modality text not null check (modality in ('online', 'paper_photo')),
  online_answer text,
  photo_urls jsonb not null default '[]'::jsonb,
  hints_used_count int not null default 0,
  scaffold_used boolean not null default false,
  duration_seconds int,
  is_late boolean not null default false,
  status text not null check (status in ('pending', 'processing', 'graded', 'unreadable', 'error')),
  error_message text,
  unit_snapshots jsonb not null default '[]'::jsonb,
  ai_evaluation jsonb,
  teacher_override jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_attempts_student_created on public.attempts(student_id, created_at desc);
create index if not exists idx_attempts_class_created on public.attempts(class_id, created_at desc);
create index if not exists idx_attempts_assignment on public.attempts(assignment_id) where assignment_id is not null;

-- 9. Async Grading Jobs Queue
create table if not exists public.grading_jobs (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null unique references public.attempts(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  status text not null check (status in ('pending', 'processing', 'graded', 'unreadable', 'error')),
  attempts_count int not null default 0,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_grading_jobs_status on public.grading_jobs(status, created_at asc);
create index if not exists idx_grading_jobs_student_recent on public.grading_jobs(student_id, created_at desc);

-- 10. Adaptive Remediation & Spaced Review Queue
create table if not exists public.remediation_items (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  archetype_id text not null references public.archetypes(id),
  exercise_id text not null references public.exercises(id) on delete cascade,
  unit_id text not null references public.exercise_units(id) on delete cascade,
  reason text not null check (reason in ('failed_score', 'blocking_criterion', 'spaced_review')),
  review_stage smallint not null default 0 check (review_stage in (0, 1, 2)),
  due_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_remediation_student_open on public.remediation_items(student_id, due_at) where completed_at is null;

-- 11. Single-use QR Upload Bridge Tokens (10-min TTL)
create table if not exists public.qr_upload_tokens (
  token text primary key,
  student_id uuid not null references public.students(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  exercise_id text not null references public.exercises(id) on delete cascade,
  unit_id text,
  mode text not null check (mode in ('step_by_step', 'bac_blanc')),
  max_pages int not null default 1 check (max_pages between 1 and 4),
  uploaded_photo_urls jsonb not null default '[]'::jsonb,
  consumed boolean not null default false,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_qr_tokens_expires on public.qr_upload_tokens(expires_at);

-- ===================== ROW LEVEL SECURITY =====================
alter table public.teachers enable row level security;
alter table public.classes enable row level security;
alter table public.students enable row level security;
alter table public.archetypes enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_units enable row level security;
alter table public.assignments enable row level security;
alter table public.attempts enable row level security;
alter table public.grading_jobs enable row level security;
alter table public.remediation_items enable row level security;
alter table public.qr_upload_tokens enable row level security;

-- Teachers manage their own profile, classes, students, assignments, and copies of their classes.
-- Student sessions operate through server-side Next.js API routes using service_role after HMAC session verification.
create policy "teachers_self_select" on public.teachers
  for select to authenticated using (id = (select auth.uid()));

create policy "classes_teacher_all" on public.classes
  for all to authenticated
  using (teacher_id = (select auth.uid()))
  with check (teacher_id = (select auth.uid()));

create policy "students_teacher_all" on public.students
  for all to authenticated
  using (exists (
    select 1 from public.classes c
    where c.id = students.class_id and c.teacher_id = (select auth.uid())
  ))
  with check (exists (
    select 1 from public.classes c
    where c.id = students.class_id and c.teacher_id = (select auth.uid())
  ));

create policy "archetypes_team_all" on public.archetypes
  for all to authenticated using (true) with check (true);

create policy "exercises_team_all" on public.exercises
  for all to authenticated using (true) with check (true);

create policy "exercise_units_team_all" on public.exercise_units
  for all to authenticated using (true) with check (true);

create policy "assignments_teacher_all" on public.assignments
  for all to authenticated
  using (teacher_id = (select auth.uid()))
  with check (teacher_id = (select auth.uid()));

create policy "attempts_teacher_read_override" on public.attempts
  for all to authenticated
  using (exists (
    select 1 from public.classes c
    where c.id = attempts.class_id and c.teacher_id = (select auth.uid())
  ));

create policy "remediation_teacher_read" on public.remediation_items
  for select to authenticated
  using (exists (
    select 1 from public.students s
    join public.classes c on c.id = s.class_id
    where s.id = remediation_items.student_id and c.teacher_id = (select auth.uid())
  ));

-- Private Storage bucket for student handwritten copy photos (signed URL access only)
insert into storage.buckets (id, name, public)
values ('copies', 'copies', false)
on conflict (id) do nothing;

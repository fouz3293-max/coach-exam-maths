-- Support all 4 levels (brevet, premiere_gen, premiere_techno, bac) and JEP entries

alter table public.archetypes drop constraint if exists archetypes_theme_check;
alter table public.exercises drop constraint if exists exercises_theme_check;

alter table public.classes
  add column if not exists level text not null default 'bac'
  check (level in ('brevet', 'premiere_gen', 'premiere_techno', 'bac'));

create table if not exists public.jep_entries (
  id text primary key,
  student_id uuid not null references public.students(id) on delete cascade,
  date text not null,
  exercise_id text,
  unit_id text,
  unit_label text,
  archetype_id text,
  category text not null,
  error_description text not null,
  action_plan text not null,
  resolved boolean not null default false,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_jep_entries_student on public.jep_entries(student_id, created_at desc);

alter table public.jep_entries enable row level security;

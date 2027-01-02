-- Student temporary passwords & SACADO-inspired school fields

alter table public.students
  add column if not exists password_hash text,
  add column if not exists must_change_password boolean not null default false;

alter table public.schools
  add column if not exists rne text;

alter table public.teachers
  add column if not exists is_school_admin boolean not null default false;

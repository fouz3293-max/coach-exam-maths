-- Billing, subscriptions, school licenses, and quote requests

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null default '',
  contact_email text not null,
  invite_code text not null unique,
  license_status text not null default 'active' check (license_status in ('active', 'trialing', 'past_due', 'canceled', 'none')),
  max_students int not null default 200 check (max_students > 0),
  max_teachers int not null default 15 check (max_teachers > 0),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_schools_invite_code on public.schools(invite_code);

alter table public.teachers
  add column if not exists school_id uuid references public.schools(id) on delete set null,
  add column if not exists subscription_status text not null default 'none',
  add column if not exists plan text,
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists current_period_end timestamptz;

alter table public.students
  add column if not exists billing_type text not null default 'school',
  add column if not exists subscription_status text not null default 'none',
  add column if not exists plan text,
  add column if not exists email text,
  add column if not exists level text,
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists current_period_end timestamptz;

create table if not exists public.school_quote_requests (
  id uuid primary key default gen_random_uuid(),
  school_name text not null,
  contact_name text not null,
  contact_email text not null,
  phone text,
  student_count int not null default 100,
  notes text,
  status text not null default 'new' check (status in ('new', 'contacted', 'activated')),
  created_at timestamptz not null default now()
);

alter table public.schools enable row level security;
alter table public.school_quote_requests enable row level security;

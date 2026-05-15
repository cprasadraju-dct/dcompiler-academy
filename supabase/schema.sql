-- ============================================================
-- DCompiler Academy - Supabase schema and seed data
-- Run this in: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- ---------- profiles ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles: read own" on public.profiles;
create policy "Profiles: read own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Profiles: insert own" on public.profiles;
create policy "Profiles: insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Profiles: update own" on public.profiles;
create policy "Profiles: update own"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create a profile row whenever a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- courses ----------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null,
  level text not null default 'Beginner',
  duration_weeks int not null default 8,
  icon text,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz default now()
);

alter table public.courses enable row level security;

drop policy if exists "Courses: read active for authed" on public.courses;
create policy "Courses: read active for authed"
  on public.courses for select
  using (auth.role() = 'authenticated' and is_active = true);

-- ---------- enrollments ----------
create table if not exists public.enrollments (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

alter table public.enrollments enable row level security;

drop policy if exists "Enrollments: read own" on public.enrollments;
create policy "Enrollments: read own"
  on public.enrollments for select
  using (auth.uid() = user_id);

drop policy if exists "Enrollments: insert own" on public.enrollments;
create policy "Enrollments: insert own"
  on public.enrollments for insert
  with check (auth.uid() = user_id);

drop policy if exists "Enrollments: delete own" on public.enrollments;
create policy "Enrollments: delete own"
  on public.enrollments for delete
  using (auth.uid() = user_id);

-- ---------- inquiries (contact form) ----------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text not null,
  subject text not null,
  message text not null,
  course_interest text,
  created_at timestamptz default now()
);

alter table public.inquiries enable row level security;

drop policy if exists "Inquiries: insert own" on public.inquiries;
create policy "Inquiries: insert own"
  on public.inquiries for insert
  with check (auth.uid() = user_id);

drop policy if exists "Inquiries: read own" on public.inquiries;
create policy "Inquiries: read own"
  on public.inquiries for select
  using (auth.uid() = user_id);

-- ============================================================
-- Seed: course catalog
-- ============================================================

insert into public.courses (slug, title, description, level, duration_weeks, icon, sort_order)
values
  ('c-programming', 'C Programming',
   'Foundations of systems programming. Master pointers, memory management, structures, and file I/O while building command-line projects.',
   'Beginner', 8, 'C', 1),

  ('cpp', 'C++',
   'Object-oriented design, templates, the Standard Template Library, and modern C++ (C++17/20) features. Project: build a small game engine.',
   'Intermediate', 10, '++', 2),

  ('java', 'Java',
   'Core Java, OOP, collections, exception handling, and an introduction to Spring Boot for backend services.',
   'Intermediate', 12, 'J', 3),

  ('sql-databases', 'SQL & Databases',
   'Querying, joins, indexing, normalization, and database design with PostgreSQL. Build a reporting database from scratch.',
   'Beginner', 6, 'SQL', 4),

  ('web-development', 'Web Development',
   'HTML, CSS, JavaScript, React and Node.js. Build a full-stack web application as your capstone project.',
   'Beginner', 14, 'WEB', 5),

  ('mobile-app-development', 'Mobile App Development',
   'Build native Android apps with Kotlin and cross-platform apps with Flutter. Publish a working app to a test track.',
   'Intermediate', 12, 'APP', 6)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  level = excluded.level,
  duration_weeks = excluded.duration_weeks,
  icon = excluded.icon,
  sort_order = excluded.sort_order,
  is_active = true;

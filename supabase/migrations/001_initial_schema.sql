-- ============================================
-- VibePortfolio Database Schema
-- Run this in Supabase SQL Editor
-- ============================================

-- ============================================
-- 1. PROFILES TABLE
-- ============================================

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  full_name text,
  bio text,
  avatar_url text,
  website text,
  twitter_handle text,
  github_handle text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,

  -- Constraints
  constraint username_length check (char_length(username) >= 3 and char_length(username) <= 30),
  constraint username_format check (username ~ '^[a-zA-Z0-9_]+$')
);

-- Indexes for profiles
create index profiles_username_idx on public.profiles(username);
create index profiles_created_at_idx on public.profiles(created_at desc);

-- ============================================
-- 2. PROJECTS TABLE
-- ============================================

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null,
  demo_url text,
  github_url text,
  thumbnail_url text,
  built_in_days integer,
  tech_stack text[] default '{}',
  is_featured boolean default false,
  view_count integer default 0,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,

  -- Constraints
  constraint title_length check (char_length(title) >= 1 and char_length(title) <= 100),
  constraint description_length check (char_length(description) >= 1 and char_length(description) <= 5000),
  constraint built_in_days_positive check (built_in_days is null or built_in_days > 0),
  constraint view_count_positive check (view_count >= 0)
);

-- Indexes for projects
create index projects_user_id_idx on public.projects(user_id);
create index projects_created_at_idx on public.projects(created_at desc);
create index projects_is_featured_idx on public.projects(is_featured) where is_featured = true;
create index projects_tech_stack_idx on public.projects using gin(tech_stack);

-- ============================================
-- 3. UPDATED_AT TRIGGER FUNCTION
-- ============================================

create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Apply trigger to profiles
create trigger profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

-- Apply trigger to projects
create trigger projects_updated_at
  before update on public.projects
  for each row
  execute function public.handle_updated_at();

-- ============================================
-- 4. AUTO-CREATE PROFILE ON SIGNUP
-- ============================================

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username, full_name, avatar_url)
  values (
    new.id,
    -- Generate username from email (before @) with random suffix
    lower(split_part(new.email, '@', 1)) || '_' || substr(md5(random()::text), 1, 4),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'avatar_url', '')
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger on auth.users insert
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ============================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.projects enable row level security;

-- ----------------------------------------
-- PROFILES POLICIES
-- ----------------------------------------

-- Anyone can view profiles
create policy "Profiles are viewable by everyone"
  on public.profiles
  for select
  using (true);

-- Users can insert their own profile
create policy "Users can insert their own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update their own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Users can delete their own profile
create policy "Users can delete their own profile"
  on public.profiles
  for delete
  using (auth.uid() = id);

-- ----------------------------------------
-- PROJECTS POLICIES
-- ----------------------------------------

-- Anyone can view projects
create policy "Projects are viewable by everyone"
  on public.projects
  for select
  using (true);

-- Users can insert their own projects
create policy "Users can insert their own projects"
  on public.projects
  for insert
  with check (auth.uid() = user_id);

-- Users can update their own projects
create policy "Users can update their own projects"
  on public.projects
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Users can delete their own projects
create policy "Users can delete their own projects"
  on public.projects
  for delete
  using (auth.uid() = user_id);

-- ============================================
-- 6. HELPER FUNCTIONS
-- ============================================

-- Function to increment view count (can be called via RPC)
create or replace function public.increment_view_count(project_id uuid)
returns void as $$
begin
  update public.projects
  set view_count = view_count + 1
  where id = project_id;
end;
$$ language plpgsql security definer;

-- Function to get projects by tech stack
create or replace function public.get_projects_by_tech(tech text)
returns setof public.projects as $$
begin
  return query
  select *
  from public.projects
  where tech = any(tech_stack)
  order by created_at desc;
end;
$$ language plpgsql;

-- ============================================
-- 7. GRANT PERMISSIONS
-- ============================================

grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.profiles to authenticated;
grant insert, update, delete on public.projects to authenticated;
grant execute on function public.increment_view_count to anon, authenticated;
grant execute on function public.get_projects_by_tech to anon, authenticated;

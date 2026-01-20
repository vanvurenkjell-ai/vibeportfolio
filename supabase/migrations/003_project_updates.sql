-- ============================================
-- Project Updates / Timeline Feature
-- Run this in Supabase SQL Editor
-- ============================================

-- ============================================
-- 1. PROJECT_UPDATES TABLE
-- ============================================

create table public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  content text not null,
  created_at timestamptz default now() not null,

  -- Constraints
  constraint content_not_empty check (char_length(trim(content)) > 0),
  constraint content_max_length check (char_length(content) <= 2000)
);

-- ============================================
-- 2. INDEXES
-- ============================================

-- Index for fast queries by project
create index project_updates_project_id_idx
  on public.project_updates(project_id);

-- Index for ordering by date
create index project_updates_created_at_idx
  on public.project_updates(created_at desc);

-- Composite index for common query pattern
create index project_updates_project_created_idx
  on public.project_updates(project_id, created_at desc);

-- ============================================
-- 3. ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS
alter table public.project_updates enable row level security;

-- Anyone can view updates
create policy "Project updates are viewable by everyone"
  on public.project_updates
  for select
  using (true);

-- Only project owner can insert updates
create policy "Project owners can insert updates"
  on public.project_updates
  for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects
      where projects.id = project_id
      and projects.user_id = auth.uid()
    )
  );

-- Only project owner can update their updates
create policy "Project owners can update their updates"
  on public.project_updates
  for update
  using (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects
      where projects.id = project_id
      and projects.user_id = auth.uid()
    )
  )
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects
      where projects.id = project_id
      and projects.user_id = auth.uid()
    )
  );

-- Only project owner can delete updates
create policy "Project owners can delete their updates"
  on public.project_updates
  for delete
  using (
    auth.uid() = user_id
    and exists (
      select 1 from public.projects
      where projects.id = project_id
      and projects.user_id = auth.uid()
    )
  );

-- ============================================
-- 4. GRANT PERMISSIONS
-- ============================================

grant select on public.project_updates to anon, authenticated;
grant insert, update, delete on public.project_updates to authenticated;

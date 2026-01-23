-- Create waitlist table for collecting emails
create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.waitlist enable row level security;

-- Allow anyone to insert into waitlist (public signup)
create policy "Anyone can join waitlist"
  on public.waitlist
  for insert
  with check (true);

-- Only authenticated admins can view waitlist (optional - for future admin panel)
create policy "Only admins can view waitlist"
  on public.waitlist
  for select
  using (false);

-- Create index on email for faster lookups
create index waitlist_email_idx on public.waitlist (email);

-- Create index on created_at for ordering
create index waitlist_created_at_idx on public.waitlist (created_at desc);

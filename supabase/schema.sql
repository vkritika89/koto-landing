-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists public.waitlist_emails (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.waitlist_emails enable row level security;

-- Allow anyone to join the waitlist (insert only)
create policy "Anyone can join waitlist"
  on public.waitlist_emails
  for insert
  to anon, authenticated
  with check (true);

-- Optional: view signups in Supabase dashboard as project owner (service role bypasses RLS)

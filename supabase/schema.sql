
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 180),
  category text not null default 'Latest Jobs',
  summary text not null default '' check (char_length(summary) <= 500),
  source_url text not null check (source_url ~ '^https?://'),
  status text not null default 'pending'
    check (status in ('pending','published','rejected')),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  published_at timestamptz
);

alter table public.admin_users enable row level security;
alter table public.posts enable row level security;

create policy "admins read own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

create policy "public reads published posts"
on public.posts for select to anon, authenticated
using (status = 'published');

create policy "admins read all posts"
on public.posts for select to authenticated
using (exists(select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "admins insert posts"
on public.posts for insert to authenticated
with check (
  created_by = auth.uid()
  and exists(select 1 from public.admin_users a where a.user_id = auth.uid())
);

create policy "admins update posts"
on public.posts for update to authenticated
using (exists(select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists(select 1 from public.admin_users a where a.user_id = auth.uid()));

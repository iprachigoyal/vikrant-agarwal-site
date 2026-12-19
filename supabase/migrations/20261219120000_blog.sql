-- Migration 1: the blog. Applied by the "Database migrations" GitHub Action
-- (or by hand in the SQL Editor). Safe to run again.
-- It creates the blog table, locks it down, and seeds the six sample articles.

-- 1. Who may edit. Add Vikrant's user id here after creating his login (see README).
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

-- An admin may check their own row (the admin page uses this to confirm access).
drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins
  for select to authenticated
  using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2. Articles ("Trading Insights").
create table if not exists public.insights (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(title) between 1 and 200),
  category text not null check (category in (
    'Trading psychology',
    'Trading process',
    'Risk management',
    'Book lessons',
    'Trading methodology',
    'Mistakes & lessons'
  )),
  summary text not null default '',
  body text not null default '', -- Markdown
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists insights_published_idx
  on public.insights (published, published_at desc);

-- Keep updated_at current, and stamp published_at the first time a post goes live.
create or replace function public.insights_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists insights_touch on public.insights;
create trigger insights_touch
  before insert or update on public.insights
  for each row execute function public.insights_touch();

-- 3. Access rules. Visitors read published posts; only admins see drafts or change anything.
alter table public.insights enable row level security;

drop policy if exists "public reads published" on public.insights;
create policy "public reads published" on public.insights
  for select to anon, authenticated
  using (published or public.is_admin());

drop policy if exists "admins insert" on public.insights;
create policy "admins insert" on public.insights
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admins update" on public.insights;
create policy "admins update" on public.insights
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete" on public.insights;
create policy "admins delete" on public.insights
  for delete to authenticated
  using (public.is_admin());

-- 4. The six sample articles, published so the site looks the same as before.
--    The admin can write their full text, unpublish or delete them.
insert into public.insights (slug, title, category, summary, published) values
  ('the-cost-of-needing-to-be-right', 'The cost of needing to be right', 'Trading psychology',
   'A reflection on separating personal conviction from the evidence presented by the market.', true),
  ('a-watchlist-is-not-a-trading-position', 'A watchlist is not a trading position', 'Trading process',
   'Identifying an opportunity and executing a plan are two different skills.', true),
  ('know-your-downside-first', 'Know your downside first', 'Risk management',
   'Why the risk of a decision matters as much as the potential reward.', true),
  ('lessons-from-nicolas-darvas', 'Lessons from Nicolas Darvas', 'Book lessons',
   'Studying the mistakes and discipline of a legendary trader.', true),
  ('the-value-of-market-structure', 'The value of market structure', 'Trading methodology',
   'Observing price behaviour instead of trying to predict every move.', true),
  ('when-doing-nothing-is-the-decision', 'When doing nothing is the decision', 'Mistakes & lessons',
   'Distinguishing patience from hesitation.', true)
on conflict (slug) do nothing;

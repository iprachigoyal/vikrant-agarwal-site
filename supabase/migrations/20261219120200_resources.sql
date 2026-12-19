-- Migration 3: the Other Resources list. Safe to run again.
-- It creates the "Other Resources" list (books, traders, websites), locks it
-- down like the articles, and adds the current eight resources.

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('Books', 'Traders', 'Websites')),
  title text not null check (length(title) between 1 and 200),
  meta text not null default '',    -- author, or a short label such as "Indian trader"
  summary text not null default '',
  url text not null default '' check (url = '' or url ~* '^https?://'),
  position integer not null default 0, -- lower comes first
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists resources_order_idx on public.resources (position, created_at);

create or replace function public.resources_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists resources_touch on public.resources;
create trigger resources_touch
  before insert or update on public.resources
  for each row execute function public.resources_touch();

grant select on public.resources to anon, authenticated;
grant insert, update, delete on public.resources to authenticated;

-- Visitors see published resources; only admins see hidden ones or change anything.
alter table public.resources enable row level security;

drop policy if exists "public reads published resources" on public.resources;
create policy "public reads published resources" on public.resources
  for select to anon, authenticated
  using (published or public.is_admin());

drop policy if exists "admins insert resources" on public.resources;
create policy "admins insert resources" on public.resources
  for insert to authenticated
  with check (public.is_admin());

drop policy if exists "admins update resources" on public.resources;
create policy "admins update resources" on public.resources
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "admins delete resources" on public.resources;
create policy "admins delete resources" on public.resources
  for delete to authenticated
  using (public.is_admin());

-- The current list. Only added when the table is empty, so running this file
-- again never duplicates or overwrites anything.
insert into public.resources (kind, title, meta, summary, url, position)
select * from (values
  ('Books', 'Market Wizards', 'Jack D. Schwager',
   'Interviews exploring the diversity of trading approaches and the role of discipline.',
   'https://www.amazon.in/s?k=Market+Wizards+Jack+D.+Schwager&i=stripbooks', 10),
  ('Books', 'How I Made $2,000,000 in the Stock Market', 'Nicolas Darvas',
   'A personal account of speculation, mistakes and the development of a method.',
   'https://www.amazon.in/s?k=How+I+Made+%242%2C000%2C000+in+the+Stock+Market+Nicolas+Darvas&i=stripbooks', 20),
  ('Books', 'Trade Like a Stock Market Wizard', 'Mark Minervini',
   'A study of momentum investing and disciplined stock selection.',
   'https://www.amazon.in/s?k=Trade+Like+a+Stock+Market+Wizard+Mark+Minervini&i=stripbooks', 30),
  ('Traders', 'Mark Minervini', 'International trader',
   'Explore his approach to trading and stock selection.', 'https://www.minervini.com/', 40),
  ('Traders', 'Qullamaggie', 'International trader',
   'Free trading knowledge and personal market experience.', 'https://qullamaggie.com/', 50),
  ('Traders', 'Manas Arora', 'Indian trader',
   'Explore his trading framework and market tools.', '', 60),
  ('Websites', 'NSE India', 'Market information',
   'Official exchange information, announcements and market resources.', 'https://www.nseindia.com/', 70),
  ('Websites', 'TradingView', 'Charting platform',
   'A platform for studying historical price behaviour and charts.', 'https://www.tradingview.com/', 80)
) as seed (kind, title, meta, summary, url, position)
where not exists (select 1 from public.resources);

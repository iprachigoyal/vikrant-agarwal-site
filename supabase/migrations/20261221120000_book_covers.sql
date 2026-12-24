-- Migration 4: cover pictures for Recommended Reads. Safe to run again.
-- Books get a cover picture (uploaded to the article-media folder, or any
-- https address). Empty means the site draws a plain lettered cover.

alter table public.resources
  add column if not exists cover_url text not null default '';

alter table public.resources
  drop constraint if exists resources_cover_url_check;
alter table public.resources
  add constraint resources_cover_url_check check (cover_url = '' or cover_url ~* '^https://');

-- Run this once, after schema.sql: SQL Editor > New query > paste > Run.
-- It creates a public folder for pictures used in articles. Anyone can view
-- them (they appear on the site); only admins can upload, replace or delete.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'article-media',
  'article-media',
  true,
  5242880, -- 5 MB per file
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admins upload article media" on storage.objects;
create policy "admins upload article media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'article-media' and public.is_admin());

drop policy if exists "admins update article media" on storage.objects;
create policy "admins update article media" on storage.objects
  for update to authenticated
  using (bucket_id = 'article-media' and public.is_admin())
  with check (bucket_id = 'article-media' and public.is_admin());

drop policy if exists "admins delete article media" on storage.objects;
create policy "admins delete article media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'article-media' and public.is_admin());

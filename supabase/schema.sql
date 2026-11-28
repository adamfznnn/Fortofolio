-- Jalankan di Supabase: SQL Editor -> New query -> Run
-- GANTI 'GANTI_EMAIL_ADMIN' (3 tempat) dengan email akun admin Anda.

create table public.projects (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  short_desc  text not null,
  description text,
  image_url   text,
  tech        text[] not null default '{}',
  features    text[] not null default '{}',
  github_url  text,
  demo_url    text,
  created_at  timestamptz not null default now()
);

alter table public.projects enable row level security;

create policy "semua orang boleh membaca" on public.projects
  for select using (true);

create policy "hanya admin boleh menulis" on public.projects
  for all to authenticated
  using      ((auth.jwt() ->> 'email') = 'GANTI_EMAIL_ADMIN')
  with check ((auth.jwt() ->> 'email') = 'GANTI_EMAIL_ADMIN');

-- Storage untuk gambar project
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

create policy "gambar project bisa dibaca" on storage.objects
  for select using (bucket_id = 'project-images');

create policy "hanya admin kelola gambar" on storage.objects
  for all to authenticated
  using      (bucket_id = 'project-images' and (auth.jwt() ->> 'email') = 'GANTI_EMAIL_ADMIN')
  with check (bucket_id = 'project-images' and (auth.jwt() ->> 'email') = 'GANTI_EMAIL_ADMIN');

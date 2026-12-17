-- Run this in Supabase: SQL Editor > New query.
create table if not exists public.recettes (
  id            bigint generated always as identity primary key,
  titre         text    not null check (length(trim(titre)) > 0),
  categorie     text    not null check (categorie in ('Entrée', 'Plat', 'Dessert')),
  temps_minutes integer not null check (temps_minutes > 0),
  portions      integer not null check (portions > 0),
  ingredients   text[]  not null,
  etapes        text[]  not null
);

-- Row Level Security: with no policy, the public anon key cannot touch this table.
-- The NestJS backend uses the service-role key, which bypasses RLS.
alter table public.recettes enable row level security;

-- LOVIQUE Production Database Schema for Supabase
-- Run this SQL in your Supabase SQL Editor before deploying to Vercel.

create table if not exists public.lovique_gifts (
  id text primary key,
  slug text unique not null,
  creator_id text not null,
  status text not null check (status in ('draft', 'published')),
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index if not exists idx_lovique_gifts_slug on public.lovique_gifts (slug);
create index if not exists idx_lovique_gifts_creator on public.lovique_gifts (creator_id);

-- Intentionally omits hard FK on gift_id so creators can upload photos & voice notes
-- in Step 5 before clicking Save Draft / Publish. Deleting a gift removes its media
-- rows and Storage objects via SupabaseGiftRepository.deleteGift().
create table if not exists public.lovique_media (
  media_id text primary key,
  gift_id text not null,
  creator_id text not null,
  file_name text not null,
  mime_type text not null,
  size_bytes integer not null,
  kind text not null check (kind in ('image', 'audio')),
  storage_path text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_lovique_media_gift on public.lovique_media (gift_id);
create index if not exists idx_lovique_media_creator on public.lovique_media (creator_id);

-- Row Level Security: deny all direct anon access; server routes access via service role only.
alter table public.lovique_gifts enable row level security;
alter table public.lovique_media enable row level security;

-- Explicit grants for service_role (required when "Grant API access to new tables automatically" is off)
grant usage on schema public to service_role;
grant all on table public.lovique_gifts to service_role;
grant all on table public.lovique_media to service_role;

-- Create private storage bucket (not publicly listed):
insert into storage.buckets (id, name, public)
values ('lovique-private-media', 'lovique-private-media', false)
on conflict (id) do nothing;

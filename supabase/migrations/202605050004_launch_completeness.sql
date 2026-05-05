alter table public.profiles
  add column if not exists auth_user_id uuid,
  add column if not exists premium_expires_at timestamptz;

update public.profiles set auth_user_id = id where auth_user_id is null;
create unique index if not exists idx_profiles_auth_user_id on public.profiles(auth_user_id);

alter table public.categories
  add column if not exists short_description text,
  add column if not exists color_gradient text;

alter table public.prompts
  add column if not exists category_id uuid references public.categories(id) on delete set null;

update public.prompts p
set category_id = pp.category_id
from public.prompt_packs pp
where p.pack_id = pp.id and p.category_id is null;

create index if not exists idx_prompts_category on public.prompts(category_id);

alter table public.media_assets
  add column if not exists file_size bigint;

alter table public.free_leads
  add column if not exists name text;

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  entity_type text,
  entity_id uuid,
  metadata jsonb not null default '{}',
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.analytics_events enable row level security;

drop policy if exists "analytics admin read" on public.analytics_events;
create policy "analytics admin read" on public.analytics_events for select using (public.is_admin());

drop policy if exists "analytics public insert" on public.analytics_events;
create policy "analytics public insert" on public.analytics_events for insert with check (true);

create index if not exists idx_analytics_events_type_created on public.analytics_events(event_type, created_at);
create index if not exists idx_analytics_events_entity on public.analytics_events(entity_type, entity_id);

create index if not exists idx_categories_slug_active on public.categories(slug, is_active);
create index if not exists idx_prompt_packs_category_status on public.prompt_packs(category_id, status);
create index if not exists idx_prompts_pack_status_free on public.prompts(pack_id, status, is_free);
create index if not exists idx_free_leads_created_at on public.free_leads(created_at);

create extension if not exists "pgcrypto";

do $$ begin create type public.user_role as enum ('user','admin','editor'); exception when duplicate_object then null; end $$;
do $$ begin create type public.access_status as enum ('free','premium','blocked'); exception when duplicate_object then null; end $$;
do $$ begin create type public.pack_access_type as enum ('free','premium','mixed'); exception when duplicate_object then null; end $$;
do $$ begin create type public.prompt_language as enum ('english','hindi','hinglish','mixed'); exception when duplicate_object then null; end $$;
do $$ begin create type public.content_status as enum ('draft','published','archived'); exception when duplicate_object then null; end $$;
do $$ begin create type public.prompt_difficulty as enum ('beginner','intermediate','advanced'); exception when duplicate_object then null; end $$;
do $$ begin create type public.order_status as enum ('created','paid','failed','refunded'); exception when duplicate_object then null; end $$;
do $$ begin create type public.purchase_access_type as enum ('all_access','pack_access'); exception when duplicate_object then null; end $$;
do $$ begin create type public.discount_type as enum ('flat','percentage'); exception when duplicate_object then null; end $$;
do $$ begin create type public.simple_publish_status as enum ('draft','published'); exception when duplicate_object then null; end $$;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  role public.user_role not null default 'user',
  access_status public.access_status not null default 'free',
  premium_started_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  cover_image_url text,
  seo_title text,
  seo_description text,
  seo_keywords text[] not null default '{}',
  sort_order int not null default 0,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.prompt_packs (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  title text not null,
  slug text not null unique,
  short_description text,
  long_description text,
  thumbnail_url text,
  cover_image_url text,
  price_inr int not null default 199 check (price_inr >= 0),
  access_type public.pack_access_type not null default 'premium',
  language public.prompt_language not null default 'english',
  tools text[] not null default '{}',
  tags text[] not null default '{}',
  prompt_count int not null default 0,
  free_prompt_count int not null default 0,
  rating numeric(3,2) not null default 0,
  rating_count int not null default 0,
  view_count int not null default 0,
  copy_count int not null default 0,
  is_featured boolean not null default false,
  is_bestseller boolean not null default false,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  seo_keywords text[] not null default '{}',
  canonical_url text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.prompts (
  id uuid primary key default gen_random_uuid(),
  pack_id uuid references public.prompt_packs(id) on delete cascade,
  title text not null,
  slug text not null,
  prompt_text text not null,
  preview_text text,
  output_example text,
  use_case text,
  is_free boolean not null default false,
  is_premium boolean not null default true,
  sort_order int not null default 0,
  difficulty public.prompt_difficulty not null default 'beginner',
  language public.prompt_language not null default 'english',
  tool text,
  tags text[] not null default '{}',
  copy_count int not null default 0,
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(pack_id, slug)
);

create table if not exists public.prompt_examples (
  id uuid primary key default gen_random_uuid(),
  pack_id uuid references public.prompt_packs(id) on delete cascade,
  prompt_id uuid references public.prompts(id) on delete cascade,
  title text not null,
  before_text text,
  after_text text,
  before_image_url text,
  after_image_url text,
  caption text,
  tool text,
  sort_order int not null default 0,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (pack_id is not null or prompt_id is not null)
);
create unique index if not exists idx_prompt_examples_unique_seed on public.prompt_examples(pack_id, title) where pack_id is not null;

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  storage_path text not null,
  file_name text not null,
  file_type text not null,
  alt_text text,
  caption text,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  email text,
  phone text,
  amount_inr int not null check (amount_inr >= 0),
  currency text not null default 'INR',
  status public.order_status not null default 'created',
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  coupon_code text,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  order_id uuid references public.orders(id) on delete set null,
  access_type public.purchase_access_type not null default 'all_access',
  pack_id uuid references public.prompt_packs(id) on delete set null,
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text,
  discount_type public.discount_type not null default 'flat',
  discount_value int not null check (discount_value >= 0),
  max_uses int,
  used_count int not null default 0,
  starts_at timestamptz,
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  avatar_url text,
  quote text not null,
  rating int not null default 5 check (rating between 1 and 5),
  is_featured boolean not null default false,
  status public.simple_publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists idx_testimonials_name_quote on public.testimonials(name, quote);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  page_type text not null,
  page_slug text,
  question text not null,
  answer text not null,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists idx_faqs_page_question on public.faqs(page_type, question);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  cover_image_url text,
  author_id uuid references public.profiles(id) on delete set null,
  category text,
  tags text[] not null default '{}',
  status public.content_status not null default 'draft',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  seo_keywords text[] not null default '{}',
  canonical_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  content text not null,
  page_type text,
  status public.simple_publish_status not null default 'draft',
  seo_title text,
  seo_description text,
  seo_keywords text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null default '{}',
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.free_leads (
  id uuid primary key default gen_random_uuid(),
  email text,
  phone text,
  source text,
  interested_category text,
  created_at timestamptz not null default now(),
  check (email is not null or phone is not null)
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  old_value jsonb,
  new_value jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  prompt_id uuid references public.prompts(id) on delete cascade,
  pack_id uuid references public.prompt_packs(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (prompt_id is not null or pack_id is not null),
  unique(user_id, prompt_id),
  unique(user_id, pack_id)
);

create index if not exists idx_prompt_packs_category on public.prompt_packs(category_id);
create index if not exists idx_prompt_packs_status on public.prompt_packs(status);
create index if not exists idx_prompts_pack on public.prompts(pack_id);
create index if not exists idx_prompts_status_free on public.prompts(status, is_free);
create index if not exists idx_purchases_user_active on public.purchases(user_id, is_active);
create index if not exists idx_blog_status_published on public.blog_posts(status, published_at);
create index if not exists idx_audit_actor on public.audit_logs(actor_id);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
drop trigger if exists trg_categories_updated_at on public.categories;
create trigger trg_categories_updated_at before update on public.categories for each row execute function public.set_updated_at();
drop trigger if exists trg_prompt_packs_updated_at on public.prompt_packs;
create trigger trg_prompt_packs_updated_at before update on public.prompt_packs for each row execute function public.set_updated_at();
drop trigger if exists trg_prompts_updated_at on public.prompts;
create trigger trg_prompts_updated_at before update on public.prompts for each row execute function public.set_updated_at();
drop trigger if exists trg_prompt_examples_updated_at on public.prompt_examples;
create trigger trg_prompt_examples_updated_at before update on public.prompt_examples for each row execute function public.set_updated_at();
drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
drop trigger if exists trg_coupons_updated_at on public.coupons;
create trigger trg_coupons_updated_at before update on public.coupons for each row execute function public.set_updated_at();
drop trigger if exists trg_testimonials_updated_at on public.testimonials;
create trigger trg_testimonials_updated_at before update on public.testimonials for each row execute function public.set_updated_at();
drop trigger if exists trg_faqs_updated_at on public.faqs;
create trigger trg_faqs_updated_at before update on public.faqs for each row execute function public.set_updated_at();
drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
create trigger trg_blog_posts_updated_at before update on public.blog_posts for each row execute function public.set_updated_at();
drop trigger if exists trg_pages_updated_at on public.pages;
create trigger trg_pages_updated_at before update on public.pages for each row execute function public.set_updated_at();

create or replace function public.current_user_role()
returns public.user_role stable language sql security definer set search_path = public as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'user'::public.user_role);
$$;

create or replace function public.is_admin()
returns boolean stable language sql security definer set search_path = public as $$
  select public.current_user_role() = 'admin';
$$;

create or replace function public.is_editor_or_admin()
returns boolean stable language sql security definer set search_path = public as $$
  select public.current_user_role() in ('admin','editor');
$$;

create or replace function public.has_all_access(target_user_id uuid)
returns boolean stable language sql security definer set search_path = public as $$
  select exists (
    select 1 from public.purchases p
    where p.user_id = target_user_id
      and p.is_active = true
      and p.access_type = 'all_access'
      and p.starts_at <= now()
      and (p.expires_at is null or p.expires_at > now())
  ) or exists (
    select 1 from public.profiles pr
    where pr.id = target_user_id and pr.access_status = 'premium'
  );
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    case when new.email = any(string_to_array(coalesce(current_setting('app.admin_emails', true), ''), ',')) then 'admin'::public.user_role else 'user'::public.user_role end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.prompt_packs enable row level security;
alter table public.prompts enable row level security;
alter table public.prompt_examples enable row level security;
alter table public.media_assets enable row level security;
alter table public.orders enable row level security;
alter table public.purchases enable row level security;
alter table public.coupons enable row level security;
alter table public.testimonials enable row level security;
alter table public.faqs enable row level security;
alter table public.blog_posts enable row level security;
alter table public.pages enable row level security;
alter table public.site_settings enable row level security;
alter table public.free_leads enable row level security;
alter table public.audit_logs enable row level security;
alter table public.favorites enable row level security;

create policy "profiles self read" on public.profiles for select using (auth.uid() = id or public.is_editor_or_admin());
create policy "profiles self update" on public.profiles for update using (auth.uid() = id or public.is_admin()) with check (auth.uid() = id or public.is_admin());
create policy "profiles admin insert" on public.profiles for insert with check (public.is_admin());
create policy "profiles admin delete" on public.profiles for delete using (public.is_admin());

create policy "categories public active read" on public.categories for select using (is_active = true or public.is_editor_or_admin());
create policy "categories editor write" on public.categories for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "packs public published read" on public.prompt_packs for select using (status = 'published' or public.is_editor_or_admin());
create policy "packs editor write" on public.prompt_packs for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "prompts readable by access" on public.prompts for select using (
  public.is_editor_or_admin()
  or (status = 'published' and is_free = true)
  or (status = 'published' and is_premium = true and auth.uid() is not null and public.has_all_access(auth.uid()))
);
create policy "prompts editor write" on public.prompts for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "examples public read" on public.prompt_examples for select using (
  public.is_editor_or_admin()
  or exists (select 1 from public.prompt_packs pp where pp.id = pack_id and pp.status = 'published')
  or exists (select 1 from public.prompts p where p.id = prompt_id and p.status = 'published')
);
create policy "examples editor write" on public.prompt_examples for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "media public read" on public.media_assets for select using (true);
create policy "media editor write" on public.media_assets for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "orders self read" on public.orders for select using (public.is_admin() or user_id = auth.uid());
create policy "orders admin write" on public.orders for all using (public.is_admin()) with check (public.is_admin());

create policy "purchases self read" on public.purchases for select using (public.is_admin() or user_id = auth.uid());
create policy "purchases admin write" on public.purchases for all using (public.is_admin()) with check (public.is_admin());

create policy "coupons admin all" on public.coupons for all using (public.is_admin()) with check (public.is_admin());

create policy "testimonials public read" on public.testimonials for select using (status = 'published' or public.is_editor_or_admin());
create policy "testimonials editor write" on public.testimonials for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "faqs public read" on public.faqs for select using (is_active = true or public.is_editor_or_admin());
create policy "faqs editor write" on public.faqs for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "blogs public published read" on public.blog_posts for select using (status = 'published' or public.is_editor_or_admin());
create policy "blogs editor write" on public.blog_posts for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "pages public published read" on public.pages for select using (status = 'published' or public.is_editor_or_admin());
create policy "pages editor write" on public.pages for all using (public.is_editor_or_admin()) with check (public.is_editor_or_admin());

create policy "settings public read" on public.site_settings for select using (true);
create policy "settings admin write" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "leads public insert" on public.free_leads for insert with check (true);
create policy "leads admin read" on public.free_leads for select using (public.is_admin());

create policy "audit admin read" on public.audit_logs for select using (public.is_admin());
create policy "audit system insert" on public.audit_logs for insert with check (auth.uid() = actor_id or public.is_editor_or_admin());

create policy "favorites self all" on public.favorites for all using (user_id = auth.uid()) with check (user_id = auth.uid());

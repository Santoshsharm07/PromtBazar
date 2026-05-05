create index if not exists idx_categories_seo_active_slug on public.categories(is_active, slug);
create index if not exists idx_prompt_packs_seo_status_slug on public.prompt_packs(status, slug);
create index if not exists idx_blog_posts_seo_status_slug on public.blog_posts(status, slug);
create index if not exists idx_pages_seo_status_slug on public.pages(status, slug);

comment on column public.categories.seo_keywords is 'Internal SEO keyword organization field. Do not keyword-stuff public copy.';
comment on column public.prompt_packs.seo_keywords is 'Internal SEO keyword organization field. Do not keyword-stuff public copy.';
comment on column public.blog_posts.seo_keywords is 'Internal SEO keyword organization field. Do not keyword-stuff public copy.';
comment on column public.pages.seo_keywords is 'Internal SEO keyword organization field. Do not keyword-stuff public copy.';

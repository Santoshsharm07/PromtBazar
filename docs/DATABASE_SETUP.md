# Database Setup

PromptBazaar uses Supabase Postgres.

## Required Credentials

You must provide either:

- `DATABASE_URL` with the real Supabase database password, or
- Supabase CLI login/project link, plus the database password.

The publishable/anon key is not enough to run migrations. The service role key is required for seed scripts and secure server routes.

## Steps

1. Fill `.env.local`.
2. Run migrations in Supabase SQL editor or Supabase CLI:

```bash
supabase db push
```

Or paste each SQL file from `supabase/migrations` into Supabase SQL editor in order.

3. Seed:

```bash
npm run seed
npm run seed:seo
```

4. Test:

```bash
npm run test:production
```

## Tables

The schema includes profiles, categories, prompt packs, prompts, prompt examples, media, orders, purchases, coupons, favorites, testimonials, FAQs, blog posts, pages, site settings, free leads, audit logs and analytics events.

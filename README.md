# PromptBazaar

PromptBazaar is a dynamic AI prompt marketplace for India. Users can browse free prompt samples and unlock the full premium prompt vault with Razorpay for ₹199 lifetime access.

## Tech Stack

- Next.js App Router
- TypeScript
- Supabase Postgres, Auth, Storage and RLS
- Zod validation
- Razorpay checkout, verification and webhook routes
- Dynamic SEO, sitemap, robots, JSON-LD

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
npm run test:production
```

## Environment Variables

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...
ADMIN_EMAILS=founder@example.com
NEXT_PUBLIC_RAZORPAY_KEY_ID=...
```

Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET` or `RAZORPAY_WEBHOOK_SECRET` to the browser.

## Supabase Setup

1. Create a Supabase project.
2. Run all migrations in `supabase/migrations` in order.
3. Create a public storage bucket named `promptbazaar`.
4. Configure Auth redirect URLs for local and production domains.
5. Add admin emails in `ADMIN_EMAILS`.

## Seed Data

```bash
npm run seed
npm run seed:seo
```

This creates categories, prompt packs, prompts, examples, testimonials, FAQs, pages, settings and starter SEO blog posts.

## Razorpay Setup

1. Use Razorpay test mode first.
2. Add key ID and secret env vars.
3. Set webhook URL to `/api/payments/webhook`.
4. Add `RAZORPAY_WEBHOOK_SECRET`.
5. Test create-order, checkout success, verify and webhook.
6. Switch to live keys only after QA.

Payment routes:
- `POST /api/payments/create-order`
- `POST /api/payments/verify`
- `POST /api/payments/webhook`
- `GET /api/payments/status`
- `POST /api/admin/orders/[id]/grant-access`

## Admin Setup

Open `/admin` with an admin/editor profile. Admin can manage users, orders, settings and manual grants. Editors can manage content.

To manually grant premium:
1. Go to `/admin/users`.
2. Click `Grant`, or use the order grant API from an order.

## Add A New Prompt Pack

1. Create/publish category in `/admin/categories`.
2. Upload images in `/admin/media`.
3. Create pack in `/admin/prompt-packs/new`.
4. Add prompts in `/admin/prompts/new` or CSV import.
5. Mark free/premium prompts.
6. Add before/after examples.
7. Add SEO fields.
8. Publish and check `/admin/seo`.

## Deployment

See `docs/DEPLOYMENT.md`.

Low-cost launch plan: Supabase free/starter, low-cost domain, Vercel or similar hosting, Razorpay transaction fees, manual support/email fallback.

## QA

Use `docs/QA_CHECKLIST.md` before launch.

## Troubleshooting

- Razorpay checkout fails: verify all Razorpay env vars and CSP allows checkout.
- Premium not unlocked: check `/api/payments/verify`, order status, purchase row and webhook logs in `audit_logs`.
- Admin blocked: verify `profiles.role` is `admin` or `editor`.
- Media upload fails: verify bucket name and storage policy.
- SEO pages empty: run `npm run seed:seo`.

## Remaining TODOs

- Add email provider integration. Current access email is a server-side console placeholder.
- Replace remaining storefront mock-data views with live API-driven components for fully no-code public rendering.

# Low-Budget Deployment Guide

## Budget Target
Keep launch under ₹5,000 by using Supabase free/starter tiers, low-cost hosting, a low-cost domain, Razorpay transaction fees, and manual email/WhatsApp support until automation is needed.

## Supabase
1. Create a Supabase project.
2. Run migrations in order from `supabase/migrations`.
3. Create a public storage bucket named `promptbazaar`.
4. Configure Supabase Auth redirect URLs for local and production domains.
5. Copy project URL, anon key and service role key into hosting env vars.

## Seed
```bash
npm run seed
npm run seed:seo
```

## Razorpay
1. Create a Razorpay account and use test mode first.
2. Add `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `NEXT_PUBLIC_RAZORPAY_KEY_ID`.
3. Configure webhook URL: `https://your-domain.com/api/payments/webhook`.
4. Add `RAZORPAY_WEBHOOK_SECRET`.
5. Test payment success, failed payment and webhook delivery.
6. Switch to live keys only after QA is complete.

## Hosting
1. Deploy Next.js app to Vercel or another low-cost Node-compatible host.
2. Add all env vars from `.env.example`.
3. Add custom domain.
4. Submit `https://your-domain.com/sitemap.xml` to Google Search Console.
5. Add Analytics/Search Console/AdSense placeholders in `/admin/settings`.

## Launch Validation
Run:
```bash
npm run lint
npm run build
npm run test:production
```

Then complete `docs/QA_CHECKLIST.md`.

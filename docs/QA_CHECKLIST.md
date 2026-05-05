# PromptBazaar QA Checklist

## Responsive
- [ ] Mobile homepage, category, prompt pack, pricing, free prompts, blog, admin
- [ ] Desktop homepage, category, prompt pack, pricing, free prompts, blog, admin

## Auth And Access
- [ ] Signup/login works with Supabase Auth
- [ ] Free user can browse categories
- [ ] Free user can view free prompts
- [ ] Free user sees locked premium prompt preview only
- [ ] Premium user sees full premium prompt text
- [ ] Dashboard shows premium access immediately after payment

## Payment Test Mode
- [ ] Razorpay test keys configured
- [ ] `/api/payments/create-order` creates server-priced ₹199 order
- [ ] Razorpay checkout opens
- [ ] Successful test payment redirects to `/payment/success`
- [ ] Failed/cancelled payment redirects to `/payment/failed`
- [ ] Duplicate verification does not duplicate purchase
- [ ] Webhook signature verification succeeds in Razorpay dashboard test

## Admin
- [ ] Admin route protected
- [ ] Category CRUD
- [ ] Prompt pack CRUD
- [ ] Prompt CRUD
- [ ] Before/after example upload and edit
- [ ] Blog publish
- [ ] Manual premium grant from order/user flow
- [ ] Audit log entries created

## SEO
- [ ] Metadata exists on homepage, category, prompt, blog, pricing, free prompts, legal pages
- [ ] `/sitemap.xml` returns static, category, prompt and blog URLs
- [ ] `/robots.txt` blocks admin/API/dashboard
- [ ] Breadcrumbs visible on category, prompt and blog pages
- [ ] JSON-LD validates in Rich Results Test

## Performance And Safety
- [ ] Lighthouse target 90+ where practical
- [ ] Broken link scan completed
- [ ] Images have alt text
- [ ] No service role or Razorpay secret exposed to browser
- [ ] Security headers present

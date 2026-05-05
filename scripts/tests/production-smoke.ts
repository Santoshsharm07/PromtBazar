import assert from "assert";
import fs from "fs";
import path from "path";

const root = process.cwd();
const mustExist = [
  "src/app/api/categories/route.ts",
  "src/app/api/prompts/free/route.ts",
  "src/app/api/payments/create-order/route.ts",
  "src/app/api/payments/verify/route.ts",
  "src/app/api/payments/webhook/route.ts",
  "src/app/api/admin/orders/[id]/grant-access/route.ts",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
  "src/lib/payments/razorpay.ts",
  "supabase/migrations/202605050003_payment_hardening.sql",
];

for (const file of mustExist) {
  assert.ok(fs.existsSync(path.join(root, file)), `${file} should exist`);
}

const paymentSource = fs.readFileSync(path.join(root, "src/lib/payments/razorpay.ts"), "utf8");
assert.ok(paymentSource.includes("verifyRazorpayPaymentSignature"), "payment signature verification exists");
assert.ok(paymentSource.includes("timingSafeEqual"), "signature comparison uses timingSafeEqual");
assert.ok(!paymentSource.includes("NEXT_PUBLIC_RAZORPAY_KEY_SECRET"), "secret is not exposed as public env");

const promptPackRoute = fs.readFileSync(path.join(root, "src/app/api/prompt-packs/[slug]/route.ts"), "utf8");
assert.ok(promptPackRoute.includes("maskPrompt"), "premium prompt masking exists");
assert.ok(promptPackRoute.includes("canReadPrompt"), "access check exists");

const migration = fs.readFileSync(path.join(root, "supabase/migrations/202605050003_payment_hardening.sql"), "utf8");
assert.ok(migration.includes("idx_purchases_one_active_all_access"), "duplicate all-access purchases are prevented");

console.log("Production smoke tests passed.");

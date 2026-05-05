import "server-only";
import crypto from "crypto";
import { ApiRouteError } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export const PAYMENT_CURRENCY = "INR";
export const PAYMENT_SETTING_KEY = "pricing";
export const DEFAULT_ALL_ACCESS_PRICE_INR = 199;

export async function getAllAccessPriceInr() {
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase.from("site_settings").select("value").eq("key", PAYMENT_SETTING_KEY).maybeSingle();
  if (error) {
    console.error(error);
    return DEFAULT_ALL_ACCESS_PRICE_INR;
  }
  const value = data?.value as { lifetime_price_inr?: unknown; all_access_price?: unknown } | null;
  const amount = Number(value?.lifetime_price_inr ?? value?.all_access_price ?? DEFAULT_ALL_ACCESS_PRICE_INR);
  return Number.isFinite(amount) && amount > 0 ? amount : DEFAULT_ALL_ACCESS_PRICE_INR;
}

function razorpayAuthHeader() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new ApiRouteError(500, "SERVER_ERROR", "Razorpay server keys are not configured.");
  }
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`;
}

export async function createRazorpayOrder(input: { amountInr: number; receipt: string; notes?: Record<string, string> }) {
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: razorpayAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: input.amountInr * 100,
      currency: PAYMENT_CURRENCY,
      receipt: input.receipt,
      notes: input.notes ?? {},
    }),
  });

  const payload = await response.json();
  if (!response.ok) {
    console.error("Razorpay order error", payload);
    throw new ApiRouteError(502, "SERVER_ERROR", "Unable to create Razorpay order.");
  }
  return payload as { id: string; amount: number; currency: string; status: string };
}

export function verifyRazorpayPaymentSignature(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) throw new ApiRouteError(500, "SERVER_ERROR", "Razorpay secret is not configured.");
  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${input.razorpayOrderId}|${input.razorpayPaymentId}`)
    .digest("hex");
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(input.razorpaySignature));
}

export function verifyRazorpayWebhookSignature(rawBody: string, signature: string | null) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) throw new ApiRouteError(500, "SERVER_ERROR", "Razorpay webhook secret is not configured.");
  if (!signature) return false;
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export async function grantAllAccess(input: {
  userId: string;
  orderId?: string | null;
  actorId?: string | null;
  reason: string;
}) {
  const supabase = createServiceRoleClient();
  const now = new Date().toISOString();
  const { data: existing, error: existingError } = await supabase
    .from("purchases")
    .select("*")
    .eq("user_id", input.userId)
    .eq("access_type", "all_access")
    .eq("is_active", true)
    .maybeSingle();
  if (existingError) throw existingError;

  const purchase = existing
    ? existing
    : (
        await supabase
          .from("purchases")
          .insert({
            user_id: input.userId,
            order_id: input.orderId ?? null,
            access_type: "all_access",
            starts_at: now,
            expires_at: null,
            is_active: true,
          })
          .select("*")
          .single()
      ).data;

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ access_status: "premium", premium_started_at: now })
    .eq("id", input.userId);
  if (profileError) throw profileError;

  await supabase.from("audit_logs").insert({
    actor_id: Object.prototype.hasOwnProperty.call(input, "actorId") ? input.actorId : input.userId,
    action: input.reason,
    entity_type: "purchases",
    entity_id: purchase?.id,
    new_value: { user_id: input.userId, order_id: input.orderId ?? null, access_type: "all_access" },
  });

  console.log(`[access-email-placeholder] Granted all access to user ${input.userId}`);
  return purchase;
}

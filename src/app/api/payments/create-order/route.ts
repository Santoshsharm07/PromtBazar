import { created, handleError } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { createRazorpayOrder, getAllAccessPriceInr, PAYMENT_CURRENCY } from "@/lib/payments/razorpay";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { createOrderSchema } from "@/lib/validators/payments";

export async function POST(request: Request) {
  try {
    rateLimit(`payment-create:${getClientIp(request)}`, 5, 60_000);
    const user = await getCurrentUser();
    const payload = createOrderSchema.parse(await request.json());
    const amountInr = await getAllAccessPriceInr();
    const supabase = createServiceRoleClient();

    if (user) {
      const { data: profile } = await supabase.from("profiles").select("email,phone,full_name").eq("id", user.id).maybeSingle();
      payload.email ||= profile?.email ?? user.email ?? undefined;
      payload.phone ||= profile?.phone ?? user.phone ?? undefined;
      payload.name ||= profile?.full_name ?? undefined;
    }

    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        user_id: user?.id ?? null,
        email: payload.email ?? null,
        phone: payload.phone ?? null,
        amount_inr: amountInr,
        currency: PAYMENT_CURRENCY,
        status: "created",
        coupon_code: payload.coupon_code ?? null,
        metadata: { source: "web_checkout", name: payload.name ?? null },
      })
      .select("*")
      .single();
    if (error) throw error;

    const razorpayOrder = await createRazorpayOrder({
      amountInr,
      receipt: order.id,
      notes: { local_order_id: order.id, user_id: user?.id ?? "guest" },
    });

    const { data: updated, error: updateError } = await supabase
      .from("orders")
      .update({ razorpay_order_id: razorpayOrder.id, metadata: { ...order.metadata, razorpay_status: razorpayOrder.status } })
      .eq("id", order.id)
      .select("*")
      .single();
    if (updateError) throw updateError;

    return created({
      order: updated,
      razorpay: {
        key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        order_id: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "PromptBazaar",
        description: "All Access Pass",
        prefill: { name: payload.name, email: payload.email, contact: payload.phone },
      },
    });
  } catch (error) {
    return handleError(error);
  }
}

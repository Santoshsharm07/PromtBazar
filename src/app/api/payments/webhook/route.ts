import { handleError, ok } from "@/lib/api-response";
import { grantAllAccess, verifyRazorpayWebhookSignature } from "@/lib/payments/razorpay";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature");
    const valid = verifyRazorpayWebhookSignature(rawBody, signature);
    const supabase = createServiceRoleClient();
    const event = JSON.parse(rawBody);

    await supabase.from("audit_logs").insert({
      action: valid ? "razorpay_webhook_received" : "razorpay_webhook_invalid",
      entity_type: "orders",
      new_value: { event: event.event, payload: event.payload },
    });

    if (!valid) return ok({ received: true, valid: false });

    if (event.event === "payment.captured" || event.event === "order.paid") {
      const payment = event.payload?.payment?.entity;
      const razorpayOrderId = payment?.order_id ?? event.payload?.order?.entity?.id;
      if (razorpayOrderId) {
        const { data: order } = await supabase.from("orders").select("*").eq("razorpay_order_id", razorpayOrderId).maybeSingle();
        if (order && order.status !== "paid") {
          await supabase.from("orders").update({ status: "paid", razorpay_payment_id: payment?.id ?? order.razorpay_payment_id }).eq("id", order.id);
          if (order.user_id) await grantAllAccess({ userId: order.user_id, orderId: order.id, actorId: order.user_id, reason: "payment_webhook" });
        }
      }
    }

    if (event.event === "payment.failed") {
      const payment = event.payload?.payment?.entity;
      if (payment?.order_id) {
        await supabase.from("orders").update({ status: "failed", razorpay_payment_id: payment.id }).eq("razorpay_order_id", payment.order_id);
      }
    }

    return ok({ received: true, valid: true });
  } catch (error) {
    return handleError(error);
  }
}

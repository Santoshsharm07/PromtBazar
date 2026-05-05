import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth";
import { grantAllAccess, verifyRazorpayPaymentSignature } from "@/lib/payments/razorpay";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { verifyPaymentSchema } from "@/lib/validators/payments";

export async function POST(request: Request) {
  try {
    const payload = verifyPaymentSchema.parse(await request.json());
    const user = await getCurrentUser();
    const valid = verifyRazorpayPaymentSignature({
      razorpayOrderId: payload.razorpay_order_id,
      razorpayPaymentId: payload.razorpay_payment_id,
      razorpaySignature: payload.razorpay_signature,
    });
    const supabase = createServiceRoleClient();

    const { data: order, error: orderError } = await supabase.from("orders").select("*").eq("id", payload.order_id).single();
    if (orderError || !order) throw new ApiRouteError(404, "NOT_FOUND", "Order not found.");
    if (order.razorpay_order_id !== payload.razorpay_order_id) {
      throw new ApiRouteError(400, "BAD_REQUEST", "Order mismatch.");
    }
    if (!valid) {
      await supabase
        .from("orders")
        .update({ status: "failed", razorpay_payment_id: payload.razorpay_payment_id, razorpay_signature: payload.razorpay_signature })
        .eq("id", order.id);
      throw new ApiRouteError(400, "BAD_REQUEST", "Invalid payment signature.");
    }

    const targetUserId = order.user_id ?? user?.id;
    if (!targetUserId) {
      await supabase.from("orders").update({ status: "paid", razorpay_payment_id: payload.razorpay_payment_id, razorpay_signature: payload.razorpay_signature }).eq("id", order.id);
      return ok({ paid: true, premium: false, message: "Payment verified. Create/login to an account and contact support to attach access." });
    }

    if (order.status !== "paid") {
      await supabase
        .from("orders")
        .update({
          user_id: targetUserId,
          status: "paid",
          razorpay_payment_id: payload.razorpay_payment_id,
          razorpay_signature: payload.razorpay_signature,
        })
        .eq("id", order.id);
    }
    const purchase = await grantAllAccess({ userId: targetUserId, orderId: order.id, actorId: targetUserId, reason: "payment_verified" });
    return ok({ paid: true, premium: true, purchase });
  } catch (error) {
    return handleError(error);
  }
}

import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth";
import { grantAllAccess } from "@/lib/payments/razorpay";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { grantAccessSchema } from "@/lib/validators/payments";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    const payload = grantAccessSchema.parse(await request.json().catch(() => ({})));
    const supabase = createServiceRoleClient();
    const { data: order, error } = await supabase.from("orders").select("*").eq("id", id).single();
    if (error || !order) throw new ApiRouteError(404, "NOT_FOUND", "Order not found.");
    const userId = payload.user_id ?? order.user_id;
    if (!userId) throw new ApiRouteError(400, "BAD_REQUEST", "Order is not attached to a user. Provide user_id.");
    const purchase = await grantAllAccess({ userId, orderId: order.id, actorId: admin.id, reason: "admin_grant_access" });
    await supabase.from("orders").update({ status: "paid", metadata: { ...order.metadata, manual_grant_note: payload.note ?? null } }).eq("id", id);
    return ok({ purchase });
  } catch (error) {
    return handleError(error);
  }
}

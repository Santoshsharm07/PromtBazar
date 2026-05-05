import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { z } from "zod";

const orderPatchSchema = z.object({
  status: z.enum(["created", "paid", "failed", "refunded"]).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const admin = await requireAdmin();
    const { id } = await context.params;
    const payload = orderPatchSchema.parse(await request.json());
    const supabase = createServiceRoleClient();
    const { data: oldValue } = await supabase.from("orders").select("*").eq("id", id).single();
    const { data, error } = await supabase.from("orders").update(payload).eq("id", id).select("*").single();
    if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "Order not found.");
    await supabase.from("audit_logs").insert({
      actor_id: admin.id,
      action: "update_order",
      entity_type: "orders",
      entity_id: id,
      old_value: oldValue,
      new_value: data,
    });
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

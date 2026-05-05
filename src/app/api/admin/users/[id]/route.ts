import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { adminUserUpdateSchema } from "@/lib/validators/content";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireAdmin();
    const { id } = await context.params;
    const payload = adminUserUpdateSchema.parse(await request.json());
    const supabase = createServiceRoleClient();
    const { data: oldValue } = await supabase.from("profiles").select("*").eq("id", id).single();
    const premiumPayload =
      payload.access_status === "premium" && !payload.premium_started_at
        ? { ...payload, premium_started_at: new Date().toISOString() }
        : payload;
    const { data, error } = await supabase.from("profiles").update(premiumPayload).eq("id", id).select("*").single();
    if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "User not found.");
    await supabase.from("audit_logs").insert({
      actor_id: actor.id,
      action: "update_user",
      entity_type: "profiles",
      entity_id: id,
      old_value: oldValue,
      new_value: data,
    });
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

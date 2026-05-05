import { handleError, noContent } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireAuth();
    const { id } = await context.params;
    const supabase = createServiceRoleClient();
    const { error } = await supabase.from("favorites").delete().eq("id", id).eq("user_id", user.id);
    if (error) throw error;
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}

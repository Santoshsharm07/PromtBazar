import { handleError, ok } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const user = await requireAuth();
    const { data, error } = await createServiceRoleClient()
      .from("purchases")
      .select("*, prompt_packs(id,title,slug,thumbnail_url)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return ok({ items: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

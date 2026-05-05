import { handleError, ok } from "@/lib/api-response";
import { hasPremiumAccess } from "@/lib/access";
import { requireAuth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const user = await requireAuth();
    const premium = await hasPremiumAccess(user.id);
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("purchases")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return ok({ premium, purchases: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

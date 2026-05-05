import { handleError, ok } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const user = await requireAuth();
    const supabase = createServiceRoleClient();
    const [purchases, favorites] = await Promise.all([
      supabase
        .from("purchases")
        .select("*, prompt_packs(*)")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .order("created_at", { ascending: false }),
      supabase
        .from("favorites")
        .select("*, prompts(id,title,slug,preview_text,is_free,is_premium), prompt_packs(id,title,slug,thumbnail_url)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);
    if (purchases.error) throw purchases.error;
    if (favorites.error) throw favorites.error;
    return ok({ purchases: purchases.data ?? [], favorites: favorites.data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

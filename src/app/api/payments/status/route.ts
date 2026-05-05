import { handleError, ok } from "@/lib/api-response";
import { hasPremiumAccess } from "@/lib/access";
import { getCurrentUser } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return ok({ authenticated: false, premium: false, latest_order: null });
    const supabase = createServiceRoleClient();
    const [premium, latestOrder] = await Promise.all([
      hasPremiumAccess(user.id),
      supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
    ]);
    if (latestOrder.error) throw latestOrder.error;
    return ok({ authenticated: true, premium, latest_order: latestOrder.data ?? null });
  } catch (error) {
    return handleError(error);
  }
}

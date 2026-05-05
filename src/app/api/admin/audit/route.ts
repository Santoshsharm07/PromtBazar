import { handleError, ok } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    await requireAdmin();
    const limit = Math.min(Number(new URL(request.url).searchParams.get("limit") ?? 20), 100);
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("audit_logs")
      .select("*, profiles(full_name,email)")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return ok({ items: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

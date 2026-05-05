import { handleError, ok } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const pageType = url.searchParams.get("page_type");
    const pageSlug = url.searchParams.get("page_slug");
    const supabase = createServiceRoleClient();
    let query = supabase.from("faqs").select("*").eq("is_active", true).order("sort_order", { ascending: true });
    if (pageType) query = query.eq("page_type", pageType);
    if (pageSlug) query = query.eq("page_slug", pageSlug);
    const { data, error } = await query;
    if (error) throw error;
    return ok({ items: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

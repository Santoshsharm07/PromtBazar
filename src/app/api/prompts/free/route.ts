import { handleError, ok } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const limit = Math.min(Number(url.searchParams.get("limit") ?? 50), 100);
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("prompts")
      .select("*, prompt_packs(title, slug, thumbnail_url)")
      .eq("status", "published")
      .eq("is_free", true)
      .order("sort_order", { ascending: true })
      .limit(limit);
    if (error) throw error;
    return ok({ items: (data ?? []).map((prompt) => ({ ...prompt, locked: false })) });
  } catch (error) {
    return handleError(error);
  }
}

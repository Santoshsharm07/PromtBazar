import { handleError, ok } from "@/lib/api-response";
import { requireEditorOrAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    await requireEditorOrAdmin();
    const url = new URL(request.url);
    const q = url.searchParams.get("q")?.trim();
    const type = url.searchParams.get("type")?.trim();
    const limit = Math.min(Number(url.searchParams.get("limit") ?? 60), 200);
    const offset = Number(url.searchParams.get("offset") ?? 0);
    const supabase = createServiceRoleClient();
    let query = supabase.from("media_assets").select("*", { count: "exact" }).order("created_at", { ascending: false }).range(offset, offset + limit - 1);
    if (q) query = query.or(`file_name.ilike.%${q}%,alt_text.ilike.%${q}%,caption.ilike.%${q}%`);
    if (type) query = query.ilike("file_type", `${type}%`);
    const { data, error, count } = await query;
    if (error) throw error;
    return ok({ items: data ?? [], count });
  } catch (error) {
    return handleError(error);
  }
}

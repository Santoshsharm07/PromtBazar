import { created, handleError, ok } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { favoriteSchema } from "@/lib/validators/content";

export async function GET() {
  try {
    const user = await requireAuth();
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("favorites")
      .select("*, prompts(id,title,slug,preview_text), prompt_packs(id,title,slug,thumbnail_url)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return ok({ items: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await requireAuth();
    const payload = favoriteSchema.parse(await request.json());
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase
      .from("favorites")
      .upsert({ ...payload, user_id: user.id }, { onConflict: payload.prompt_id ? "user_id,prompt_id" : "user_id,pack_id" })
      .select("*")
      .single();
    if (error) throw error;
    return created(data);
  } catch (error) {
    return handleError(error);
  }
}

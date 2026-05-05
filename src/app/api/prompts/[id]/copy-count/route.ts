import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function POST(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const supabase = createServiceRoleClient();
    const { data: prompt, error: readError } = await supabase.from("prompts").select("id,copy_count,pack_id").eq("id", id).single();
    if (readError || !prompt) throw new ApiRouteError(404, "NOT_FOUND", "Prompt not found.");
    const { data, error } = await supabase
      .from("prompts")
      .update({ copy_count: (prompt.copy_count ?? 0) + 1 })
      .eq("id", id)
      .select("id,copy_count")
      .single();
    if (error) throw error;
    if (prompt.pack_id) {
      const { data: pack } = await supabase.from("prompt_packs").select("copy_count").eq("id", prompt.pack_id).single();
      await supabase.from("prompt_packs").update({ copy_count: (pack?.copy_count ?? 0) + 1 }).eq("id", prompt.pack_id);
    }
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { canReadPrompt, maskPrompt } from "@/lib/access";
import { getCurrentUser } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const user = await getCurrentUser();
    const supabase = createServiceRoleClient();
    const { data: pack, error } = await supabase
      .from("prompt_packs")
      .select("*, categories(*), prompt_examples(*)")
      .eq("slug", slug)
      .eq("status", "published")
      .single();
    if (error || !pack) throw new ApiRouteError(404, "NOT_FOUND", "Prompt pack not found.");

    await supabase.from("prompt_packs").update({ view_count: (pack.view_count ?? 0) + 1 }).eq("id", pack.id);

    const { data: prompts, error: promptError } = await supabase
      .from("prompts")
      .select("*")
      .eq("pack_id", pack.id)
      .eq("status", "published")
      .order("sort_order", { ascending: true });
    if (promptError) throw promptError;

    const maskedPrompts = await Promise.all(
      (prompts ?? []).map(async (prompt) => maskPrompt(prompt, await canReadPrompt(user?.id, prompt))),
    );

    return ok({ ...pack, prompts: maskedPrompts });
  } catch (error) {
    return handleError(error);
  }
}

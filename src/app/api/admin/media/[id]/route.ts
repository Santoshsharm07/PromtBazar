import { ApiRouteError, handleError, noContent, ok } from "@/lib/api-response";
import { requireEditorOrAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { mediaAssetUpdateSchema } from "@/lib/validators/content";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireEditorOrAdmin();
    const { id } = await context.params;
    const payload = mediaAssetUpdateSchema.parse(await request.json());
    const supabase = createServiceRoleClient();
    const { data: oldValue } = await supabase.from("media_assets").select("*").eq("id", id).single();
    const { data, error } = await supabase.from("media_assets").update(payload).eq("id", id).select("*").single();
    if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "Media asset not found.");
    await supabase.from("audit_logs").insert({ actor_id: actor.id, action: "update_media", entity_type: "media_assets", entity_id: id, old_value: oldValue, new_value: data });
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const actor = await requireEditorOrAdmin();
    const { id } = await context.params;
    const supabase = createServiceRoleClient();
    const { data: asset, error: readError } = await supabase.from("media_assets").select("*").eq("id", id).single();
    if (readError || !asset) throw new ApiRouteError(404, "NOT_FOUND", "Media asset not found.");
    const usedChecks = await Promise.all([
      supabase.from("categories").select("id", { head: true, count: "exact" }).eq("cover_image_url", asset.url),
      supabase.from("prompt_packs").select("id", { head: true, count: "exact" }).or(`thumbnail_url.eq.${asset.url},cover_image_url.eq.${asset.url}`),
      supabase.from("prompt_examples").select("id", { head: true, count: "exact" }).or(`before_image_url.eq.${asset.url},after_image_url.eq.${asset.url}`),
      supabase.from("blog_posts").select("id", { head: true, count: "exact" }).eq("cover_image_url", asset.url),
    ]);
    const useCount = usedChecks.reduce((sum, check) => sum + (check.count ?? 0), 0);
    if (useCount > 0) throw new ApiRouteError(400, "BAD_REQUEST", "This image is still used by content.");
    await supabase.storage.from("promptbazaar").remove([asset.storage_path]);
    const { error } = await supabase.from("media_assets").delete().eq("id", id);
    if (error) throw error;
    await supabase.from("audit_logs").insert({ actor_id: actor.id, action: "delete_media", entity_type: "media_assets", entity_id: id, old_value: asset });
    return noContent();
  } catch (error) {
    return handleError(error);
  }
}

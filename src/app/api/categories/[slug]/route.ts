import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase.from("categories").select("*").eq("slug", slug).eq("is_active", true).single();
    if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "Category not found.");
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

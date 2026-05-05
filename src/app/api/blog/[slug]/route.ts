import { ApiRouteError, handleError, ok } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await context.params;
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase.from("blog_posts").select("*").eq("slug", slug).eq("status", "published").single();
    if (error || !data) throw new ApiRouteError(404, "NOT_FOUND", "Blog post not found.");
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

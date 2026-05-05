import { handleError, ok } from "@/lib/api-response";
import { publicList } from "@/lib/routes/crud";

export async function GET(request: Request) {
  try {
    const data = await publicList("blog_posts", request, (query) =>
      query
        .select("id,title,slug,excerpt,cover_image_url,author_id,category,tags,published_at,seo_title,seo_description,seo_keywords,canonical_url", { count: "exact" })
        .eq("status", "published")
        .order("published_at", { ascending: false }),
    );
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

import { handleError, ok } from "@/lib/api-response";
import { publicList } from "@/lib/routes/crud";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const data = await publicList("prompt_packs", request, (query) => {
      query = query
        .eq("status", "published")
        .order("is_featured", { ascending: false })
        .order("sort_order", { ascending: true, foreignTable: "categories" })
        .order("published_at", { ascending: false });
      const category = url.searchParams.get("category");
      if (category) query = query.eq("categories.slug", category);
      return query.select("*, categories(*)", { count: "exact" });
    });
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

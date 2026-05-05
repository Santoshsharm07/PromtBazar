import { handleError, ok } from "@/lib/api-response";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  try {
    const q = new URL(request.url).searchParams.get("q")?.trim();
    if (!q) return ok({ categories: [], prompt_packs: [], prompts: [], blog_posts: [] });
    const term = `%${q}%`;
    const supabase = createServiceRoleClient();
    const [categories, packs, prompts, blogs] = await Promise.all([
      supabase.from("categories").select("*").eq("is_active", true).or(`name.ilike.${term},description.ilike.${term}`).limit(10),
      supabase.from("prompt_packs").select("*, categories(*)").eq("status", "published").or(`title.ilike.${term},short_description.ilike.${term}`).limit(20),
      supabase.from("prompts").select("id,pack_id,title,slug,preview_text,use_case,tool,tags,is_free,is_premium").eq("status", "published").eq("is_free", true).or(`title.ilike.${term},preview_text.ilike.${term},use_case.ilike.${term}`).limit(20),
      supabase.from("blog_posts").select("id,title,slug,excerpt,cover_image_url,published_at").eq("status", "published").or(`title.ilike.${term},excerpt.ilike.${term}`).limit(10),
    ]);
    for (const result of [categories, packs, prompts, blogs]) if (result.error) throw result.error;
    return ok({
      categories: categories.data ?? [],
      prompt_packs: packs.data ?? [],
      prompts: (prompts.data ?? []).map((prompt) => ({ ...prompt, locked: false })),
      blog_posts: blogs.data ?? [],
    });
  } catch (error) {
    return handleError(error);
  }
}

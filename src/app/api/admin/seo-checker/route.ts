import { handleError, ok } from "@/lib/api-response";
import { requireEditorOrAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    await requireEditorOrAdmin();
    const supabase = createServiceRoleClient();
    const [packs, categories, blogs, pages, media] = await Promise.all([
      supabase.from("prompt_packs").select("id,title,slug,seo_title,seo_description,status"),
      supabase.from("categories").select("id,name,slug,seo_title,seo_description,is_active"),
      supabase.from("blog_posts").select("id,title,slug,seo_title,seo_description,status"),
      supabase.from("pages").select("id,title,slug,seo_title,seo_description,status"),
      supabase.from("media_assets").select("id,file_name,alt_text,file_type"),
    ]);
    for (const result of [packs, categories, blogs, pages, media]) if (result.error) throw result.error;
    const issues: { type: string; id: string; title: string; issue: string }[] = [];
    for (const pack of packs.data ?? []) {
      if (!pack.seo_title) issues.push({ type: "pack", id: pack.id, title: pack.title, issue: "Missing SEO title" });
      if (!pack.seo_description) issues.push({ type: "pack", id: pack.id, title: pack.title, issue: "Missing SEO description" });
    }
    for (const category of categories.data ?? []) {
      if (!category.seo_title || !category.seo_description) issues.push({ type: "category", id: category.id, title: category.name, issue: "Missing SEO metadata" });
    }
    for (const post of blogs.data ?? []) {
      if (!post.seo_title || !post.seo_description) issues.push({ type: "blog", id: post.id, title: post.title, issue: "Missing SEO metadata" });
    }
    for (const page of pages.data ?? []) {
      if (!page.seo_title || !page.seo_description) issues.push({ type: "page", id: page.id, title: page.title, issue: "Missing SEO metadata" });
    }
    for (const asset of media.data ?? []) {
      if (asset.file_type?.startsWith("image/") && !asset.alt_text) issues.push({ type: "media", id: asset.id, title: asset.file_name, issue: "Missing image alt text" });
    }
    return ok({ items: issues });
  } catch (error) {
    return handleError(error);
  }
}

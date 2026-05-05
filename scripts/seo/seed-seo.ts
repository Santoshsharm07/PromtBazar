import { loadEnvConfig } from "@next/env";
import { createClient } from "@supabase/supabase-js";
import { blogIdeas } from "../../src/lib/seo/constants";
import { blogMarkdown, categoryIntro, seoCategories, starterBlogPosts } from "./seo-content";

loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) throw new Error("Missing Supabase env vars.");

const supabase = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

async function main() {
  for (const category of seoCategories) {
    await supabase
      .from("categories")
      .update({
        description: categoryIntro(category.h1),
        seo_title: category.seo_title,
        seo_description: category.seo_description,
        seo_keywords: category.keywords,
      })
      .eq("slug", category.slug);
  }

  const { data: packs } = await supabase.from("prompt_packs").select("id,title,slug,short_description,tags");
  for (const pack of packs ?? []) {
    await supabase
      .from("prompt_packs")
      .update({
        seo_title: `${pack.title} | AI Prompt Pack for India`,
        seo_description: pack.short_description || `Ready-to-copy AI prompts for ${pack.title}. Try free samples or unlock all premium prompts for ₹199.`,
        seo_keywords: [...new Set([...(pack.tags ?? []), pack.title.toLowerCase(), "AI prompts India"])],
      })
      .eq("id", pack.id);
  }

  for (const [title, slug, excerpt] of starterBlogPosts) {
    await supabase.from("blog_posts").upsert(
      {
        title,
        slug,
        excerpt,
        content: blogMarkdown(title),
        category: "AI Prompts",
        tags: ["AI prompts India", "ChatGPT prompts", "PromptBazaar"],
        status: "published",
        published_at: new Date().toISOString(),
        seo_title: `${title} | PromptBazaar`,
        seo_description: excerpt,
        seo_keywords: [title.toLowerCase(), "AI prompts India", "ChatGPT prompts"],
        canonical_url: `/blog/${slug}`,
      },
      { onConflict: "slug" },
    );
  }

  await supabase.from("site_settings").upsert(
    [
      { key: "blog_ideas", value: blogIdeas },
      {
        key: "homepage_seo",
        value: {
          title: "PromptBazaar - AI Prompts for Business, Creators, Students & Images",
          description:
            "Explore free and premium AI prompt packs for ChatGPT, Gemini, image generation, Instagram, resumes, small business marketing and Hindi/Hinglish use cases. Unlock all prompts for ₹199.",
        },
      },
    ],
    { onConflict: "key" },
  );

  console.log("SEO seed completed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

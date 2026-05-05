import type { MetadataRoute } from "next";
import { getSeoBlogPosts, getSeoCategories, getSeoPacks } from "@/lib/seo/data";
import { absoluteUrl } from "@/lib/seo/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, packs, posts] = await Promise.all([getSeoCategories(), getSeoPacks(), getSeoBlogPosts()]);
  const now = new Date();
  const staticPages = ["", "/prompts", "/free-ai-prompts", "/pricing", "/about", "/blog", "/terms", "/privacy", "/refund"].map((path) => ({
    url: absoluteUrl(path || "/"),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...staticPages,
    ...categories.map((category) => ({
      url: absoluteUrl(`/category/${category.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...packs.map((pack) => ({
      url: absoluteUrl(`/prompt/${pack.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated_at ? new Date(post.updated_at) : now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];
}

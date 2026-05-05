import "server-only";
import { categories as mockCategories, products as mockProducts } from "@/lib/mock-data";
import { createServiceRoleClient } from "@/lib/supabase/server";

export type SeoCategory = {
  id: string;
  name: string;
  slug: string;
  description: string;
  cover_image_url?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string[];
};

export type SeoPack = {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  long_description: string;
  thumbnail_url?: string | null;
  cover_image_url?: string | null;
  price_inr?: number;
  access_type?: string;
  language?: string;
  tools?: string[];
  tags?: string[];
  rating?: number;
  rating_count?: number;
  status?: string;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string[];
  canonical_url?: string | null;
  categories?: SeoCategory | null;
};

export type SeoBlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url?: string | null;
  category?: string | null;
  tags?: string[];
  published_at?: string | null;
  updated_at?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string[];
  canonical_url?: string | null;
};

function canUseDatabase() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function getSeoCategories(): Promise<SeoCategory[]> {
  if (canUseDatabase()) {
    try {
      const { data, error } = await createServiceRoleClient().from("categories").select("*").eq("is_active", true).order("sort_order");
      if (!error && data?.length) return data as SeoCategory[];
    } catch {}
  }
  return mockCategories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    seo_title: `${category.name} AI Prompts for India | PromptBazaar`,
    seo_description: category.description,
    seo_keywords: [category.name, "AI prompts India"],
  }));
}

export async function getSeoCategory(slug: string) {
  return (await getSeoCategories()).find((category) => category.slug === slug) ?? null;
}

export async function getSeoPacks(): Promise<SeoPack[]> {
  if (canUseDatabase()) {
    try {
      const { data, error } = await createServiceRoleClient()
        .from("prompt_packs")
        .select("*, categories(*)")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      if (!error && data?.length) return data as SeoPack[];
    } catch {}
  }
  return mockProducts.map((pack) => ({
    id: pack.id,
    title: pack.title,
    slug: pack.slug,
    short_description: pack.shortDescription,
    long_description: pack.longDescription,
    thumbnail_url: pack.thumbnail,
    price_inr: pack.price,
    access_type: pack.isPremium ? "premium" : "free",
    language: pack.language,
    tools: pack.tools,
    tags: pack.tags,
    rating: pack.rating,
    rating_count: 25,
    seo_title: pack.seoTitle,
    seo_description: pack.seoDescription,
    seo_keywords: pack.keywords,
    categories: mockCategories.find((category) => category.slug === pack.category) as SeoCategory | undefined,
  }));
}

export async function getSeoPack(slug: string) {
  return (await getSeoPacks()).find((pack) => pack.slug === slug) ?? null;
}

export async function getSeoBlogPosts(): Promise<SeoBlogPost[]> {
  if (canUseDatabase()) {
    try {
      const { data, error } = await createServiceRoleClient()
        .from("blog_posts")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      if (!error && data?.length) return data as SeoBlogPost[];
    } catch {}
  }
  return [];
}

export async function getSeoBlogPost(slug: string) {
  return (await getSeoBlogPosts()).find((post) => post.slug === slug) ?? null;
}

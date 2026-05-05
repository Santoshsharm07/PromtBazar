import { z } from "zod";

const slug = z.string().min(2).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const textArray = z.array(z.string().trim().min(1)).default([]);
const nullableUrl = z.string().url().nullable().optional().or(z.literal("").transform(() => null));
const status = z.enum(["draft", "published", "archived"]);
const simpleStatus = z.enum(["draft", "published"]);
const language = z.enum(["english", "hindi", "hinglish", "mixed"]);

export const idParamSchema = z.object({ id: z.string().uuid() });
export const slugParamSchema = z.object({ slug });

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug,
  description: z.string().trim().max(2000).nullable().optional(),
  short_description: z.string().trim().max(300).nullable().optional(),
  icon: z.string().trim().max(100).nullable().optional(),
  cover_image_url: nullableUrl,
  color_gradient: z.string().trim().max(200).nullable().optional(),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(300).nullable().optional(),
  seo_keywords: textArray,
  sort_order: z.coerce.number().int().default(0),
  is_featured: z.boolean().default(false),
  is_active: z.boolean().default(true),
});

export const promptPackSchema = z.object({
  category_id: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(2).max(180),
  slug,
  short_description: z.string().trim().max(500).nullable().optional(),
  long_description: z.string().trim().max(12000).nullable().optional(),
  thumbnail_url: nullableUrl,
  cover_image_url: nullableUrl,
  price_inr: z.coerce.number().int().min(0).default(199),
  access_type: z.enum(["free", "premium", "mixed"]).default("premium"),
  language: language.default("english"),
  tools: textArray,
  tags: textArray,
  prompt_count: z.coerce.number().int().min(0).default(0),
  free_prompt_count: z.coerce.number().int().min(0).default(0),
  rating: z.coerce.number().min(0).max(5).default(0),
  rating_count: z.coerce.number().int().min(0).default(0),
  view_count: z.coerce.number().int().min(0).default(0),
  copy_count: z.coerce.number().int().min(0).default(0),
  is_featured: z.boolean().default(false),
  is_bestseller: z.boolean().default(false),
  status: status.default("draft"),
  published_at: z.string().datetime().nullable().optional(),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(300).nullable().optional(),
  seo_keywords: textArray,
  canonical_url: nullableUrl,
});

export const promptSchema = z.object({
  pack_id: z.string().uuid(),
  category_id: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(2).max(180),
  slug,
  prompt_text: z.string().trim().min(10).max(30000),
  preview_text: z.string().trim().max(2000).nullable().optional(),
  output_example: z.string().trim().max(12000).nullable().optional(),
  use_case: z.string().trim().max(2000).nullable().optional(),
  is_free: z.boolean().default(false),
  is_premium: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  language: language.default("english"),
  tool: z.string().trim().max(80).nullable().optional(),
  tags: textArray,
  status: status.default("draft"),
});

export const exampleSchema = z.object({
  pack_id: z.string().uuid().nullable().optional(),
  prompt_id: z.string().uuid().nullable().optional(),
  title: z.string().trim().min(2).max(180),
  before_text: z.string().trim().max(6000).nullable().optional(),
  after_text: z.string().trim().max(6000).nullable().optional(),
  before_image_url: nullableUrl,
  after_image_url: nullableUrl,
  caption: z.string().trim().max(1000).nullable().optional(),
  tool: z.string().trim().max(80).nullable().optional(),
  sort_order: z.coerce.number().int().default(0),
  is_featured: z.boolean().default(false),
}).refine((value) => value.pack_id || value.prompt_id, "Provide pack_id or prompt_id.");

export const blogSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug,
  excerpt: z.string().trim().max(500).nullable().optional(),
  content: z.string().trim().min(10),
  cover_image_url: nullableUrl,
  category: z.string().trim().max(100).nullable().optional(),
  tags: textArray,
  status: status.default("draft"),
  published_at: z.string().datetime().nullable().optional(),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(300).nullable().optional(),
  seo_keywords: textArray,
  canonical_url: nullableUrl,
});

export const pageSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug,
  content: z.string().trim().min(10),
  page_type: z.string().trim().max(80).nullable().optional(),
  status: simpleStatus.default("draft"),
  seo_title: z.string().trim().max(160).nullable().optional(),
  seo_description: z.string().trim().max(300).nullable().optional(),
  seo_keywords: textArray,
});

export const faqSchema = z.object({
  page_type: z.string().trim().min(2).max(80),
  page_slug: z.string().trim().max(120).nullable().optional(),
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(5).max(3000),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().max(120).nullable().optional(),
  avatar_url: nullableUrl,
  quote: z.string().trim().min(10).max(2000),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  is_featured: z.boolean().default(false),
  status: simpleStatus.default("draft"),
});

export const couponSchema = z.object({
  code: z.string().trim().min(3).max(40).transform((value) => value.toUpperCase()),
  description: z.string().trim().max(500).nullable().optional(),
  discount_type: z.enum(["flat", "percentage"]),
  discount_value: z.coerce.number().int().min(1),
  max_uses: z.coerce.number().int().min(1).nullable().optional(),
  starts_at: z.string().datetime().nullable().optional(),
  expires_at: z.string().datetime().nullable().optional(),
  is_active: z.boolean().default(true),
});

export const leadSchema = z.object({
  name: z.string().trim().max(120).nullable().optional(),
  email: z.string().email().nullable().optional(),
  phone: z.string().trim().regex(/^[0-9+\-\s]{8,20}$/).nullable().optional(),
  source: z.string().trim().max(120).nullable().optional(),
  interested_category: z.string().trim().max(120).nullable().optional(),
}).refine((value) => value.email || value.phone, "Email or phone is required.");

export const favoriteSchema = z.object({
  prompt_id: z.string().uuid().nullable().optional(),
  pack_id: z.string().uuid().nullable().optional(),
}).refine((value) => value.prompt_id || value.pack_id, "Provide prompt_id or pack_id.");

export const siteSettingSchema = z.object({
  key: z.string().trim().min(2).max(100),
  value: z.unknown(),
});

export const mediaAssetUpdateSchema = z.object({
  alt_text: z.string().trim().max(300).nullable().optional(),
  caption: z.string().trim().max(500).nullable().optional(),
});

export const adminUserUpdateSchema = z.object({
  role: z.enum(["user", "admin", "editor"]).optional(),
  access_status: z.enum(["free", "premium", "blocked"]).optional(),
  premium_started_at: z.string().datetime().nullable().optional(),
});

export const promptCsvRowSchema = z.object({
  pack_slug: z.string().trim().min(1),
  title: z.string().trim().min(2),
  prompt_text: z.string().trim().min(10),
  preview_text: z.string().trim().optional().default(""),
  output_example: z.string().trim().optional().default(""),
  use_case: z.string().trim().optional().default(""),
  is_free: z.union([z.boolean(), z.string()]).transform((value) =>
    typeof value === "boolean" ? value : ["true", "1", "yes", "free"].includes(value.toLowerCase()),
  ),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  language: language.default("english"),
  tool: z.string().trim().optional().default("ChatGPT"),
  tags: z.string().trim().optional().default("").transform((value) =>
    value.split(/[|,]/).map((tag) => tag.trim()).filter(Boolean),
  ),
  status: status.default("draft"),
  sort_order: z.coerce.number().int().default(0),
});

export const patchOf = <T extends z.ZodRawShape>(schema: z.ZodObject<T>) => schema.partial();

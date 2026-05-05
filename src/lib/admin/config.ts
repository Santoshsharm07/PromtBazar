import { z } from "zod";
import {
  blogSchema,
  categorySchema,
  couponSchema,
  exampleSchema,
  faqSchema,
  pageSchema,
  promptPackSchema,
  promptSchema,
  testimonialSchema,
} from "@/lib/validators/content";
import type { FieldConfig } from "@/components/admin/admin-fields";

const statusOptions = ["draft", "published", "archived"].map((value) => ({ label: value, value }));
const simpleStatusOptions = ["draft", "published"].map((value) => ({ label: value, value }));
const languageOptions = ["english", "hindi", "hinglish", "mixed"].map((value) => ({ label: value, value }));
const accessOptions = ["free", "premium", "mixed"].map((value) => ({ label: value, value }));
const difficultyOptions = ["beginner", "intermediate", "advanced"].map((value) => ({ label: value, value }));

export type AdminConfig = {
  title: string;
  endpoint: string;
  listPath: string;
  newPath?: string;
  schema: z.ZodTypeAny;
  fields: FieldConfig[];
  columns: { key: string; label: string }[];
};

export const categoryConfig: AdminConfig = {
  title: "Categories",
  endpoint: "/api/admin/categories",
  listPath: "/admin/categories",
  newPath: "/admin/categories/new",
  schema: categorySchema,
  fields: [
    { name: "name", label: "Name" },
    { name: "slug", label: "Slug" },
    { name: "short_description", label: "Short description" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "icon", label: "Icon" },
    { name: "cover_image_url", label: "Cover image URL", type: "url" },
    { name: "color_gradient", label: "Color gradient" },
    { name: "seo_title", label: "SEO title" },
    { name: "seo_description", label: "SEO description", type: "textarea" },
    { name: "seo_keywords", label: "SEO keywords", type: "multiselect" },
    { name: "sort_order", label: "Sort order", type: "number" },
    { name: "is_featured", label: "Featured", type: "checkbox" },
    { name: "is_active", label: "Active / published", type: "checkbox" },
  ],
  columns: [
    { key: "name", label: "Name" },
    { key: "slug", label: "Slug" },
    { key: "is_active", label: "Active" },
    { key: "is_featured", label: "Featured" },
  ],
};

export function promptPackConfig(categoryOptions: { label: string; value: string }[]): AdminConfig {
  return {
    title: "Prompt Packs",
    endpoint: "/api/admin/prompt-packs",
    listPath: "/admin/prompt-packs",
    newPath: "/admin/prompt-packs/new",
    schema: promptPackSchema,
    fields: [
      { name: "title", label: "Title" },
      { name: "slug", label: "Slug" },
      { name: "category_id", label: "Category", type: "select", options: categoryOptions },
      { name: "short_description", label: "Short description", type: "textarea" },
      { name: "long_description", label: "Long description", type: "markdown" },
      { name: "thumbnail_url", label: "Thumbnail URL" },
      { name: "cover_image_url", label: "Cover image URL" },
      { name: "price_inr", label: "Price INR", type: "number" },
      { name: "access_type", label: "Access type", type: "select", options: accessOptions },
      { name: "language", label: "Language", type: "select", options: languageOptions },
      { name: "tools", label: "Tools", type: "multiselect", placeholder: "ChatGPT, Gemini, Midjourney" },
      { name: "tags", label: "Tags", type: "multiselect" },
      { name: "prompt_count", label: "Prompt count", type: "number" },
      { name: "free_prompt_count", label: "Free prompt count", type: "number" },
      { name: "rating", label: "Rating", type: "number" },
      { name: "is_featured", label: "Featured", type: "checkbox" },
      { name: "is_bestseller", label: "Bestseller", type: "checkbox" },
      { name: "status", label: "Status", type: "select", options: statusOptions },
      { name: "seo_title", label: "SEO title" },
      { name: "seo_description", label: "SEO description", type: "textarea" },
      { name: "seo_keywords", label: "SEO keywords", type: "multiselect" },
      { name: "canonical_url", label: "Canonical URL" },
    ],
    columns: [
      { key: "title", label: "Title" },
      { key: "status", label: "Status" },
      { key: "access_type", label: "Access" },
      { key: "is_featured", label: "Featured" },
      { key: "view_count", label: "Views" },
    ],
  };
}

export function promptConfig(packOptions: { label: string; value: string }[], categoryOptions: { label: string; value: string }[] = []): AdminConfig {
  return {
    title: "Prompts",
    endpoint: "/api/admin/prompts",
    listPath: "/admin/prompts",
    newPath: "/admin/prompts/new",
    schema: promptSchema,
    fields: [
      { name: "pack_id", label: "Prompt pack", type: "select", options: packOptions },
      { name: "category_id", label: "Category", type: "select", options: categoryOptions },
      { name: "title", label: "Title" },
      { name: "slug", label: "Slug" },
      { name: "prompt_text", label: "Prompt text", type: "markdown" },
      { name: "preview_text", label: "Preview text", type: "textarea" },
      { name: "output_example", label: "Output example", type: "textarea" },
      { name: "use_case", label: "Use case", type: "textarea" },
      { name: "is_free", label: "Free sample", type: "checkbox" },
      { name: "is_premium", label: "Premium", type: "checkbox" },
      { name: "difficulty", label: "Difficulty", type: "select", options: difficultyOptions },
      { name: "language", label: "Language", type: "select", options: languageOptions },
      { name: "tool", label: "Tool" },
      { name: "tags", label: "Tags", type: "multiselect" },
      { name: "sort_order", label: "Sort order", type: "number" },
      { name: "status", label: "Status", type: "select", options: statusOptions },
    ],
    columns: [
      { key: "title", label: "Title" },
      { key: "status", label: "Status" },
      { key: "is_free", label: "Free" },
      { key: "tool", label: "Tool" },
      { key: "copy_count", label: "Copies" },
    ],
  };
}

export function exampleConfig(packOptions: { label: string; value: string }[], promptOptions: { label: string; value: string }[]): AdminConfig {
  return {
    title: "Before / After Examples",
  endpoint: "/api/admin/examples",
  listPath: "/admin/examples",
  newPath: "/admin/examples/new",
    schema: exampleSchema,
    fields: [
      { name: "pack_id", label: "Related pack", type: "select", options: packOptions },
      { name: "prompt_id", label: "Related prompt optional", type: "select", options: promptOptions },
      { name: "title", label: "Title" },
      { name: "before_text", label: "Before text", type: "textarea" },
      { name: "after_text", label: "After text", type: "textarea" },
      { name: "before_image_url", label: "Before image URL" },
      { name: "after_image_url", label: "After image URL" },
      { name: "caption", label: "Caption / alt guidance", type: "textarea" },
      { name: "tool", label: "AI tool" },
      { name: "is_featured", label: "Featured", type: "checkbox" },
      { name: "sort_order", label: "Sort order", type: "number" },
    ],
    columns: [
      { key: "title", label: "Title" },
      { key: "tool", label: "Tool" },
      { key: "is_featured", label: "Featured" },
      { key: "sort_order", label: "Sort" },
    ],
  };
}

export const blogConfig: AdminConfig = {
  title: "Blog Posts",
  endpoint: "/api/admin/blog",
  listPath: "/admin/blog",
  newPath: "/admin/blog/new",
  schema: blogSchema,
  fields: [
    { name: "title", label: "Title" },
    { name: "slug", label: "Slug" },
    { name: "excerpt", label: "Excerpt", type: "textarea" },
    { name: "cover_image_url", label: "Cover image URL" },
    { name: "content", label: "Markdown content", type: "markdown" },
    { name: "category", label: "Category" },
    { name: "tags", label: "Tags", type: "multiselect" },
    { name: "status", label: "Status", type: "select", options: statusOptions },
    { name: "published_at", label: "Published date", type: "datetime" },
    { name: "seo_title", label: "SEO title" },
    { name: "seo_description", label: "SEO description", type: "textarea" },
    { name: "seo_keywords", label: "SEO keywords", type: "multiselect" },
    { name: "canonical_url", label: "Canonical URL" },
  ],
  columns: [
    { key: "title", label: "Title" },
    { key: "status", label: "Status" },
    { key: "category", label: "Category" },
    { key: "published_at", label: "Published" },
  ],
};

export const pageConfig: AdminConfig = {
  title: "Static Pages",
  endpoint: "/api/admin/pages",
  listPath: "/admin/pages",
  newPath: "/admin/pages/new",
  schema: pageSchema,
  fields: [
    { name: "title", label: "Title" },
    { name: "slug", label: "Slug" },
    { name: "page_type", label: "Page type" },
    { name: "content", label: "Markdown content", type: "markdown" },
    { name: "status", label: "Status", type: "select", options: simpleStatusOptions },
    { name: "seo_title", label: "SEO title" },
    { name: "seo_description", label: "SEO description", type: "textarea" },
    { name: "seo_keywords", label: "SEO keywords", type: "multiselect" },
  ],
  columns: [
    { key: "title", label: "Title" },
    { key: "slug", label: "Slug" },
    { key: "status", label: "Status" },
  ],
};

export const faqConfig: AdminConfig = {
  title: "FAQs",
  endpoint: "/api/admin/faqs",
  listPath: "/admin/faqs",
  newPath: "/admin/faqs/new",
  schema: faqSchema,
  fields: [
    { name: "page_type", label: "Page type" },
    { name: "page_slug", label: "Page/category/product slug" },
    { name: "question", label: "Question" },
    { name: "answer", label: "Answer", type: "textarea" },
    { name: "sort_order", label: "Sort order", type: "number" },
    { name: "is_active", label: "Active", type: "checkbox" },
  ],
  columns: [
    { key: "page_type", label: "Type" },
    { key: "page_slug", label: "Slug" },
    { key: "question", label: "Question" },
    { key: "is_active", label: "Active" },
  ],
};

export const testimonialConfig: AdminConfig = {
  title: "Testimonials",
  endpoint: "/api/admin/testimonials",
  listPath: "/admin/testimonials",
  newPath: "/admin/testimonials/new",
  schema: testimonialSchema,
  fields: [
    { name: "name", label: "Name" },
    { name: "role", label: "Role" },
    { name: "avatar_url", label: "Avatar URL" },
    { name: "quote", label: "Quote", type: "textarea" },
    { name: "rating", label: "Rating", type: "number" },
    { name: "is_featured", label: "Featured", type: "checkbox" },
    { name: "status", label: "Status", type: "select", options: simpleStatusOptions },
  ],
  columns: [
    { key: "name", label: "Name" },
    { key: "role", label: "Role" },
    { key: "rating", label: "Rating" },
    { key: "status", label: "Status" },
  ],
};

export const couponConfig: AdminConfig = {
  title: "Coupons",
  endpoint: "/api/admin/coupons",
  listPath: "/admin/coupons",
  newPath: "/admin/coupons/new",
  schema: couponSchema,
  fields: [
    { name: "code", label: "Code" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "discount_type", label: "Discount type", type: "select", options: ["flat", "percentage"].map((value) => ({ label: value, value })) },
    { name: "discount_value", label: "Discount value", type: "number" },
    { name: "max_uses", label: "Max uses", type: "number" },
    { name: "starts_at", label: "Starts at", type: "datetime" },
    { name: "expires_at", label: "Expires at", type: "datetime" },
    { name: "is_active", label: "Active", type: "checkbox" },
  ],
  columns: [
    { key: "code", label: "Code" },
    { key: "discount_type", label: "Type" },
    { key: "discount_value", label: "Value" },
    { key: "used_count", label: "Used" },
    { key: "is_active", label: "Active" },
  ],
};

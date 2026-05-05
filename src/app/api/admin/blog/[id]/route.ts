import { itemHandlers } from "@/lib/routes/crud";
import { blogSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "blog_posts", schema: blogSchema, sanitizeFields: ["content"] });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

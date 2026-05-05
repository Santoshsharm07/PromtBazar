import { collectionHandlers } from "@/lib/routes/crud";
import { blogSchema } from "@/lib/validators/content";

const handlers = collectionHandlers({
  table: "blog_posts",
  schema: blogSchema,
  orderBy: "created_at",
  sanitizeFields: ["content"],
  extraInsert: async (actor) => ({ author_id: actor.id ?? null }),
});

export const GET = handlers.GET;
export const POST = handlers.POST;

import { collectionHandlers } from "@/lib/routes/crud";
import { promptPackSchema } from "@/lib/validators/content";

const handlers = collectionHandlers({
  table: "prompt_packs",
  schema: promptPackSchema,
  select: "*, categories(*)",
  orderBy: "created_at",
  sanitizeFields: ["long_description"],
  extraInsert: async (actor) => ({ created_by: actor.id ?? null }),
});

export const GET = handlers.GET;
export const POST = handlers.POST;

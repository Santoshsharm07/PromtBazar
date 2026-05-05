import { collectionHandlers } from "@/lib/routes/crud";
import { promptSchema } from "@/lib/validators/content";
const handlers = collectionHandlers({ table: "prompts", schema: promptSchema, select: "*, prompt_packs(title,slug)", orderBy: "sort_order" });
export const GET = handlers.GET;
export const POST = handlers.POST;

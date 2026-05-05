import { itemHandlers } from "@/lib/routes/crud";
import { promptSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "prompts", schema: promptSchema, select: "*, prompt_packs(title,slug)" });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

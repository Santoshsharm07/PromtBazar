import { itemHandlers } from "@/lib/routes/crud";
import { promptPackSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "prompt_packs", schema: promptPackSchema, select: "*, categories(*)", sanitizeFields: ["long_description"] });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

import { itemHandlers } from "@/lib/routes/crud";
import { pageSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "pages", schema: pageSchema, sanitizeFields: ["content"] });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

import { itemHandlers } from "@/lib/routes/crud";
import { categorySchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "categories", schema: categorySchema });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

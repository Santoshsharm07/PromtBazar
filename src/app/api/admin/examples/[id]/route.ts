import { itemHandlers } from "@/lib/routes/crud";
import { exampleSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "prompt_examples", schema: exampleSchema });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

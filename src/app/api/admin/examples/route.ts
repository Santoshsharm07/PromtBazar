import { collectionHandlers } from "@/lib/routes/crud";
import { exampleSchema } from "@/lib/validators/content";
const handlers = collectionHandlers({ table: "prompt_examples", schema: exampleSchema, orderBy: "sort_order" });
export const GET = handlers.GET;
export const POST = handlers.POST;

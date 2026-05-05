import { collectionHandlers } from "@/lib/routes/crud";
import { pageSchema } from "@/lib/validators/content";
const handlers = collectionHandlers({ table: "pages", schema: pageSchema, orderBy: "created_at", sanitizeFields: ["content"] });
export const GET = handlers.GET;
export const POST = handlers.POST;

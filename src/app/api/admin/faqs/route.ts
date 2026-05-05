import { collectionHandlers } from "@/lib/routes/crud";
import { faqSchema } from "@/lib/validators/content";
const handlers = collectionHandlers({ table: "faqs", schema: faqSchema, orderBy: "sort_order" });
export const GET = handlers.GET;
export const POST = handlers.POST;

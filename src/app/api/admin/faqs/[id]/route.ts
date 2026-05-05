import { itemHandlers } from "@/lib/routes/crud";
import { faqSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "faqs", schema: faqSchema });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

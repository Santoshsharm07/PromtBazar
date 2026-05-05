import { collectionHandlers } from "@/lib/routes/crud";
import { testimonialSchema } from "@/lib/validators/content";
const handlers = collectionHandlers({ table: "testimonials", schema: testimonialSchema, orderBy: "created_at" });
export const GET = handlers.GET;
export const POST = handlers.POST;

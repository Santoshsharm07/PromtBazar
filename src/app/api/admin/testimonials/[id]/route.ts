import { itemHandlers } from "@/lib/routes/crud";
import { testimonialSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "testimonials", schema: testimonialSchema });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

import { itemHandlers } from "@/lib/routes/crud";
import { couponSchema } from "@/lib/validators/content";
const handlers = itemHandlers({ table: "coupons", schema: couponSchema, writeRole: "admin" });
export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;

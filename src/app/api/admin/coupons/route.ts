import { collectionHandlers } from "@/lib/routes/crud";
import { couponSchema } from "@/lib/validators/content";
const handlers = collectionHandlers({ table: "coupons", schema: couponSchema, writeRole: "admin", orderBy: "created_at" });
export const GET = handlers.GET;
export const POST = handlers.POST;

import { handleError, ok } from "@/lib/api-response";
import { publicList } from "@/lib/routes/crud";

export async function GET(request: Request) {
  try {
    const data = await publicList("categories", request, (query) =>
      query.eq("is_active", true).order("sort_order", { ascending: true }).order("name", { ascending: true }),
    );
    return ok(data);
  } catch (error) {
    return handleError(error);
  }
}

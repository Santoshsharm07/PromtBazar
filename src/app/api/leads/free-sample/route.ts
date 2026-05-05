import { created, handleError } from "@/lib/api-response";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { leadSchema } from "@/lib/validators/content";

export async function POST(request: Request) {
  try {
    rateLimit(`free-lead:${getClientIp(request)}`, 5, 60_000);
    const payload = leadSchema.parse(await request.json());
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase.from("free_leads").insert(payload).select("*").single();
    if (error) throw error;
    return created(data);
  } catch (error) {
    return handleError(error);
  }
}

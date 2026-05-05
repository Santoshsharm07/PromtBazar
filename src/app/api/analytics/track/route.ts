import crypto from "crypto";
import { z } from "zod";
import { created, handleError } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth";
import { getClientIp } from "@/lib/rate-limit";
import { createServiceRoleClient } from "@/lib/supabase/server";

const analyticsSchema = z.object({
  event_type: z.string().trim().min(2).max(80),
  entity_type: z.string().trim().max(80).nullable().optional(),
  entity_id: z.string().uuid().nullable().optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    const payload = analyticsSchema.parse(await request.json());
    const ipHash = crypto.createHash("sha256").update(getClientIp(request)).digest("hex");
    const { data, error } = await createServiceRoleClient()
      .from("analytics_events")
      .insert({
        ...payload,
        user_id: user?.id ?? null,
        ip_hash: ipHash,
        user_agent: request.headers.get("user-agent"),
      })
      .select("id")
      .single();
    if (error) throw error;
    return created(data);
  } catch (error) {
    return handleError(error);
  }
}

import { z } from "zod";
import { handleError, ok } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { siteSettingSchema } from "@/lib/validators/content";

const patchSchema = z.object({
  settings: z.array(siteSettingSchema).min(1),
});

export async function GET() {
  try {
    await requireAdmin();
    const supabase = createServiceRoleClient();
    const { data, error } = await supabase.from("site_settings").select("*").order("key", { ascending: true });
    if (error) throw error;
    return ok({ items: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const actor = await requireAdmin();
    const { settings } = patchSchema.parse(await request.json());
    const supabase = createServiceRoleClient();
    const rows = settings.map((setting) => ({ ...setting, updated_by: actor.id, updated_at: new Date().toISOString() }));
    const { data, error } = await supabase.from("site_settings").upsert(rows, { onConflict: "key" }).select("*");
    if (error) throw error;
    await supabase.from("audit_logs").insert({
      actor_id: actor.id,
      action: "upsert",
      entity_type: "site_settings",
      new_value: rows,
    });
    return ok({ items: data ?? [] });
  } catch (error) {
    return handleError(error);
  }
}

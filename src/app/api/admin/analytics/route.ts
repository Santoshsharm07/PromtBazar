import { handleError, ok } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    await requireAdmin();
    const supabase = createServiceRoleClient();
    const [orders, paidOrders, users, leads, packs, prompts] = await Promise.all([
      supabase.from("orders").select("amount_inr,status", { count: "exact" }),
      supabase.from("orders").select("amount_inr").eq("status", "paid"),
      supabase.from("profiles").select("id", { count: "exact", head: true }),
      supabase.from("free_leads").select("id", { count: "exact", head: true }),
      supabase.from("prompt_packs").select("id", { count: "exact", head: true }),
      supabase.from("prompts").select("id", { count: "exact", head: true }),
    ]);
    for (const result of [orders, paidOrders, users, leads, packs, prompts]) if (result.error) throw result.error;
    const revenueInr = (paidOrders.data ?? []).reduce((sum, order) => sum + Number(order.amount_inr ?? 0), 0);
    return ok({
      revenue_inr: revenueInr,
      orders_count: orders.count ?? 0,
      paid_orders_count: paidOrders.data?.length ?? 0,
      users_count: users.count ?? 0,
      leads_count: leads.count ?? 0,
      prompt_packs_count: packs.count ?? 0,
      prompts_count: prompts.count ?? 0,
    });
  } catch (error) {
    return handleError(error);
  }
}

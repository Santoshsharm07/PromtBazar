import { createServiceRoleClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";

export default async function PurchasesPage() {
  const user = await getCurrentUser();
  const { data } = user
    ? await createServiceRoleClient().from("purchases").select("*, orders(amount_inr,status,razorpay_payment_id)").eq("user_id", user.id).order("created_at", { ascending: false })
    : { data: [] };
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="font-heading text-3xl font-bold text-slate-900">Purchases</h1>
      <div className="rounded-2xl border border-slate-200 bg-white">
        {(data ?? []).length === 0 ? (
          <div className="p-8 text-center text-slate-500">No purchases yet.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500"><tr><th className="p-3">Access</th><th className="p-3">Active</th><th className="p-3">Started</th><th className="p-3">Order</th></tr></thead>
            <tbody>{data?.map((purchase) => <tr key={purchase.id} className="border-t"><td className="p-3">{purchase.access_type}</td><td className="p-3">{purchase.is_active ? "Yes" : "No"}</td><td className="p-3">{new Date(purchase.starts_at).toLocaleDateString()}</td><td className="p-3">{purchase.orders?.status}</td></tr>)}</tbody>
          </table>
        )}
      </div>
    </div>
  );
}

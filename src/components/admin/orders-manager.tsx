"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/components/admin/admin-api";
import { useToast } from "@/components/admin/toast";

export function OrdersManager() {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const toast = useToast();
  useEffect(() => { adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/orders").then((data) => setItems(data.items)); }, []);
  return (
    <div className="space-y-5">
      <h1 className="font-heading text-2xl font-bold">Orders and payments</h1>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>{["Order", "User", "Email", "Phone", "Amount", "Status", "Razorpay", "Created", "Actions"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {items.map((order) => (
              <tr key={String(order.id)} className="border-t border-slate-100">
                <td className="p-3 font-mono text-xs">{String(order.id).slice(0, 8)}</td>
                <td className="p-3">{String((order.profiles as { full_name?: string } | null)?.full_name ?? order.user_id ?? "Guest")}</td>
                <td className="p-3">{String(order.email ?? "")}</td>
                <td className="p-3">{String(order.phone ?? "")}</td>
                <td className="p-3">₹{String(order.amount_inr ?? 0)}</td>
                <td className="p-3 capitalize">{String(order.status ?? "")}</td>
                <td className="p-3 text-xs">{String(order.razorpay_order_id ?? "")}<br />{String(order.razorpay_payment_id ?? "")}</td>
                <td className="p-3">{new Date(String(order.created_at)).toLocaleDateString()}</td>
                <td className="p-3">
                  <div className="flex gap-1">
                    <Button size="xs" variant="outline" onClick={() => toast({ title: "Manual grant is handled from Users page.", tone: "info" })}>Grant</Button>
                    <Button size="xs" variant="outline" onClick={() => toast({ title: "Refund note placeholder saved for payment phase.", tone: "info" })}>Refund note</Button>
                    <Button size="xs" variant="outline" onClick={() => toast({ title: "Resend email placeholder.", tone: "info" })}>Resend</Button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan={9} className="p-10 text-center text-slate-500">No orders yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

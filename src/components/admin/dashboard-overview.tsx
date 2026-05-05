"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, CreditCard, Image, PackagePlus, Percent, Plus, Tags, Users, type LucideIcon } from "lucide-react";
import { adminFetch } from "@/components/admin/admin-api";

type Analytics = {
  revenue_inr: number;
  orders_count: number;
  paid_orders_count: number;
  users_count: number;
  leads_count: number;
  prompt_packs_count: number;
  prompts_count: number;
};

export function DashboardOverview() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [orders, setOrders] = useState<Record<string, unknown>[]>([]);
  const [audit, setAudit] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    adminFetch<Analytics>("/api/admin/analytics").then(setAnalytics).catch(() => null);
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/orders?limit=6").then((data) => setOrders(data.items)).catch(() => null);
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/audit?limit=8").then((data) => setAudit(data.items)).catch(() => null);
  }, []);

  const cards: [string, string | number, LucideIcon][] = [
    ["Total users", analytics?.users_count ?? 0, Users],
    ["Revenue", `₹${analytics?.revenue_inr ?? 0}`, CreditCard],
    ["Orders", analytics?.orders_count ?? 0, CreditCard],
    ["Published packs", analytics?.prompt_packs_count ?? 0, PackagePlus],
    ["Prompts", analytics?.prompts_count ?? 0, BookOpen],
    ["Free leads", analytics?.leads_count ?? 0, Tags],
  ];
  const quick: [string, string, LucideIcon][] = [
    ["/admin/prompt-packs/new", "Add Prompt Pack", PackagePlus],
    ["/admin/categories/new", "Add Category", Plus],
    ["/admin/media", "Upload Media", Image],
    ["/admin/blog/new", "Write Blog", BookOpen],
    ["/admin/coupons/new", "Create Coupon", Percent],
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Dashboard overview</h1>
        <p className="text-sm text-slate-500">Live operational view of PromptBazaar.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
        {cards.map(([label, value, Icon]) => (
          <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-4">
            <Icon className="mb-3 size-5 text-primary" />
            <div className="text-2xl font-bold">{String(value)}</div>
            <div className="text-xs text-slate-500">{String(label)}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-4 font-semibold">Recent orders</div>
          <table className="w-full text-sm">
            <tbody>
              {orders.map((order) => (
                <tr key={String(order.id)} className="border-t border-slate-100">
                  <td className="p-3 font-mono text-xs">{String(order.id).slice(0, 8)}</td>
                  <td className="p-3">{String(order.email ?? "No email")}</td>
                  <td className="p-3">₹{String(order.amount_inr ?? 0)}</td>
                  <td className="p-3 capitalize">{String(order.status ?? "")}</td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td className="p-8 text-center text-slate-500">No recent orders.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-3 font-semibold">Quick actions</div>
            <div className="grid gap-2">
              {quick.map(([href, label, Icon]) => (
                <Link key={String(href)} href={String(href)} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50">
                  <Icon className="size-4 text-primary" /> {String(label)}
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-3 font-semibold">Recent content changes</div>
            <div className="space-y-3">
              {audit.map((item) => (
                <div key={String(item.id)} className="text-sm">
                  <div className="font-medium">{String(item.action)} {String(item.entity_type)}</div>
                  <div className="text-xs text-slate-500">{new Date(String(item.created_at)).toLocaleString()}</div>
                </div>
              ))}
              {audit.length === 0 && <div className="text-sm text-slate-500">No changes logged yet.</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

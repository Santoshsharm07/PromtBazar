"use client";

/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/components/admin/admin-api";
import { useToast } from "@/components/admin/toast";

export function UsersManager() {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [q, setQ] = useState("");
  const toast = useToast();
  const load = useCallback(async () => {
    const data = await adminFetch<{ items: Record<string, unknown>[] }>(`/api/admin/users${q ? `?q=${encodeURIComponent(q)}` : ""}`);
    setItems(data.items);
  }, [q]);
  useEffect(() => { void load(); }, [load]);
  async function update(id: unknown, payload: Record<string, unknown>) {
    await adminFetch(`/api/admin/users/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
    toast({ title: "User updated.", tone: "success" });
    load();
  }
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-2xl font-bold">Users and access</h1>
        <p className="text-sm text-slate-500">Manage roles, premium access, and blocked users.</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4"><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users..." className="h-10 max-w-sm" /></div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>{["Name", "Email", "Phone", "Role", "Access", "Premium since", "Created", "Actions"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {items.map((user) => (
              <tr key={String(user.id)} className="border-t border-slate-100">
                <td className="p-3">{String(user.full_name ?? "")}</td>
                <td className="p-3">{String(user.email ?? "")}</td>
                <td className="p-3">{String(user.phone ?? "")}</td>
                <td className="p-3 capitalize">{String(user.role)}</td>
                <td className="p-3 capitalize">{String(user.access_status)}</td>
                <td className="p-3">{user.premium_started_at ? new Date(String(user.premium_started_at)).toLocaleDateString() : ""}</td>
                <td className="p-3">{new Date(String(user.created_at)).toLocaleDateString()}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-1">
                    <Button size="xs" variant="outline" onClick={() => update(user.id, { role: "admin" })}>Admin</Button>
                    <Button size="xs" variant="outline" onClick={() => update(user.id, { role: "editor" })}>Editor</Button>
                    <Button size="xs" variant="outline" onClick={() => update(user.id, { role: "user" })}>User</Button>
                    <Button size="xs" variant="outline" onClick={() => update(user.id, { access_status: "premium" })}>Grant</Button>
                    <Button size="xs" variant="outline" onClick={() => update(user.id, { access_status: "free", premium_started_at: null })}>Revoke</Button>
                    <Button size="xs" variant="destructive" onClick={() => update(user.id, { access_status: "blocked" })}>Block</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

"use client";

/* eslint-disable react-hooks/set-state-in-effect */
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Edit, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/components/admin/admin-api";
import { useToast } from "@/components/admin/toast";

export type Column = { key: string; label: string; render?: (row: Record<string, unknown>) => React.ReactNode };

type Props = {
  title: string;
  endpoint: string;
  columns: Column[];
  newHref?: string;
  editHref?: (row: Record<string, unknown>) => string;
  actions?: (row: Record<string, unknown>, refresh: () => void) => React.ReactNode;
};

export function EntityTable({ title, endpoint, columns, newHref, editHref, actions }: Props) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [count, setCount] = useState(0);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const url = useMemo(() => `${endpoint}${q ? `?q=${encodeURIComponent(q)}` : ""}`, [endpoint, q]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminFetch<{ items: Record<string, unknown>[]; count?: number | null }>(url);
      setItems(data.items);
      setCount(data.count ?? data.items.length);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    void load();
  }, [load]);

  async function remove(row: Record<string, unknown>) {
    if (!window.confirm("Delete this record? This cannot be undone.")) return;
    await adminFetch(`${endpoint}/${row.id}`, { method: "DELETE" });
    toast({ title: "Deleted.", tone: "success" });
    load();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">{title}</h1>
          <p className="text-sm text-slate-500">{count} records</p>
        </div>
        {newHref && (
          <Button asChild>
            <Link href={newHref}><Plus className="size-4" /> New</Link>
          </Button>
        )}
      </div>
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-200 p-4">
          <Search className="size-4 text-slate-400" />
          <Input value={q} onChange={(event) => setQ(event.target.value)} className="h-10 max-w-sm" placeholder="Search..." />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
              <tr>
                {columns.map((column) => <th key={column.key} className="px-4 py-3 font-semibold">{column.label}</th>)}
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={columns.length + 1} className="px-4 py-12 text-center text-slate-500">Loading...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={columns.length + 1} className="px-4 py-12 text-center text-slate-500">No records found.</td></tr>
              ) : items.map((row) => (
                <tr key={String(row.id)} className="border-t border-slate-100">
                  {columns.map((column) => (
                    <td key={column.key} className="max-w-[320px] px-4 py-3 align-top">
                      {column.render ? column.render(row) : String(row[column.key] ?? "")}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      {actions?.(row, load)}
                      {editHref && <Button asChild variant="ghost" size="icon-sm"><Link href={editHref(row)}><Edit className="size-4" /></Link></Button>}
                      <Button variant="ghost" size="icon-sm" onClick={() => remove(row)}><Trash2 className="size-4 text-red-600" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";

/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import { Copy, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/components/admin/admin-api";
import { useToast } from "@/components/admin/toast";

export function MediaManager() {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const toast = useToast();

  const load = useCallback(async () => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (type) params.set("type", type);
    const data = await adminFetch<{ items: Record<string, unknown>[] }>(`/api/admin/media?${params}`);
    setItems(data.items);
  }, [q, type]);

  useEffect(() => { void load(); }, [load]);

  async function upload(file: File) {
    const form = new FormData();
    form.set("file", file);
    form.set("alt_text", file.name.replace(/\.[^.]+$/, ""));
    await adminFetch("/api/admin/media/upload", { method: "POST", body: form });
    toast({ title: "Image uploaded.", tone: "success" });
    load();
  }

  async function remove(id: unknown) {
    if (!window.confirm("Delete this image if unused?")) return;
    await adminFetch(`/api/admin/media/${id}`, { method: "DELETE" });
    toast({ title: "Image deleted.", tone: "success" });
    load();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Media library</h1>
          <p className="text-sm text-slate-500">Upload, preview, copy URLs, and manage alt text.</p>
        </div>
        <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-white">
          <Upload className="size-4" /> Upload image
          <input type="file" accept="image/*" className="hidden" onChange={(event) => event.target.files?.[0] && upload(event.target.files[0])} />
        </label>
      </div>
      <div className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <Input value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search file name, alt text..." className="h-10 max-w-sm" />
        <select value={type} onChange={(event) => setType(event.target.value)} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm">
          <option value="">All file types</option>
          <option value="image/">Images</option>
          <option value="video/">Videos</option>
        </select>
      </div>
      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <div key={String(item.id)} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="aspect-video bg-slate-100">
              {String(item.file_type).startsWith("image/") ? <img src={String(item.url)} alt={String(item.alt_text ?? "")} className="h-full w-full object-cover" /> : null}
            </div>
            <div className="space-y-3 p-3">
              <div className="truncate text-sm font-semibold">{String(item.file_name)}</div>
              <div className="break-all font-mono text-[11px] text-slate-500">{String(item.storage_path)}</div>
              <Input defaultValue={String(item.alt_text ?? "")} placeholder="Alt text" onBlur={(e) => adminFetch(`/api/admin/media/${item.id}`, { method: "PATCH", body: JSON.stringify({ alt_text: e.target.value }) })} />
              <Input defaultValue={String(item.caption ?? "")} placeholder="Caption" onBlur={(e) => adminFetch(`/api/admin/media/${item.id}`, { method: "PATCH", body: JSON.stringify({ caption: e.target.value }) })} />
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(String(item.url))}><Copy className="size-4" /> URL</Button>
                <Button variant="ghost" size="sm" onClick={() => remove(item.id)}><Trash2 className="size-4 text-red-600" /></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">No media yet. Upload before/after examples to make product pages richer.</div>}
    </div>
  );
}

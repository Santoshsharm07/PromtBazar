"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/components/admin/admin-api";

type Row = { type: string; title: string; issue: string; href: string };

export function SeoChecker() {
  const [packs, setPacks] = useState<Record<string, unknown>[]>([]);
  const [categories, setCategories] = useState<Record<string, unknown>[]>([]);
  const [blogs, setBlogs] = useState<Record<string, unknown>[]>([]);
  const [pages, setPages] = useState<Record<string, unknown>[]>([]);
  const [media, setMedia] = useState<Record<string, unknown>[]>([]);

  useEffect(() => {
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/prompt-packs").then((d) => setPacks(d.items));
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/categories").then((d) => setCategories(d.items));
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/blog").then((d) => setBlogs(d.items));
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/pages").then((d) => setPages(d.items));
    adminFetch<{ items: Record<string, unknown>[] }>("/api/admin/media").then((d) => setMedia(d.items));
  }, []);

  const issues = useMemo<Row[]>(() => {
    const rows: Row[] = [];
    for (const pack of packs) {
      if (!pack.seo_title) rows.push({ type: "Pack", title: String(pack.title), issue: "Missing SEO title", href: `/admin/prompt-packs/${pack.id}` });
      if (!pack.seo_description) rows.push({ type: "Pack", title: String(pack.title), issue: "Missing SEO description", href: `/admin/prompt-packs/${pack.id}` });
    }
    for (const category of categories) {
      if (!category.seo_title || !category.seo_description) rows.push({ type: "Category", title: String(category.name), issue: "Missing SEO metadata", href: `/admin/categories/${category.id}` });
    }
    for (const blog of blogs) {
      if (!blog.seo_title || !blog.seo_description) rows.push({ type: "Blog", title: String(blog.title), issue: "Missing SEO metadata", href: `/admin/blog/${blog.id}` });
    }
    const titles = new Map<string, number>();
    for (const page of pages) titles.set(String(page.seo_title || page.title), (titles.get(String(page.seo_title || page.title)) ?? 0) + 1);
    for (const page of pages) {
      const title = String(page.seo_title || page.title);
      const desc = String(page.seo_description ?? "");
      if ((titles.get(title) ?? 0) > 1) rows.push({ type: "Page", title: String(page.title), issue: "Duplicate SEO title", href: `/admin/pages/${page.id}` });
      if (desc.length < 80 || desc.length > 160) rows.push({ type: "Page", title: String(page.title), issue: "Description too short/long", href: `/admin/pages/${page.id}` });
      if (["about", "privacy", "terms", "refund"].includes(String(page.slug)) && page.status !== "published") rows.push({ type: "Page", title: String(page.title), issue: "Important page unpublished", href: `/admin/pages/${page.id}` });
    }
    for (const asset of media) {
      if (String(asset.file_type).startsWith("image/") && !asset.alt_text) rows.push({ type: "Media", title: String(asset.file_name), issue: "Image missing alt text", href: "/admin/media" });
    }
    return rows;
  }, [packs, categories, blogs, pages, media]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-heading text-2xl font-bold">SEO overview</h1>
        <p className="text-sm text-slate-500">Find missing titles, weak descriptions, duplicate titles, image alt gaps, and unpublished important pages.</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500"><tr><th className="p-3">Type</th><th className="p-3">Title</th><th className="p-3">Issue</th><th className="p-3">Fix</th></tr></thead>
          <tbody>
            {issues.map((issue, index) => (
              <tr key={`${issue.href}-${index}`} className="border-t border-slate-100">
                <td className="p-3">{issue.type}</td>
                <td className="p-3">{issue.title}</td>
                <td className="p-3">{issue.issue}</td>
                <td className="p-3"><Link className="text-primary underline" href={issue.href}>Open</Link></td>
              </tr>
            ))}
            {issues.length === 0 && <tr><td colSpan={4} className="p-10 text-center text-slate-500">No SEO issues found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

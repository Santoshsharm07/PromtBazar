"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminFetch } from "@/components/admin/admin-api";
import { useToast } from "@/components/admin/toast";

const fields = [
  ["site_name", "Site name"],
  ["tagline", "Tagline"],
  ["support_email", "Support email"],
  ["whatsapp_support", "WhatsApp support number"],
  ["default_currency", "Default currency"],
  ["all_access_price", "All access price"],
  ["launch_offer_text", "Launch offer text"],
  ["homepage_hero_title", "Homepage hero title"],
  ["homepage_hero_subtitle", "Homepage hero subtitle"],
  ["cta_text", "CTA text"],
  ["social_links", "Social links JSON"],
  ["seo_default_title", "SEO default title"],
  ["seo_default_description", "SEO default description"],
  ["og_image", "OG image"],
  ["google_analytics_id", "Google Analytics ID"],
  ["search_console_verification", "Search Console verification"],
  ["adsense_code", "AdSense code"],
  ["maintenance_mode", "Maintenance mode true/false"],
] as const;

export function SettingsManager() {
  const [values, setValues] = useState<Record<string, string>>({});
  const toast = useToast();

  useEffect(() => {
    adminFetch<{ items: { key: string; value: unknown }[] }>("/api/admin/site-settings").then((data) => {
      const next: Record<string, string> = {};
      for (const item of data.items) next[item.key] = typeof item.value === "string" ? item.value : JSON.stringify(item.value);
      setValues(next);
    });
  }, []);

  async function save() {
    const settings = Object.entries(values).map(([key, raw]) => {
      let value: unknown = raw;
      try { value = JSON.parse(raw); } catch {}
      return { key, value };
    });
    await adminFetch("/api/admin/site-settings", { method: "PATCH", body: JSON.stringify({ settings }) });
    toast({ title: "Settings saved.", tone: "success" });
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">Global site settings</h1>
          <p className="text-sm text-slate-500">Control pricing, SEO defaults, hero copy, support links, analytics, and maintenance mode.</p>
        </div>
        <Button onClick={save}>Save settings</Button>
      </div>
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-2">
        {fields.map(([key, label]) => (
          <label key={key} className={["social_links", "seo_default_description"].includes(key) ? "md:col-span-2" : ""}>
            <span className="text-sm font-medium text-slate-700">{label}</span>
            <Input className="mt-1 h-10" value={values[key] ?? ""} onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))} />
          </label>
        ))}
      </div>
    </div>
  );
}

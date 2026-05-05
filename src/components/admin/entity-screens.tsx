"use client";

import { useEffect, useMemo, useState } from "react";
import { EntityForm } from "@/components/admin/entity-form";
import { EntityTable } from "@/components/admin/entity-table";
import { adminFetch } from "@/components/admin/admin-api";
import type { AdminConfig } from "@/lib/admin/config";
import type { Option } from "@/components/admin/admin-fields";
import { exampleConfig, promptConfig, promptPackConfig } from "@/lib/admin/config";

export function AdminListScreen({ config }: { config: AdminConfig }) {
  return (
    <EntityTable
      title={config.title}
      endpoint={config.endpoint}
      columns={config.columns}
      newHref={config.newPath ?? config.listPath}
      editHref={(row) => `${config.listPath}/${row.id}`}
    />
  );
}

export function AdminCreateScreen({ config }: { config: AdminConfig }) {
  return <EntityForm title={`Create ${config.title}`} endpoint={config.endpoint} listPath={config.listPath} schema={config.schema} fields={config.fields} />;
}

export function AdminEditScreen({ config, id }: { config: AdminConfig; id: string }) {
  const [initial, setInitial] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch<Record<string, unknown>>(`${config.endpoint}/${id}`).then(setInitial).finally(() => setLoading(false));
  }, [config.endpoint, id]);

  if (loading) return <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Loading editor...</div>;
  if (!initial) return <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">Record not found.</div>;

  return (
    <EntityForm
      title={`Edit ${config.title}`}
      endpoint={`${config.endpoint}/${id}`}
      listPath={config.listPath}
      schema={config.schema}
      fields={config.fields}
      initial={initial}
      method="PATCH"
    />
  );
}

export function useAdminOptions(endpoint: string, labelKey = "title") {
  const [options, setOptions] = useState<Option[]>([]);
  useEffect(() => {
    adminFetch<{ items: Record<string, unknown>[] }>(endpoint)
      .then((data) => setOptions(data.items.map((item) => ({ label: String(item[labelKey] ?? item.name ?? item.slug), value: String(item.id) }))))
      .catch(() => setOptions([]));
  }, [endpoint, labelKey]);
  return options;
}

export function PromptPackScreens({ mode, id }: { mode: "list" | "new" | "edit"; id?: string }) {
  const categories = useAdminOptions("/api/admin/categories", "name");
  const config = useMemo(() => promptPackConfig(categories), [categories]);
  if (mode === "list") return <AdminListScreen config={config} />;
  if (mode === "new") return <AdminCreateScreen config={config} />;
  return <AdminEditScreen config={config} id={id!} />;
}

export function PromptScreens({ mode, id }: { mode: "list" | "new" | "edit"; id?: string }) {
  const packs = useAdminOptions("/api/admin/prompt-packs");
  const categories = useAdminOptions("/api/admin/categories", "name");
  const config = useMemo(() => promptConfig(packs, categories), [packs, categories]);
  if (mode === "list") return <AdminListScreen config={config} />;
  if (mode === "new") return <AdminCreateScreen config={config} />;
  return <AdminEditScreen config={config} id={id!} />;
}

export function ExampleScreens() {
  const packs = useAdminOptions("/api/admin/prompt-packs");
  const prompts = useAdminOptions("/api/admin/prompts");
  const config = useMemo(() => exampleConfig(packs, prompts), [packs, prompts]);
  return <AdminListScreen config={config} />;
}

export function ExampleCreateScreen() {
  const packs = useAdminOptions("/api/admin/prompt-packs");
  const prompts = useAdminOptions("/api/admin/prompts");
  const config = useMemo(() => exampleConfig(packs, prompts), [packs, prompts]);
  return <AdminCreateScreen config={config} />;
}

export function ExampleEditScreen({ id }: { id: string }) {
  const packs = useAdminOptions("/api/admin/prompt-packs");
  const prompts = useAdminOptions("/api/admin/prompts");
  const config = useMemo(() => exampleConfig(packs, prompts), [packs, prompts]);
  return <AdminEditScreen config={config} id={id} />;
}

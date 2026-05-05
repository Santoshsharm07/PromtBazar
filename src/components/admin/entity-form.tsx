"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { Resolver, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { adminFetch, slugify } from "@/components/admin/admin-api";
import { AdminField, FieldConfig } from "@/components/admin/admin-fields";
import { useToast } from "@/components/admin/toast";

type Props = {
  title: string;
  endpoint: string;
  listPath: string;
  schema: z.ZodTypeAny;
  fields: FieldConfig[];
  initial?: Record<string, unknown>;
  method?: "POST" | "PATCH";
};

export function EntityForm({ title, endpoint, listPath, schema, fields, initial, method = "POST" }: Props) {
  const router = useRouter();
  const toast = useToast();
  const defaults = useMemo(() => initial ?? {}, [initial]);
  const form = useForm<Record<string, unknown>>({
    resolver: zodResolver(schema as never) as Resolver<Record<string, unknown>>,
    defaultValues: defaults,
  });

  const watchedTitle = useWatch({ control: form.control, name: "title" });
  const watchedName = useWatch({ control: form.control, name: "name" });
  const titleValue = watchedTitle || watchedName;
  useEffect(() => {
    const currentSlug = form.getValues("slug");
    if (typeof titleValue === "string" && !currentSlug && fields.some((field) => field.name === "slug")) {
      form.setValue("slug", slugify(titleValue), { shouldDirty: true });
    }
  }, [fields, form, titleValue]);

  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (form.formState.isDirty) {
        event.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [form.formState.isDirty]);

  async function submit(values: Record<string, unknown>, publish?: boolean) {
    const payload = publish && "status" in values ? { ...values, status: "published", published_at: new Date().toISOString() } : values;
    await adminFetch(endpoint, { method, body: JSON.stringify(payload) });
    toast({ title: publish ? "Published successfully." : "Saved successfully.", tone: "success" });
    router.push(listPath);
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit((values) => submit(values))} className="mx-auto max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold">{title}</h1>
          <p className="text-sm text-slate-500">Save drafts, preview copy, and publish when ready.</p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={() => router.push(listPath)}>Cancel</Button>
          <Button type="submit" variant="outline">Save draft</Button>
          <Button type="button" onClick={form.handleSubmit((values) => submit(values, true))}>Publish</Button>
        </div>
      </div>

      <div className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={["textarea", "markdown"].includes(field.type ?? "") ? "md:col-span-2" : ""}>
            <AdminField field={field} register={form.register} errors={form.formState.errors} setValue={form.setValue} watch={form.watch} />
          </div>
        ))}
      </div>
    </form>
  );
}

"use client";

import Papa from "papaparse";
import { useState } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/components/admin/admin-api";
import { useToast } from "@/components/admin/toast";

export function PromptCsvImport() {
  const [rows, setRows] = useState<Record<string, unknown>[]>([]);
  const [errors, setErrors] = useState<unknown[]>([]);
  const toast = useToast();

  async function validate(nextRows: Record<string, unknown>[]) {
    const result = await adminFetch<{ valid: boolean; errors: unknown[] }>("/api/admin/prompts/import", {
      method: "POST",
      body: JSON.stringify({ rows: nextRows, dry_run: true }),
    });
    setErrors(result.errors ?? []);
    toast({ title: result.valid ? "CSV looks valid." : "CSV has validation errors.", tone: result.valid ? "success" : "error" });
  }

  async function importRows() {
    const result = await adminFetch<{ imported: number }>("/api/admin/prompts/import", {
      method: "POST",
      body: JSON.stringify({ rows, dry_run: false }),
    });
    toast({ title: `Imported ${result.imported} prompts.`, tone: "success" });
    setRows([]);
    setErrors([]);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-semibold">Bulk prompt CSV import</div>
          <p className="text-xs text-slate-500">Columns: pack_slug,title,prompt_text,preview_text,output_example,use_case,is_free,difficulty,language,tool,tags,status,sort_order</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm">
            <Upload className="size-4" /> Choose CSV
            <input
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                Papa.parse<Record<string, unknown>>(file, {
                  header: true,
                  skipEmptyLines: true,
                  complete: (result) => {
                    setRows(result.data);
                    validate(result.data);
                  },
                });
              }}
            />
          </label>
          <Button disabled={!rows.length || errors.length > 0} onClick={importRows}>Import {rows.length || ""}</Button>
        </div>
      </div>
      {errors.length > 0 && <pre className="mt-3 max-h-40 overflow-auto rounded-lg bg-red-50 p-3 text-xs text-red-700">{JSON.stringify(errors, null, 2)}</pre>}
    </div>
  );
}

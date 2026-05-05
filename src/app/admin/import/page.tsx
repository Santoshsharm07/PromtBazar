"use client";

import { PromptCsvImport } from "@/components/admin/prompt-csv-import";

export default function Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Prompt CSV Import</h1>
        <p className="text-sm text-slate-500">Upload, validate and import prompts into existing prompt packs.</p>
      </div>
      <PromptCsvImport />
    </div>
  );
}

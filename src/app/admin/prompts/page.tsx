"use client";
import { PromptScreens } from "@/components/admin/entity-screens";
import { PromptCsvImport } from "@/components/admin/prompt-csv-import";
export default function Page() { return <div className="space-y-6"><PromptCsvImport /><PromptScreens mode="list" /></div>; }

import { z } from "zod";
import { created, handleError } from "@/lib/api-response";
import { requireEditorOrAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { promptCsvRowSchema } from "@/lib/validators/content";

const payloadSchema = z.object({
  rows: z.array(z.record(z.string(), z.unknown())).min(1).max(1000),
  dry_run: z.boolean().default(true),
});

type ParsedRow =
  | { index: number; data: z.infer<typeof promptCsvRowSchema> }
  | { index: number; error: unknown };

function hasData(row: ParsedRow): row is Extract<ParsedRow, { data: z.infer<typeof promptCsvRowSchema> }> {
  return "data" in row;
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
}

export async function POST(request: Request) {
  try {
    const actor = await requireEditorOrAdmin();
    const { rows, dry_run } = payloadSchema.parse(await request.json());
    const parsed: ParsedRow[] = rows.map((row, index) => {
      const result = promptCsvRowSchema.safeParse(row);
      return result.success ? { index, data: result.data } : { index, error: result.error.flatten() };
    });
    const errors = parsed.filter((row) => "error" in row);
    if (errors.length || dry_run) return created({ valid: errors.length === 0, errors, rows: parsed.filter(hasData) });

    const supabase = createServiceRoleClient();
    const validRows = parsed.filter(hasData);
    const slugs = [...new Set(validRows.map((row) => row.data.pack_slug))];
    const { data: packs, error: packError } = await supabase.from("prompt_packs").select("id,slug").in("slug", slugs);
    if (packError) throw packError;
    const packBySlug = new Map((packs ?? []).map((pack) => [pack.slug, pack.id]));
    const missing = slugs.filter((slug) => !packBySlug.has(slug));
    if (missing.length) return created({ valid: false, errors: missing.map((slug) => ({ pack_slug: slug, message: "Pack not found." })) });

    const inserts = validRows.map((row) => ({
      pack_id: packBySlug.get(row.data.pack_slug),
      title: row.data.title,
      slug: slugify(row.data.title),
      prompt_text: row.data.prompt_text,
      preview_text: row.data.preview_text,
      output_example: row.data.output_example,
      use_case: row.data.use_case,
      is_free: row.data.is_free,
      is_premium: !row.data.is_free,
      difficulty: row.data.difficulty,
      language: row.data.language,
      tool: row.data.tool,
      tags: row.data.tags,
      status: row.data.status,
      sort_order: row.data.sort_order,
    }));
    const { data, error } = await supabase.from("prompts").insert(inserts).select("id");
    if (error) throw error;
    await supabase.from("audit_logs").insert({ actor_id: actor.id, action: "bulk_import_prompts", entity_type: "prompts", new_value: { count: data?.length ?? 0 } });
    return created({ imported: data?.length ?? 0 });
  } catch (error) {
    return handleError(error);
  }
}

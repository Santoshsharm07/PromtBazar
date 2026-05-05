import { z } from "zod";
import { created, handleError } from "@/lib/api-response";
import { requireEditorOrAdmin } from "@/lib/auth";
import { createServiceRoleClient } from "@/lib/supabase/server";

const metadataSchema = z.object({
  alt_text: z.string().max(300).nullable().optional(),
  caption: z.string().max(500).nullable().optional(),
  bucket: z.string().trim().min(1).default("promptbazaar"),
  folder: z.string().trim().max(120).default("uploads"),
});

export async function POST(request: Request) {
  try {
    const actor = await requireEditorOrAdmin();
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return Response.json({ data: null, error: { code: "BAD_REQUEST", message: "file is required." } }, { status: 400 });
    }
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) {
      return Response.json({ data: null, error: { code: "BAD_REQUEST", message: "Only JPG, PNG, WEBP and GIF images are allowed." } }, { status: 400 });
    }
    if (file.size > 5 * 1024 * 1024) {
      return Response.json({ data: null, error: { code: "BAD_REQUEST", message: "Image must be 5MB or smaller." } }, { status: 400 });
    }
    const metadata = metadataSchema.parse({
      alt_text: formData.get("alt_text") || null,
      caption: formData.get("caption") || null,
      bucket: formData.get("bucket") || "promptbazaar",
      folder: formData.get("folder") || "uploads",
    });
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]/g, "-");
    const storagePath = `${metadata.folder}/${crypto.randomUUID()}-${safeName}`;
    const supabase = createServiceRoleClient();
    const { error: uploadError } = await supabase.storage.from(metadata.bucket).upload(storagePath, file, {
      contentType: file.type,
      upsert: false,
    });
    if (uploadError) throw uploadError;
    const { data: publicUrl } = supabase.storage.from(metadata.bucket).getPublicUrl(storagePath);
    const { data, error } = await supabase
      .from("media_assets")
      .insert({
        url: publicUrl.publicUrl,
        storage_path: storagePath,
        file_name: file.name,
        file_type: file.type,
        file_size: file.size,
        alt_text: metadata.alt_text,
        caption: metadata.caption,
        uploaded_by: actor.id,
      })
      .select("*")
      .single();
    if (error) throw error;
    return created(data);
  } catch (error) {
    return handleError(error);
  }
}

import { createServiceRoleClient } from "@/lib/supabase/server";

type PromptLike = {
  is_free?: boolean | null;
  is_premium?: boolean | null;
  prompt_text?: string | null;
  preview_text?: string | null;
};

export async function hasPremiumAccess(userId: string | null | undefined) {
  if (!userId) return false;
  const supabase = createServiceRoleClient();
  const { data, error } = await supabase.rpc("has_all_access", { target_user_id: userId });
  if (error) {
    console.error(error);
    return false;
  }
  return Boolean(data);
}

export async function canReadPrompt(userId: string | null | undefined, prompt: PromptLike) {
  if (prompt.is_free) return true;
  if (!prompt.is_premium) return true;
  return hasPremiumAccess(userId);
}

export function maskPrompt<T extends PromptLike>(prompt: T, canRead: boolean) {
  if (canRead) return { ...prompt, locked: false };
  const rest = { ...prompt };
  delete rest.prompt_text;
  return {
    ...rest,
    prompt_text: null,
    locked: true,
  };
}

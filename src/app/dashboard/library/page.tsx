import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { hasPremiumAccess } from "@/lib/access";
import { createServiceRoleClient } from "@/lib/supabase/server";
import { CopyButton } from "@/components/ui/copy-button";

export default async function LibraryPage() {
  const user = await getCurrentUser();
  const premium = await hasPremiumAccess(user?.id);
  if (!premium) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Lock className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-heading mb-4 text-3xl font-bold text-slate-900">Your Library is Locked</h1>
        <p className="mx-auto mb-8 max-w-md text-lg text-slate-600">
          Upgrade to All Access to unlock your personal library, saved prompts and premium copy workflow.
        </p>
        <Button asChild size="lg" className="h-14 bg-gradient-to-r from-primary to-accent px-8 text-white">
          <Link href="/pricing">Unlock Vault for ₹199</Link>
        </Button>
      </div>
    );
  }

  const { data: prompts } = await createServiceRoleClient()
    .from("prompts")
    .select("*, prompt_packs(title,slug)")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .limit(50);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">My Premium Library</h1>
        <p className="text-slate-500">Your All Access prompts are unlocked.</p>
      </div>
      <div className="grid gap-4">
        {(prompts ?? []).map((prompt) => (
          <div key={prompt.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase text-primary">{prompt.prompt_packs?.title}</div>
                <h2 className="font-semibold text-slate-900">{prompt.title}</h2>
              </div>
              <CopyButton text={prompt.prompt_text} />
            </div>
            <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-mono text-sm text-slate-700">{prompt.prompt_text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

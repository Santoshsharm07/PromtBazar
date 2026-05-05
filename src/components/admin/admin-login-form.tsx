"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, LockKeyhole, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ApiErrorPayload = {
  error?: { message?: string } | null;
};

export function AdminLoginForm({ adminEmail, nextPath }: { adminEmail: string; nextPath?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState(adminEmail);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const safeNextPath = useMemo(() => {
    if (!nextPath || !nextPath.startsWith("/admin") || nextPath.startsWith("//")) return "/admin";
    return nextPath;
  }, [nextPath]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const payload = (await response.json()) as ApiErrorPayload;
      if (!response.ok) {
        throw new Error(payload.error?.message || "Admin login failed.");
      }
      router.push(safeNextPath);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Admin login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 lg:grid-cols-[0.95fr_1.05fr]">
      <aside className="hidden bg-slate-950 p-8 text-white lg:block">
        <div className="flex h-full flex-col justify-between">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 font-heading text-xl font-bold">
              <Sparkles className="size-5 text-cyan-300" />
              PromptBazaar
            </Link>
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
              <ShieldCheck className="size-9 text-cyan-300" />
              <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight">Admin Control</h2>
              <p className="mt-4 text-sm leading-6 text-slate-300">
                Manage packs, prompts, media, orders and settings from the private PromptBazaar panel.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-xs text-slate-300">
            <div className="rounded-xl bg-white/5 p-3">Content</div>
            <div className="rounded-xl bg-white/5 p-3">Orders</div>
            <div className="rounded-xl bg-white/5 p-3">SEO</div>
          </div>
        </div>
      </aside>

      <form onSubmit={submit} className="p-6 sm:p-8 lg:p-10">
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <LockKeyhole className="size-3.5" />
            PromptBazaar admin panel
          </div>
          <h1 className="font-heading text-3xl font-bold text-slate-950">Admin login</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Use the admin email and password configured in `.env.local`.</p>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input className="h-11 pl-10" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" required />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input className="h-11 pl-10" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Admin password" required />
            </div>
          </label>
        </div>

        {message && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <div className="flex gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              <span>{message}</span>
            </div>
          </div>
        )}

        <Button disabled={loading} className="mt-6 h-11 w-full rounded-xl text-sm font-semibold">
          {loading ? "Please wait..." : "Login to admin"}
          {!loading && <ArrowRight className="size-4" />}
        </Button>
      </form>
    </section>
  );
}

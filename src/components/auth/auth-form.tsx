"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, LockKeyhole, Mail, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type AuthMode = "login" | "signup" | "forgot";

const copy = {
  login: {
    title: "Welcome back",
    subtitle: "Login to manage your prompts, premium access and saved library.",
    button: "Login",
    sideTitle: "Run PromptBazaar from one account",
    sideText: "Create packs, unlock premium prompts, save favourites and manage your AI prompt workflow.",
  },
  signup: {
    title: "Create your account",
    subtitle: "Start with free prompts and unlock the full vault whenever you are ready.",
    button: "Create account",
    sideTitle: "Your prompt vault starts here",
    sideText: "Browse free samples, keep your library organised and upgrade to lifetime access for ₹199.",
  },
  forgot: {
    title: "Reset your password",
    subtitle: "Enter your email and we will send a secure reset link if the account exists.",
    button: "Send reset link",
    sideTitle: "Quick account recovery",
    sideText: "Use the same email you used for PromptBazaar. After reset, come back and continue.",
  },
} satisfies Record<AuthMode, { title: string; subtitle: string; button: string; sideTitle: string; sideText: string }>;

export function AuthForm({ mode, nextPath }: { mode: AuthMode; nextPath?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success">("success");
  const [loading, setLoading] = useState(false);
  const safeNextPath = useMemo(() => {
    if (!nextPath || !nextPath.startsWith("/") || nextPath.startsWith("//")) return mode === "login" ? "/dashboard" : "/login";
    if (nextPath.startsWith("/admin")) return mode === "login" ? "/dashboard" : "/login";
    return nextPath;
  }, [mode, nextPath]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(safeNextPath);
        router.refresh();
        return;
      }

      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        setMessageType("success");
        setMessage("Account created. If email confirmation is enabled, please verify your inbox before login.");
        return;
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) throw error;
      setMessageType("success");
      setMessage("Password reset email sent if this account exists.");
    } catch (error) {
      setMessageType("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const activeCopy = copy[mode];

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
              <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight">{activeCopy.sideTitle}</h2>
              <p className="mt-4 text-sm leading-6 text-slate-300">{activeCopy.sideText}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-xs text-slate-300">
            <div className="rounded-xl bg-white/5 p-3">Free samples</div>
            <div className="rounded-xl bg-white/5 p-3">₹199 vault</div>
            <div className="rounded-xl bg-white/5 p-3">Admin CMS</div>
          </div>
        </div>
      </aside>

      <form onSubmit={submit} className="p-6 sm:p-8 lg:p-10">
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <LockKeyhole className="size-3.5" />
            Secure PromptBazaar account
          </div>
          <h1 className="font-heading text-3xl font-bold text-slate-950">{activeCopy.title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">{activeCopy.subtitle}</p>
        </div>

        <div className="space-y-4">
          {mode === "signup" && (
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Full name</span>
              <div className="relative">
                <UserRound className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input className="h-11 pl-10" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
              </div>
            </label>
          )}

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input className="h-11 pl-10" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
          </label>

          {mode !== "forgot" && (
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span>
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input className="h-11 pl-10" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 6 characters" required minLength={6} />
              </div>
            </label>
          )}
        </div>

        {message && (
          <div className={`mt-5 rounded-xl border px-4 py-3 text-sm ${messageType === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
            <div className="flex gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
              <span>{message}</span>
            </div>
          </div>
        )}

        <Button disabled={loading} className="mt-6 h-11 w-full rounded-xl text-sm font-semibold">
          {loading ? "Please wait..." : activeCopy.button}
          {!loading && <ArrowRight className="size-4" />}
        </Button>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          {mode !== "login" && <Link className="font-medium text-primary hover:underline" href={`/login${nextPath ? `?next=${encodeURIComponent(nextPath)}` : ""}`}>Login instead</Link>}
          {mode !== "signup" && <Link className="font-medium text-primary hover:underline" href="/signup">Create account</Link>}
          {mode !== "forgot" && <Link className="font-medium text-slate-500 hover:text-primary" href="/forgot-password">Forgot password?</Link>}
        </div>
      </form>
    </section>
  );
}

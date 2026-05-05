import { isPlaceholder } from "@/lib/env";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "PromptBazaar Setup Check",
  description: "Local setup diagnostics for PromptBazaar.",
  path: "/setup",
});

function row(name: string, value: string | undefined, secret = false) {
  const ok = !isPlaceholder(value);
  return (
    <tr className="border-t border-slate-100">
      <td className="p-3 font-mono text-xs">{name}</td>
      <td className={ok ? "p-3 text-emerald-700" : "p-3 text-red-700"}>{ok ? "Configured" : "Missing / placeholder"}</td>
      <td className="break-all p-3 text-xs text-slate-500">{ok && !secret ? value : secret ? "Hidden" : ""}</td>
    </tr>
  );
}

export default function SetupPage() {
  const vars = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    DATABASE_URL: process.env.DATABASE_URL,
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID,
    RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET,
    RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET,
    ADMIN_PANEL_EMAIL: process.env.ADMIN_PANEL_EMAIL,
    ADMIN_PANEL_PASSWORD: process.env.ADMIN_PANEL_PASSWORD,
  };

  const readyForDb =
    !isPlaceholder(vars.NEXT_PUBLIC_SUPABASE_URL) &&
    !isPlaceholder(vars.NEXT_PUBLIC_SUPABASE_ANON_KEY) &&
    !isPlaceholder(vars.SUPABASE_SERVICE_ROLE_KEY) &&
    !isPlaceholder(vars.DATABASE_URL);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h1 className="font-heading text-3xl font-bold text-slate-900">PromptBazaar Setup Check</h1>
          <p className="mt-2 text-slate-600">
            Admin and backend require valid Supabase credentials. Your screenshot key is currently rejected by Supabase, so fix `.env.local`, then restart dev server.
          </p>
        </div>

        <div className={readyForDb ? "rounded-2xl border border-emerald-200 bg-emerald-50 p-5" : "rounded-2xl border border-red-200 bg-red-50 p-5"}>
          <div className="font-semibold">{readyForDb ? "Database credentials look configured" : "Database credentials are not ready"}</div>
          <p className="mt-1 text-sm">
            Run <code className="rounded bg-white px-1">npm run db:check</code>. If it passes, run <code className="rounded bg-white px-1">npm run setup:local</code>.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <tbody>
              {row("NEXT_PUBLIC_SUPABASE_URL", vars.NEXT_PUBLIC_SUPABASE_URL)}
              {row("NEXT_PUBLIC_SUPABASE_ANON_KEY", vars.NEXT_PUBLIC_SUPABASE_ANON_KEY, true)}
              {row("SUPABASE_SERVICE_ROLE_KEY", vars.SUPABASE_SERVICE_ROLE_KEY, true)}
              {row("DATABASE_URL", vars.DATABASE_URL, true)}
              {row("RAZORPAY_KEY_ID", vars.RAZORPAY_KEY_ID, true)}
              {row("RAZORPAY_KEY_SECRET", vars.RAZORPAY_KEY_SECRET, true)}
              {row("RAZORPAY_WEBHOOK_SECRET", vars.RAZORPAY_WEBHOOK_SECRET, true)}
              {row("ADMIN_PANEL_EMAIL", vars.ADMIN_PANEL_EMAIL)}
              {row("ADMIN_PANEL_PASSWORD", vars.ADMIN_PANEL_PASSWORD, true)}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-xl font-bold">Correct flow</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600">
            <li>Paste real Supabase anon/publishable key, service role key and DB password in `.env.local`.</li>
            <li>Run `npm run db:check`.</li>
            <li>Run `npm run setup:local`.</li>
            <li>Run `npm run dev`.</li>
            <li>Open `/admin` and login with `ADMIN_PANEL_EMAIL` plus `ADMIN_PANEL_PASSWORD`.</li>
          </ol>
        </div>
      </div>
    </main>
  );
}

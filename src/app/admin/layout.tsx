import { redirect } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, Database, ShieldCheck } from "lucide-react";
import { AdminShell } from "@/components/admin/admin-shell";
import { getAdminSession } from "@/lib/admin/session";
import { assertAdminPanelEnv } from "@/lib/env";
import { Button } from "@/components/ui/button";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  let profile;
  let setupError = "";

  try {
    assertAdminPanelEnv();
    profile = await getAdminSession();
  } catch (error) {
    setupError = error instanceof Error ? error.message : "Admin configuration is not ready.";
  }

  if (setupError) {
    return <AdminSetupRequired message={setupError} />;
  }

  if (!profile) redirect("/admin-login?next=/admin");

  return (
    <div className="fixed inset-0 z-50 bg-slate-100 text-slate-950">
      <AdminShell profile={profile}>{children}</AdminShell>
    </div>
  );
}

function AdminSetupRequired({ message }: { message: string }) {
  return (
    <AdminGateShell
      icon={<Database className="size-7 text-amber-600" />}
      title="Admin needs configuration"
      subtitle="The admin panel is installed, but its private login credentials are not configured yet."
    >
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <div className="mb-1 flex items-center gap-2 font-semibold">
          <AlertTriangle className="size-4" />
          Current problem
        </div>
        <p>{message}</p>
      </div>
      <div className="space-y-3 text-sm text-slate-600">
        <p>Fix `.env.local`, then restart the dev server.</p>
        <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-100">
{`NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
DATABASE_URL=postgresql://postgres:REAL_PASSWORD@...
ADMIN_PANEL_EMAIL=promtbazar@gmail.com
ADMIN_PANEL_PASSWORD=your-admin-password`}
        </pre>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild><Link href="/setup">Open setup check</Link></Button>
        <Button asChild variant="outline"><Link href="/">Back to website</Link></Button>
      </div>
    </AdminGateShell>
  );
}

function AdminGateShell({
  children,
  icon,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="fixed inset-0 z-50 overflow-y-auto bg-gradient-mesh px-4 py-10 text-slate-950">
      <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8">
        <div className="mb-6 flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
            {icon}
          </div>
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              <ShieldCheck className="size-3.5" />
              PromptBazaar Admin
            </div>
            <h1 className="font-heading text-2xl font-bold text-slate-950">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
          </div>
        </div>
        <div className="space-y-5">{children}</div>
      </section>
    </main>
  );
}

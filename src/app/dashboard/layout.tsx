import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Library, Receipt, Settings, LogOut, ShieldAlert } from "lucide-react";
import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  const premium = profile.access_status === "premium";
  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 hidden md:flex flex-col border-r border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-2 flex-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-50 text-slate-900">
            <LayoutDashboard className="w-4 h-4 text-slate-500" />
            Overview
          </Link>
          <Link href="/dashboard/library" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-50 text-slate-500">
            <Library className="w-4 h-4" />
            Prompt Library
          </Link>
          <Link href="/dashboard/purchases" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-50 text-slate-500">
            <Receipt className="w-4 h-4" />
            Purchases
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-500 opacity-50 cursor-not-allowed">
            <Settings className="w-4 h-4" />
            Settings
          </Link>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-200">
          <div className="bg-white p-4 rounded-xl mb-4 border border-primary/20 bg-gradient-to-br from-white to-primary/5 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-primary">{premium ? "All Access" : "Free Plan"}</span>
            </div>
            <p className="text-xs text-slate-500 mb-3">{premium ? "Premium prompts unlocked." : "Unlock all prompts."}</p>
            <Button asChild size="sm" className="w-full text-xs bg-gradient-to-r from-primary to-accent text-white border-0 shadow-md">
              <Link href={premium ? "/dashboard/library" : "/pricing"}>{premium ? "Open Library" : "Upgrade"}</Link>
            </Button>
          </div>
          
          <Button asChild variant="ghost" className="w-full justify-start text-slate-500 hover:text-red-500 hover:bg-red-50">
            <Link href="/logout">
            <LogOut className="w-4 h-4 mr-2" />
            Logout
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}

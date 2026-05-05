"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Boxes,
  CreditCard,
  FileQuestion,
  FileText,
  Gauge,
  Image,
  Layers3,
  LogOut,
  PackagePlus,
  Percent,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Tags,
  Users,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { ToastProvider } from "@/components/admin/toast";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Overview", icon: Gauge },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/prompt-packs", label: "Prompt Packs", icon: Boxes },
  { href: "/admin/prompts", label: "Prompts", icon: Sparkles },
  { href: "/admin/examples", label: "Examples", icon: Image },
  { href: "/admin/media", label: "Media", icon: Layers3 },
  { href: "/admin/blog", label: "Blog", icon: BookOpen },
  { href: "/admin/pages", label: "Pages", icon: FileText },
  { href: "/admin/faqs", label: "FAQs", icon: FileQuestion },
  { href: "/admin/testimonials", label: "Testimonials", icon: Star },
  { href: "/admin/coupons", label: "Coupons", icon: Percent },
  { href: "/admin/orders", label: "Orders", icon: CreditCard, adminOnly: true },
  { href: "/admin/users", label: "Users", icon: Users, adminOnly: true },
  { href: "/admin/settings", label: "Settings", icon: Settings, adminOnly: true },
  { href: "/admin/seo", label: "SEO", icon: BarChart3 },
];

type Profile = { full_name?: string | null; email?: string | null; role: string };

export function AdminShell({ children, profile }: { children: React.ReactNode; profile: Profile }) {
  const pathname = usePathname();
  const visibleNav = nav.filter((item) => !item.adminOnly || profile.role === "admin");

  return (
    <ToastProvider>
      <div className="grid h-screen grid-cols-1 overflow-hidden lg:grid-cols-[260px_1fr]">
        <aside className="hidden border-r border-slate-200 bg-white lg:block">
          <div className="flex h-16 items-center gap-2 border-b border-slate-200 px-5">
            <ShieldCheck className="size-5 text-primary" />
            <div>
              <div className="font-heading text-lg font-bold">PromptBazaar</div>
              <div className="text-xs text-slate-500">Admin Control</div>
            </div>
          </div>
          <nav className="h-[calc(100vh-4rem)] overflow-y-auto p-3">
            {visibleNav.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                    active && "bg-primary/10 text-primary",
                  )}
                >
                  <Icon className="size-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>
        <div className="flex min-w-0 flex-col">
          <header className="flex min-h-16 flex-col gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:h-16 lg:flex-row lg:items-center lg:justify-between lg:px-6 lg:py-0">
            <div className="flex items-center justify-between gap-3 lg:hidden">
              <Link href="/admin" className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" />
                <span className="font-heading text-lg font-bold">PromptBazaar Admin</span>
              </Link>
              <Link href="/admin/prompt-packs/new" className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-white">
                <PackagePlus className="size-4" /> Add
              </Link>
            </div>
            <nav className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {visibleNav.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600",
                      active && "border-primary/20 bg-primary/10 text-primary",
                    )}
                  >
                    <Icon className="size-3.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input className="h-10 pl-9" placeholder="Search content, orders, users..." />
            </div>
            <div className="hidden items-center gap-3 lg:flex">
              <Link href="/admin/prompt-packs/new" className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-white">
                <PackagePlus className="size-4" /> Add Pack
              </Link>
              <div className="text-right">
                <div className="text-sm font-semibold">{profile.full_name || profile.email || "Admin"}</div>
                <div className="text-xs capitalize text-slate-500">{profile.role}</div>
              </div>
              <Link href="/api/admin/logout" className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-950">
                <LogOut className="size-4" /> Logout
              </Link>
            </div>
          </header>
          <main className="min-h-0 flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </ToastProvider>
  );
}

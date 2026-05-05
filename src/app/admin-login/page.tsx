import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getAdminSession } from "@/lib/admin/session";
import { adminPanelEmail } from "@/lib/env";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "Admin Login | PromptBazaar",
  description: "Login to the PromptBazaar admin panel.",
  path: "/admin-login",
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const session = await getAdminSession();
  if (session) redirect(next?.startsWith("/admin") ? next : "/admin");

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gradient-mesh px-4 py-10 sm:py-16">
      <AdminLoginForm adminEmail={adminPanelEmail()} nextPath={next} />
    </main>
  );
}

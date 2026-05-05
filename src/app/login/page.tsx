import { AuthForm } from "@/components/auth/auth-form";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({ title: "Login | PromptBazaar", description: "Login to your PromptBazaar account.", path: "/login" });

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gradient-mesh px-4 py-10 sm:py-16">
      <AuthForm mode="login" nextPath={next} />
    </main>
  );
}

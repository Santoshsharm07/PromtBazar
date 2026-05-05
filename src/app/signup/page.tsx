import { AuthForm } from "@/components/auth/auth-form";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({ title: "Sign Up | PromptBazaar", description: "Create a PromptBazaar account to save prompts and unlock premium access.", path: "/signup" });

export default function Page() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gradient-mesh px-4 py-10 sm:py-16">
      <AuthForm mode="signup" />
    </main>
  );
}

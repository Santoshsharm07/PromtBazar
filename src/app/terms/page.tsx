import { LegalPage } from "@/components/seo/legal-page";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "Terms of Service | PromptBazaar",
  description: "PromptBazaar terms for using free and premium AI prompt packs, digital access, acceptable use and content responsibility.",
  path: "/terms",
});

export default function Page() {
  return <LegalPage title="Terms of Service"><p>PromptBazaar provides digital prompt packs for practical AI workflows. Prompts are starting points, not professional advice or guaranteed outcomes.</p><p>You are responsible for reviewing outputs before publishing, sharing or using them for important decisions. Avoid using prompts for misleading claims, unlawful activity or sensitive decisions without qualified review.</p></LegalPage>;
}

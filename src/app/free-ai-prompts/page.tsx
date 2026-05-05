import { FreePromptsClient } from "@/components/seo/free-prompts-client";
import { seoMetadata } from "@/lib/seo/metadata";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";

export const metadata = seoMetadata({
  title: "Free AI Prompts for ChatGPT, Business, Study and Images",
  description: "Copy free AI prompt samples for ChatGPT, business messages, study planning, Instagram captions and image generation. Upgrade to all access for ₹199.",
  path: "/free-ai-prompts",
  keywords: ["free AI prompts", "free ChatGPT prompts India", "free image prompts"],
});

const faqs = [
  { question: "Are the free prompts really free?", answer: "Yes. The samples on this page are free to try and adapt." },
  { question: "Why are some prompts premium?", answer: "Premium prompts include deeper use cases, more variations and organised workflows." },
];

export default function FreePromptsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Free AI Prompts", url: "/free-ai-prompts" }]), faqSchema(faqs)]} />
      <FreePromptsClient />
    </>
  );
}

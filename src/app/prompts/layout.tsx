import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "AI Prompt Marketplace India | ChatGPT, Gemini, Images and Hinglish",
  description: "Browse AI prompt packs by tool, category and language, including ChatGPT, Gemini, image prompts, business prompts and Hindi/Hinglish prompt kits.",
  path: "/prompts",
  keywords: ["AI prompt marketplace India", "ChatGPT prompt packs", "Hinglish AI prompts"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seoMetadata } from "@/lib/seo/metadata";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { RazorpayCheckoutButton } from "@/components/payments/razorpay-checkout";

export const metadata = seoMetadata({
  title: "Unlock the Full PromptBazaar Vault for ₹199",
  description: "Compare free AI prompt samples with the PromptBazaar All Access Pass. Unlock premium prompt packs for business, creators, students and images for ₹199.",
  path: "/pricing",
  keywords: ["PromptBazaar pricing", "AI prompt vault ₹199", "premium AI prompts India"],
});

const pricingFaqs = [
  { question: "Is PromptBazaar a digital product?", answer: "Yes. You receive digital access to prompt packs and examples after purchase." },
  { question: "What does ₹199 include?", answer: "It includes premium prompt packs available under the all-access plan." },
  { question: "Can I try prompts first?", answer: "Yes. Visit the free prompts page to copy sample prompts before upgrading." },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white py-20">
      <JsonLd data={[breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Pricing", url: "/pricing" }]), faqSchema(pricingFaqs)]} />
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mb-16 text-center">
          <h1 className="font-heading mb-6 text-4xl font-bold text-slate-900 md:text-5xl">Unlock the Full PromptBazaar Vault for ₹199</h1>
          <p className="mx-auto max-w-2xl text-xl text-slate-500">
            Start with free samples, then unlock premium prompt packs for ChatGPT, Gemini, image generation, Instagram, resumes, business marketing and Hindi/Hinglish use cases.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <h2 className="font-heading mb-2 text-2xl font-bold text-slate-900">Free Plan</h2>
            <p className="mb-6 text-slate-500">Useful for testing prompt quality before upgrading.</p>
            <div className="mb-8 text-5xl font-bold text-slate-900">₹0</div>
            <ul className="mb-8 flex-1 space-y-4">
              {["Free sample prompts", "Browse categories", "Try prompt style", "Upgrade only if useful"].map((item) => (
                <li key={item} className="flex gap-3 text-slate-600"><CheckCircle2 className="mt-0.5 size-5 text-slate-400" />{item}</li>
              ))}
            </ul>
            <Button asChild variant="outline" size="lg"><Link href="/free-ai-prompts">Explore Free Prompts</Link></Button>
          </div>

          <div className="relative flex flex-col rounded-2xl border-2 border-primary bg-white p-8 shadow-xl">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-bold uppercase text-white">All Access</div>
            <h2 className="font-heading mb-2 text-2xl font-bold text-primary">All Access Pass</h2>
            <p className="mb-6 text-slate-500">A one-time digital product purchase for the premium vault.</p>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-5xl font-bold text-slate-900">₹199</span>
              <span className="text-sm font-bold uppercase text-primary">Lifetime</span>
            </div>
            <ul className="mb-8 flex-1 space-y-4">
              {["Premium prompts across all packs", "Before/after image prompt examples", "Hindi and Hinglish prompt support", "Future additions under all-access plan", "Fast copy workflow"].map((item) => (
                <li key={item} className="flex gap-3 font-medium text-slate-800"><CheckCircle2 className="mt-0.5 size-5 text-primary" />{item}</li>
              ))}
            </ul>
            <RazorpayCheckoutButton label="Unlock Now ₹199" />
            <div className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-emerald-600">
              <ShieldCheck className="size-4" />
              <span>Support and refund requests are reviewed for this digital product</span>
            </div>
          </div>
        </div>

        <section className="mx-auto mt-14 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="font-heading text-2xl font-bold text-slate-900">Why ₹199 is useful</h2>
          <p className="mt-3 text-slate-600">
            The All Access Pass is designed for owners and creators who would rather start from organised prompts than write every instruction from zero. Use prompts as drafts, add your real details and review outputs carefully before publishing.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/category/small-business" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">Small business prompts</Link>
            <Link href="/category/image-generation" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">AI image prompts</Link>
            <Link href="/blog/free-ai-prompts-vs-premium-prompt-packs" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">Free vs premium guide</Link>
          </div>
        </section>
      </div>
    </div>
  );
}

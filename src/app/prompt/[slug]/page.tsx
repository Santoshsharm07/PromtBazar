import Link from "next/link";
import { notFound } from "next/navigation";
import { Lock, Star } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { RazorpayCheckoutButton } from "@/components/payments/razorpay-checkout";
import { canReadPrompt, maskPrompt } from "@/lib/access";
import { getCurrentUser } from "@/lib/auth";
import { productFaqs } from "@/lib/seo/content";
import { getSeoPack, getSeoPacks } from "@/lib/seo/data";
import { seoMetadata } from "@/lib/seo/metadata";
import { JsonLd, breadcrumbSchema, faqSchema, productSchema } from "@/lib/seo/schema";
import { createServiceRoleClient } from "@/lib/supabase/server";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pack = await getSeoPack(slug);
  if (!pack) return { title: "Not Found" };
  return seoMetadata({
    title: pack.seo_title || `${pack.title} | PromptBazaar`,
    description: pack.seo_description || pack.short_description,
    path: `/prompt/${pack.slug}`,
    image: pack.cover_image_url || pack.thumbnail_url,
    keywords: pack.seo_keywords,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const supabase = createServiceRoleClient();
  const { data: pack } = await supabase
    .from("prompt_packs")
    .select("*, categories(*), prompt_examples(*)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  if (!pack) notFound();

  await supabase.from("prompt_packs").update({ view_count: (pack.view_count ?? 0) + 1 }).eq("id", pack.id);

  const { data: rawPrompts } = await supabase
    .from("prompts")
    .select("*")
    .eq("pack_id", pack.id)
    .eq("status", "published")
    .order("sort_order", { ascending: true });

  const prompts = await Promise.all((rawPrompts ?? []).map(async (prompt) => maskPrompt(prompt, await canReadPrompt(user?.id, prompt))));
  const faqs = productFaqs(pack.title);
  const allPacks = await getSeoPacks();
  const related = allPacks.filter((item) => item.slug !== pack.slug && item.categories?.slug === pack.categories?.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-white py-12">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: pack.categories?.name || "Prompts", url: pack.categories?.slug ? `/category/${pack.categories.slug}` : "/prompts" },
            { name: pack.title, url: `/prompt/${pack.slug}` },
          ]),
          productSchema({
            title: pack.title,
            description: pack.seo_description || pack.short_description || "",
            slug: pack.slug,
            image: pack.cover_image_url || pack.thumbnail_url,
            rating: Number(pack.rating),
            ratingCount: Number(pack.rating_count || 1),
          }),
          faqSchema(faqs),
        ]}
      />
      <div className="container mx-auto px-4">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: pack.categories?.name || "Prompts", href: pack.categories?.slug ? `/category/${pack.categories.slug}` : "/prompts" },
            { label: pack.title, href: `/prompt/${pack.slug}` },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <main className="space-y-10">
            <section>
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600">{pack.categories?.name}</span>
                {(pack.tools ?? []).map((tool: string) => <span key={tool} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase text-primary">{tool}</span>)}
              </div>
              <h1 className="font-heading text-4xl font-bold text-slate-900 md:text-5xl">{pack.title}</h1>
              <div className="mt-4 flex items-center gap-2 text-amber-500"><Star className="size-5 fill-current" /><span className="font-bold text-slate-900">{Number(pack.rating || 0).toFixed(1)}</span></div>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">{pack.long_description || pack.short_description}</p>
            </section>

            {(pack.prompt_examples ?? []).length > 0 && (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-slate-900">Before / After Examples</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {pack.prompt_examples.map((example: Record<string, string>) => (
                    <div key={example.id} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <h3 className="font-semibold">{example.title}</h3>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl bg-slate-50 p-3 text-sm">{example.before_text || "Before"}</div>
                        <div className="rounded-xl bg-primary/5 p-3 text-sm">{example.after_text || "After"}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="space-y-4">
              <h2 className="font-heading text-2xl font-bold text-slate-900">Prompts in this pack</h2>
              {prompts.map((prompt) => (
                <div key={prompt.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-900">{prompt.title}</h3>
                      {prompt.locked && <p className="mt-1 flex items-center gap-1 text-sm text-primary"><Lock className="size-4" /> Premium prompt locked</p>}
                    </div>
                    {!prompt.locked && prompt.prompt_text && <CopyButton text={prompt.prompt_text} />}
                  </div>
                  <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-mono text-sm text-slate-700">
                    {prompt.locked ? prompt.preview_text || "Unlock All Access to view the full premium prompt." : prompt.prompt_text}
                  </p>
                  {prompt.locked && <div className="mt-4 max-w-xs"><RazorpayCheckoutButton label="Unlock Full Prompt ₹199" /></div>}
                </div>
              ))}
            </section>

            <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-heading text-2xl font-bold text-slate-900">FAQs</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold">{faq.question}</h3><p className="mt-1 text-sm text-slate-600">{faq.answer}</p></div>)}
              </div>
            </section>
          </main>

          <aside className="space-y-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
              <div className="text-4xl font-black text-slate-900">₹{pack.price_inr || 199}</div>
              <p className="mt-2 text-sm text-slate-500">One-time All Access Pass for premium prompt vault.</p>
              <div className="mt-6"><RazorpayCheckoutButton label="Unlock All Access ₹199" /></div>
              <Link href="/free-ai-prompts" className="mt-3 block rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-medium">Try free prompts first</Link>
            </div>
            {related.length > 0 && <div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">Related packs</h2><div className="mt-3 space-y-2">{related.map((item) => <Link key={item.slug} className="block text-sm text-primary" href={`/prompt/${item.slug}`}>{item.title}</Link>)}</div></div>}
          </aside>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { categoryFaqs, categoryIntro } from "@/lib/seo/content";
import { getSeoCategories, getSeoCategory, getSeoPacks } from "@/lib/seo/data";
import { seoMetadata } from "@/lib/seo/metadata";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getSeoCategory(slug);
  if (!category) return { title: "Not Found" };
  return seoMetadata({
    title: category.seo_title || `${category.name} AI Prompts for India | PromptBazaar`,
    description: category.seo_description || category.description,
    path: `/category/${category.slug}`,
    image: category.cover_image_url,
    keywords: category.seo_keywords,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [category, packs, allCategories] = await Promise.all([getSeoCategory(slug), getSeoPacks(), getSeoCategories()]);
  if (!category) notFound();
  const categoryPacks = packs.filter((pack) => pack.categories?.slug === category.slug);
  const related = allCategories.filter((item) => item.slug !== category.slug).slice(0, 4);
  const faqs = categoryFaqs(category.name);

  return (
    <div className="min-h-screen bg-white py-12">
      <JsonLd data={[breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Prompts", url: "/prompts" }, { name: category.name, url: `/category/${category.slug}` }]), faqSchema(faqs)]} />
      <div className="container mx-auto px-4">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Prompts", href: "/prompts" }, { label: category.name, href: `/category/${category.slug}` }]} />
        <section className="mb-12 rounded-xl border border-slate-200 bg-slate-50 p-8">
          <h1 className="font-heading text-4xl font-bold text-slate-900">{category.seo_title?.split("|")[0] || `${category.name} AI Prompts`}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{category.seo_description || category.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild><Link href="/pricing">Unlock All Access ₹199</Link></Button>
            <Button asChild variant="outline"><Link href="/free-ai-prompts">Try Free Samples</Link></Button>
          </div>
        </section>

        <section className="prose prose-slate max-w-none whitespace-pre-line">
          <h2>About this category</h2>
          <p>{category.description?.length > 300 ? category.description : categoryIntro(category.name)}</p>
        </section>

        <section className="mt-12">
          <h2 className="font-heading mb-6 text-2xl font-bold text-slate-900">Prompt packs in {category.name}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {categoryPacks.map((pack) => (
              <Link key={pack.id} href={`/prompt/${pack.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-primary">
                <h3 className="font-semibold text-slate-900">{pack.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-slate-600">{pack.short_description}</p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary">View pack <ArrowRight className="ml-1 size-4" /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading mb-4 text-2xl font-bold">FAQs</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-1 text-sm text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-heading mb-4 text-2xl font-bold">Related categories</h2>
          <div className="flex flex-wrap gap-3">
            {related.map((item) => <Link key={item.slug} className="rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-primary" href={`/category/${item.slug}`}>{item.name}</Link>)}
          </div>
        </section>
      </div>
    </div>
  );
}

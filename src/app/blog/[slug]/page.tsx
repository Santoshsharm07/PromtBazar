import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { getSeoBlogPost, getSeoPacks } from "@/lib/seo/data";
import { seoMetadata } from "@/lib/seo/metadata";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema } from "@/lib/seo/schema";

function renderMarkdown(markdown: string) {
  return markdown.split("\n").map((line, index) => {
    if (line.startsWith("### ")) return <h3 key={index}>{line.slice(4)}</h3>;
    if (line.startsWith("## ")) return <h2 key={index}>{line.slice(3)}</h2>;
    if (line.startsWith("- ")) return <li key={index}>{line.slice(2)}</li>;
    if (!line.trim()) return null;
    return <p key={index}>{line}</p>;
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getSeoBlogPost(slug);
  if (!post) return { title: "Not Found" };
  return seoMetadata({
    title: post.seo_title || `${post.title} | PromptBazaar`,
    description: post.seo_description || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover_image_url,
    keywords: post.seo_keywords,
    type: "article",
    publishedTime: post.published_at,
    modifiedTime: post.updated_at,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, packs] = await Promise.all([getSeoBlogPost(slug), getSeoPacks()]);
  if (!post) notFound();
  const relatedPacks = packs.slice(0, 2);
  const faqs = [
    { question: "Can I copy these prompt examples?", answer: "Yes. Adapt the examples with your own details and review the AI output before publishing." },
    { question: "Are premium packs required?", answer: "No. Free prompts are useful for testing. Premium packs save time when you need more examples and organised workflows." },
  ];

  return (
    <article className="min-h-screen bg-white py-12">
      <JsonLd data={[
        breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: post.title, url: `/blog/${post.slug}` }]),
        articleSchema({ title: post.title, description: post.excerpt, slug: post.slug, image: post.cover_image_url, publishedAt: post.published_at, modifiedAt: post.updated_at }),
        faqSchema(faqs),
      ]} />
      <div className="container mx-auto max-w-4xl px-4">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase text-primary">{post.category || "AI Prompts"}</p>
          <h1 className="mt-3 font-heading text-4xl font-bold text-slate-900">{post.title}</h1>
          <p className="mt-4 text-lg text-slate-600">{post.excerpt}</p>
        </div>
        <div className="prose prose-slate max-w-none">{renderMarkdown(post.content)}</div>
        <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="font-heading text-2xl font-bold">Keep exploring</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {relatedPacks.map((pack) => <Link key={pack.slug} className="rounded-lg bg-white p-3 text-sm font-medium hover:text-primary" href={`/prompt/${pack.slug}`}>{pack.title}</Link>)}
            <Link className="rounded-lg bg-white p-3 text-sm font-medium hover:text-primary" href="/category/small-business">Small business prompts</Link>
            <Link className="rounded-lg bg-white p-3 text-sm font-medium hover:text-primary" href="/free-ai-prompts">Free prompt samples</Link>
            <Link className="rounded-lg bg-white p-3 text-sm font-medium hover:text-primary" href="/pricing">Unlock all prompts for ₹199</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

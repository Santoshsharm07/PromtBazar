import Link from "next/link";
import { getSeoBlogPosts } from "@/lib/seo/data";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "AI Prompt Guides for India | PromptBazaar Blog",
  description: "Read practical guides on ChatGPT prompts, WhatsApp marketing prompts, AI image prompts, resumes, Instagram captions and Hindi/Hinglish AI use cases.",
  path: "/blog",
  keywords: ["AI prompt blog India", "ChatGPT prompt guides", "PromptBazaar blog"],
});

export default async function BlogIndexPage() {
  const posts = await getSeoBlogPosts();
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 max-w-3xl">
          <h1 className="font-heading text-4xl font-bold text-slate-900">AI Prompt Guides for Indian Businesses, Creators and Students</h1>
          <p className="mt-4 text-lg text-slate-600">Original, practical SEO guides for using AI prompts responsibly. Start with free samples, then unlock the full prompt vault when you need more depth.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-primary">
              <div className="text-xs font-semibold uppercase text-primary">{post.category || "AI Prompts"}</div>
              <h2 className="mt-2 font-heading text-xl font-bold text-slate-900">{post.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm text-slate-600">{post.excerpt}</p>
            </Link>
          ))}
          {posts.length === 0 && <p className="text-slate-500">Seed blog posts with `npm run seed:seo`.</p>}
        </div>
      </div>
    </div>
  );
}

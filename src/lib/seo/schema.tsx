import { ALL_ACCESS_PRICE_INR, SITE_NAME } from "@/lib/seo/constants";
import { absoluteUrl, siteUrl } from "@/lib/seo/metadata";

type Thing = Record<string, unknown>;

export function JsonLd({ data }: { data: Thing | Thing[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: siteUrl(),
    logo: absoluteUrl("/icon.png"),
    sameAs: [],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: siteUrl(),
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl()}/prompts?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function productSchema(pack: {
  title: string;
  description: string;
  slug: string;
  image?: string | null;
  rating?: number;
  ratingCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pack.title,
    description: pack.description,
    image: pack.image ? absoluteUrl(pack.image) : absoluteUrl("/opengraph-image"),
    url: absoluteUrl(`/prompt/${pack.slug}`),
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      price: ALL_ACCESS_PRICE_INR,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/pricing"),
      category: "DigitalProduct",
    },
    aggregateRating: pack.rating
      ? {
          "@type": "AggregateRating",
          ratingValue: pack.rating,
          reviewCount: pack.ratingCount || 1,
        }
      : undefined,
  };
}

export function articleSchema(post: {
  title: string;
  description: string;
  slug: string;
  image?: string | null;
  publishedAt?: string | null;
  modifiedAt?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image || "/opengraph-image"),
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.modifiedAt ?? post.publishedAt ?? undefined,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png") } },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  };
}

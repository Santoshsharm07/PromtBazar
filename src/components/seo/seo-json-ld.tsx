type SeoData = {
  title?: string;
  description?: string;
  image?: string;
  price?: number;
  rating?: number;
  faqs?: { question: string; answer: string }[];
};

export function SeoJsonLd({ type, data }: { type: "Organization" | "WebSite" | "Product" | "FAQPage", data: SeoData }) {
  let schema = {};

  if (type === "Organization") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "PromptBazaar",
      "url": "https://promptbazaar.com",
      "logo": "https://promptbazaar.com/logo.png"
    };
  } else if (type === "WebSite") {
    schema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://promptbazaar.com/",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://promptbazaar.com/prompts?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    };
  } else if (type === "Product") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": data.title,
      "description": data.description,
      "image": data.image,
      "offers": {
        "@type": "Offer",
        "price": data.price,
        "priceCurrency": "INR"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": data.rating,
        "reviewCount": "50"
      }
    };
  } else if (type === "FAQPage") {
    schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": (data.faqs ?? []).map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

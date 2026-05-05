import { loadEnvConfig } from "@next/env";
import { createClient } from "@supabase/supabase-js";

loadEnvConfig(process.cwd());

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const categories = [
  ["Small Business", "small-business", "Prompts for local shops, services, and founders.", "Store"],
  ["Image Generation", "image-generation", "Visual prompts for products, ads, and campaigns.", "Image"],
  ["Instagram Captions", "instagram-captions", "Captions, hooks, and reels ideas for creators.", "Instagram"],
  ["Job Seekers", "job-seekers", "Resume, interview, and career planning prompts.", "Briefcase"],
  ["Students", "students", "Study, revision, and assignment planning prompts.", "GraduationCap"],
  ["Hindi & Hinglish", "hindi-hinglish", "Prompts tuned for Indian language contexts.", "Languages"],
  ["YouTube Scripts", "youtube-scripts", "Video scripts, titles, shorts, and descriptions.", "Youtube"],
  ["Restaurant Marketing", "restaurant-marketing", "Menu, offer, review, and WhatsApp prompts.", "Utensils"],
  ["Real Estate", "real-estate", "Listings, follow-ups, and local lead prompts.", "Home"],
  ["Tutors & Coaches", "tutors", "Lesson, worksheet, and student growth prompts.", "BookOpen"],
] as const;

const packTemplates = [
  ["Local Shop Growth Kit", "local-shop-growth-kit", "small-business", "WhatsApp offers, replies, and festive sales copy.", "mixed", ["ChatGPT", "Gemini"]],
  ["D2C Product Launch Kit", "d2c-product-launch-kit", "small-business", "Launch pages, product stories, and customer emails.", "english", ["ChatGPT"]],
  ["AI Product Photo Studio", "ai-product-photo-studio", "image-generation", "Product photography prompts for clean ecommerce visuals.", "english", ["Midjourney", "DALL-E"]],
  ["Festival Ad Creative Pack", "festival-ad-creative-pack", "image-generation", "Visual ad prompts for Indian festive campaigns.", "hinglish", ["Midjourney", "Canva"]],
  ["Instagram Hook Vault", "instagram-hook-vault", "instagram-captions", "Scroll-stopping hooks and caption frameworks.", "mixed", ["ChatGPT"]],
  ["Creator Reels Planner", "creator-reels-planner", "instagram-captions", "Reels scripts, captions, and content calendars.", "hinglish", ["ChatGPT", "Gemini"]],
  ["Resume Upgrade Assistant", "resume-upgrade-assistant", "job-seekers", "Resume rewrites and interview preparation prompts.", "english", ["ChatGPT"]],
  ["Interview Practice Coach", "interview-practice-coach", "job-seekers", "Role-specific mock interview prompts with feedback.", "english", ["ChatGPT"]],
  ["Exam Revision Planner", "exam-revision-planner", "students", "Revision timetables, notes, and quiz prompts.", "mixed", ["ChatGPT", "Gemini"]],
  ["Assignment Clarity Kit", "assignment-clarity-kit", "students", "Ethical research, outlines, and explanation prompts.", "english", ["ChatGPT"]],
  ["Hinglish Sales Copy Kit", "hinglish-sales-copy-kit", "hindi-hinglish", "Natural Hindi/Hinglish copy for Indian buyers.", "hinglish", ["ChatGPT"]],
  ["YouTube Longform Script Kit", "youtube-longform-script-kit", "youtube-scripts", "Structured scripts, intros, and retention beats.", "english", ["ChatGPT"]],
  ["Restaurant WhatsApp Marketing", "restaurant-whatsapp-marketing", "restaurant-marketing", "Daily specials, review replies, and offers.", "hinglish", ["ChatGPT"]],
  ["Property Listing Writer", "property-listing-writer", "real-estate", "Clear, compliant listings and follow-up messages.", "english", ["ChatGPT"]],
  ["Tutor Lesson Builder", "tutor-lesson-builder", "tutors", "Lesson plans, worksheets, and parent updates.", "mixed", ["ChatGPT", "Gemini"]],
] as const;

function promptText(packTitle: string, index: number, language: string) {
  const localTone = language === "hinglish" || language === "mixed"
    ? "Use natural Indian English with light Hinglish where useful."
    : "Use clear Indian English.";
  return `Act as a practical AI assistant for ${packTitle}. Create a ready-to-use output for scenario ${index}. Ask up to three clarifying questions only if essential, otherwise proceed with reasonable assumptions. ${localTone} Avoid unrealistic promises, guaranteed income, medical, legal, financial, or academic-result claims. Include a short disclaimer when advice could be sensitive. Format the response with a headline, the main copy, and two optional variations.`;
}

async function main() {
  const { data: insertedCategories, error: categoryError } = await supabase
    .from("categories")
    .upsert(categories.map(([name, slug, description, icon], index) => ({
      name,
      slug,
      description,
      icon,
      sort_order: index + 1,
      is_featured: index < 6,
      is_active: true,
      seo_title: `${name} AI Prompts | PromptBazaar`,
      seo_description: description,
      seo_keywords: [slug, "ai prompts india", name.toLowerCase()],
    })), { onConflict: "slug" })
    .select("*");
  if (categoryError) throw categoryError;

  const categoryBySlug = new Map((insertedCategories ?? []).map((category) => [category.slug, category]));

  for (const [title, slug, categorySlug, shortDescription, language, tools] of packTemplates) {
    const category = categoryBySlug.get(categorySlug);
    const { data: pack, error: packError } = await supabase
      .from("prompt_packs")
      .upsert({
        category_id: category?.id,
        title,
        slug,
        short_description: shortDescription,
        long_description: `${shortDescription} Built for Indian users who want practical, editable AI outputs without risky promises or copied marketplace content.`,
        thumbnail_url: `/images/products/${slug}.jpg`,
        cover_image_url: `/images/products/${slug}-cover.jpg`,
        price_inr: 199,
        access_type: "mixed",
        language,
        tools,
        tags: [categorySlug, "india", "ready-to-copy"],
        prompt_count: 15,
        free_prompt_count: 5,
        rating: 4.7,
        rating_count: 12,
        is_featured: true,
        is_bestseller: slug.includes("growth") || slug.includes("photo"),
        status: "published",
        published_at: new Date().toISOString(),
        seo_title: `${title} | PromptBazaar`,
        seo_description: shortDescription,
        seo_keywords: [title.toLowerCase(), categorySlug, "prompt pack"],
      }, { onConflict: "slug" })
      .select("*")
      .single();
    if (packError) throw packError;

    const prompts = Array.from({ length: 15 }, (_, index) => ({
      pack_id: pack.id,
      title: `${title} Prompt ${index + 1}`,
      slug: `${slug}-prompt-${index + 1}`,
      prompt_text: promptText(title, index + 1, language),
      preview_text: `Create a useful ${title.toLowerCase()} output for a realistic Indian use case.`,
      output_example: "Example output should be reviewed and adapted before publishing.",
      use_case: "Marketing, planning, communication, or content creation support.",
      is_free: index < 5,
      is_premium: index >= 5,
      sort_order: index + 1,
      difficulty: index < 2 ? "beginner" : index < 4 ? "intermediate" : "advanced",
      language,
      tool: tools[0],
      tags: [categorySlug, "original"],
      status: "published",
    }));
    const { error: promptsError } = await supabase.from("prompts").upsert(prompts, { onConflict: "pack_id,slug" });
    if (promptsError) throw promptsError;

    if (categorySlug === "image-generation") {
      const examples = [1, 2].map((index) => ({
        pack_id: pack.id,
        title: `${title} Before After ${index}`,
        before_text: "A plain product photo on a white table.",
        after_text: "A polished product scene with controlled lighting, clear shadows, and brand-safe styling.",
        before_image_url: `/images/examples/${slug}-before-${index}.jpg`,
        after_image_url: `/images/examples/${slug}-after-${index}.jpg`,
        caption: "Illustrative sample. Final results depend on the image model and source material.",
        tool: tools[0],
        sort_order: index,
        is_featured: true,
      }));
      const { error: examplesError } = await supabase.from("prompt_examples").upsert(examples, { onConflict: "pack_id,title" });
      if (examplesError) throw examplesError;
    }
  }

  await supabase.from("faqs").upsert([
    { page_type: "pricing", question: "What does lifetime access include?", answer: "It includes access to all currently published premium prompts and future prompt additions under the all-access plan.", sort_order: 1, is_active: true },
    { page_type: "prompts", question: "Can I edit the prompts?", answer: "Yes. Every prompt is meant to be adapted to your business, audience, language, and tool.", sort_order: 2, is_active: true },
    { page_type: "payments", question: "Is Razorpay enabled?", answer: "The database and route structure are ready. Final payment creation and webhook verification are intentionally left for the payment integration step.", sort_order: 3, is_active: true },
  ], { onConflict: "page_type,question" });

  await supabase.from("testimonials").upsert([
    { name: "Aarav Mehta", role: "Cafe Owner, Pune", quote: "The WhatsApp and review-reply prompts helped us write faster without sounding robotic.", rating: 5, is_featured: true, status: "published" },
    { name: "Nisha Rao", role: "Freelance Designer", quote: "I use the image prompts as a starting point and then tune them for each client moodboard.", rating: 5, is_featured: true, status: "published" },
    { name: "Farhan Ali", role: "Tutor, Lucknow", quote: "The lesson prompts are simple, practical, and easy to explain to parents.", rating: 4, is_featured: true, status: "published" },
  ], { onConflict: "name,quote" });

  await supabase.from("pages").upsert([
    { title: "About PromptBazaar", slug: "about", page_type: "about", status: "published", content: "PromptBazaar helps Indian users discover practical AI prompts for business, study, content, and creative work." },
    { title: "Privacy Policy", slug: "privacy", page_type: "legal", status: "published", content: "We collect only the information required to provide accounts, access, support, and payment records." },
    { title: "Terms of Service", slug: "terms", page_type: "legal", status: "published", content: "Use prompts responsibly. Outputs from AI tools should be reviewed before publication or important decisions." },
    { title: "Refund Policy", slug: "refund", page_type: "legal", status: "published", content: "Refund handling depends on payment status and support review. Contact support with your order details." },
  ], { onConflict: "slug" });

  await supabase.from("site_settings").upsert([
    { key: "pricing", value: { lifetime_price_inr: 199, currency: "INR" } },
    { key: "seo", value: { site_name: "PromptBazaar", default_title: "PromptBazaar - AI Prompt Marketplace for India" } },
  ], { onConflict: "key" });

  console.log("Seed completed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

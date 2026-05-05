import { HeroPromptMockup } from "@/components/home/hero-prompt-mockup";
import { BeforeAfterShowcase } from "@/components/home/before-after-showcase";
import { CategoryCard } from "@/components/ui/category-card";
import { PromptPackCard } from "@/components/ui/prompt-pack-card";
import { PromptPreviewCard } from "@/components/ui/prompt-preview-card";
import { categories, products } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Star, ShieldCheck, Mail, Zap, Search, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { homepageSeo } from "@/lib/seo/constants";
import { seoMetadata } from "@/lib/seo/metadata";
import { JsonLd, faqSchema, organizationSchema, websiteSchema } from "@/lib/seo/schema";

export const metadata = seoMetadata({
  title: homepageSeo.title,
  description: homepageSeo.description,
  path: "/",
  keywords: homepageSeo.keywords,
});

const homepageFaqs = [
  { question: "Are PromptBazaar prompts original?", answer: "Yes. The prompt packs and starter content are written for PromptBazaar with Indian use cases in mind." },
  { question: "Can I try prompts for free?", answer: "Yes. Free samples are available so you can test the style before unlocking premium access." },
  { question: "Does PromptBazaar guarantee business results?", answer: "No. Prompts can save time and improve drafts, but outcomes depend on your offer, audience, editing and execution." },
];

export default function Home() {
  const featuredCategories = categories;
  // Get specific packs as requested
  const bestSellers = products.filter(p => [
    "small-business-ai-kit",
    "ai-product-photo-prompts",
    "instagram-creator-vault",
    "job-seeker-kit",
    "student-study-pack",
    "hindi-hinglish-sales-pack"
  ].includes(p.slug)).slice(0, 6);

  return (
    <div className="bg-white">
      <JsonLd data={[organizationSchema(), websiteSchema(), faqSchema(homepageFaqs)]} />
      {/* Announcement Bar */}
      <div className="bg-slate-900 text-white text-center py-2 px-4 text-sm font-medium">
        🚀 Launch Offer: 1000+ Premium AI Prompts for ₹199 <Link href="/pricing" className="underline hover:text-primary ml-2">Unlock Now &rarr;</Link>
      </div>

      {/* HERO SECTION */}
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden border-b border-slate-100">
        <div className="absolute inset-0 bg-gradient-mesh z-0 pointer-events-none" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
            <div className="flex-1 text-center lg:text-left lg:max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6">
                <Zap className="w-4 h-4" /> AI prompt vault for India
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                {homepageSeo.h1}
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
                Browse free prompt samples or unlock the full PromptBazaar vault with ChatGPT, Gemini, Midjourney, Instagram, resume, study, business and Hindi/Hinglish prompts.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8">
                <Button asChild size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white shadow-lg border-0 group">
                  <Link href="/pricing">
                    Unlock All Prompts ₹199
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm">
                  <Link href="/free-ai-prompts">
                    Explore Free Prompts
                  </Link>
                </Button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 text-sm font-medium text-slate-500">
                <div className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-500" /> No monthly fee</div>
                <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-emerald-500" /> Instant access</div>
              </div>
            </div>

            <div className="flex-1 w-full relative">
              <HeroPromptMockup />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 - TRUST BAR */}
      <section className="py-10 border-b border-slate-100 bg-slate-50/50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
            Built for shopkeepers, creators, students, freelancers, tutors, restaurants & local businesses.
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 items-center">
            {["ChatGPT", "Gemini", "Midjourney", "Canva", "Instagram", "WhatsApp", "Hindi/Hinglish"].map(tool => (
              <div key={tool} className="px-4 py-2 bg-white rounded-full border border-slate-200 text-slate-600 text-sm font-semibold shadow-sm">
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 - FEATURED CATEGORIES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Explore Prompt Categories</h2>
            <p className="text-lg text-slate-500">Find ready-made prompts for your work, content, business and creativity.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {featuredCategories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button asChild variant="outline" className="border-slate-200 text-slate-700 bg-white hover:bg-slate-50 shadow-sm">
              <Link href="/prompts">View All Categories <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-4">What is PromptBazaar?</h2>
            <p className="text-slate-600 leading-relaxed">
              PromptBazaar is an Indian AI prompt marketplace for people who want useful outputs without becoming prompt engineering experts. You can browse free samples, test prompts in ChatGPT, Gemini or image tools, and unlock organised premium packs for business, creators, students, job seekers and Hindi/Hinglish use cases.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-4">Why ready-made prompts save time</h2>
            <p className="text-slate-600 leading-relaxed">
              A good prompt includes context, audience, tone, format and limits. Instead of rewriting the same instruction again and again, you start with a clear draft, add your real details and review the output before publishing. It is faster, cleaner and safer than asking a vague question.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-4">Who can use PromptBazaar?</h2>
            <p className="text-slate-600 leading-relaxed">
              Local shopkeepers, tutors, restaurants, freelancers, students, freshers, creators, real estate teams and salon owners can use these prompt packs. The content is written in friendly Indian English, with natural Hindi and Hinglish options where they help the message feel local.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-4">Free prompts vs premium access</h2>
            <p className="text-slate-600 leading-relaxed">
              Free prompts help you test quality and style. Premium access unlocks deeper prompt sets, more use cases, before/after image examples and organised workflows. The ₹199 All Access Pass is a digital product for people who want a ready library instead of building every prompt from scratch.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3 - BEST-SELLING PROMPT PACKS */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Best-Selling Prompt Packs</h2>
            <p className="text-lg text-slate-500">Start with free samples, then unlock the complete vault.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.map(pack => (
              <PromptPackCard key={pack.id} pack={pack} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button asChild size="lg" className="bg-slate-900 text-white hover:bg-slate-800 shadow-md">
              <Link href="/prompts">Browse All 25+ Premium Packs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* SECTION 4 - BEFORE/AFTER SHOWCASE */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">See What Better Prompts Can Do</h2>
            <p className="text-lg text-slate-500">Compare weak inputs with improved AI prompt results.</p>
          </div>

          <BeforeAfterShowcase />
        </div>
      </section>

      {/* SECTION 5 - HOW IT WORKS */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_100%)] blur-2xl" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">How PromptBazaar Works</h2>
            <p className="text-slate-400 text-lg">Stop staring at a blank screen. Start creating instantly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: "1", title: "Browse Samples", desc: "Test drive free AI prompts from any category before committing.", icon: <Search className="w-6 h-6" /> },
              { num: "2", title: "Pick a Pack", desc: "Find the exact prompt templates for your specific use case.", icon: <CheckCircle2 className="w-6 h-6" /> },
              { num: "3", title: "Unlock Vault", desc: "Pay ₹199 once to unlock all 1000+ premium prompts forever.", icon: <ShieldCheck className="w-6 h-6" /> },
              { num: "4", title: "Copy & Use", desc: "1-click copy directly into ChatGPT, Gemini or Midjourney.", icon: <Zap className="w-6 h-6" /> }
            ].map((step, i) => (
              <div key={i} className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 backdrop-blur-md">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6 relative">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-6 h-6 bg-slate-900 rounded-full border-2 border-slate-700 flex items-center justify-center text-[10px] font-bold">
                    {step.num}
                  </div>
                </div>
                <h3 className="font-bold text-xl mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 - AI PROMPT PREVIEW */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Inside The Prompt Vault</h2>
            <p className="text-lg text-slate-500">Every prompt is formatted, tested, and ready to copy.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <PromptPreviewCard 
              title="Instagram Caption Hook" 
              category="Instagram Captions" 
              tool="ChatGPT" 
              text="Act as an expert social media manager. Write an Instagram caption starting with an unpopular opinion about [Topic]. Then explain why this perspective is actually true, ending with a call to action asking followers to share their thoughts." 
            />
            <PromptPreviewCard 
              title="30-Day WhatsApp Sales Campaign" 
              category="Small Business" 
              tool="Claude" 
              isLocked={true} 
            />
          </div>
        </div>
      </section>

      {/* SECTION 6 - FREE VS PREMIUM */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Start Free. Unlock Everything When You’re Ready.</h2>
            <p className="text-lg text-slate-500">One affordable payment. Lifetime access. No subscriptions.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-slate-200 shadow-xl">
            {/* Free */}
            <div className="bg-slate-50 p-10 md:p-12">
              <h3 className="font-heading text-2xl font-bold text-slate-900 mb-2">Free Access</h3>
              <p className="text-slate-500 mb-8">Try before you buy.</p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" /><span className="text-slate-600">Limited sample prompts</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" /><span className="text-slate-600">Browse all categories</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" /><span className="text-slate-600">View selected examples</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" /><span className="text-slate-600">Join free sample list</span></li>
              </ul>
              
              <Button asChild variant="outline" size="lg" className="w-full bg-white border-slate-200 text-slate-700 hover:bg-slate-50">
                <Link href="/free-ai-prompts">View Free Samples</Link>
              </Button>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-10 md:p-12 relative border-l border-slate-200 md:border-l-0">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-accent" />
              <div className="absolute top-6 right-6 bg-gradient-to-r from-primary to-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Best Value
              </div>
              <h3 className="font-heading text-2xl font-bold text-slate-900 mb-2">All Access Pass</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl font-black text-slate-900">₹199</span>
                <span className="text-slate-500 font-medium">lifetime</span>
              </div>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-slate-900 font-medium">Unlock 1000+ premium prompts</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-slate-700">Full prompt text & copy buttons</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-slate-700">All premium prompt packs included</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-slate-700">Access to Hindi/Hinglish prompts</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-slate-700">New packs added regularly</span></li>
              </ul>
              
              <Button asChild size="lg" className="w-full bg-gradient-to-r from-primary to-accent text-white shadow-lg border-0 h-14 text-lg">
                <Link href="/pricing">Unlock All Access ₹199</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 - TESTIMONIALS */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Made for Real Daily Use</h2>
            <p className="text-lg text-slate-500">See how PromptBazaar is saving time for creators and businesses.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="flex text-amber-400 mb-4"><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/></div>
              <p className="text-slate-700 italic mb-6">&quot;I used the WhatsApp prompts to create festival offers for my shop faster. Much better than thinking of what to type every time.&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Shop Owner</div>
                  <div className="text-xs text-slate-500">Sample Testimonial</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="flex text-amber-400 mb-4"><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/></div>
              <p className="text-slate-700 italic mb-6">&quot;The resume prompts helped me improve my LinkedIn bio and interview answers significantly. Got two callbacks this week.&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Job Seeker</div>
                  <div className="text-xs text-slate-500">Sample Testimonial</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative">
              <div className="flex text-amber-400 mb-4"><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/></div>
              <p className="text-slate-700 italic mb-6">&quot;The image prompts gave me much better product photo ideas for Instagram. The Midjourney templates are very high quality.&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                <div>
                  <div className="font-bold text-sm text-slate-900">Content Creator</div>
                  <div className="text-xs text-slate-500">Sample Testimonial</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 - LEAD CAPTURE */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-50 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-card max-w-4xl mx-auto p-10 md:p-16 rounded-[2.5rem] border border-primary/20 shadow-2xl bg-white/80 backdrop-blur-xl text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4">Get 20 Free AI Prompts Before You Buy</h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Enter your email or WhatsApp number and get sample prompts for business, Instagram, study and image generation.
            </p>
            
            <form className="max-w-md mx-auto space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input 
                  placeholder="Enter your email address" 
                  className="pl-12 h-14 bg-white border-slate-300 text-base rounded-xl shadow-sm focus-visible:ring-primary"
                />
              </div>
              <div className="relative">
                <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input 
                  placeholder="WhatsApp number (optional)" 
                  className="pl-12 h-14 bg-white border-slate-300 text-base rounded-xl shadow-sm focus-visible:ring-primary"
                />
              </div>
              <Button size="lg" className="w-full h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-lg font-semibold shadow-md">
                Send Me Free Prompts
              </Button>
              <p className="text-xs text-slate-500 mt-4">No spam. Just useful AI prompt samples.</p>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 10 & 11 - SEO CONTENT & FAQ */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-3xl">
          
          <div className="mb-20 prose prose-slate max-w-none">
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-6">What is PromptBazaar?</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              PromptBazaar is a ready-to-copy AI prompt library for people who want better results from tools like ChatGPT, Gemini, Midjourney and other AI tools. Instead of starting from a blank screen, you can choose prompts for business messages, Instagram captions, product photos, resumes, study notes, YouTube scripts and Hindi/Hinglish marketing content.
            </p>
            
            <h3 className="font-heading text-xl font-bold text-slate-900 mt-8 mb-4">Why AI prompts matter</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              The quality of your output from AI depends entirely on your input. Using generic questions gives you generic, robotic-sounding answers. Our engineered templates use proven copywriting frameworks and specific instructions to guarantee high-quality, human-sounding results every time.
            </p>
            
            <h3 className="font-heading text-xl font-bold text-slate-900 mt-8 mb-4">Who can use PromptBazaar</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Our library is built specifically for Indian small business owners, social media creators, job seekers, students, real estate agents, and local shopkeepers. If you need to generate text or images quickly without hiring professionals, these prompts are for you.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <Accordion className="w-full">
                {[
                  { q: "What is PromptBazaar?", a: "PromptBazaar is a digital library of ready-to-copy AI prompts designed to help you get better results from ChatGPT, Midjourney, and other AI tools." },
                  { q: "What do I get for ₹199?", a: "You get lifetime access to all 1000+ premium prompts across 25+ categories, 1-click copy functionality, and access to all future updates." },
                  { q: "Can I use free prompts?", a: "Yes, we offer a selection of free sample prompts in each category so you can test the quality before upgrading to All Access." },
                  { q: "Are the prompts original?", a: "Yes, our team of AI experts and copywriters test and engineer every prompt to ensure high-quality outputs." },
                  { q: "Do I need ChatGPT Plus?", a: "No! Most of our text prompts are optimized to work great with free tools like ChatGPT (GPT-3.5/4o-mini) and Google Gemini." },
                  { q: "How do I access prompts after payment?", a: "Immediately after successful payment, your account will be upgraded. You can log in and access your fully unlocked Prompt Library." }
                ].map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border-b border-slate-100 last:border-0 px-6">
                    <AccordionTrigger className="text-left font-semibold text-slate-800 py-4 hover:no-underline hover:text-primary">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

        </div>
      </section>

      {/* MOBILE STICKY CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 p-4 bg-white/90 backdrop-blur-md border-t border-slate-200 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <Button asChild size="lg" className="w-full bg-gradient-to-r from-primary to-accent text-white shadow-md">
          <Link href="/pricing">Unlock All Access ₹199</Link>
        </Button>
      </div>
    </div>
  );
}

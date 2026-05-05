export function categoryIntro(name: string) {
  return `${name} is built for Indian users who want practical AI help without learning complicated prompt engineering. This category explains what to ask ChatGPT, Gemini or image tools so you can get a cleaner first draft for marketing, content, planning or communication. The prompts are written in friendly Indian English, and where useful they include Hindi or Hinglish phrasing that sounds natural for local audiences.

These prompts help you move faster, but they are not magic guarantees. You should always review facts, prices, offers, claims and sensitive advice before publishing. Free users can try selected samples to understand the style and output quality. Premium users unlock the complete set, including deeper prompts, variations, examples and ready-to-copy workflows.

Before/after examples matter because they show how a vague instruction can become a clearer, more useful prompt. A small change in context, tone, audience or output format can make the AI result easier to use. Use the samples as a starting point, add your business details, and keep improving the prompt based on the result you need.`;
}

export function categoryFaqs(categoryName: string) {
  return [
    { question: `Who should use ${categoryName}?`, answer: `This category is useful for Indian users who want faster first drafts for business, content, study or creative work.` },
    { question: "Can I use these prompts with ChatGPT and Gemini?", answer: "Most text prompts work with ChatGPT and Gemini. Image prompts can be adapted for Midjourney, DALL-E and other image tools." },
    { question: "What do free users get?", answer: "Free users can view selected sample prompts and understand the style before unlocking the full premium vault." },
    { question: "What does premium access include?", answer: "Premium access unlocks full prompt text, more prompt variations, organised packs and future additions under the all-access plan." },
    { question: "Do prompts guarantee results?", answer: "No. Prompts save time and improve drafts, but you should review every output and adapt it to your real context." },
  ];
}

export function productFaqs(title: string) {
  return [
    { question: `What is included in ${title}?`, answer: "The pack includes ready-to-copy prompts, free samples, premium prompts, use cases and metadata designed for practical AI workflows." },
    { question: "Who is this prompt pack for?", answer: "It is for Indian users who want clearer AI outputs without writing every prompt from scratch." },
    { question: "Can I edit the prompts?", answer: "Yes. Add your business details, audience, tone, city, product and platform before using the output." },
    { question: "Is this a digital product?", answer: "Yes. PromptBazaar sells digital prompt access. Review all AI outputs before publishing." },
  ];
}

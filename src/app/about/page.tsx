export const metadata = {
  title: "About PromptBazaar | AI Prompt Marketplace for India",
  description: "Learn how PromptBazaar helps Indian businesses, creators, students and job seekers use ready-to-copy AI prompts responsibly.",
};

export default function AboutPage() {
  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
        <h1 className="font-heading text-4xl font-bold mb-8 text-slate-900">About PromptBazaar</h1>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">
          Generative AI is changing how the world works, but not everyone has the time to become a &quot;Prompt Engineer.&quot; At PromptBazaar, we believe AI should be accessible, easy to use, and immediately useful for everyone—especially in India.
        </p>
        
        <h2 className="font-heading text-2xl font-bold mt-12 mb-4 text-slate-900">Our Mission</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          We want to help 1 million Indian small businesses, creators, students, and job seekers leverage AI to save time and grow. We do this by providing high-quality, pre-tested, ready-to-copy prompts that get results instantly. No more staring at a blank chat window wondering what to type.
        </p>

        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 my-12 shadow-sm">
          <h3 className="font-heading text-xl font-bold mb-4 text-primary">Why we built this</h3>
          <ul className="space-y-4 text-slate-600">
            <li><strong className="text-slate-900">Time is money:</strong> Figuring out the exact wording to get AI to do what you want takes hours. We did the hard work for you.</li>
            <li><strong className="text-slate-900">Language barriers:</strong> Most prompts online are made for the US market. We include Hindi and Hinglish prompts designed for Indian audiences.</li>
            <li><strong className="text-slate-900">Affordability:</strong> We rejected the monthly subscription model. Pay once, use forever.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

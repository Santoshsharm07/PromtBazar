"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Input } from "@/components/ui/input";
import { products } from "@/lib/mock-data";

export function FreePromptsClient() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const freeSamples = products.flatMap((p) => p.samplePrompts.map((sp) => ({ ...sp, packTitle: p.title, tools: p.tools }))).slice(0, 10);

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-slate-900">Free AI Prompts for ChatGPT, Business, Study, Instagram and Image Generation</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            Test practical free prompt samples for ChatGPT, Gemini, Midjourney-style image workflows, business messages, study planning, Instagram captions and more.
          </p>

          {!submitted ? (
            <div className="bg-white p-8 rounded-3xl max-w-md mx-auto border border-primary/20 shadow-xl relative overflow-hidden bg-gradient-to-br from-white to-primary/5">
              <div className="relative z-10">
                <h2 className="font-semibold text-xl mb-2 text-slate-900">Get 50+ Bonus Free Prompts</h2>
                <p className="text-sm text-slate-500 mb-6">Enter your email to get a starter kit. Use every prompt as a draft and review the AI output before publishing.</p>
                <form
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const response = await fetch("/api/leads/free-sample", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email, source: "free_prompts_page", interested_category: "free-samples" }),
                    });
                    setSubmitted(response.ok);
                  }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input type="email" placeholder="Enter your email" className="pl-10 bg-white border-slate-200" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent border-0 text-white shadow-md font-semibold">Send Me Free Prompts</Button>
                </form>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 p-8 rounded-3xl max-w-md mx-auto border border-emerald-200 shadow-sm">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h2 className="font-semibold text-xl mb-2 text-emerald-900">Success!</h2>
              <p className="text-sm text-emerald-700">Your free prompt starter kit request is saved.</p>
            </div>
          )}
        </div>

        <section className="mb-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-5"><h2 className="font-semibold">How to use free prompts</h2><p className="mt-2 text-sm text-slate-600">Copy a prompt, add your real details, run it in your AI tool, then edit the answer.</p></div>
          <div className="rounded-xl border border-slate-200 p-5"><h2 className="font-semibold">Why some prompts are premium</h2><p className="mt-2 text-sm text-slate-600">Premium packs include deeper workflows, more variations and organised prompt libraries.</p></div>
          <div className="rounded-xl border border-slate-200 p-5"><h2 className="font-semibold">Categories included</h2><p className="mt-2 text-sm text-slate-600">Business, images, Instagram, resumes, students, restaurants, real estate and Hinglish prompts.</p></div>
        </section>

        <div className="space-y-12">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-heading text-2xl font-bold text-slate-900">10 Ready-to-use Free Samples</h2>
            <div className="h-px bg-slate-200 flex-1" />
          </div>
          <div className="grid gap-6">
            {freeSamples.map((prompt, index) => (
              <div key={index} className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold px-2 py-1 bg-slate-100 rounded text-slate-600 uppercase tracking-wider">{prompt.packTitle}</span>
                      <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded uppercase tracking-wider">{prompt.tools[0]}</span>
                    </div>
                    <h3 className="font-semibold text-xl text-slate-900">{prompt.title}</h3>
                  </div>
                  <CopyButton text={prompt.text} className="shrink-0" />
                </div>
                <div className="bg-slate-50 p-4 md:p-6 rounded-xl border border-slate-100">
                  <p className="font-mono text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">{prompt.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center pt-12 pb-8">
            <h2 className="font-heading text-3xl font-bold mb-4 text-slate-900">Want the full prompt vault?</h2>
            <p className="text-slate-600 mb-8">Unlock all premium prompts for a one-time digital product payment of ₹199.</p>
            <Button asChild size="lg" className="bg-gradient-to-r from-primary to-accent border-0 text-white shadow-md font-bold">
              <Link href="/pricing">Unlock All Access</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

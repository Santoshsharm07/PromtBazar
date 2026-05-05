"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-mesh z-0 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 text-sm mb-8"
        >
          <span className="text-primary font-bold uppercase tracking-wider text-[10px]">Unlock 1000+ Premium Prompts</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-tight text-slate-900"
        >
          India’s AI Prompt Bazaar for{" "}
          <span className="text-gradient">Business & Creators</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Get ready-to-copy ChatGPT, Gemini, Midjourney and image generation prompts with real before/after examples. Start free or unlock the full vault for ₹199.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <Button asChild size="lg" className="h-14 px-8 text-base bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity border-0 w-full sm:w-auto group text-white font-bold shadow-lg">
            <Link href="/pricing">
              Unlock All Prompts ₹199
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base bg-white border-slate-200 hover:bg-slate-50 w-full sm:w-auto text-slate-700">
            <Link href="/free-ai-prompts">
              Explore Free Prompts
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Floating showcase cards */}
          {[
            { title: "Instagram Caption Hook", tool: "ChatGPT", desc: "Write an Instagram caption starting with an unpopular opinion..." },
            { title: "Cyberpunk Sneaker", tool: "Midjourney", desc: "A high-end product photography shot of a red sneaker, floating..." },
            { title: "Hinglish Sales Offer", tool: "Gemini", desc: "Write a Sales Message in Hinglish for my clothing store..." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl text-left transform md:-translate-y-4 hover:-translate-y-6 transition-all duration-300 border border-slate-200 shadow-sm hover:shadow-xl">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 rounded text-slate-500 uppercase tracking-wider">{item.tool}</span>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

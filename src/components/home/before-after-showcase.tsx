"use client";

import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function BeforeAfterShowcase() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-2">
          <ImageIcon className="w-3 h-3" /> Image Prompts
        </div>
        <h3 className="font-heading text-2xl font-bold text-slate-900">Transform your product photos</h3>
        <p className="text-slate-500 text-sm">
          See the difference between a basic prompt and a PromptBazaar engineered prompt. 
        </p>
        
        <div className="pt-4 space-y-4">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="text-xs font-bold text-slate-400 mb-1 uppercase">Basic Prompt</div>
            <div className="font-mono text-sm text-slate-600">&quot;A red sneaker.&quot;</div>
          </div>
          
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl border border-primary/20">
            <div className="text-xs font-bold text-primary mb-1 uppercase flex justify-between">
              <span>PromptBazaar Premium</span>
              <span className="bg-white px-2 rounded shadow-sm text-[10px]">MIDJOURNEY</span>
            </div>
            <div className="font-mono text-sm text-slate-700">
              &quot;A high-end product photography shot of a red sneaker, floating above a neon-lit cyberpunk street, moody lighting, 8k resolution, photorealistic.&quot;
            </div>
          </div>
        </div>

        <Button asChild className="mt-4 bg-slate-900 hover:bg-slate-800 text-white w-full sm:w-auto">
          <Link href="/category/image-generation">
            Unlock Image Prompts <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex items-center justify-center">
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-slate-500 shadow-sm">
            BEFORE
          </div>
          <div className="text-slate-400 font-medium text-sm">Basic Image Result</div>
        </div>
        
        <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl overflow-hidden border border-primary/20 shadow-md flex items-center justify-center">
          <div className="absolute top-3 left-3 bg-primary text-white px-2 py-1 rounded text-[10px] font-bold shadow-sm">
            AFTER
          </div>
          <div className="text-primary font-bold text-lg">Stunning Photorealistic Result</div>
        </div>
      </div>
    </div>
  );
}

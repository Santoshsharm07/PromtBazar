import Link from "next/link";
import { PromptPack } from "@/types";
import { Star, Lock, Unlock } from "lucide-react";

export function PromptPackCard({ pack }: { pack: PromptPack }) {
  return (
    <Link href={`/prompt/${pack.slug}`} className="block group h-full">
      <div className="glass-card h-full flex flex-col overflow-hidden border-slate-200 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
        {/* Thumbnail Placeholder */}
        <div className="h-48 bg-slate-50 relative w-full overflow-hidden flex items-center justify-center border-b border-slate-100">
           {/* Soft gradient background instead of dark grid */}
           <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
           <span className="relative z-10 font-heading font-bold text-2xl text-slate-300 px-4 text-center">{pack.title}</span>
           
           <div className="absolute top-4 left-4 flex gap-2">
             <span className="px-2 py-1 bg-white/90 backdrop-blur-md rounded-md text-xs font-semibold text-slate-700 shadow-sm">
               {pack.language === "Hindi/Hinglish" ? "🇮🇳 Hinglish" : "🇬🇧 English"}
             </span>
             <span className="px-2 py-1 bg-gradient-to-r from-primary to-accent rounded-md text-xs font-semibold text-white shadow-sm">
               {pack.tools[0]}
             </span>
           </div>
        </div>

        <div className="p-6 flex flex-col flex-1 bg-white">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
              {pack.category.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
            </span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-semibold text-slate-700">{pack.rating}</span>
            </div>
          </div>

          <h3 className="font-heading font-bold text-lg text-slate-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">{pack.title}</h3>
          <p className="text-sm text-slate-500 mb-6 line-clamp-2 flex-1">{pack.shortDescription}</p>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
               <Unlock className="w-4 h-4 text-emerald-500" />
               <span>{pack.freePromptCount} free</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
               <Lock className="w-4 h-4 text-slate-400" />
               <span>{pack.lockedPromptsCount} premium</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

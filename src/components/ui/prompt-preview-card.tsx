import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import Link from "next/link";

interface PromptPreviewCardProps {
  title: string;
  category: string;
  tool: string;
  text?: string;
  isLocked?: boolean;
}

export function PromptPreviewCard({ title, category, tool, text, isLocked = false }: PromptPreviewCardProps) {
  return (
    <div className="glass-card p-6 border-slate-200 relative overflow-hidden group">
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-500 rounded uppercase tracking-wider">
              {category}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded uppercase tracking-wider">
              {tool}
            </span>
          </div>
          <h3 className="font-semibold text-slate-900 text-lg">{title}</h3>
        </div>
        {!isLocked && text && <CopyButton text={text} className="bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900" />}
      </div>

      <div className="relative">
        {isLocked ? (
          <>
            <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-400 blur-[3px] select-none">
              Write a detailed and highly converting 30-day WhatsApp sales campaign for my local electronics business. Include special weekend offers...
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] rounded-xl z-20">
              <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 text-center max-w-[250px]">
                <Lock className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700 mb-3">Premium prompt locked</p>
                <Button asChild size="sm" className="w-full bg-gradient-to-r from-primary to-accent text-white shadow-md">
                  <Link href="/pricing">Unlock All Access</Link>
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-sm text-slate-700 border border-slate-100 leading-relaxed whitespace-pre-wrap">
            {text || "Sample prompt text goes here..."}
          </div>
        )}
      </div>
    </div>
  );
}

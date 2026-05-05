"use client";

import { motion } from "framer-motion";
import { Search, Image as ImageIcon, Briefcase, FileText, Lock } from "lucide-react";

export function HeroPromptMockup() {
  return (
    <div className="relative w-full max-w-lg mx-auto md:ml-auto select-none">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent rounded-[3rem] blur-3xl -z-10 transform rotate-12" />
      
      {/* Search Bar Mockup */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4 rounded-full flex items-center gap-3 mb-6 relative z-10 shadow-lg border-white/50 bg-white/80 backdrop-blur-md"
      >
        <Search className="w-5 h-5 text-slate-400 ml-2" />
        <span className="text-slate-400 text-sm font-medium">Search prompts for Instagram, business, images...</span>
        <div className="ml-auto bg-primary text-white text-xs px-3 py-1.5 rounded-full font-semibold">
          Search
        </div>
      </motion.div>

      {/* Floating Cards */}
      <div className="space-y-4 relative z-10">
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
          className="glass-card p-4 rounded-2xl shadow-md mr-12 bg-white"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg text-green-600">
              <Briefcase className="w-4 h-4" />
            </div>
            <span className="font-semibold text-slate-800 text-sm">WhatsApp Sales Offer</span>
          </div>
          <p className="text-xs text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100 line-clamp-2">
            Write a Diwali sales message in Hinglish for my clothing store. It should be enthusiastic...
          </p>
        </motion.div>

        <motion.div 
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          className="glass-card p-4 rounded-2xl shadow-lg ml-8 relative bg-white border-l-4 border-l-primary"
        >
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                <ImageIcon className="w-4 h-4" />
              </div>
              <span className="font-semibold text-slate-800 text-sm">AI Product Photo</span>
            </div>
            <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded">MIDJOURNEY</span>
          </div>
          <p className="text-xs text-slate-500 font-mono bg-slate-50 p-2 rounded border border-slate-100 mb-2 line-clamp-1">
            A high-end product photography shot of a red sneaker...
          </p>
          <div className="flex gap-2">
            <div className="flex-1 h-12 bg-slate-200 rounded-lg overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-slate-400">BEFORE</div>
            </div>
            <div className="flex-1 h-12 bg-gradient-to-br from-primary/30 to-accent/30 rounded-lg overflow-hidden relative">
               <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-primary">AFTER</div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="glass-card p-4 rounded-2xl shadow-md mr-4 ml-4 bg-white/60 backdrop-blur-sm relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-slate-900/5 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <div className="bg-white px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 text-xs font-bold text-slate-700">
              <Lock className="w-3 h-3 text-primary" /> Premium Locked
            </div>
          </div>
          <div className="flex items-center gap-3 mb-2 opacity-50">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <FileText className="w-4 h-4" />
            </div>
            <span className="font-semibold text-slate-800 text-sm">Resume Improver</span>
          </div>
          <div className="h-10 bg-slate-100 rounded opacity-50"></div>
        </motion.div>
      </div>

      {/* Stats Badge */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 flex gap-4"
      >
        <div>
          <div className="text-xl font-black text-slate-900">1000+</div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Prompts</div>
        </div>
        <div className="w-px bg-slate-200"></div>
        <div>
          <div className="text-xl font-black text-primary">₹199</div>
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Lifetime</div>
        </div>
      </motion.div>
    </div>
  );
}

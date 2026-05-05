import Link from "next/link";
import { Globe, MessageSquare } from "lucide-react";
import { categories } from "@/lib/mock-data";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <span className="font-heading font-bold text-xl tracking-tight text-slate-900">PromptBazaar</span>
            </Link>
            <p className="text-slate-500 mb-6 max-w-sm">
              Ready-to-copy AI prompts for business, creators, students and image generation. Unlock the full vault and save hours of work.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-50 hover:text-primary transition-colors cursor-pointer text-slate-400">
                <Globe className="w-5 h-5" />
                <span className="sr-only">Social</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center hover:bg-slate-50 hover:text-primary transition-colors cursor-pointer text-slate-400">
                <MessageSquare className="w-5 h-5" />
                <span className="sr-only">Social</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-slate-800">Top Categories</h3>
            <ul className="space-y-3">
              {categories.slice(0, 5).map(cat => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.slug}`} className="text-sm text-slate-500 hover:text-primary transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-slate-800">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-slate-500 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/pricing" className="text-sm text-slate-500 hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/blog" className="text-sm text-slate-500 hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-sm text-slate-500 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-slate-800">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="/terms" className="text-sm text-slate-500 hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-sm text-slate-500 hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/refund-policy" className="text-sm text-slate-500 hover:text-primary transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} PromptBazaar. All rights reserved.
          </p>
          <div className="flex gap-4">
            <span className="text-xs font-medium text-slate-500 bg-slate-200/50 px-2.5 py-1 rounded-md">🇮🇳 Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

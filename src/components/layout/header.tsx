import Link from "next/link";
import { Lock, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/85 shadow-sm backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex min-w-0 items-center gap-8">
          <Link href="/" className="group flex min-w-0 items-center gap-2">
            <span className="truncate font-heading text-xl font-bold tracking-tight text-slate-950">
              PromptBazaar
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/prompts" className="transition-colors hover:text-primary">Prompts</Link>
            <Link href="/category/small-business" className="transition-colors hover:text-primary">Categories</Link>
            <Link href="/free-ai-prompts" className="transition-colors hover:text-primary">Free Prompts</Link>
            <Link href="/pricing" className="transition-colors hover:text-primary">Pricing</Link>
            <Link href="/blog" className="transition-colors hover:text-primary">Blog</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-4 md:flex">
            <Link href="/login" className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950">
              Login
            </Link>
            <Button asChild className="h-9 rounded-full bg-gradient-to-r from-primary to-accent px-4 text-white shadow-md">
              <Link href="/pricing">
                <Lock className="size-4" />
                Unlock ₹199
              </Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger className="md:hidden" render={<Button variant="ghost" size="icon" className="text-slate-600" />}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="border-l-slate-200 bg-white">
              <div className="mt-8 flex flex-col gap-6">
                <Link href="/prompts" className="text-lg font-medium text-slate-800">Prompts</Link>
                <Link href="/category/small-business" className="text-lg font-medium text-slate-800">Categories</Link>
                <Link href="/free-ai-prompts" className="text-lg font-medium text-slate-800">Free Prompts</Link>
                <Link href="/pricing" className="text-lg font-medium text-slate-800">Pricing</Link>
                <Link href="/blog" className="text-lg font-medium text-slate-800">Blog</Link>
                <div className="my-2 h-px bg-slate-200" />
                <Link href="/login" className="text-lg font-medium text-slate-800">Login</Link>
                <Button asChild className="h-11 rounded-xl bg-gradient-to-r from-primary to-accent text-white shadow-md">
                  <Link href="/pricing">
                    <Lock className="size-4" />
                    Unlock All Access ₹199
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

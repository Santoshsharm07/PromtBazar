"use client";

import { useState } from "react";
import { products, categories } from "@/lib/mock-data";
import { PromptPackCard } from "@/components/ui/prompt-pack-card";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="font-heading text-4xl font-bold mb-4">Prompt Marketplace</h1>
          <p className="text-muted-foreground text-lg">Browse our entire collection of premium AI prompt packs.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden md:block w-64 shrink-0 space-y-8">
            <div>
              <h3 className="font-semibold mb-4 text-slate-800">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={`text-sm w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === null ? "bg-primary/10 text-primary font-medium" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
                  >
                    All Categories
                  </button>
                </li>
                {categories.map(cat => (
                  <li key={cat.id}>
                    <button 
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`text-sm w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat.slug ? "bg-primary/10 text-primary font-medium" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Search prompts..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white border-slate-200 shadow-sm"
                />
              </div>
              
              {/* Mobile Filter */}
              <Sheet>
                <SheetTrigger className="md:hidden" render={<Button variant="outline" className="bg-white border-slate-200 shadow-sm" />}>
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                </SheetTrigger>
                <SheetContent className="bg-white border-l-slate-200">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-8">
                    <h3 className="font-semibold mb-4 text-slate-800">Categories</h3>
                    <ul className="space-y-2">
                      <li>
                        <button 
                          onClick={() => setSelectedCategory(null)}
                          className={`text-sm w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === null ? "bg-primary/10 text-primary font-medium" : "text-slate-600 hover:bg-slate-50"}`}
                        >
                          All Categories
                        </button>
                      </li>
                      {categories.map(cat => (
                        <li key={cat.id}>
                          <button 
                            onClick={() => setSelectedCategory(cat.slug)}
                            className={`text-sm w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat.slug ? "bg-primary/10 text-primary font-medium" : "text-slate-600 hover:bg-slate-50"}`}
                          >
                            {cat.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white shadow-sm rounded-3xl border border-slate-200">
                <h3 className="font-semibold text-xl mb-2 text-slate-800">No packs found</h3>
                <p className="text-slate-500">Try adjusting your search or filters.</p>
                <Button variant="link" onClick={() => { setSearchTerm(""); setSelectedCategory(null); }} className="mt-4 text-primary">
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(pack => (
                  <PromptPackCard key={pack.id} pack={pack} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

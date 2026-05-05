"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 text-center">
      <div>
        <h1 className="font-heading text-3xl font-bold text-slate-900">Something went wrong</h1>
        <p className="mt-3 text-slate-600">Please retry. If this continues, contact support.</p>
        <Button onClick={reset} className="mt-6">Try again</Button>
      </div>
    </div>
  );
}

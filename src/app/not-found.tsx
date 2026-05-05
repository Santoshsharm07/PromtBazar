import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 text-center">
      <div>
        <h1 className="font-heading text-5xl font-bold text-slate-900">404</h1>
        <p className="mt-3 text-slate-600">This page is not available.</p>
        <Button asChild className="mt-6"><Link href="/">Go home</Link></Button>
      </div>
    </div>
  );
}

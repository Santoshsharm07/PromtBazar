import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "Payment Failed | PromptBazaar",
  description: "Your PromptBazaar payment was cancelled or could not be verified.",
  path: "/payment/failed",
});

export default function PaymentFailedPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-white px-4 py-20">
      <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-red-50 p-8 text-center shadow-md">
        <XCircle className="mx-auto mb-6 size-16 text-red-500" />
        <h1 className="font-heading mb-4 text-3xl font-bold text-slate-900">Payment failed or cancelled</h1>
        <p className="mb-8 text-slate-600">No premium access was granted. You can try again, or contact support if money was deducted.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button asChild className="h-12"><Link href="/pricing">Try Again</Link></Button>
          <Button asChild variant="outline" className="h-12 bg-white"><Link href="/refund">Contact Support</Link></Button>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { CheckCircle, Library, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { seoMetadata } from "@/lib/seo/metadata";

export const metadata = seoMetadata({
  title: "Payment Successful | PromptBazaar",
  description: "Your PromptBazaar All Access Pass is unlocked.",
  path: "/payment/success",
});

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-white px-4 py-20">
      <div className="w-full max-w-lg rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center shadow-md">
        <CheckCircle className="mx-auto mb-6 size-16 text-emerald-500" />
        <h1 className="font-heading mb-4 text-3xl font-bold text-slate-900">Payment successful</h1>
        <p className="mb-8 text-slate-600">Your All Access Pass is unlocked. Premium prompts should be available immediately in your dashboard and prompt pages.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button asChild className="h-12"><Link href="/dashboard/library"><Library className="size-4" /> Go to My Library</Link></Button>
          <Button asChild variant="outline" className="h-12 bg-white"><Link href="/prompts"><Sparkles className="size-4" /> Explore Premium Prompts</Link></Button>
        </div>
        <p className="mt-6 text-sm text-emerald-800">Need help? Contact support with your payment email, phone number and Razorpay payment ID.</p>
      </div>
    </div>
  );
}

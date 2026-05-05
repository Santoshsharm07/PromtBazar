import { Lock, FileText, Star } from "lucide-react";
import { products } from "@/lib/mock-data";
import { PromptPackCard } from "@/components/ui/prompt-pack-card";
import { RazorpayCheckoutButton } from "@/components/payments/razorpay-checkout";

export default function DashboardPage() {
  const recommendedPacks = products.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold mb-2 text-slate-900">Welcome back, User</h1>
        <p className="text-slate-500">Here is what is happening with your account.</p>
      </div>

      {/* Upgrade CTA */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-primary/20 shadow-md bg-gradient-to-br from-white to-primary/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Lock className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-slate-900">You are on the Free Plan</h2>
          </div>
          <p className="text-slate-600 max-w-lg">
            Upgrade to the All Access Pass to unlock all 1000+ premium prompts, 1-click copy workflow, and future updates.
          </p>
        </div>
        <div className="w-full shrink-0 md:w-56"><RazorpayCheckoutButton label="Unlock All Access ₹199" /></div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <FileText className="w-6 h-6 text-slate-400 mb-4" />
          <div className="text-3xl font-bold mb-1 text-slate-900">12</div>
          <p className="text-sm text-slate-500">Free Prompts Viewed</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <Star className="w-6 h-6 text-slate-400 mb-4" />
          <div className="text-3xl font-bold mb-1 text-slate-900">0</div>
          <p className="text-sm text-slate-500">Saved Prompts</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <Lock className="w-6 h-6 text-primary mb-4" />
          <div className="text-3xl font-bold mb-1 text-slate-900">1000+</div>
          <p className="text-sm text-slate-500">Locked Prompts</p>
        </div>
      </div>

      {/* Recommended */}
      <div>
        <h2 className="font-heading text-2xl font-bold mb-6 text-slate-900">Recommended for you</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedPacks.map(pack => (
            <PromptPackCard key={pack.id} pack={pack} />
          ))}
        </div>
      </div>
    </div>
  );
}

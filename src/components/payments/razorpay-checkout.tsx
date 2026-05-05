"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type RazorpayResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: { name?: string; email?: string; contact?: string };
  handler: (response: RazorpayResponse) => void;
  modal?: { ondismiss?: () => void };
  theme?: { color?: string };
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

async function loadRazorpayScript() {
  if (window.Razorpay) return true;
  return new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function RazorpayCheckoutButton({
  className,
  label = "Unlock All Access ₹199",
}: {
  className?: string;
  label?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [showContact, setShowContact] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startCheckout() {
    setError("");
    if (!email && !phone && showContact) {
      setError("Enter email or phone to continue.");
      return;
    }
    setLoading(true);
    try {
      const scriptReady = await loadRazorpayScript();
      if (!scriptReady || !window.Razorpay) throw new Error("Razorpay checkout could not load.");

      const orderResponse = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email || undefined, phone: phone || undefined }),
      });
      const orderPayload = await orderResponse.json();
      if (!orderResponse.ok) {
        if (!showContact) {
          setShowContact(true);
          setLoading(false);
          return;
        }
        throw new Error(orderPayload.error?.message || "Unable to create order.");
      }

      const { order, razorpay } = orderPayload.data;
      const checkout = new window.Razorpay({
        key: razorpay.key_id,
        amount: razorpay.amount,
        currency: razorpay.currency,
        name: razorpay.name,
        description: razorpay.description,
        order_id: razorpay.order_id,
        prefill: razorpay.prefill,
        theme: { color: "#6d28d9" },
        modal: {
          ondismiss: () => router.push("/payment/failed?reason=cancelled"),
        },
        handler: async (response) => {
          const verifyResponse = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              order_id: order.id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          if (!verifyResponse.ok) {
            router.push("/payment/failed?reason=verification");
            return;
          }
          router.push("/payment/success");
          router.refresh();
        },
      });
      checkout.open();
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Payment could not start.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={className}>
      {showContact && (
        <div className="mb-3 grid gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-2">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="h-10 pl-9" />
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone" className="h-10 pl-9" />
          </div>
        </div>
      )}
      {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
      <Button type="button" disabled={loading} onClick={startCheckout} className="w-full bg-gradient-to-r from-primary to-accent text-white shadow-md">
        <Lock className="size-4" />
        {loading ? "Starting checkout..." : label}
      </Button>
    </div>
  );
}

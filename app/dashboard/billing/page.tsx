"use client";

import { useUser } from "@clerk/nextjs";
import { useState } from "react";

export default function BillingPage() {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const currentPlan = (user?.publicMetadata?.plan as string) || "free";

  async function startCheckout(plan: string, mode: "subscription" | "payment", seatCount?: number) {
    setLoading(true);
    const res = await fetch("/api/stripe/create-checkout-session", {
      method: "POST",
      body: JSON.stringify({ plan, mode, seatCount }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.url) window.location.href = data.url;
  }

  async function openPortal() {
    setLoading(true);
    const res = await fetch("/api/stripe/create-portal-session", {
      method: "POST",
    });
    const data = await res.json();
    setLoading(false);
    if (data.url) window.location.href = data.url;
  }

  return (
    <div className="min-h-screen px-8 py-12 bg-gradient-to-br from-[#f8fafc] to-[#e4e9f2]">
      <h1 className="text-3xl font-semibold mb-2">Billing & Subscription</h1>
      <p className="text-gray-600 mb-8">
        Current plan: <span className="font-medium uppercase">{currentPlan}</span>
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl">
        {/* Free is just informational */}

        {/* Pro Plan */}
        <div className="bg-white/80 border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-1">Pro</h2>
          <p className="text-gray-500 mb-4">$15/mo — for solo professionals</p>
          <ul className="text-sm text-gray-700 space-y-1 mb-6">
            <li>✓ Unlimited smart cards</li>
            <li>✓ Custom branding</li>
            <li>✓ Analytics & media</li>
          </ul>
          <button
            disabled={loading || currentPlan === "pro" || currentPlan === "business"}
            onClick={() => startCheckout("pro", "subscription")}
            className="w-full py-2.5 rounded-xl bg-blue-600 text-white disabled:opacity-50"
          >
            {currentPlan === "pro" || currentPlan === "business" ? "Already Active" : "Upgrade to Pro"}
          </button>
        </div>

        {/* Business */}
        <div className="bg-white/80 border rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-1">Business</h2>
          <p className="text-gray-500 mb-4">$30/mo base (includes 10 seats) + seats</p>
          <ul className="text-sm text-gray-700 space-y-1 mb-6">
            <li>✓ Team management</li>
            <li>✓ Shared branding & templates</li>
            <li>✓ Team analytics</li>
          </ul>
          <button
            disabled={loading || currentPlan === "business"}
            onClick={() => startCheckout("business", "subscription", 10)}
            className="w-full py-2.5 rounded-xl bg-purple-600 text-white disabled:opacity-50"
          >
            {currentPlan === "business" ? "Business Active" : "Upgrade to Business"}
          </button>
        </div>

        {/* Add-ons */}
        <div className="bg-white/80 border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-1">Add-ons</h2>
            <p className="text-gray-500 mb-4">One-time purchases</p>
            <button disabled={loading} onClick={() => startCheckout("nfc", "payment")} className="w-full py-2 mb-3 rounded-xl border text-blue-700 hover:bg-blue-50">
              Buy NFC Card
            </button>
            <button disabled={loading} onClick={() => startCheckout("custom_domain", "payment")} className="w-full py-2 mb-3 rounded-xl border text-blue-700 hover:bg-blue-50">
              Buy Custom Domain Setup
            </button>
          </div>
          <button disabled={loading} onClick={openPortal} className="w-full py-2.5 mt-4 rounded-xl border text-gray-700 hover:bg-gray-50">
            Manage Billing in Stripe
          </button>
        </div>
      </div>
    </div>
  );
}

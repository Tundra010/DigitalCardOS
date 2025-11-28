"use client";

import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const plans = [
  {
    name: "Free",
    price: "$0",
    tagline: "Perfect to get started",
    tier: "free",
    highlight: false,
    popular: false,
    features: ["1 smart digital card", "Basic QR link sharing", "Basic themes", "Save contact (VCF)"],
    priceId: null,
  },
  {
    name: "Pro",
    price: "$15/mo",
    tagline: "For professionals and creators",
    tier: "pro",
    highlight: true,
    popular: true,
    features: [
      "Unlimited smart cards",
      "Custom branding & colors",
      "Video intro & photo gallery",
      "Advanced analytics",
      "Custom QR theme, logo, download",
      "Apple Wallet pass support",
      "Multiple social & CTA actions",
      "Google Maps location embed",
    ],
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY!,
  },
  {
    name: "Business",
    price: "$30/mo",
    tagline: "Teams, agencies, real-estate offices",
    tier: "business",
    highlight: false,
    popular: false,
    features: [
      "Up to 10 team members",
      "Central admin dashboard",
      "Lead capture & CRM export",
      "Brand lock & team templates",
      "Custom domains (whitelabel)",
      "Bulk NFC card ordering",
      "Priority support & onboarding",
    ],
    priceId: process.env.NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY!,
  },
];

export default function PricingPage() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (priceId: string) => {
    setLoading(true);
    const stripe = await stripePromise;

    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceId }),
    });

    if (!res.ok) {
      setLoading(false);
      return;
    }

    const session = await res.json();
    await stripe?.redirectToCheckout({ sessionId: session.id });
    setLoading(false);
  };

  return (
    <main className="min-h-screen p-10 bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF]">
      <h1 className="text-4xl font-bold text-center mb-4 text-[#0A1A2F]">Choose Your Plan</h1>
      <p className="text-center text-gray-600 mb-10">Unlock advanced features for your Digital Business Card</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => {
          const cardClasses = plan.highlight
            ? "bg-white shadow-2xl border-2 border-blue-200"
            : "bg-white/80 backdrop-blur-xl shadow-xl border border-white/50";

          return (
            <div key={plan.name} className={`${cardClasses} p-8 rounded-xl relative`}>
              {plan.popular && <span className="absolute -top-3 right-4 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">Popular</span>}

              <h2 className="text-2xl font-bold mt-2">{plan.name}</h2>
              <p className="text-3xl font-bold mt-2">{plan.price}</p>
              <p className="text-gray-600 mb-6">{plan.tagline}</p>

              <ul className="space-y-2 mb-6 text-sm">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-700">
                    ✓ {feature}
                  </li>
                ))}
              </ul>

              {plan.priceId ? (
                <button onClick={() => handleCheckout(plan.priceId!)} disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-60">
                  {loading ? "Processing..." : "Upgrade →"}
                </button>
              ) : (
                <button className="w-full bg-gray-300 text-gray-600 py-3 rounded-lg" disabled>
                  Current Plan
                </button>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}

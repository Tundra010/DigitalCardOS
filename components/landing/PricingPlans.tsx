"use client";

import { useState } from "react";
import Link from "next/link";
import { SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";

export default function PricingPlans() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Free",
      priceMonthly: "$0",
      priceYearly: "$0",
      tagline: "Perfect to get started",
      tier: "free",
      highlight: false,
      popular: false,
      features: ["1 smart digital card", "Basic QR link sharing", "Basic themes", "Save contact (VCF)"],
    },
    {
      name: "Pro",
      priceMonthly: "$15/mo",
      priceYearly: "$144/yr ($12/mo)",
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
    },
    {
      name: "Business",
      priceMonthly: "$30/mo",
      priceYearly: "$288/yr ($24/mo)",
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
    },
  ];

  return (
    <section id="pricing" className="py-20 px-6 bg-gradient-to-b from-[#f8fafc] to-[#e4e9f0]">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h2 className="text-4xl font-bold tracking-tight">
          Simple Pricing for DigitalCard<span className="text-blue-600">OS</span>
        </h2>
        <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
          Start free, build your digital card, and unlock powerful features when you&apos;re ready.
        </p>
      </div>

      <div className="flex justify-center items-center mb-10">
        <span className={`mr-2 text-sm font-medium ${!isYearly ? "text-blue-600" : "text-gray-500"}`}>Monthly</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" checked={isYearly} onChange={() => setIsYearly(!isYearly)} />
          <div className="w-12 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:bg-blue-600 relative transition-all duration-300">
            <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white peer-checked:translate-x-6 transition-all" />
          </div>
        </label>
        <span className={`ml-2 text-sm font-medium ${isYearly ? "text-blue-600" : "text-gray-500"}`}>
          Yearly <span className="text-green-600 font-semibold">Save 20%</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-6 border shadow-sm backdrop-blur-xl bg-white/70 hover:shadow-xl transition-all duration-300 ${
              plan.highlight ? "border-blue-500 scale-105 shadow-xl" : "border-gray-200"
            }`}
          >
            {plan.popular && (
              <p className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                Most Popular
              </p>
            )}

            <div className="mb-4">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="text-gray-500 text-sm">{plan.tagline}</p>
            </div>

            <div className="mb-6">
              <span className="text-3xl font-bold">{isYearly ? plan.priceYearly : plan.priceMonthly}</span>
            </div>

            <ul className="space-y-2 text-sm text-gray-700 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-blue-600 mt-[2px]">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <SignedOut>
                <SignUpButton mode="modal">
                  <button
                    className={`w-full py-2.5 rounded-xl font-medium transition-all ${
                      plan.highlight ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-blue-500 text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    Get Started
                  </button>
                </SignUpButton>
              </SignedOut>

              <SignedIn>
                <Link href="/dashboard/billing">
                  <button
                    className={`w-full py-2.5 rounded-xl font-medium transition-all ${
                      plan.highlight ? "bg-blue-600 text-white hover:bg-blue-700" : "border border-blue-500 text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    Upgrade / Manage Plan
                  </button>
                </Link>
              </SignedIn>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center text-gray-500 text-sm mt-10">
        <p>Cancel anytime. Switch or downgrade whenever you need.</p>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

interface PricingToggleProps {
  onToggle: (isYearly: boolean) => void;
}

export default function PricingToggle({ onToggle }: PricingToggleProps) {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="flex items-center justify-center mb-10">
      <div className="relative bg-white/70 backdrop-blur-xl rounded-xl shadow-card p-2 flex">
        <button
          onClick={() => {
            setIsYearly(false);
            onToggle(false);
          }}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition ${!isYearly ? "bg-blue-600 text-white shadow-glow" : "text-gray-500"}`}
        >
          Monthly
        </button>

        <button
          onClick={() => {
            setIsYearly(true);
            onToggle(true);
          }}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition ${isYearly ? "bg-blue-600 text-white shadow-glow" : "text-gray-500"}`}
        >
          Yearly
        </button>
      </div>
    </div>
  );
}

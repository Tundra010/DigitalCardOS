"use client";

import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const items = [
    {
      q: "What is DigitalCardOS?",
      a: "A premium Silver-Blue Frost platform for designing, sharing, and analyzing digital business cards with QR and NFC experiences.",
    },
    {
      q: "Do I need an app?",
      a: "No. Your card opens through any modern browser via link, QR scan, or NFC tap.",
    },
    {
      q: "Can I customize every detail?",
      a: "Yes. Adjust colors, typography, media, links, and layouts to match your brand exactly.",
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. We use encryption, role-based access, and privacy-first infrastructure.",
    },
    {
      q: "How fast can we launch?",
      a: "Most teams ship in under a day using our curated templates and guided onboarding.",
    },
  ];

  return (
    <section className="w-full py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#0B0F19]">Frequently asked questions</h2>
        <p className="text-center text-gray-600 mt-3">
          Explore how DigitalCardOS delivers premium digital identities with zero friction.
        </p>

        <div className="mt-16 space-y-6">
          {items.map((item, index) => (
            <div
              key={item.q}
              className="rounded-2xl bg-white/70 backdrop-blur-xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.05)] cursor-pointer"
              onClick={() => setOpen(open === index ? null : index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">{item.q}</h3>
                <span className="text-2xl text-gray-400">{open === index ? "−" : "+"}</span>
              </div>
              {open === index && <p className="text-gray-600 mt-3">{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

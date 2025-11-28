"use client";
import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const items = [
    {
      q: "What is DigitalCardOS?",
      a: "A premium digital business card platform that helps you share, track, and customize your professional identity.",
    },
    {
      q: "Do I need an app?",
      a: "No — your card works through any browser. Share via link, QR code, or NFC tap.",
    },
    {
      q: "Can I customize my card?",
      a: "Yes. Choose templates, edit colors, upload photos, add links, and more.",
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. Your data is stored securely with encryption and access control.",
    },
  ];

  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold text-gray-900 text-center">Frequently Asked Questions</h2>

        <div className="mt-16 space-y-6">
          {items.map((i, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/70 backdrop-blur-xl border border-white/60 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.05)] cursor-pointer"
              onClick={() => setOpen(open === idx ? null : idx)}
            >
              <h3 className="text-lg font-semibold text-gray-900 flex justify-between">
                {i.q}
                <span>{open === idx ? "-" : "+"}</span>
              </h3>

              {open === idx && <p className="text-gray-500 mt-3">{i.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { BarChart3, Download, Palette, QrCode } from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const features = [
  {
    title: "Instant Sharing",
    icon: QrCode,
    short: "Share via QR, NFC or smart link.",
    long: "Easily share your digital card using QR scan, NFC tap, or a simple link. Works on any phone — no app needed.",
  },
  {
    title: "Track Scans & Views",
    icon: BarChart3,
    short: "Monitor engagement performance.",
    long: "Track who viewed your card, scanned your QR, and even saved your contact. Get real analytics and insights.",
  },
  {
    title: "Custom Branding",
    icon: Palette,
    short: "Personalize your card style.",
    long: "Logo upload, brand colors, layout style, buttons, and card themes. Make it match your brand identity.",
  },
  {
    title: "Auto-Save to Phone",
    icon: Download,
    short: "Instant contact saving.",
    long: "One-tap save feature lets people instantly save your name, business, phone, and email directly to their contacts.",
  },
];

export default function FeaturesShare() {
  const [selected, setSelected] = useState<(typeof features)[number] | null>(null);

  return (
    <section className="py-20 bg-gradient-to-br from-[#f9fbff] to-[#eef3fb]">
      <div className="text-center mb-6 space-y-2">
        <h2 className="text-3xl font-bold text-gray-900">Why People Choose DigitalCardOS</h2>
        <p className="text-gray-600">Smart. Shareable. Trackable.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
        {features.map((feature, i) => (
          <button
            key={i}
            onClick={() => setSelected(feature)}
            className="p-6 bg-white/70 backdrop-blur-xl rounded-xl border border-white/40 shadow-md hover:shadow-xl transition text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white"
            type="button"
          >
            <feature.icon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900">{feature.title}</h3>
            <p className="text-gray-500 text-sm mt-2">{feature.short}</p>
          </button>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="bg-white/80 backdrop-blur-xl border border-white/60">
          <DialogTitle className="flex items-center gap-2 text-gray-900">
            {selected?.title}
          </DialogTitle>
          <p className="text-gray-600 mt-2">{selected?.long}</p>
        </DialogContent>
      </Dialog>
    </section>
  );
}

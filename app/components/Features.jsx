"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Smartphone, QrCode, Wallet, BarChart3, Cpu } from "lucide-react";
import FeatureModal from "./FeatureModal";

const features = [
  {
    icon: <Wallet size={32} />,
    title: "Add to Apple Wallet",
    desc: "Save your digital card directly in iPhone Wallet.",
    details:
      "Your clients can instantly store your business card in their Apple Wallet. This ensures your brand stays one tap away forever — no app downloads, no friction. Includes dynamic updates when you modify your card.",
  },
  {
    icon: <QrCode size={32} />,
    title: "QR + NFC Sharing",
    desc: "Instant sharing with scan or tap.",
    details:
      "Automatically generate a scannable QR code and optional NFC tag support. This makes sharing effortless — tap, scan, done. Perfect for in-person networking, storefronts, fliers, and vehicle decals.",
  },
  {
    icon: <Cpu size={32} />,
    title: "AI Autofill",
    desc: "Instant card creation using AI.",
    details:
      "Type your business name or website and let AI fill in your name, job title, company, brand color palette, photo suggestions, and more. Saves hours of setup time for new users.",
  },
  {
    icon: <Smartphone size={32} />,
    title: "Responsive Everywhere",
    desc: "Optimized for every device.",
    details:
      "Whether your customer is on iPhone, Samsung, tablet, or desktop, your digital card adapts beautifully with pixel-perfect scaling and animations powered by Framer Motion.",
  },
  {
    icon: <BarChart3 size={32} />,
    title: "Live Analytics",
    desc: "Track views, clicks, and scans.",
    details:
      "See how many people viewed your card, how many scanned your QR, how many clicked on Call, Email, Website, and more. A full analytics dashboard helps you measure engagement in real time.",
  },
  {
    icon: <Sparkles size={32} />,
    title: "White-Label Ready",
    desc: "Sell your own digital card service.",
    details:
      "Agencies can white-label DigitalCardOS with their own domain and branding. Resell unlimited cards to clients with your own pricing, your own dashboard, and your own logo.",
  },
];

export default function Features() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="features" className="py-24 px-6 section-bg">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 dark:text-white"
        >
          Everything You Need, <span className="text-neon">Built In.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
        >
          DigitalCardOS gives you the intelligence, design, and automation your brand deserves.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelected(feature)}
              className="frost-card p-8 rounded-2xl shadow-lg backdrop-blur-xl hover:scale-[1.03] cursor-pointer transition-transform duration-300"
            >
              <div className="text-neon flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <FeatureModal open={!!selected} onClose={() => setSelected(null)} feature={selected || {}} />
    </section>
  );
}

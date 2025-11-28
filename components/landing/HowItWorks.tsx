"use client";

import { motion } from "framer-motion";
import { BarChart3, Share2, Smartphone } from "lucide-react";

const steps = [
  {
    icon: Smartphone,
    title: "Create Your Card",
    desc: "Customize your smart card with brand colors, logo, links & actions.",
  },
  {
    icon: Share2,
    title: "Share Instantly",
    desc: "Share using QR, NFC tap, or your unique card link — no app needed.",
  },
  {
    icon: BarChart3,
    title: "Track Engagement",
    desc: "See views, scans, contact saves and link clicks in real time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#f6f8fa] to-[#e8edf3] text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold"
      >
        How DigitalCardOS Works
      </motion.h2>

      <p className="text-gray-600 mt-2 mb-10">Smart. Fast. Shareable. Trackable.</p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
            className="p-6 bg-white/70 backdrop-blur-xl rounded-xl shadow-md"
          >
            <step.icon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold text-lg">{step.title}</h3>
            <p className="text-gray-500 mt-2 text-sm">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

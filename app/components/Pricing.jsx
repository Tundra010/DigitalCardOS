"use client";

import { motion } from "framer-motion";

const tiers = [
  {
    title: "Identity",
    price: 9,
    desc: "Perfect for individuals.",
    features: ["Apple Wallet Card", "QR + NFC Share", "1 Card Template"],
  },
  {
    title: "Funnel",
    price: 19,
    desc: "For small businesses.",
    features: ["Everything in Identity", "Lead Forms", "Smart Contact Buttons"],
  },
  {
    title: "CardOS",
    price: 29,
    desc: "Full business operating card.",
    features: ["Analytics Dashboard", "Multi-Card Support", "CRM Export"],
  },
  {
    title: "Hybrid Ultra",
    price: 49,
    desc: "For agencies & pros.",
    features: ["White-Label Branding", "AI Autofill", "AI Avatar Assistant"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 section-bg">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 dark:text-white"
        >
          Pricing Built For Everyone
        </motion.h2>

        <p className="mt-4 text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          Flexible plans for creators, businesses, agencies, and power users.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="frost-card rounded-2xl p-8 shadow-xl hover:scale-[1.03] transition-transform"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{tier.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{tier.desc}</p>

              <p className="text-4xl font-bold mt-6">
                ${tier.price}
                <span className="text-lg font-light">/mo</span>
              </p>

              <ul className="mt-6 space-y-2 text-sm text-gray-700 dark:text-gray-300">
                {tier.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>

              <button className="mt-8 w-full py-3 rounded-xl bg-neon text-white glow" onClick={() => (window.location.href = "/signup")}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

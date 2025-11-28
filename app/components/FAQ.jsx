"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    q: "What is a digital business card?",
    a: "A mobile-friendly profile that replaces paper business cards. Customers can save you to Contacts, call you, book services, send messages, and scan your QR instantly.",
  },
  {
    q: "Does it work on iPhone and Android?",
    a: "Yes. iPhone users can add your card to Apple Wallet, and Android users can open your card in Chrome, save your contact, or scan your QR instantly.",
  },
  {
    q: "How do I add my card to Apple Wallet?",
    a: "Tap 'Add to Apple Wallet' → your iPhone opens Wallet → your card is saved permanently as a wallet pass for easy sharing.",
  },
  {
    q: "Do customers need an app to view my card?",
    a: "No apps needed. Your card opens instantly on any phone using Safari or Chrome.",
  },
  {
    q: "What's included in each pricing plan?",
    a: "Identity includes Wallet pass + QR. Funnel adds forms + booking. CardOS includes CRM + analytics. Hybrid Ultra includes AI avatar + white-label.",
  },
  {
    q: "Can I edit my card after publishing?",
    a: "Yes. Every detail is editable at any time. Changes update instantly for customers.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="py-24 px-6 section-bg">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400">
          Still Curious?
        </p>
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white mt-4">
          Frequently <span className="text-neon">Asked</span> Questions
        </h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqData.map((item, i) => {
          const isOpen = open === i;

          return (
            <motion.div
              key={item.q}
              className="rounded-2xl bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-[0_20px_60px_rgba(3,7,18,0.15)]"
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none"
                aria-expanded={isOpen}
              >
                <span
                  className={`font-semibold text-lg transition-colors ${
                    isOpen
                      ? "text-neon drop-shadow-[0_0_12px_rgba(53,201,255,0.6)]"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  {item.q}
                </span>

                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0, color: isOpen ? "#35c9ff" : undefined }}
                  transition={{ duration: 0.25 }}
                >
                  <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="px-6 pb-5"
                  >
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

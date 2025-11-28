"use client";

import { motion } from "framer-motion";

export default function FeatureModal({ open, onClose, feature }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative z-10 w-[90%] max-w-md p-8 frost-card rounded-3xl border border-white/30 shadow-xl"
      >
        <div className="text-neon mb-4 flex justify-center text-4xl">{feature.icon}</div>

        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">{feature.title}</h2>

        <p className="mt-4 text-gray-700 dark:text-gray-300 text-center leading-relaxed">{feature.details}</p>

        <button onClick={onClose} className="mt-6 w-full py-3 rounded-xl bg-neon text-white text-sm glow">
          Close
        </button>
      </motion.div>
    </div>
  );
}

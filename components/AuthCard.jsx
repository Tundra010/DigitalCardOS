"use client";

import { motion } from "framer-motion";

export default function AuthCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: -20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-md w-full p-8 rounded-2xl bg-white/40 backdrop-blur-xl shadow-xl border border-white/30"
    >
      {children}
    </motion.div>
  );
}

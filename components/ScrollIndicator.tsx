"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export default function ScrollIndicator() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHidden(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (hidden) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center text-gray-600"
    >
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="p-3 rounded-full bg-white/60 backdrop-blur-xl border border-white/70 shadow-md">
        <ChevronDown size={26} className="text-blue-500" />
      </motion.div>

      <p className="mt-2 text-sm tracking-wide text-[#0A1A2F]/70">Scroll to explore</p>
    </motion.div>
  );
}

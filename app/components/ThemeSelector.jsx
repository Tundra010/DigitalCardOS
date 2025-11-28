"use client";

import { motion } from "framer-motion";

const THEMES = [
  { id: "frost", label: "Frost Light" },
  { id: "neon", label: "Neon Dark" },
  { id: "minimal", label: "Minimal" },
];

export default function ThemeSelector({ theme, setTheme }) {
  return (
    <div className="inline-flex gap-2 rounded-2xl bg-white/70 dark:bg-black/40 p-1 border border-white/60 dark:border-white/10">
      {THEMES.map((t) => (
        <motion.button
          key={t.id}
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => setTheme(t.id)}
          className={`px-3 py-1.5 text-xs md:text-sm rounded-xl transition-all ${
            theme === t.id ? "bg-neon text-white shadow-md glow" : "text-gray-700 dark:text-gray-300"
          }`}
        >
          {t.label}
        </motion.button>
      ))}
    </div>
  );
}

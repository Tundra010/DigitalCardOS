"use client";

import { motion } from "framer-motion";

const THEMES = [
  { id: "frost", label: "❄️ Frost Light" },
  { id: "neon", label: "💠 Neon Dark" },
  { id: "minimal", label: "⚪ Minimal" },
];

export default function ThemeSwitch({ theme, setTheme }) {
  return (
    <div className="flex items-center gap-2">
      {THEMES.map((item) => (
        <motion.button
          key={item.id}
          onClick={() => setTheme(item.id)}
          whileTap={{ scale: 0.95 }}
          className={`px-3 py-1.5 text-sm rounded-xl transition-all ${
            theme === item.id
              ? "bg-neon text-white shadow-lg glow"
              : "bg-white/70 dark:bg-black/30 text-gray-700 dark:text-gray-300 border border-gray-200"
          }`}
        >
          {item.label}
        </motion.button>
      ))}
    </div>
  );
}

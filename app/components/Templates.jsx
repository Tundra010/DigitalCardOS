"use client";

import { motion } from "framer-motion";

const templates = [
  { name: "Frost Light", className: "bg-white/60 backdrop-blur-xl border border-white/50" },
  { name: "Cyan Neon Dark", className: "bg-black bg-gradient-to-br from-slate-900 to-black border border-slate-700" },
  { name: "Minimal Clean", className: "bg-white border border-gray-200" },
];

export default function Templates() {
  return (
    <section id="templates" className="py-32 px-6 section-bg">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-900 dark:text-white"
        >
          Choose Your Style
        </motion.h2>

        <p className="mt-3 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Beautiful pre-designed themes. Customize everything in the Builder.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
          {templates.map((template, i) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`${template.className} rounded-3xl p-8 shadow-xl hover:scale-[1.03] transition-transform`}
            >
              <div className="h-40 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300" />
              <h3 className="text-xl font-semibold mt-4 text-gray-900 dark:text-white">{template.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Tap to preview</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

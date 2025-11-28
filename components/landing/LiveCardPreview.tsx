/** @jsxImportSource react */
"use client";

import SmartCardCarousel from "@/components/demo/SmartCardCarousel";
import { templates } from "@/data/templates";
import { motion } from "framer-motion";

export default function LiveCardPreview() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#eef3fb] via-[#f9fbff] to-[#e3eaf7]" id="demo">
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900"
        >
          Live Demo Cards
        </motion.h2>
        <p className="text-gray-600 mt-2">Swipe through three sample cards powered by your templates.</p>
      </div>

      <SmartCardCarousel templates={templates} />
    </section>
  );
}

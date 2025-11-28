"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { demoCards } from "@/data/demoCards";

export default function DemoCardSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % demoCards.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeCard = demoCards[index];

  return (
    <div className="w-full py-16 bg-gradient-to-br from-[#E6F1FF] to-[#DAE6FF] flex flex-col items-center px-6">
      <h2 className="text-3xl font-bold mb-2 text-[#0A1A2F] text-center">See DigitalCardOS in Action</h2>
      <p className="text-gray-600 mb-10 text-center">Smart, tap-to-use, modern business identity cards.</p>

      <motion.div
        key={activeCard.id}
        className="relative w-[320px] h-[520px] rounded-3xl shadow-2xl border border-white/30 backdrop-blur-xl cursor-pointer bg-white/60"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.03, rotateX: 4, rotateY: -4 }}
      >
        <div className="p-6 flex flex-col items-center text-center">
          <Image src={activeCard.image} alt={activeCard.name} width={90} height={90} className="rounded-full border-2 shadow-lg object-cover mb-4" />

          <h3 className="text-xl font-bold">{activeCard.name}</h3>
          <p className="text-sm opacity-80">
            {activeCard.title} • {activeCard.company}
          </p>

          <p className="mt-4 text-sm opacity-70 leading-relaxed">{activeCard.bio}</p>

          <div className="flex flex-wrap justify-center gap-2 mt-6 text-sm">
            <button className="action-btn">📞 Call</button>
            <button className="action-btn">💬 Chat</button>
            <button className="action-btn">📅 Book</button>
            <button className="action-btn">🌐 Website</button>
          </div>
        </div>
      </motion.div>

      <div className="flex gap-2 mt-6">
        {demoCards.map((card, i) => (
          <button key={card.id} onClick={() => setIndex(i)} className={`h-2.5 w-2.5 rounded-full transition ${i === index ? "bg-blue-500" : "bg-gray-300"}`} aria-label={`Show card ${card.name}`} />
        ))}
      </div>
    </div>
  );
}

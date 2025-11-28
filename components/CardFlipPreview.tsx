"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface CardFlipPreviewProps {
  form: Record<string, any>;
}

export default function CardFlipPreview({ form }: CardFlipPreviewProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const publicLink = `https://digitalcardos.com/u/${form.username || "username"}`;

  return (
    <motion.div onClick={() => setIsFlipped((prev) => !prev)} className="cursor-pointer select-none flex justify-center mt-10">
      <motion.div
        className="relative w-[280px] h-[460px] rounded-3xl shadow-2xl"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        style={{ perspective: 1000, transformStyle: "preserve-3d" }}
      >
        <AnimatePresence mode="wait">
          {!isFlipped && (
            <motion.div
              key="front"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`absolute inset-0 rounded-3xl p-6 flex flex-col items-center text-center`}
              style={{ backfaceVisibility: "hidden" }}
            >
              <div
                className={`absolute inset-0 rounded-3xl ${
                  form.theme === "frost"
                    ? "bg-white/80 backdrop-blur-xl"
                    : form.theme === "black"
                    ? "bg-black text-white"
                    : form.theme === "blue"
                    ? "bg-gradient-to-br from-blue-600 to-blue-800 text-white"
                    : form.theme === "glass"
                    ? "bg-white/30 backdrop-blur-md"
                    : "bg-white/80"
                }`}
              ></div>
              <div className="relative flex flex-col items-center text-center">
                {form.avatar_url ? (
                  <Image src={form.avatar_url} alt="profile" width={90} height={90} className="rounded-full shadow-lg border object-cover" />
                ) : (
                  <div className="w-[90px] h-[90px] bg-gray-300 rounded-full" />
                )}

                <p className="text-xl font-bold mt-4">{form.full_name || "Your Name"}</p>
                <p className="text-sm opacity-80">
                  {form.title || "Your Title"} {form.company && `• ${form.company}`}
                </p>

                <motion.p className="mt-4 text-xs opacity-70" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {form.bio || "Short professional tagline goes here."}
                </motion.p>

                <motion.div className="mt-auto text-xs opacity-60" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  Tap to Flip →
                </motion.div>
              </div>
            </motion.div>
          )}

          {isFlipped && (
            <motion.div
              key="back"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-3xl p-6 flex flex-col justify-between text-center"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            >
              <div
                className={`absolute inset-0 rounded-3xl ${
                  form.theme === "frost"
                    ? "bg-white/80 backdrop-blur-xl"
                    : form.theme === "black"
                    ? "bg-black text-white"
                    : form.theme === "blue"
                    ? "bg-gradient-to-br from-blue-700 to-blue-900 text-white"
                    : form.theme === "glass"
                    ? "bg-white/30 backdrop-blur-md"
                    : "bg-white/80"
                }`}
              ></div>
              <div className="relative flex flex-col justify-between h-full text-center">
                <div>
                  <p className="text-sm">📧 {form.email || "email@example.com"}</p>
                  <p className="text-sm">📞 {form.phone || "(555) 000-0000"}</p>
                  {form.website && <p className="text-sm mt-1">🔗 {form.website}</p>}
                </div>

                <div className="mt-4 flex justify-center">
                  <Image
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${publicLink}`}
                    alt="QR Code"
                    className="rounded-md shadow"
                    width={120}
                    height={120}
                  />
                </div>

                <motion.a href={publicLink} target="_blank" className="mt-3 text-xs underline opacity-70">
                  Visit Public Card → {publicLink}
                </motion.a>

                <motion.p className="mt-auto text-xs opacity-60" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  ← Tap to Flip Back
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

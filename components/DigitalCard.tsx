"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { apply3DTilt } from "@/lib/tilt";
import { applyMagneticEffect } from "@/lib/magnetic";

export default function DigitalCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const cleanupFns: Array<(() => void) | undefined> = [];
    if (cardRef.current) {
      cleanupFns.push(apply3DTilt(cardRef.current));
    }
    buttonsRef.current.forEach((btn) => {
      if (btn) cleanupFns.push(applyMagneticEffect(btn));
    });

    return () => {
      cleanupFns.forEach((cleanup) => cleanup && cleanup());
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative w-[360px] md:w-[400px] p-10 rounded-[2rem] bg-[#1B1D21] shadow-clay-hybrid border border-[#26282D] transition-transform duration-300"
    >
      <div className="absolute -inset-10 pointer-events-none blur-3xl opacity-40">
        <Image src="/glow.png" alt="glow aura" fill className="object-cover" priority />
      </div>

      <div className="relative flex flex-col items-center z-10">
        <div className="w-32 h-32 rounded-full bg-[#1B1D21] shadow-clay-hybrid flex items-center justify-center mb-6">
          <Image src="/profile.jpg" alt="Emily Carter" width={110} height={110} className="rounded-full object-cover" priority />
        </div>

        <h3 className="text-2xl font-semibold">Emily Carter</h3>
        <p className="text-gray-400 text-lg mt-1">Auto Detailer</p>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-4 text-center">
        {["Call", "Book", "Services"].map((label, idx) => (
          <button
            key={label}
            ref={(el) => (buttonsRef.current[idx] = el)}
            className="py-3 rounded-2xl bg-[#1B1D21] shadow-clay-hybrid hover:shadow-glow-cyan text-white font-medium transition-all duration-300"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-12 w-full h-52 rounded-2xl bg-[#1B1D21] shadow-clay-hybrid border border-[#26282D] flex items-center justify-center">
        <Image src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://digitalcardos.com/emily" alt="QR Code" width={130} height={130} />
      </div>
    </div>
  );
}

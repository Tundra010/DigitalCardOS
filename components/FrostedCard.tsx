"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { apply3DTilt } from "@/lib/tilt";
import Button from "@/components/Button";

export interface CardProps {
  name?: string;
  title?: string;
  phone?: string;
  email?: string;
  website?: string;
}

const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=300&q=80";

export default function FrostedCard({
  name = "Emily Carter",
  title = "Auto Detailer",
  phone = "(555) 987-1234",
  email = "contact@emilycarterpro.com",
  website = "www.emilycarterpro.com",
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    if (cardRef.current) cleanup = apply3DTilt(cardRef.current, { depth: 30 });
    return () => cleanup?.();
  }, []);

  return (
    <div className="relative w-full flex justify-center">
      <div className="absolute -z-10 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-400/40 to-cyan-300/30 blur-3xl opacity-70" />

      <div
        ref={cardRef}
        className="max-w-sm w-[90%] md:w-[420px] p-10 rounded-[1.75rem] bg-white/60 backdrop-blur-xl shadow-lg border border-white/40 transition-transform duration-500 ease-out"
      >
        <div className="flex flex-col items-center text-center">
          <div className="relative w-28 h-28 rounded-full overflow-hidden shadow-lg ring-4 ring-white/30">
            <Image src={DEFAULT_AVATAR} alt={name} fill className="object-cover" priority />
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-[#0A1A2F]">{name}</h3>
          <p className="text-gray-600 text-lg">{title}</p>
          <div className="mt-4 text-sm text-gray-500 space-y-1">
            <p>{phone}</p>
            <p>{email}</p>
            <p className="text-blue-600">{website}</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 text-center">
          <Button label="Call" variant="frost" className="shadow-glow hover:shadow-blue-300/40" />
          <Button label="Book" variant="frost" className="shadow-glow hover:shadow-blue-300/40" />
          <Button label="Services" variant="frost" className="shadow-glow hover:shadow-blue-300/40" />
        </div>

        <div className="mt-10 rounded-xl bg-white/70 backdrop-blur-lg border border-gray-200 p-6 flex items-center justify-center shadow-md hover:shadow-lg transition">
          <Image
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://digitalcardos.com/emilycarter"
            alt="QR Code"
            width={150}
            height={150}
            className="opacity-90"
          />
        </div>
      </div>
    </div>
  );
}

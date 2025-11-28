"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function DigitalCardA1({
  name = "Emily Carter",
  title = "Auto Detailer",
  phone = "123-456-7890",
  servicesLink = "#",
  bookLink = "#",
  qr = "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=demo",
  photo = "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
}) {
  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1 }} className="relative mx-auto">
      <motion.div
        className="rounded-[32px] frost-card p-7 w-[320px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40 backdrop-blur-xl"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full border-4 border-white/50 shadow-xl relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00c6ff44] to-[#0099ff22] blur-xl" />
            <Image src={photo} alt={name} fill className="object-cover rounded-full" sizes="112px" />
          </div>

          <h3 className="text-2xl font-semibold mt-5 text-gray-900">{name}</h3>
          <p className="text-gray-600 -mt-1 text-[15px]">{title}</p>

          <div className="flex gap-2 mt-5">
            <a href={`tel:${phone}`} className="px-4 py-2 rounded-xl bg-white/60 hover:bg-white text-gray-800 text-sm shadow-sm transition-all">
              Call
            </a>
            <a href={bookLink} className="px-4 py-2 rounded-xl bg-white/60 hover:bg-white text-gray-800 text-sm shadow-sm transition-all">
              Book
            </a>
            <a href={servicesLink} className="px-4 py-2 rounded-xl bg-white/60 hover:bg-white text-gray-800 text-sm shadow-sm transition-all">
              Services
            </a>
          </div>

          <div className="mt-6 p-4 bg-white/70 rounded-2xl shadow-inner">
            <Image src={qr} className="w-28 h-28" alt="QR code" width={112} height={112} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function CardPreview({ data, theme }) {
  const themeStyle =
    theme === "frost"
      ? "bg-white/60 border-white/40 text-gray-900"
      : theme === "neon"
      ? "bg-slate-900 border-slate-700 text-white"
      : "bg-white border-gray-300 text-gray-900";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`w-full rounded-3xl p-8 shadow-xl backdrop-blur-xl border ${themeStyle}`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative w-28 h-28 rounded-full border-4 border-blue-400 shadow-lg overflow-hidden">
          {data.photo ? (
            <Image src={data.photo} alt="Profile" fill className="object-cover" sizes="112px" />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </div>

        <h3 className="text-2xl font-semibold mt-4">{data.name || "Your Name"}</h3>
        <p className="text-gray-500 mt-1">{data.title || "Job Title"}</p>
        <p className="text-sm text-gray-400">{data.company || "Company"}</p>

        <div className="flex gap-3 mt-6">
          {data.phone && (
            <a href={`tel:${data.phone}`} className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm shadow">
              Call
            </a>
          )}
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="px-4 py-2 bg-white/70 text-gray-900 rounded-xl text-sm shadow border border-gray-200"
            >
              Email
            </a>
          )}
        </div>

        {data.qr && (
          <div className="mt-6 p-3 rounded-xl bg-white shadow-md">
            <Image src={data.qr} alt="QR code" width={112} height={112} className="w-28 h-28" />
          </div>
        )}
      </div>
    </motion.div>
  );
}

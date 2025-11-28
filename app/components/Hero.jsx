"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-32 pb-40 px-6 relative overflow-hidden section-bg">
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-neon/20 blur-[160px] rounded-full -translate-x-1/2"></div>
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white"
          >
            Your Business,
            <br />
            <span className="text-neon">In One Tap.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg mt-6 text-gray-700 dark:text-gray-300"
          >
            Share your entire brand instantly. Add to Wallet. Save to Contacts. Book. Call. Chat. A business card that
            works <strong>24/7</strong>.
          </motion.p>

          <motion.div
            className="flex gap-4 mt-8 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <button onClick={() => (window.location.href = "/signup")} className="px-6 py-3 rounded-xl bg-neon text-white glow shadow-lg hover:scale-105 transition">
              Build Your Card
            </button>
            <button className="px-6 py-3 rounded-xl frost-card dark:border dark:border-white/10">
              Try Live Demo
            </button>
          </motion.div>
        </div>

        <motion.div
          className="relative flex justify-center"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.div
            className="frost-card rounded-3xl p-6 w-72 shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full border-4 border-neon glow overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
                  className="object-cover"
                  alt="Profile"
                  fill
                  sizes="96px"
                />
              </div>

              <h3 className="text-xl font-semibold mt-4 text-gray-900 dark:text-white">Emily Carter</h3>
              <p className="text-gray-600 dark:text-gray-400">Auto Detailer</p>

              <div className="flex gap-2 mt-4">
                <button className="px-4 py-2 rounded-lg frost-card text-gray-900 dark:text-white text-sm">Call</button>
                <button className="px-4 py-2 rounded-lg frost-card text-gray-900 dark:text-white text-sm">Book</button>
                <button className="px-4 py-2 rounded-lg frost-card text-gray-900 dark:text-white text-sm">
                  Services
                </button>
              </div>

              <div className="mt-6 p-3 rounded-xl bg-white dark:bg-black glow">
                <Image
                  src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=autodetailifykyk"
                  className="w-28 h-28"
                  alt="QR Code"
                  width={140}
                  height={140}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

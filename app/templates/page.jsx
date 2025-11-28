"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function TemplatesPage() {
  const templates = [
    {
      name: "Real Estate Frost",
      industry: "Realtors",
      image:
        "https://images.unsplash.com/photo-1527030280862-64139fba04ca?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-realtor",
    },
    {
      name: "Barber Steel Neon",
      industry: "Barbers",
      image:
        "https://images.unsplash.com/photo-1510227272981-87123e259b17?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-barber",
    },
    {
      name: "Cleaner Mint Glass",
      industry: "Cleaning Services",
      image:
        "https://images.unsplash.com/photo-1598514982655-8cbf50f63a07?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-cleaner",
    },
    {
      name: "Auto Detailer Neon Cyan",
      industry: "Auto Detailers",
      image:
        "https://images.unsplash.com/photo-1542365887-5f6c65f6723f?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-detailer",
    },
    {
      name: "Fitness Red Carbon",
      industry: "Trainers / Gyms",
      image:
        "https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-fitness",
    },
    {
      name: "Contractor Yellow Steel",
      industry: "Contractors",
      image:
        "https://images.unsplash.com/photo-1581094483900-2380d1a4c9b0?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-contractor",
    },
    {
      name: "Minimal White Frost",
      industry: "General Use",
      image:
        "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-minimal",
    },
    {
      name: "Hybrid Neon Frost",
      industry: "Universal",
      image:
        "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=60",
      demo: "/card/demo-hybrid",
    },
  ];

  return (
    <div className="min-h-screen px-6 py-20 bg-gradient-to-br from-blue-100 to-white dark:from-black dark:to-gray-900">
      <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-gray-100">
        Choose Your Template
      </h1>
      <p className="text-center text-gray-700 dark:text-gray-400 mt-2">
        Pick a design that fits your brand. Change anything later.
      </p>

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 max-w-7xl mx-auto">
        {templates.map((template, index) => (
          <motion.div
            key={template.name}
            className="rounded-3xl frost-card p-4 border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.03] transition relative"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.2,
            }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-48">
              <Image src={template.image} className="object-cover" alt={template.name} fill sizes="(min-width: 1280px) 18rem, (min-width: 1024px) 18rem, (min-width: 640px) 50vw, 100vw" />
            </div>

            <div className="mt-4">
              <span className="text-neon font-semibold tracking-wide">
                {template.industry}
              </span>

              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-1">
                {template.name}
              </h3>
            </div>

            <div className="mt-6 flex justify-between">
              <Link href={template.demo}>
                <button className="px-4 py-2 rounded-xl frost-card border border-white/20 text-gray-900 dark:text-gray-100">
                  View Demo
                </button>
              </Link>

              <button className="px-4 py-2 rounded-xl bg-neon text-white glow">Apply</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

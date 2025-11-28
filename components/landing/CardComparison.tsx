"use client";

import { motion } from "framer-motion";

export default function CardComparison() {
  const data = [
    { feature: "Instant Contact Save", paper: "❌", digital: "✅" },
    { feature: "QR / NFC Tap Sharing", paper: "❌", digital: "✅" },
    { feature: "Track Views & Scans", paper: "❌", digital: "✅" },
    { feature: "Works on any phone", paper: "🔸 Sometimes", digital: "✅" },
    { feature: "Change Anytime", paper: "❌ Need reprint", digital: "✅ Instantly" },
    { feature: "Eco-Friendly", paper: "❌", digital: "🌿 Yes" },
  ];

  return (
    <section className="py-24 bg-white text-center">
      <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-3xl font-bold">
        DigitalCardOS vs Paper Cards
      </motion.h2>
      <p className="text-gray-500 mt-2 mb-10">Why go digital?</p>

      <div className="max-w-4xl mx-auto px-4">
        <table className="w-full border-collapse text-sm bg-white border shadow-lg rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-4 text-left">Feature</th>
              <th className="p-4">Paper Card</th>
              <th className="p-4">DigitalCardOS</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <motion.tr
                key={row.feature}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="border-b"
              >
                <td className="p-4 text-left">{row.feature}</td>
                <td className="p-4 text-center">{row.paper}</td>
                <td className="p-4 text-center">{row.digital}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";

export default function CardBuilder() {
  const [form, setForm] = useState({
    name: "Emily Carter",
    title: "Auto Detailer",
    phone: "+1 234 567 8900",
    theme: "frost",
    color: "#32b7ff",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#eef6ff] flex justify-center py-20">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-14 px-6">
        <div className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <h2 className="text-3xl font-semibold mb-6 text-gray-900">Editor</h2>

          <label className="font-medium text-gray-700">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full mt-1 mb-5 p-3 rounded-xl border border-gray-200"
          />

          <label className="font-medium text-gray-700">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full mt-1 mb-5 p-3 rounded-xl border border-gray-200"
          />

          <label className="font-medium text-gray-700">Phone</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className="w-full mt-1 mb-5 p-3 rounded-xl border border-gray-200"
          />

          <label className="font-medium text-gray-700">Theme</label>
          <select
            value={form.theme}
            onChange={(e) => handleChange("theme", e.target.value)}
            className="w-full mt-1 mb-8 p-3 rounded-xl border border-gray-200"
          >
            <option value="frost">Frost</option>
            <option value="neon">Neon</option>
          </select>

          <button className="w-full py-3 bg-[#32b7ff] hover:bg-[#29a5e5] transition text-white rounded-xl text-lg font-semibold">
            Save Card
          </button>
        </div>

        <div className="flex justify-center items-start">
          <div
            className="w-[320px] rounded-[32px] p-8 backdrop-blur-2xl border border-white/40"
            style={{
              background: form.theme === "frost" ? "rgba(255,255,255,0.35)" : "rgba(0,217,255,0.07)",
              boxShadow:
                form.theme === "neon" ? "0 0 25px rgba(0,217,255,0.6)" : "0 6px 30px rgba(0,0,0,0.06)",
            }}
          >
            <div className="relative mx-auto w-28 h-28 rounded-full overflow-hidden ring-4 ring-white/70 shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
                alt="Profile"
                fill
                className="object-cover"
                sizes="112px"
              />
            </div>

            <h3 className="text-center text-white font-bold text-2xl mt-4 drop-shadow">{form.name}</h3>

            <p className="text-center text-white/80 text-sm mt-1 drop-shadow">{form.title}</p>

            <div className="flex justify-center gap-3 mt-6">
              <button className="px-4 py-2 bg-white/70 rounded-lg text-gray-900 text-sm shadow hover:bg-white">Call</button>
              <button className="px-4 py-2 bg-white/70 rounded-lg text-gray-900 text-sm shadow hover:bg-white">Book</button>
              <button className="px-4 py-2 bg-white/70 rounded-lg text-gray-900 text-sm shadow hover:bg-white">
                Services
              </button>
            </div>

            <div className="mt-8 bg-white/70 p-3 rounded-2xl shadow mx-auto w-fit">
              <Image
                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=contact"
                alt="QR code"
                width={150}
                height={150}
                className="w-32 h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

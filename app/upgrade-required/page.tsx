"use client";

import { useRouter } from "next/navigation";

export default function UpgradeRequired() {
  const router = useRouter();
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF] p-6">
      <div className="bg-white/80 backdrop-blur-xl p-10 rounded-xl shadow-xl text-center max-w-md border border-white/60">
        <h2 className="text-2xl font-bold text-[#0A1A2F]">Unlock Smart Actions</h2>
        <p className="text-gray-600 mt-3">Upgrade to Pro or Business to enable Chat, Quote, Booking, Save Contact, Wallet, and advanced analytics.</p>

        <ul className="text-left mt-6 space-y-2 text-sm text-gray-700">
          <li>💬 Chat (WhatsApp, Messenger)</li>
          <li>📅 Appointment bookings & lead capture</li>
          <li>📎 Smart contact + Wallet pass sharing</li>
          <li>📊 Real-time analytics & geo insights</li>
        </ul>

        <button onClick={() => router.push("/pricing")} className="mt-8 bg-blue-600 text-white py-3 px-6 rounded-lg shadow hover:bg-blue-700 transition">
          View Plans
        </button>
      </div>
    </main>
  );
}

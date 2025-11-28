"use client";

import { UserProfile } from "@clerk/nextjs";

export default function Enable2FA() {
  return (
    <div className="max-w-3xl mx-auto py-20 px-4">
      <h1 className="text-2xl font-bold mb-4">Enable Multi-Factor Authentication</h1>
      <p className="text-gray-600 mb-6">Business plan members need 2FA enabled to access the workspace.</p>
      <div className="bg-white/80 backdrop-blur rounded-2xl shadow border border-white/60">
        <UserProfile routing="hash" />
      </div>
    </div>
  );
}

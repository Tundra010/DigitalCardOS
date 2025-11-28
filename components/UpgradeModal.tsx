"use client";

import { X } from "lucide-react";
import Link from "next/link";

interface UpgradeModalProps {
  onClose: () => void;
}

export default function UpgradeModal({ onClose }: UpgradeModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 max-w-md w-full shadow-lg relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          <X size={20} />
        </button>

        <h2 className="text-2xl font-semibold text-center mb-2">🔒 This is a Pro Feature</h2>
        <p className="text-gray-600 text-center mb-6">Unlock video intro, media gallery, custom branding, analytics and more.</p>

        <ul className="text-sm text-gray-700 mb-6 space-y-2">
          <li>✓ Video intro & photo gallery</li>
          <li>✓ Unlimited smart cards</li>
          <li>✓ Custom branding & templates</li>
          <li>✓ Analytics, QR downloads, Apple Wallet</li>
        </ul>

        <Link href="/dashboard/billing">
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">Upgrade to Pro</button>
        </Link>
      </div>
    </div>
  );
}

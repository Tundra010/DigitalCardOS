"use client";

import { QRCodeCanvas } from "qrcode.react";
import { X } from "lucide-react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  username: string | null;
}

export default function ShareModal({ isOpen, onClose, username }: ShareModalProps) {
  if (!isOpen || !username) return null;

  const shareUrl = `https://digitalcardos.com/card/${username}`;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="relative bg-white rounded-xl p-6 w-96 text-center shadow-xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
          <X />
        </button>

        <h2 className="text-xl font-semibold mb-2">Share Your Smart Card</h2>
        <p className="text-gray-600 mb-4 break-all">{shareUrl}</p>

        <div className="flex justify-center">
          <QRCodeCanvas value={shareUrl} size={180} includeMargin />
        </div>

        <div className="mt-4 flex justify-center gap-4">
          <button
            onClick={() => navigator.clipboard.writeText(shareUrl)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Copy Link
          </button>
          <a href={shareUrl} target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-lg hover:bg-gray-50">
            Open
          </a>
        </div>
      </div>
    </div>
  );
}

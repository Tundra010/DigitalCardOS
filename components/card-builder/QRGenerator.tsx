"use client";

import QRCode from "react-qr-code";

export default function QRGenerator({ url, size = 160 }: { url: string; size?: number }) {
  return (
    <div className="bg-white p-3 rounded-xl border border-slate-200 inline-block">
      <QRCode value={url} size={size} />
    </div>
  );
}

import Link from "next/link";

export default function ShareMenu({ cardUrl, username }: { cardUrl: string; username: string }) {
  const shareOptions = [
    { icon: "copy", label: "Copy Link", url: cardUrl },
    { icon: "qr", label: "QR Code", url: `/qr/${username}` },
    { icon: "whatsapp", label: "WhatsApp", url: `https://wa.me/?text=${encodeURIComponent(cardUrl)}` },
    { icon: "sms", label: "Text SMS", url: `sms:?body=${encodeURIComponent(cardUrl)}` },
    { icon: "email", label: "Send Email", url: `mailto:?body=${encodeURIComponent(cardUrl)}` },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
      <h3 className="text-sm font-semibold text-slate-800 mb-3">Share</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {shareOptions.map((opt) => (
          <Link
            key={opt.label}
            href={opt.url}
            target={opt.url.startsWith("http") ? "_blank" : undefined}
            className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm hover:border-blue-300 hover:bg-blue-50 transition"
          >
            <span className="text-slate-700 capitalize">{opt.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

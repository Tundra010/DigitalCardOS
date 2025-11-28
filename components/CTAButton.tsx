"use client";

interface CTAButtonProps {
  cardId: string;
  type: "call" | "email" | "whatsapp" | "website" | "book";
  href: string;
  label: string;
}

export default function CTAButton({ cardId, type, href, label }: CTAButtonProps) {
  const trackClick = async () => {
    await fetch("/api/analytics/track-click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId, action: type }),
    });
  };

  return (
    <button
      onClick={() => {
        trackClick();
        if (type === "call") {
          window.location.href = `tel:${href}`;
        } else if (type === "email") {
          window.location.href = `mailto:${href}`;
        } else {
          window.location.href = href;
        }
      }}
      className="px-4 py-2 rounded-lg bg-blue-600 text-white shadow hover:bg-blue-700"
    >
      {label}
    </button>
  );
}

"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface SmartActionButtonsProps {
  card: Record<string, any>;
  onAction?: (action: string) => void;
  userPlan?: string | null;
  showUpgradeMessage?: boolean;
}

const buttonStyle = "px-5 py-2 rounded-lg bg-white shadow hover:shadow-lg transition font-medium";

export default function SmartActionButtons({ card, onAction, userPlan = "Free", showUpgradeMessage = false }: SmartActionButtonsProps) {
  const router = useRouter();
  const actions: string[] = Array.isArray(card.actions) && card.actions.length ? card.actions : ["call", "email", "website"];
  const cleanPhone = card.phone?.replace(/\D/g, "") || "";

  const plan = (userPlan || "Free").toLowerCase();
  const handle = (action: string) => onAction?.(action);
  const handleLockedClick = () => router.push("/upgrade-required");

  const isLocked = (action: string) => {
    if (["call", "email", "website"].includes(action)) return false;
    if (plan === "business") return false;
    if (plan === "pro" && ["chat", "book", "order", "quote", "save", "location"].includes(action)) return false;
    if (plan === "pro" && action === "wallet") return true;
    return true;
  };

  const whatsappLink = cleanPhone ? `https://wa.me/${cleanPhone}` : null;
  const normalizedWebsite = card.website ? (card.website.startsWith("http") ? card.website : `https://${card.website}`) : null;
  const messengerLink = card.messenger_link || (card.website?.includes("m.me") ? card.website : null);
  const locationUrl = card.location_url || (card.location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(card.location)}` : null);

  const renderButton = (content: React.ReactNode, locked: boolean, href?: string, onClick?: () => void, extraClasses = "") => {
    const className = `${buttonStyle} ${extraClasses} ${locked ? "opacity-40 cursor-not-allowed" : ""}`;
    if (locked) {
      return (
        <button type="button" className={className} onClick={handleLockedClick}>
          {content}
        </button>
      );
    }
    if (href) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
          {content}
        </a>
      );
    }
    return (
      <button type="button" className={className} onClick={onClick}>
        {content}
      </button>
    );
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        {actions.includes("call") && cleanPhone && renderButton("📞 Call", false, `tel:${cleanPhone}`, () => handle("call"))}

        {actions.includes("chat") && cleanPhone && renderButton("💬 Chat on WhatsApp", isLocked("chat"), whatsappLink || undefined, () => handle("chat"), isLocked("chat") ? "" : "bg-green-500 text-white border-green-500")}

        {actions.includes("book") && card.email && renderButton("📅 Book Appointment", isLocked("book"), `mailto:${card.email}`, () => handle("book"))}

        {actions.includes("order") && normalizedWebsite && renderButton("🛒 Order Now", isLocked("order"), normalizedWebsite, () => handle("order"))}

        {actions.includes("quote") && card.email && renderButton("💼 Request Quote", isLocked("quote"), `mailto:${card.email}?subject=${encodeURIComponent("Request Quote")}`, () => handle("quote"))}

        {actions.includes("website") && normalizedWebsite && renderButton("🔗 Website", false, normalizedWebsite, () => handle("website"))}

        {actions.includes("email") && card.email && renderButton("✉️ Email", false, `mailto:${card.email}`, () => handle("email"))}

        {actions.includes("location") && locationUrl && renderButton("📍 Visit Location", isLocked("location"), locationUrl, () => handle("location"))}

        {actions.includes("save") && card.id && renderButton("📎 Save Contact", isLocked("save"), `/api/vcf?cardId=${card.id}`, () => handle("save"))}

        {actions.includes("wallet") && card.id && renderButton("🎫 Add to Wallet", isLocked("wallet"), `/api/pkpass?cardId=${card.id}`, () => handle("wallet"), isLocked("wallet") ? "" : "bg-black text-white")}

        {actions.includes("chat") && messengerLink && renderButton("💙 Messenger", isLocked("chat"), messengerLink, () => handle("messenger"), isLocked("chat") ? "" : "bg-blue-600 text-white")}
      </div>

      {showUpgradeMessage && plan === "free" && actions.some((action) => isLocked(action)) && (
        <p className="text-center text-sm text-gray-600 mt-4">Upgrade to Pro to unlock Smart Actions: Chat, Quote, Booking, Save Contact, Wallet, Analytics.</p>
      )}
    </>
  );
}

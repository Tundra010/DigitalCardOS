"use client";

import Image from "next/image";
import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import { getDeviceInfo } from "@/lib/getDeviceInfo";
import { getLocationData } from "@/lib/getLocation";
import SmartActionButtons from "@/components/SmartActionButtons";

interface PublicCardByUsernameProps {
  params: {
    username: string;
  };
}

export default function PublicCardByUsername({ params }: PublicCardByUsernameProps) {
  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const hasLoggedView = useRef(false);

  useEffect(() => {
    async function loadCard() {
      const { data: profile } = await supabase.from("profiles").select("id, username, plan").eq("username", params.username).single();

      if (!profile) {
        return notFound();
      }

      const { data: cardData } = await supabase.from("cards").select("*").eq("user_id", profile.id).order("created_at", { ascending: false }).limit(1).single();

      if (!cardData) {
        setLoading(false);
        return;
      }

      setCard({ ...cardData, plan: profile.plan || "Free" });
      setLoading(false);
    }

    loadCard();
  }, [params.username]);

  const logEvent = useCallback(
    async (eventType: string) => {
      if (!card) return;
      const device = getDeviceInfo();
      const location = await getLocationData();
      try {
        await supabase.from("analytics").insert({
          card_id: card.id,
          event_type: eventType,
          ...device,
          ...location,
          user_agent: typeof navigator !== "undefined" ? navigator.userAgent : "Unknown",
        });
      } catch (error) {
        console.error("Failed to log analytics event", error);
      }
    },
    [card]
  );

  useEffect(() => {
    if (card && !hasLoggedView.current) {
      hasLoggedView.current = true;
      logEvent("view");
    }
  }, [card, logEvent]);

  if (loading) {
    return <p className="p-20 text-center">Loading...</p>;
  }

  if (!card) {
    return <div className="p-20 text-center text-gray-400">No card found. Create your first card in the dashboard.</div>;
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF] p-6">
      <div className="max-w-sm w-full bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-8 text-center border border-white/60">
        {card.profile_image_url && (
          <div className="relative w-28 h-28 mx-auto mb-4 shadow-lg border border-white/70 rounded-full overflow-hidden">
            <Image src={card.profile_image_url} alt="Profile" fill className="object-cover" sizes="112px" />
          </div>
        )}
        <h1 className="text-2xl font-bold text-[#0A1A2F]">{card.full_name}</h1>
        <p className="text-gray-600">
          {card.title} • {card.company}
        </p>

        {card.logo_url && (
          <Image src={card.logo_url} alt="Logo" width={128} height={64} className="w-32 mx-auto mb-6 mt-4 object-contain h-auto" />
        )}

        <SmartActionButtons card={card} userPlan={card.plan || "Free"} onAction={(type) => logEvent(type)} showUpgradeMessage />

        <p className="mt-6 text-gray-700 text-sm leading-relaxed">{card.bio}</p>

        <div className="mt-6 space-y-3">
          <a href={`/api/vcf?cardId=${card.id}`} download className="block bg-blue-600 text-white py-3 px-6 rounded-xl shadow hover:bg-blue-700">
            📥 Save to Contacts (.vcf)
          </a>
          <a href={`/api/pkpass?cardId=${card.id}`} className="block bg-black text-white py-3 px-6 rounded-xl shadow hover:bg-gray-800">
            🍏 Add to Apple Wallet
          </a>
        </div>

        <div className="mt-6">
          <Image
            src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://digitalcardos.com/u/${params.username}`}
            alt="QR Code"
            width={160}
            height={160}
            className="mx-auto rounded-lg border border-gray-300 shadow-md cursor-pointer"
            onClick={() => logEvent("scan")}
          />
          <p className="text-xs text-gray-500 mt-1">Scan to open</p>
        </div>
      </div>
    </main>
  );
}

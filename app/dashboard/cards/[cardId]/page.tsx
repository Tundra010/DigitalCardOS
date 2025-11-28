"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import CardForm from "@/components/CardForm";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SmartActionButtons from "@/components/SmartActionButtons";

interface EditCardPageProps {
  params: {
    cardId: string;
  };
}

export default function EditCardPage({ params }: EditCardPageProps) {
  const [cardData, setCardData] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase.from("cards").select("*").eq("id", params.cardId).single();

      if (error) {
        console.error(error);
      } else {
        setCardData(data);
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profileData } = await supabase.from("profiles").select("plan").eq("id", user.id).single();
        setProfile(profileData);
      }
    }

    fetchData();
  }, [params.cardId]);

  if (!cardData) {
    return <div className="p-10">Loading...</div>;
  }

  return (
    <main className="p-10 grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_1fr] gap-10">
      <div className="space-y-6">
        <CardForm cardData={cardData} setCardData={setCardData} isEditing />
        <SmartActionButtons card={cardData} userPlan={profile?.plan || "Free"} showUpgradeMessage />
      </div>
      <div className="bg-white/70 backdrop-blur-xl rounded-xl border border-white/60 shadow-card p-6 h-fit">
        <h3 className="text-xl font-semibold text-[#0A1A2F] mb-4">Insights</h3>
        {profile ? (
          profile.plan !== "pro" ? (
            <div className="text-center">
              <p className="font-semibold mb-2">Analytics Locked</p>
              <p className="text-gray-600 text-sm">Upgrade to PRO to see visits, clicks, QR scans, and location analytics.</p>
              <button onClick={() => router.push("/upgrade-required")} className="mt-4 text-blue-600 underline">
                Unlock Analytics →
              </button>
            </div>
          ) : (
            <Link href={`/dashboard/cards/${cardData.id}/analytics`} className="text-blue-600 underline">
              View Analytics →
            </Link>
          )
        ) : (
          <p className="text-sm text-gray-500">Loading analytics status...</p>
        )}
      </div>
    </main>
  );
}

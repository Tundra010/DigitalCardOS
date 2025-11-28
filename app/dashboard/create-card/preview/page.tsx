"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function PreviewCardPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const cardId = searchParams.get("id");

  const [card, setCard] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCard() {
      if (!cardId) return;
      const { data } = await supabase.from("cards").select("*").eq("id", cardId).single();
      setCard(data);
      setLoading(false);
    }
    loadCard();
  }, [cardId]);

  if (!cardId) {
    return (
      <div className="max-w-4xl mx-auto p-10">
        <p className="text-gray-600 mb-4">No card to preview. Start from the basic info step.</p>
        <button onClick={() => router.push("/dashboard/create-card")} className="text-blue-600 underline">
          Go back
        </button>
      </div>
    );
  }

  if (loading) return <p className="p-10">Loading...</p>;
  if (!card) return <p className="p-10">Card not found.</p>;

  return (
    <div className="max-w-5xl mx-auto p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Your Smart Card Preview</h1>

      <div className="border rounded-xl shadow-lg p-8 w-full mx-auto bg-white">
        <h2 className="text-2xl font-bold">{card.name}</h2>
        <p className="text-gray-600">
          {card.title} @ {card.company}
        </p>
        <p className="mt-4">{card.bio}</p>
        <p className="mt-4 text-blue-500">{card.email}</p>
        <p>{card.phone}</p>
      </div>

      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={() => router.push(`/dashboard/designer/${cardId}`)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:scale-105"
        >
          Start Full Designer →
        </button>

        <button
          onClick={() => router.push(`/card/${card.username}`)}
          className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg shadow-lg hover:scale-105"
        >
          View Public Card
        </button>
      </div>
    </div>
  );
}

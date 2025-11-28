"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function MyCardsPage() {
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    async function loadCards() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase.from("cards").select("*").eq("user_id", user.id);
      setCards(data || []);
    }
    loadCards();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">My Cards</h1>

      {cards.length === 0 ? (
        <p>No cards yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link key={card.id} href={`/dashboard/cards/${card.id}`} className="p-6 bg-white/70 rounded-xl shadow-card hover:shadow-lg transition border border-white/50">
              <h2 className="text-xl font-bold">{card.full_name}</h2>
              <p className="text-gray-600">{card.title}</p>
              <p className="text-sm mt-2">{card.email}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

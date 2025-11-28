"use client";

import Link from "next/link";
import Image from "next/image";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Eye, Edit, Share2, BarChart3, Plus } from "lucide-react";
import ShareModal from "@/components/card/ShareModal";

export default function MyCardsPage() {
  const { user } = useUser();
  const [cards, setCards] = useState<any[]>([]);
  const [shareUsername, setShareUsername] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const fetchCards = async () => {
      const { data } = await supabase.from("cards").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      setCards(data || []);
    };
    fetchCards();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 px-8 py-14">
      <h1 className="text-3xl font-semibold mb-6">My Smart Cards</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.id} className="border rounded-xl p-6 bg-white shadow-md hover:shadow-lg transition-all duration-200">
            <Image
              src={card.profileImage || "/default-avatar.png"}
              alt={card.name || "Profile"}
              width={80}
              height={80}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
            />

            <h3 className="text-lg font-semibold text-center">{card.name}</h3>
            <p className="text-gray-500 text-center">{card.title}</p>

            <div className="mt-4 text-center text-sm text-blue-600">{card.website || card.email}</div>

            <div className="flex justify-center gap-6 mt-6 border-t pt-4 text-sm">
              <Link href={`/card/${card.username}`}>
                <Eye size={18} /> View
              </Link>
              <Link href={`/dashboard/edit-card/${card.id}`}>
                <Edit size={18} /> Edit
              </Link>
              <Link href={`/dashboard/analytics/${card.id}`}>
                <BarChart3 size={18} /> Analytics
              </Link>
              <button onClick={() => setShareUsername(card.username)}>
                <Share2 size={18} /> Share
              </button>
            </div>
          </div>
        ))}

        <Link href="/dashboard/create-card" className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 text-gray-500 hover:bg-white/50 hover:shadow-md">
          <Plus size={36} className="mb-2" />
          <span>Create Your Next Card</span>
        </Link>
      </div>

      <ShareModal isOpen={!!shareUsername} onClose={() => setShareUsername(null)} username={shareUsername} />
    </div>
  );
}

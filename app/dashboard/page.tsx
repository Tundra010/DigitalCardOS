"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Eye, Edit, Share2, BarChart3, Plus } from "lucide-react";

export default function DashboardPage() {
  const { user } = useUser();
  const [cards, setCards] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchCards = async () => {
      const { data } = await supabase.from("cards").select("*").eq("user_id", user.id);
      setCards(data || []);
    };
    fetchCards();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f9fc] to-[#e4e9f0] px-6 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Welcome back, {user?.firstName} 👋</h1>
        <p className="text-gray-600 mt-2">Manage your smart cards, track engagement & share instantly.</p>
      </div>

      <div className="text-center mb-12">
        <Link href="/dashboard/create-card">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition-all duration-200">
            <Plus className="inline-block mr-2" size={18} />
            Create New Smart Card
          </button>
        </Link>
      </div>

      <h2 className="text-xl font-semibold mb-4">Your Cards</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.id} className="border rounded-xl p-5 bg-white shadow-md hover:shadow-lg transition-all duration-200">
            <div className="w-16 h-16 rounded-full bg-gray-200 mb-4 mx-auto" />

            <h3 className="font-semibold text-lg text-center">{card.name}</h3>
            <p className="text-gray-600 text-center text-sm">{card.title}</p>

            <p className="text-blue-600 text-sm text-center mt-2">{card.website || card.email}</p>

            <div className="flex justify-center gap-4 mt-6 border-t pt-4 text-sm text-gray-700">
              <Link href={`/card/${card.username}`} target="_blank" className="hover:text-blue-600">
                <Eye size={18} /> View
              </Link>
              <Link href={`/dashboard/edit-card/${card.id}`} className="hover:text-blue-600">
                <Edit size={18} /> Edit
              </Link>
              <Link href={`/dashboard/analytics/${card.id}`} className="hover:text-blue-600">
                <BarChart3 size={18} /> Analytics
              </Link>
              <button
                onClick={() => navigator.clipboard.writeText(`https://digitalcardos.com/card/${card.username}`)}
                className="hover:text-blue-600"
              >
                <Share2 size={18} /> Share
              </button>
            </div>
          </div>
        ))}

        <Link
          href="/dashboard/create-card"
          className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-5 text-gray-500 hover:bg-white/50 hover:shadow-md transition-all"
        >
          <Plus size={24} className="mb-2" />
          <span>Create Your Next Card</span>
        </Link>
      </div>

      <div className="text-center text-gray-500 text-sm mt-16">
        <p>Support • Privacy • Terms</p>
        <p className="mt-1">© 2025 DigitalCardOS</p>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/login");
        return;
      }

      const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(profile);
    }
    loadProfile();
  }, [router]);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#EFF6FF] to-[#E2ECF9]">
      <aside className="w-64 bg-white/70 backdrop-blur-xl shadow-lg p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#0A1A2F] mb-8">
            DigitalCard<span className="text-blue-600">OS</span>
          </h2>
          <nav className="space-y-4">
            <Link href="/dashboard" className="block text-gray-700 hover:text-blue-600">
              📊 Overview
            </Link>
            <Link href="/dashboard/cards" className="block text-gray-700 hover:text-blue-600">
              💳 My Cards
            </Link>
            <Link href="/dashboard/settings" className="block text-gray-700 hover:text-blue-600">
              ⚙ Settings
            </Link>
          </nav>
        </div>

        <button onClick={signOut} className="flex items-center gap-2 text-red-500">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      <main className="flex-1 p-10">{children}</main>
    </div>
  );
}

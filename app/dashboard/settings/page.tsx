"use client";

import BillingButton from "@/components/BillingButton";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function SettingsPage() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: profileData } = await supabase.from("profiles").select("*").eq("id", data.user.id).single();
      setProfile(profileData);
    });
  }, []);

  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Account Settings</h1>

      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-xl shadow-xl mb-8 border border-white/60">
        <h2 className="text-xl font-bold">Subscription Plan</h2>
        <p className="mt-1 text-gray-600">Current Plan: {profile?.plan || "Free"}</p>

        {profile?.plan && profile.plan !== "free" ? (
          <div className="mt-6">
            <BillingButton />
          </div>
        ) : (
          <p className="text-gray-500 mt-4">Upgrade to PRO to access billing.</p>
        )}
      </div>
    </main>
  );
}

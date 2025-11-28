"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function NFCSetup() {
  const [profile, setProfile] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      setProfile(data);
    }
    loadProfile();
  }, []);

  const url = profile?.username ? `https://yourdomain.com/card/${profile.username}` : "https://yourdomain.com/card/USERNAME_HERE";

  async function copyUrl() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="p-10 max-w-2xl mx-auto frost-card rounded-3xl border border-white/20 shadow-xl">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">NFC Card Setup</h1>

      <p className="mt-3 text-gray-600 dark:text-gray-400">Connect your physical NFC card to your digital business card.</p>

      <div className="mt-10 space-y-6">
        <Step title="1. Download “NFC Tools”" description="Available on iPhone + Android." />
        <Step title="2. Open the app and tap “Write”" description="You will write your digital card URL to your NFC tag." />
        <div className="p-6 rounded-xl frost-card border border-white/20">
          <h2 className="text-xl font-semibold">3. Enter this URL</h2>
          <p className="font-mono bg-white/50 dark:bg-black/30 p-3 rounded-xl mt-2 break-all">{url}</p>
          <button onClick={copyUrl} className="px-6 py-3 bg-neon text-white rounded-xl glow mt-6 disabled:opacity-60" disabled={!profile?.username}>
            {copied ? "Copied!" : "Copy My NFC URL"}
          </button>
        </div>
        <Step title="4. Tap “Write” then tap your NFC card" description="Your NFC card is now activated." />
        <Step title="5. Test it" description="Tap the card to the top of your phone. It should open your digital card." />
      </div>
    </div>
  );
}

function Step({ title, description }) {
  return (
    <div className="p-6 rounded-xl frost-card border border-white/20">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p>{description}</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function StepButtons({ next, back }) {
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [booking, setBooking] = useState("");
  const [saving, setSaving] = useState(false);

  async function saveAndContinue() {
    setSaving(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("profiles").update({ phone, website, booking }).eq("id", user.id);
    setSaving(false);
    next();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Buttons</h2>

      <input placeholder="Phone" className="input mb-3" onChange={(e) => setPhone(e.target.value)} />
      <input placeholder="Website URL" className="input mb-3" onChange={(e) => setWebsite(e.target.value)} />
      <input placeholder="Booking Link" className="input" onChange={(e) => setBooking(e.target.value)} />

      <div className="mt-10 flex justify-between">
        <button onClick={back} className="px-6 py-2 frost-card rounded-xl">
          Back
        </button>
        <button
          onClick={saveAndContinue}
          className="px-8 py-3 bg-neon text-white rounded-xl glow disabled:opacity-60"
          disabled={saving}
        >
          {saving ? "Saving..." : "Next"}
        </button>
      </div>
    </div>
  );
}

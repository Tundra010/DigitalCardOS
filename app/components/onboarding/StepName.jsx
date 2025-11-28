"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function StepName({ next, back }) {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [saving, setSaving] = useState(false);

  async function saveAndContinue() {
    setSaving(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    await supabase.from("profiles").update({ name, title }).eq("id", user.id);
    setSaving(false);
    next();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Your Name & Title</h2>

      <input
        type="text"
        placeholder="Full Name"
        className="w-full px-4 py-3 rounded-xl frost-card border border-white/20 mb-4"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Your Role"
        className="w-full px-4 py-3 rounded-xl frost-card border border-white/20"
        onChange={(e) => setTitle(e.target.value)}
      />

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

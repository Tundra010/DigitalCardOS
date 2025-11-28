"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function StepUsername({ next, back }) {
  const [username, setUsername] = useState("");
  const [saving, setSaving] = useState(false);

  async function saveAndContinue() {
    setSaving(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    await supabase.from("profiles").update({ username }).eq("id", user.id);
    setSaving(false);
    next();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Choose Your @Username</h2>

      <input
        placeholder="yourname"
        className="w-full px-4 py-3 frost-card border border-white/20 rounded-xl"
        onChange={(e) => setUsername(e.target.value)}
      />

      <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
        This becomes your card link:{" "}
        <strong>https://yourdomain.com/card/{username || "username"}</strong>
      </p>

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

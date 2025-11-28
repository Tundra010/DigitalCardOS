"use client";

import { supabase } from "@/lib/supabaseClient";

export default function StepTheme({ next, back }) {
  async function selectTheme(theme) {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("themes").upsert({ user_id: user.id, theme });
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Choose Your Theme</h2>

      <div className="flex gap-4 flex-wrap">
        <button onClick={() => selectTheme("frost")} className="px-6 py-3 frost-card rounded-xl">
          Frost Light
        </button>

        <button
          onClick={() => selectTheme("neon")}
          className="px-6 py-3 bg-black text-white rounded-xl border border-neon"
        >
          Neon Dark
        </button>

        <button
          onClick={() => selectTheme("hybrid")}
          className="px-6 py-3 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-xl"
        >
          Hybrid Glow
        </button>
      </div>

      <div className="mt-10 flex justify-between">
        <button onClick={back} className="px-6 py-2 frost-card rounded-xl">
          Back
        </button>
        <button onClick={next} className="px-8 py-3 bg-neon text-white rounded-xl glow">
          Next
        </button>
      </div>
    </div>
  );
}

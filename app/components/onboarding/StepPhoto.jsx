"use client";

import Image from "next/image";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function StepPhoto({ next, back }) {
  const [photo, setPhoto] = useState(null);

  async function uploadPhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const fileName = `${Date.now()}-${file.name}`;

    await supabase.storage.from("photos").upload(fileName, file);
    const { data } = supabase.storage.from("photos").getPublicUrl(fileName);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("profiles").update({ photo_url: data.publicUrl }).eq("id", user.id);
    setPhoto(data.publicUrl);
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Upload Your Photo</h2>

      <input type="file" onChange={uploadPhoto} className="text-gray-900 dark:text-white" />

      {photo && (
        <div className="mt-6 flex items-center gap-4">
          <Image src={photo} alt="Preview" width={64} height={64} className="w-16 h-16 rounded-full object-cover border border-white/30" />
          <span className="text-sm text-gray-600 dark:text-gray-300">Looks great!</span>
        </div>
      )}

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

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { templates } from "@/data/templates";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useState } from "react";

export default function TemplatePicker() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const cardId = searchParams.get("id");
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleSelect(templateId: string) {
    if (!cardId) return;
    setLoadingId(templateId);
    const { error } = await supabase.from("cards").update({ template: templateId }).eq("id", cardId);
    setLoadingId(null);
    if (error) {
      console.error(error);
      alert("Unable to save template. Try again.");
      return;
    }
    router.push(`/dashboard/create-card/preview?id=${cardId}`);
  }

  if (!cardId) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center">
        <p className="text-gray-600 mb-4">No card selected. Start from the basic info step.</p>
        <Link href="/dashboard/create-card" className="text-blue-600 underline">
          Go back to create card
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-10">
      <h1 className="text-3xl font-bold text-center mb-4">Choose a Template</h1>
      <p className="text-gray-500 text-center mb-10">Pick a style based on your profession & personal brand.</p>

      <div className="grid md:grid-cols-3 gap-6">
        {templates.map((template) => (
          <button
            key={template.id}
            className="border rounded-xl shadow p-4 text-left cursor-pointer hover:shadow-xl transition bg-white"
            onClick={() => handleSelect(template.id)}
            disabled={!!loadingId}
          >
            <Image src={template.previewImage} alt={template.name} width={400} height={220} className="rounded-lg mb-4 w-full h-auto" />
            <h3 className="font-semibold">{template.name}</h3>
            <p className="text-sm text-gray-500">{template.industry}</p>
            <p className="text-xs text-gray-400 mt-2">{loadingId === template.id ? "Saving..." : "Select"}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

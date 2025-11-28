"use client";

import Button from "@/components/Button";
import ImageUpload from "@/components/ImageUpload";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Image from "next/image";
import type { ChangeEvent } from "react";

interface CardFormProps {
  cardData: Record<string, any>;
  setCardData: (data: Record<string, any>) => void;
  isEditing?: boolean;
}

export default function CardForm({ cardData, setCardData, isEditing = false }: CardFormProps) {
  const router = useRouter();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setCardData({ ...cardData, [e.target.name]: e.target.value });
  };

  const handleSaveCard = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please log in.");
      return;
    }

    const payload = {
      user_id: user.id,
      full_name: cardData.full_name,
      title: cardData.title,
      company: cardData.company,
      phone: cardData.phone,
      email: cardData.email,
      website: cardData.website,
      bio: cardData.bio,
      theme: cardData.theme,
      actions: Array.isArray(cardData.actions) && cardData.actions.length ? cardData.actions : ["call", "email", "website"],
      profile_image_url: cardData.profile_image_url || null,
      logo_url: cardData.logo_url || null,
    };

    let result;
    if (isEditing) {
      result = await supabase.from("cards").update(payload).eq("id", cardData.id);
    } else {
      result = await supabase.from("cards").insert(payload);
    }

    if (result.error) {
      alert("Error saving.");
      console.error(result.error);
    } else {
      alert(isEditing ? "Card updated!" : "Card saved!");
      router.push("/dashboard/cards");
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-xl p-8 rounded-xl shadow-card border border-white/60">
      <h2 className="text-2xl font-bold mb-6 text-[#0A1A2F]">Card Details</h2>

      <div className="space-y-4">
        {["full_name", "title", "company", "phone", "email", "website", "bio"].map((field) => (
          <div key={field}>
            <label className="block text-gray-700 mb-1 capitalize">{field.replace("_", " ")}</label>
            {field === "bio" ? (
              <textarea
                name={field}
                value={cardData[field] || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-300 focus:border-blue-400 outline-none h-28 resize-none"
              />
            ) : (
              <input
                type="text"
                name={field}
                value={cardData[field] || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-300 focus:border-blue-400 outline-none"
              />
            )}
          </div>
        ))}

        <div>
          <label className="block text-gray-700 mb-1">Theme</label>
          <select name="theme" value={cardData.theme} onChange={handleChange} className="w-full p-3 rounded-xl border border-gray-300 focus:border-blue-400 outline-none">
            <option value="frost">❄ Frost Silver-Blue</option>
            <option value="dark">🖤 Midnight Glass</option>
            <option value="neon">✨ Neon Glow</option>
          </select>
        </div>

        <div>
          <h3 className="text-lg font-semibold mt-6 text-[#0A1A2F]">Profile Photo</h3>
          <ImageUpload bucket="profile-images" field="profile_image_url" cardData={cardData} setCardData={setCardData} />
          {cardData.profile_image_url && (
            <Image
              src={cardData.profile_image_url}
              alt="Profile preview"
              width={96}
              height={96}
              className="w-24 h-24 rounded-full mt-4 object-cover border border-white/70 shadow-md"
            />
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold mt-6 text-[#0A1A2F]">Business Logo</h3>
          <ImageUpload bucket="business-logos" field="logo_url" cardData={cardData} setCardData={setCardData} />
          {cardData.logo_url && (
            <Image
              src={cardData.logo_url}
              alt="Logo preview"
              width={112}
              height={80}
              className="w-28 h-20 object-contain mt-4 mx-auto"
            />
          )}
        </div>

        <Button label={isEditing ? "Update Card" : "Save Card"} variant="primary" className="mt-6" onClick={handleSaveCard} />
      </div>
    </div>
  );
}

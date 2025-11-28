"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function CreateCardBasic() {
  const { user } = useUser();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: user?.fullName || "",
    title: "",
    company: "",
    bio: "",
    email: user?.emailAddresses?.[0]?.emailAddress || "",
    phone: "",
    website: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!user) {
      router.push("/auth/login");
      return;
    }

    const { data, error } = await supabase
      .from("cards")
      .insert([
        {
          user_id: user.id,
          name: formData.name,
          title: formData.title,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          website: formData.website,
          bio: formData.bio,
          username: (user as any)?.username || `${Date.now()}`,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error(error);
      alert("Unable to create card. Please try again.");
      return;
    }

    router.push(`/dashboard/create-card/templates?id=${data.id}`);
  }

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Create Your Card</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {Object.keys(formData).map((field) => (
          <div key={field}>
            <label className="block text-sm font-medium mb-1 capitalize">{field}</label>
            <input
              type="text"
              required={["name", "email"].includes(field)}
              value={(formData as any)[field]}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
              className="w-full p-3 border rounded-lg shadow-sm"
              placeholder={`Enter ${field}...`}
            />
          </div>
        ))}

        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:scale-105 transition">
          Next: Choose Template →
        </button>
      </form>
    </div>
  );
}

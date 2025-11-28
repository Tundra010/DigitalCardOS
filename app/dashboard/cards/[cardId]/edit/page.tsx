"use client";

import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import CardFlipPreview from "@/components/CardFlipPreview";
import SmartActionButtons from "@/components/SmartActionButtons";

export default function EditCardPage() {
  const router = useRouter();
  const params = useParams();
  const cardId = params?.cardId as string;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userId, setUserId] = useState<string>("");
  const [userPlan, setUserPlan] = useState("Free");

  const [form, setForm] = useState({
    full_name: "",
    title: "",
    company: "",
    phone: "",
    email: "",
    website: "",
    bio: "",
    avatar_url: "",
    theme: "frost",
    actions: ["call", "email", "website"],
  });

  useEffect(() => {
    async function fetchCard() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/login");
        return;
      }
      setUserId(user.id);
      const { data: profileRecord } = await supabase.from("profiles").select("plan").eq("id", user.id).single();
      setUserPlan(profileRecord?.plan || "Free");

      const { data, error } = await supabase.from("cards").select("*").eq("id", cardId).eq("user_id", user.id).single();
      if (error) {
        console.error(error);
      } else if (data) {
        setForm({
          full_name: data.full_name || "",
          title: data.title || "",
          company: data.company || "",
          phone: data.phone || "",
          email: data.email || "",
          website: data.website || "",
          bio: data.bio || "",
          avatar_url: data.avatar_url || "",
          theme: data.theme || "frost",
          actions: Array.isArray(data.actions) && data.actions.length ? data.actions : ["call", "email", "website"],
        });
      }
      setLoading(false);
    }

    if (cardId) {
      fetchCard();
    }
  }, [cardId, router]);

  const handleUpdate = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("cards")
      .update({
        ...form,
        updated_at: new Date().toISOString(),
      })
      .eq("id", cardId)
      .eq("user_id", userId);
    setSaving(false);

    if (error) {
      console.error(error);
      alert("Failed to update card");
      return;
    }

    router.push("/dashboard/cards");
  };

  if (loading) return <p className="p-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF] p-10">
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-xl p-8 shadow-xl rounded-xl border border-white/60">
        <h1 className="text-2xl font-bold mb-6">Edit Card</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input type="text" placeholder="Full Name" className="p-3 border rounded-lg" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <input type="text" placeholder="Title" className="p-3 border rounded-lg" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input type="text" placeholder="Company" className="p-3 border rounded-lg" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <input type="text" placeholder="Phone" className="p-3 border rounded-lg" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input type="email" placeholder="Email" className="p-3 border rounded-lg" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="text" placeholder="Website" className="p-3 border rounded-lg" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
          <textarea placeholder="Short Bio" className="p-3 border rounded-lg col-span-2" rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
          <input type="text" placeholder="Profile Image URL" className="p-3 border rounded-lg col-span-2" value={form.avatar_url} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })} />

          <div className="col-span-2">
            <label className="text-sm font-semibold block mb-2">Card Theme</label>
            <select className="p-3 border rounded-lg w-full" value={form.theme} onChange={(e) => setForm({ ...form, theme: e.target.value })}>
              <option value="frost">Frosted Silver</option>
              <option value="blue">Blue Gradient</option>
              <option value="glass">Glass Blur</option>
              <option value="black">Black Elegant</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="text-sm font-semibold mb-2 block">Enable Smart Actions:</label>
          <div className="flex flex-wrap gap-3">
            {["call", "chat", "book", "order", "quote", "website", "email", "location", "save", "wallet"].map((action) => (
              <button
                key={action}
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    actions: prev.actions?.includes(action) ? prev.actions.filter((a) => a !== action) : [...(prev.actions || []), action],
                  }))
                }
                className={`px-4 py-2 rounded-lg border shadow-sm text-sm ${form.actions?.includes(action) ? "bg-blue-600 text-white" : "bg-white"}`}
              >
                {action === "call"
                  ? "📞 Call"
                  : action === "chat"
                  ? "💬 Chat"
                  : action === "book"
                  ? "📅 Book"
                  : action === "order"
                  ? "🛒 Order"
                  : action === "quote"
                  ? "💼 Quote"
                  : action === "website"
                  ? "🔗 Website"
                  : action === "email"
                  ? "✉️ Email"
                  : action === "location"
                  ? "📍 Location"
                  : action === "save"
                  ? "📎 Save Contact"
                  : action === "wallet"
                  ? "🎫 Wallet Pass"
                  : action}
              </button>
            ))}
          </div>
        </div>

        <CardFlipPreview form={form} />
        <SmartActionButtons card={form} userPlan={userPlan} showUpgradeMessage />

        <div className="mt-8 flex justify-end gap-3">
          <button onClick={() => router.push("/dashboard/cards")} className="bg-gray-300 py-3 px-6 rounded-lg">
            Cancel
          </button>
          <button onClick={handleUpdate} disabled={saving} className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow hover:bg-blue-700 disabled:opacity-60">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

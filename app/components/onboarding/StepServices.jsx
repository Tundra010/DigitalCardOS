"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function StepServices({ next, back }) {
  const [services, setServices] = useState([{ title: "", price: "", description: "" }]);
  const [saving, setSaving] = useState(false);

  function handleChange(index, field, value) {
    setServices((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  }

  function addService() {
    setServices((prev) => [...prev, { title: "", price: "", description: "" }]);
  }

  async function saveAndContinue() {
    setSaving(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    for (const s of services) {
      if (!s.title.trim()) continue;
      await supabase.from("services").insert({
        user_id: user.id,
        title: s.title,
        price: s.price,
        description: s.description,
      });
    }
    setSaving(false);
    next();
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Add Your Services</h2>

      {services.map((service, i) => (
        <div key={i} className="mb-6 frost-card p-4 rounded-xl border border-white/20 space-y-2">
          <input
            placeholder="Service Title"
            className="input"
            value={service.title}
            onChange={(e) => handleChange(i, "title", e.target.value)}
          />
          <input
            placeholder="Price"
            className="input"
            value={service.price}
            onChange={(e) => handleChange(i, "price", e.target.value)}
          />
          <textarea
            placeholder="Description"
            className="input"
            value={service.description}
            onChange={(e) => handleChange(i, "description", e.target.value)}
          />
        </div>
      ))}

      <button onClick={addService} className="px-6 py-2 frost-card rounded-xl">
        + Add Another Service
      </button>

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

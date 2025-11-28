"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function LeadDetails({ lead, refresh }) {
  const [form, setForm] = useState({ status: "New", notes: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (lead) {
      setForm({ status: lead.status ?? "New", notes: lead.notes ?? "" });
    }
  }, [lead]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSave() {
    if (!lead) return;
    setSaving(true);
    await supabase.from("leads").update({ status: form.status, notes: form.notes }).eq("id", lead.id);
    setSaving(false);
    refresh?.();
  }

  if (!lead) {
    return (
      <div className="flex-1 frost-card rounded-3xl p-10 border border-white/20 shadow-xl flex items-center justify-center text-gray-600 dark:text-gray-400">
        Select a lead to view details.
      </div>
    );
  }

  return (
    <div className="flex-1 frost-card rounded-3xl p-10 border border-white/20 shadow-xl overflow-auto">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{lead.name}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {lead.timestamp ? new Date(lead.timestamp).toLocaleString() : "New lead"}
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-sm frost-card border border-white/20">
          {form.status}
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <InfoBlock label="Phone" value={lead.phone} />
        <InfoBlock label="Requested Service" value={lead.service} />
        <InfoBlock label="Budget" value={lead.budget} />
        <InfoBlock label="Notes from customer" value={lead.notes} />

        <div>
          <label className="font-semibold text-gray-900 dark:text-white">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full p-3 rounded-xl frost-card border border-white/20 text-gray-900 dark:text-white mt-2"
          >
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label className="font-semibold text-gray-900 dark:text-white">Internal Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            className="w-full p-4 mt-2 rounded-xl frost-card border border-white/20 text-gray-900 dark:text-white"
            rows={4}
            placeholder="Write notes about this lead..."
          />
        </div>

        <div className="flex gap-3">
          <button
            className="mt-4 px-6 py-3 bg-neon text-white rounded-xl glow disabled:opacity-60"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          <a href={`tel:${lead.phone}`} className="mt-4">
            <button className="px-6 py-3 frost-card rounded-xl border border-white/20">Call Lead</button>
          </a>
        </div>
      </div>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div>
      <label className="font-semibold text-gray-900 dark:text-white">{label}</label>
      <p className="text-gray-700 dark:text-gray-300">{value || "—"}</p>
    </div>
  );
}

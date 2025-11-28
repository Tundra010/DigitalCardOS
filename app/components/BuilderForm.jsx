"use client";

import FileUpload from "./FileUpload";
import ColorPicker from "./ColorPicker";

export default function BuilderForm({ data, updateField }) {
  return (
    <div className="frost-card rounded-3xl p-6 w-full">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Create Your Card</h2>

      <div className="grid gap-4">
        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Full Name</label>
          <input
            value={data.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Job Title</label>
          <input
            value={data.title}
            onChange={(e) => updateField("title", e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Company</label>
          <input
            value={data.company}
            onChange={(e) => updateField("company", e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Phone</label>
          <input
            value={data.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Email</label>
          <input
            value={data.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Website</label>
          <input
            value={data.website}
            onChange={(e) => updateField("website", e.target.value)}
            className="w-full mt-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
        </div>

        <div className="flex items-center gap-3 mt-3">
          <input
            id="autofill-input"
            placeholder="Type a business name or website..."
            className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/60 dark:bg-black/30"
          />
          <button
            onClick={async () => {
              const input = document.getElementById("autofill-input");
              const query = input?.value.trim();
              if (!query) return alert("Enter a business name first!");
              const res = await fetch("/api/autofill", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query }),
              });
              const json = await res.json();
              if (json.success) {
                Object.entries(json.data).forEach(([key, value]) => updateField(key, value));
              } else {
                alert("AI Autofill failed. Try again.");
              }
            }}
            className="px-5 py-2 rounded-xl bg-neon text-white glow"
          >
            ✨ AI Autofill
          </button>
        </div>

        <FileUpload label="Profile Photo" onUpload={(url) => updateField("photo", url)} />

        <ColorPicker value={data.color} onChange={(value) => updateField("color", value)} />

        <button
          onClick={() =>
            updateField(
              "qr",
              `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                data.website || data.email || data.name
              )}`
            )
          }
          className="mt-4 px-6 py-2 bg-neon text-white rounded-xl glow"
        >
          Generate QR
        </button>
      </div>
    </div>
  );
}

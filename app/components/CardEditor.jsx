"use client";

import PhotoUploader from "./PhotoUploader";
import ThemeSelector from "./ThemeSelector";

export default function CardEditor({
  data,
  theme,
  setTheme,
  updateField,
  onGenerateQR,
  onSaveToDashboard,
  saving,
}) {
  return (
    <div className="frost-card rounded-3xl p-6 w-full space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Card Editor</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400">Update your details and see the card change in real time.</p>
        </div>
        <ThemeSelector theme={theme} setTheme={setTheme} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Full Name" value={data.name} onChange={(v) => updateField("name", v)} placeholder="Emily Carter" />
        <Field label="Title" value={data.title} onChange={(v) => updateField("title", v)} placeholder="Auto Detailer" />
        <Field label="Company" value={data.company} onChange={(v) => updateField("company", v)} placeholder="Auto Detail Ifykyk" />
        <Field label="Phone" value={data.phone} onChange={(v) => updateField("phone", v)} placeholder="(555) 123-4567" />
        <Field label="Email" value={data.email} onChange={(v) => updateField("email", v)} placeholder="you@business.com" />
        <Field label="Website" value={data.website} onChange={(v) => updateField("website", v)} placeholder="https://yourbrand.com" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
          <Label>Theme Color</Label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={data.color}
              onChange={(e) => updateField("color", e.target.value)}
              className="h-9 w-14 rounded-xl border border-gray-200 cursor-pointer"
            />
            <input
              value={data.color}
              onChange={(e) => updateField("color", e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-white/70 text-sm"
            />
          </div>
        </div>
        <div>
          <Label>Profile Photo</Label>
          <PhotoUploader value={data.photo} onChange={(img) => updateField("photo", img)} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 justify-between pt-2">
        <button
          type="button"
          onClick={onGenerateQR}
          className="px-4 py-2 rounded-xl bg-white text-gray-900 border border-gray-200 text-sm hover:bg-gray-50"
        >
          🔗 Generate QR
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">{saving ? "💾 Saving…" : "✅ Saved"}</span>
          <button
            type="button"
            onClick={onSaveToDashboard}
            className="px-5 py-2 rounded-xl bg-neon text-white text-sm glow"
          >
            💼 Save to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white/70 text-sm"
      />
    </div>
  );
}

function Label({ children }) {
  return (
    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">
      {children}
    </label>
  );
}

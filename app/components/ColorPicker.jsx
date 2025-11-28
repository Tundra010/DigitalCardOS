"use client";

export default function ColorPicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-3 mt-4">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-16 cursor-pointer rounded-lg border border-gray-200"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 rounded-xl border border-gray-200 w-full text-sm"
      />
    </div>
  );
}

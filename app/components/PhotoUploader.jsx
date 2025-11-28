"use client";

import Image from "next/image";
import { useState } from "react";

export default function PhotoUploader({ value, onChange }) {
  const [preview, setPreview] = useState(value);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result?.toString() || "";
      setPreview(result);
      onChange(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <input type="file" accept="image/*" onChange={handleFile} className="text-xs text-gray-500" />
      {(preview || value) && (
        <Image
          src={preview || value}
          alt="Profile preview"
          width={64}
          height={64}
          className="w-16 h-16 rounded-2xl object-cover border"
        />
      )}
    </div>
  );
}

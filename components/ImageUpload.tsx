"use client";

import { useState, type ChangeEvent } from "react";
import { supabase } from "@/lib/supabase";

interface ImageUploadProps {
  bucket: string;
  field: string;
  cardData: Record<string, any>;
  setCardData: (data: Record<string, any>) => void;
}

export default function ImageUpload({ bucket, field, cardData, setCardData }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please log in to upload images.");
      setUploading(false);
      return;
    }

    const fileExt = file.name.split(".").pop();
    const path = `${user.id}/${field}-${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file);

    if (uploadError) {
      console.error(uploadError);
      alert("Upload failed");
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(path);

    if (urlData?.publicUrl) {
      setCardData({ ...cardData, [field]: urlData.publicUrl });
    }

    setUploading(false);
  };

  return (
    <div className="mt-3">
      <input type="file" accept="image/*" onChange={handleUpload} disabled={uploading} className="text-sm" />
      {uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
    </div>
  );
}

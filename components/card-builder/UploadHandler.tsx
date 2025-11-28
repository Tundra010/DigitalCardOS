"use client";

import { supabase } from "@/lib/supabase";

interface UploadHandlerProps {
  bucket: string;
  onUploaded: (path: string) => void;
}

export default function UploadHandler({ bucket, onUploaded }: UploadHandlerProps) {
  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const { data, error } = await supabase.storage.from(bucket).upload(`uploads/${Date.now()}-${file.name}`, file);
    if (error || !data) {
      alert("Upload failed");
      return;
    }

    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
    onUploaded(publicUrlData.publicUrl);
  };

  return <input type="file" onChange={handleUpload} className="text-sm" />;
}

"use client";

export default function FileUpload({ label, onUpload }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onUpload(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="text-sm text-gray-600 dark:text-gray-300">{label}</label>
      <input type="file" accept="image/*" onChange={handleFile} className="w-full mt-1 text-sm text-gray-600" />
    </div>
  );
}

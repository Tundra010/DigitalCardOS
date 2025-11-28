"use client";

import { useState } from "react";

export default function SaveToWallet({ cardId }: { cardId: string }) {
  const [loading, setLoading] = useState(false);

  const handleGeneratePass = async () => {
    setLoading(true);
    const res = await fetch(`/api/pkpass?cardId=${cardId}`);
    setLoading(false);
    if (!res.ok) {
      alert("Failed to generate pass");
      return;
    }
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "card.pkpass";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <button onClick={handleGeneratePass} disabled={loading} className="bg-black text-white px-4 py-2 rounded">
      {loading ? "Generating..." : "Add to Apple Wallet"}
    </button>
  );
}

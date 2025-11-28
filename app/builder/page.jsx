"use client";

import { useEffect, useState } from "react";
import CardEditor from "@/components/CardEditor";
import CardPreview from "@/components/CardPreview";
import { supabase } from "@/lib/supabaseClient";

const STORAGE_KEY = "digitalcardos.builder.v2";

const defaultData = {
  name: "",
  title: "",
  company: "",
  phone: "",
  email: "",
  website: "",
  photo: "",
  color: "#35c9ff",
  qr: "",
};

export default function BuilderPage() {
  const [data, setData] = useState(defaultData);
  const [theme, setTheme] = useState("frost");
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setData(parsed.data || defaultData);
        setTheme(parsed.theme || "frost");
      } catch {
        // ignore corrupted storage
      }
    }
  }, []);

  useEffect(() => {
    if (!dirty) return;
    setSaving(true);
    const t = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ data, theme }));
      setSaving(false);
      setDirty(false);
    }, 600);
    return () => clearTimeout(t);
  }, [data, theme, dirty]);

  const updateField = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  };

  const handleGenerateQR = () => {
    const payload = data.website || data.phone || data.email || data.name || "DigitalCardOS";
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(payload)}`;
    setData((prev) => ({ ...prev, qr: url }));
    setDirty(true);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify({ data, theme }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "digitalcardos_card.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const saveToDashboard = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      alert("Please sign in first.");
      return;
    }

    const slug =
      (data.name || "card")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "")
        .slice(0, 24) || "card";

    const { error } = await supabase.from("cards").upsert(
      {
        user_id: user.id,
        slug,
        ...data,
        theme,
      },
      { onConflict: "slug" }
    );

    if (error) {
      alert("Failed to save card: " + error.message);
    } else {
      alert("✅ Card saved to your dashboard!");
    }
  };

  const publishCard = () => {
    const slug =
      (data.name || "card")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "")
        .slice(0, 24) || "card";
    window.open(`/u/${slug}`, "_blank");
  };

  const addToWallet = async () => {
    try {
      const res = await fetch("/api/wallet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, theme }),
      });
      if (!res.ok) {
        alert("Wallet generation is not fully configured yet.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.name || "card"}.pkpass`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert("Wallet endpoint error (stub mode).");
    }
  };

  return (
    <section className="pt-24 pb-32 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <CardEditor
          data={data}
          theme={theme}
          setTheme={(value) => {
            setTheme(value);
            setDirty(true);
          }}
          updateField={updateField}
          onGenerateQR={handleGenerateQR}
          onSaveToDashboard={saveToDashboard}
          saving={saving}
        />
        <CardPreview
          data={data}
          theme={theme}
          onDownloadJson={handleDownloadJson}
          onPublish={publishCard}
          onWallet={addToWallet}
        />
      </div>
    </section>
  );
}

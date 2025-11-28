"use client";

import { useState } from "react";

export default function BillingButton() {
  const [loading, setLoading] = useState(false);

  const handleManageBilling = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Error connecting to billing portal");
      }
    } catch (err) {
      console.error(err);
      alert("Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleManageBilling} disabled={loading} className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 shadow-lg disabled:opacity-60">
      {loading ? "Loading..." : "Manage Billing"}
    </button>
  );
}

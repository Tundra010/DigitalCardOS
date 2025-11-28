"use client";

import { useEffect } from "react";

export default function TrackViewClient({ cardId, userId, orgId }: { cardId: string; userId?: string; orgId?: string }) {
  useEffect(() => {
    if (!cardId) return;
    fetch("/api/analytics/track-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId, userId, orgId }),
    }).catch((err) => console.error("track-view failed", err));
  }, [cardId, userId, orgId]);

  return null;
}

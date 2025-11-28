"use client";

import "@/styles/noise.css";

export default function NoiseOverlay() {
  return <div className="pointer-events-none fixed inset-0 opacity-[0.10] mix-blend-overlay z-[1] noise-overlay" />;
}

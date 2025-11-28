"use client";

import SmartCardCarousel from "@/components/demo/SmartCardCarousel";
import { templates } from "@/data/templates";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef3fb] via-[#f9fbff] to-[#e4ebf5] flex items-center justify-center px-4">
      <SmartCardCarousel templates={templates} />
    </div>
  );
}

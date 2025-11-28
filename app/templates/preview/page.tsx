"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";

import { templates } from "@/data/templates";
import SmartCardCarousel from "@/components/demo/SmartCardCarousel";

export default function TemplatePreview() {
  const id = useSearchParams().get("id");
  const template = templates.find((t) => t?.id === id);

  if (!template) {
    return <div className="text-center pt-20">Template Not Found</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef3fb] via-[#f9fbff] to-[#e4ebf5] flex flex-col items-center py-20 px-4 space-y-12">
      <div className="w-[400px] bg-white/70 backdrop-blur-2xl rounded-3xl border border-white/60 shadow-2xl text-center overflow-hidden">
        {/* Banner */}
        <div className="w-full h-32 flex justify-center items-center bg-gradient-to-r from-blue-600 to-blue-400">
          <Image src="/logo.svg" alt="Brand logo" width={140} height={48} className="opacity-90" />
        </div>

        {/* Profile Info */}
        <div className="relative w-28 h-28 -mt-12 mx-auto rounded-full overflow-hidden border-4 border-white shadow-md">
          <Image
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
            alt="Profile"
            fill
            className="object-cover"
            sizes="112px"
          />
        </div>

        <h3 className="text-xl font-semibold mt-3 text-gray-900">{template.fields.full_name || template.name}</h3>
        <p className="text-gray-600">{template.fields.title}</p>
        {template.fields.company && <p className="text-gray-500 text-xs">{template.fields.company}</p>}

        {/* Bio */}
        <div className="px-6 py-4 text-sm text-gray-600">{template.fields.bio}</div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-2 px-6 pb-6">
          {["Call", "Chat", "Website", "Social", "Email", "Book"].map((label) => (
            <button
              key={label}
              className="action-btn py-2 rounded-xl bg-white/70 border border-white/50 text-gray-800 shadow-sm hover:bg-white transition text-sm"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Footer QR */}
        <div className="p-6 bg-gray-50 text-center">
          <Image
            src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=digitalcardos-demo"
            alt="QR code"
            width={96}
            height={96}
            className="mx-auto opacity-95"
          />
          <p className="text-xs text-gray-500 mt-2">Scan to view demo</p>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => (window.location.href = `/dashboard/cards/create?template=${template.id}`)}
        className="mt-6 px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition"
      >
        Use This Template →
      </button>

      {/* Carousel preview of all templates */}
      <div className="w-full max-w-5xl pt-4">
        <SmartCardCarousel templates={templates} />
      </div>
    </div>
  );
}

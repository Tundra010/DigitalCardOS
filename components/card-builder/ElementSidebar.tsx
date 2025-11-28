import { BlockType } from "./blockTypes";
import { Plus } from "lucide-react";

const blocks: { type: BlockType; label: string; description: string }[] = [
  { type: "text", label: "Text", description: "Headings, bios, titles" },
  { type: "image", label: "Image", description: "Profile or logo" },
  { type: "video", label: "Video", description: "Intro or embed" },
  { type: "social", label: "Social Links", description: "LinkedIn, IG, X, etc." },
  { type: "gallery", label: "Gallery", description: "Swipeable photos" },
  { type: "qr", label: "QR Code", description: "Link to public card" },
  { type: "button", label: "Button", description: "CTA, call, email" },
];

export default function ElementSidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-4 space-y-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Elements</h2>
        <p className="text-sm text-slate-500">Drag onto the canvas</p>
      </div>
      {blocks.map((b) => (
        <div
          key={b.type}
          draggable
          onDragStart={(e) => e.dataTransfer.setData("blockType", b.type)}
          className="p-3 bg-slate-50 border border-slate-200 rounded-lg shadow-sm flex items-start gap-3 cursor-move hover:border-blue-300 hover:bg-blue-50/60 transition"
        >
          <Plus className="w-4 h-4 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-slate-800">{b.label}</p>
            <p className="text-xs text-slate-500">{b.description}</p>
          </div>
        </div>
      ))}
    </aside>
  );
}

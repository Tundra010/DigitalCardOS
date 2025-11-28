"use client";

import { DesignerElement, ElementType } from "./ElementTypes";

const blocks: { type: ElementType; label: string }[] = [
  { type: "text", label: "Text Block" },
  { type: "image", label: "Profile Image" },
  { type: "button", label: "Action Button" },
  { type: "social", label: "Social Icons" },
  { type: "video", label: "Intro Video" },
  { type: "map", label: "Map Location" },
];

export default function BlockSidebar({ setElements }: { setElements: React.Dispatch<React.SetStateAction<DesignerElement[]>> }) {
  return (
    <div className="w-64 p-4 border-r bg-white shadow-sm">
      <h3 className="font-semibold mb-4">Elements</h3>
      {blocks.map((block) => (
        <button
          key={block.type}
          onClick={() =>
            setElements((prev) => [
              ...prev,
              { id: Date.now(), type: block.type, content: "Edit me", x: 50, y: 50 } as DesignerElement,
            ])
          }
          className="w-full mb-2 p-2 border rounded-lg hover:bg-gray-100"
        >
          {block.label}
        </button>
      ))}
    </div>
  );
}

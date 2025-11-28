"use client";

import { DesignerElement } from "./ElementTypes";

interface PropertyPanelProps {
  selectedElement: DesignerElement | null;
  setElements: React.Dispatch<React.SetStateAction<DesignerElement[]>>;
  elements: DesignerElement[];
}

export default function PropertyPanel({ selectedElement, setElements }: PropertyPanelProps) {
  if (!selectedElement) return <div className="w-64 p-4 border-l bg-white">Select an element</div>;

  function updateField(field: keyof DesignerElement, value: string) {
    setElements((prev) => prev.map((el) => (el.id === selectedElement.id ? { ...el, [field]: value } : el)));
  }

  return (
    <div className="w-64 p-4 border-l bg-white shadow-sm">
      <h3 className="font-semibold mb-4">Edit Element</h3>
      <label>Text/Content</label>
      <input value={selectedElement.content || ""} onChange={(e) => updateField("content", e.target.value)} className="w-full border p-2 rounded mt-2" />
      <label className="mt-4 block">Color</label>
      <input type="color" onChange={(e) => updateField("color", e.target.value)} className="w-full border p-2 rounded mt-2" />
    </div>
  );
}

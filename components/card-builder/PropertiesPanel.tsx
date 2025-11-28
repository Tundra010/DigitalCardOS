import { useMemo } from "react";
import type { BuilderElement } from "./types";

interface PropertiesPanelProps {
  selected: BuilderElement | null;
  setElements: (items: BuilderElement[]) => void;
  elements: BuilderElement[];
}

export default function PropertiesPanel({ selected, setElements, elements }: PropertiesPanelProps) {
  const updateElement = (id: string, updates: Partial<BuilderElement>) => {
    const next = elements.map((el) => (el.id === id ? { ...el, ...updates, styles: { ...el.styles, ...(updates as any).styles } } : el));
    setElements(next);
  };

  const selectedEl = useMemo(() => elements.find((el) => el.id === selected?.id) || null, [elements, selected?.id]);

  if (!selectedEl) {
    return (
      <aside className="w-80 bg-white border-l border-slate-200 p-5">
        <p className="text-sm text-slate-500">Select an element on the canvas to edit its properties.</p>
      </aside>
    );
  }

  const commonStyles = selectedEl.styles || {};

  return (
    <aside className="w-80 bg-white border-l border-slate-200 p-5 space-y-4 overflow-y-auto">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Properties</h3>
        <p className="text-xs text-slate-500 capitalize">{selectedEl.type}</p>
      </div>

      {selectedEl.type === "text" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Text</label>
          <textarea
            value={selectedEl.content}
            onChange={(e) => updateElement(selectedEl.id, { content: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
            rows={3}
          />
          <label className="text-sm text-slate-700">Font size</label>
          <input
            type="number"
            value={commonStyles.fontSize || 18}
            onChange={(e) => updateElement(selectedEl.id, { styles: { ...commonStyles, fontSize: Number(e.target.value) } })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
          <label className="text-sm text-slate-700">Color</label>
          <input
            type="color"
            value={commonStyles.color || "#0f172a"}
            onChange={(e) => updateElement(selectedEl.id, { styles: { ...commonStyles, color: e.target.value } })}
            className="w-full border border-slate-200 rounded-lg p-1 text-sm"
          />
          <label className="text-sm text-slate-700">Alignment</label>
          <select
            value={commonStyles.align || "left"}
            onChange={(e) => updateElement(selectedEl.id, { styles: { ...commonStyles, align: e.target.value as any } })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
      )}

      {selectedEl.type === "image" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Image URL</label>
          <input
            type="text"
            value={selectedEl.url}
            onChange={(e) => updateElement(selectedEl.id, { url: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
          <label className="text-sm text-slate-700">Shape</label>
          <select
            value={selectedEl.shape || "rounded"}
            onChange={(e) => updateElement(selectedEl.id, { shape: e.target.value as any })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          >
            <option value="circle">Circle</option>
            <option value="rounded">Rounded</option>
            <option value="square">Square</option>
          </select>
        </div>
      )}

      {selectedEl.type === "button" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Label</label>
          <input
            type="text"
            value={selectedEl.text}
            onChange={(e) => updateElement(selectedEl.id, { text: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
          <label className="text-sm text-slate-700">Link</label>
          <input
            type="text"
            value={selectedEl.href}
            onChange={(e) => updateElement(selectedEl.id, { href: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
          <label className="text-sm text-slate-700">Alignment</label>
          <select
            value={commonStyles.align || "center"}
            onChange={(e) => updateElement(selectedEl.id, { styles: { ...commonStyles, align: e.target.value as any } })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
          <label className="text-sm text-slate-700">Background</label>
          <input
            type="color"
            value={commonStyles.background || "#2563eb"}
            onChange={(e) => updateElement(selectedEl.id, { styles: { ...commonStyles, background: e.target.value } })}
            className="w-full border border-slate-200 rounded-lg p-1 text-sm"
          />
          <label className="text-sm text-slate-700">Text Color</label>
          <input
            type="color"
            value={commonStyles.color || "#ffffff"}
            onChange={(e) => updateElement(selectedEl.id, { styles: { ...commonStyles, color: e.target.value } })}
            className="w-full border border-slate-200 rounded-lg p-1 text-sm"
          />
        </div>
      )}

      {selectedEl.type === "video" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Video URL (Supabase / YouTube / Vimeo)</label>
          <input
            type="text"
            value={selectedEl.url}
            onChange={(e) => updateElement(selectedEl.id, { url: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={selectedEl.autoplay} onChange={(e) => updateElement(selectedEl.id, { autoplay: e.target.checked })} /> Autoplay
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={selectedEl.mute} onChange={(e) => updateElement(selectedEl.id, { mute: e.target.checked })} /> Mute
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={selectedEl.loop} onChange={(e) => updateElement(selectedEl.id, { loop: e.target.checked })} /> Loop
            </label>
          </div>
        </div>
      )}

      {selectedEl.type === "gallery" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Image URLs (comma separated)</label>
          <textarea
            value={selectedEl.images.join(", ")}
            onChange={(e) => updateElement(selectedEl.id, { images: e.target.value.split(",").map((url) => url.trim()).filter(Boolean) })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
            rows={3}
          />
        </div>
      )}

      {selectedEl.type === "map" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Address</label>
          <input
            type="text"
            value={selectedEl.address}
            onChange={(e) => updateElement(selectedEl.id, { address: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-sm text-slate-700">Lat</label>
              <input
                type="number"
                value={selectedEl.lat ?? ""}
                onChange={(e) => updateElement(selectedEl.id, { lat: Number(e.target.value) })}
                className="w-full border border-slate-200 rounded-lg p-2 text-sm"
              />
            </div>
            <div>
              <label className="text-sm text-slate-700">Lng</label>
              <input
                type="number"
                value={selectedEl.lng ?? ""}
                onChange={(e) => updateElement(selectedEl.id, { lng: Number(e.target.value) })}
                className="w-full border border-slate-200 rounded-lg p-2 text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {selectedEl.type === "qr" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Link / Value</label>
          <input
            type="text"
            value={selectedEl.value}
            onChange={(e) => updateElement(selectedEl.id, { value: e.target.value })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
        </div>
      )}

      {selectedEl.type === "spacer" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Height (px)</label>
          <input
            type="number"
            value={selectedEl.height || 16}
            onChange={(e) => updateElement(selectedEl.id, { height: Number(e.target.value) })}
            className="w-full border border-slate-200 rounded-lg p-2 text-sm"
          />
        </div>
      )}

      {selectedEl.type === "social" && (
        <div className="space-y-3">
          <label className="text-sm text-slate-700">Social Links</label>
          {selectedEl.links.map((link, idx) => (
            <div key={idx} className="flex flex-col gap-2 border border-slate-200 rounded-lg p-2">
              <input
                type="text"
                value={link.label}
                onChange={(e) => {
                  const updated = [...selectedEl.links];
                  updated[idx] = { ...link, label: e.target.value };
                  updateElement(selectedEl.id, { links: updated } as any);
                }}
                placeholder="Label"
                className="w-full border border-slate-200 rounded-lg p-2 text-sm"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) => {
                  const updated = [...selectedEl.links];
                  updated[idx] = { ...link, url: e.target.value };
                  updateElement(selectedEl.id, { links: updated } as any);
                }}
                placeholder="URL"
                className="w-full border border-slate-200 rounded-lg p-2 text-sm"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={() => updateElement(selectedEl.id, { links: [...selectedEl.links, { label: "New", url: "https://", icon: "link" }] } as any)}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            + Add link
          </button>
        </div>
      )}
    </aside>
  );
}

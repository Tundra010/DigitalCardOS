import CardBlockRenderer from "./CardBlockRenderer";
import type { CardBlock } from "./blockTypes";

export default function LivePreview({ elements }: { elements: CardBlock[] }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
      <h3 className="text-sm font-semibold text-slate-700 mb-3">Live Preview (public)</h3>
      <div className="relative w-full max-w-md mx-auto bg-slate-50 rounded-xl border border-slate-200 p-4 min-h-[320px]">
        {elements.map((block) => (
          <div key={block.id} className="absolute" style={{ top: block.y / 1.6, left: block.x / 1.6 }}>
            <CardBlockRenderer block={block} />
          </div>
        ))}
      </div>
    </div>
  );
}

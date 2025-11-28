"use client";

interface GeoMapProps {
  data: { city?: string; country?: string; count: number }[];
}

export default function GeoMap({ data }: GeoMapProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
      <h3 className="text-xl mb-4 font-semibold">Visitor Locations</h3>
      {data.length === 0 ? (
        <p className="text-sm text-slate-500">No geo data yet.</p>
      ) : (
        <div className="space-y-2">
          {data.map((loc, idx) => (
            <div key={idx} className="flex items-center justify-between border border-slate-200 rounded-lg px-3 py-2">
              <div className="text-sm text-slate-700">
                {loc.city || "Unknown City"}, {loc.country || "Unknown Country"}
              </div>
              <div className="text-sm font-semibold">{loc.count}</div>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-slate-400 mt-3">Add Mapbox token + coordinates later for heatmap.</p>
    </div>
  );
}

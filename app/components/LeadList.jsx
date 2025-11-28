"use client";

export default function LeadList({ leads, loading, setSelectedLead, refresh }) {
  return (
    <div className="w-80 frost-card rounded-3xl p-6 border border-white/20 shadow-xl overflow-auto min-h-[80vh]">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Leads</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            People contacting you through your digital card.
          </p>
        </div>
        <button
          className="text-xs px-3 py-1 rounded-lg frost-card border border-white/20 disabled:opacity-60"
          onClick={refresh}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      <div className="mt-6 space-y-4">
        {loading && <p className="text-sm text-gray-500 dark:text-gray-400">Loading leads...</p>}
        {!loading && leads.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400">No leads yet. Share your card to get started.</p>
        )}
        {leads.map((lead) => (
          <button
            key={lead.id}
            onClick={() => setSelectedLead(lead)}
            className="w-full text-left frost-card rounded-xl p-4 border border-white/20 hover:shadow-lg hover:scale-[1.02] transition"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-900 dark:text-white">{lead.name || "Unknown contact"}</h3>
              {lead.status === "New" && <span className="w-3 h-3 rounded-full bg-neon glow" />}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{lead.service || "General inquiry"}</p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              {lead.timestamp ? new Date(lead.timestamp).toLocaleString() : "Just now"}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

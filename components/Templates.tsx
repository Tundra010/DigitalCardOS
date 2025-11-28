export default function Templates() {
  const templates = [
    { name: "Frost White", desc: "Apple-clean typography with frosted glass layers." },
    { name: "Silver Pro", desc: "Metallic gradients, confident headers, and soft highlights." },
    { name: "Blue Horizon", desc: "Cyan glows, luminous borders, and layered glass cards." },
    { name: "Midnight Glass", desc: "Slate bases, sapphire accents, and neon highlights." },
  ];

  return (
    <section className="w-full py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#0B0F19]">Premium digital card templates</h2>
        <p className="text-gray-500 mt-3 max-w-3xl mx-auto">
          Every layout is curated with Silver-Blue Frost detailing so your brand always feels modern, calm, and premium.
        </p>

        <div className="grid md:grid-cols-4 gap-10 mt-16">
          {templates.map((template) => (
            <div
              key={template.name}
              className="rounded-2xl p-8 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
            >
              <div className="h-40 rounded-xl bg-gradient-to-br from-white to-blue-100 border border-white shadow-inner" />
              <h3 className="mt-6 text-xl font-semibold text-gray-900">{template.name}</h3>
              <p className="text-gray-500 mt-2">{template.desc}</p>
              <button className="mt-6 w-full py-3 rounded-xl bg-[#3B82F6] text-white font-medium shadow hover:bg-[#2563EB] transition">
                Preview Template
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

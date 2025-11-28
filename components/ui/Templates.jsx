export default function Templates() {
  const templates = [
    { name: "Frost White", desc: "Clean, minimal, Apple-style." },
    { name: "Silver Pro", desc: "Premium metallic gradient." },
    { name: "Blue Horizon", desc: "Soft cyan + blue glow." },
    { name: "Midnight Glass", desc: "Dark glass with cool accents." },
  ];

  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold text-gray-900">Premium Templates</h2>
        <p className="text-gray-500 mt-3">Professional designs you can customize instantly.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-16">
          {templates.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl p-8 bg-white/60 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.05)]"
            >
              <div className="h-40 rounded-xl bg-gradient-to-br from-white to-blue-100 border border-white shadow-inner" />

              <h3 className="mt-6 text-xl font-semibold text-gray-900">{t.name}</h3>
              <p className="text-gray-500 mt-2">{t.desc}</p>

              <button className="mt-6 w-full py-3 rounded-xl bg-blue-500 text-white font-medium shadow hover:bg-blue-600">
                Use Template
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

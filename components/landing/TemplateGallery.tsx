const templates = [
  {
    name: "Minimal Frost",
    theme: "frost",
  },
  {
    name: "Modern Blue",
    theme: "blue",
  },
  {
    name: "Agency Black",
    theme: "dark",
  },
  {
    name: "Elegant Gold",
    theme: "gold",
  },
];

export default function TemplateGallery() {
  const themeStyles: Record<string, string> = {
    frost: "from-white to-[#e8f1ff]",
    blue: "from-blue-600 to-indigo-500",
    dark: "from-gray-900 to-gray-600",
    gold: "from-amber-400 to-orange-500",
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-[#f9fbff] to-[#eef3fb] text-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-900">Choose Your Style</h2>
      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {templates.map((t, i) => (
          <div
            key={i}
            className="p-4 bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition"
          >
            <div
              className={`relative w-full h-40 rounded-xl bg-gradient-to-br ${themeStyles[t.theme] || "from-blue-500 to-cyan-400"} flex items-center justify-center text-white font-semibold`}
            >
              <span className="drop-shadow-lg">{t.name}</span>
            </div>
            <p className="text-gray-700 font-medium mt-3">{t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

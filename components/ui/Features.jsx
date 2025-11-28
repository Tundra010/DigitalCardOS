export default function Features() {
  const items = [
    {
      title: "Smart Card Builder",
      desc: "Design a beautiful digital business card in minutes with real-time preview.",
    },
    {
      title: "QR & NFC Sharing",
      desc: "Instantly share your card with a scan or a tap — no app required.",
    },
    {
      title: "Analytics Dashboard",
      desc: "Track views, scans, taps, and engagements in real time.",
    },
    {
      title: "Custom Themes",
      desc: "Choose from premium templates — or create your own style.",
    },
  ];

  return (
    <section className="py-28 px-6 bg-gradient-to-b from-[#e9f4ff] to-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold text-gray-900">Everything You Need, Built In.</h2>

        <p className="text-gray-500 mt-3">A streamlined, powerful digital business card platform.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16">
          {items.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl p-8 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.05)]"
            >
              <h3 className="text-xl font-semibold text-gray-800">{f.title}</h3>
              <p className="text-gray-500 mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

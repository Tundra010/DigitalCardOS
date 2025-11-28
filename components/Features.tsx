export default function Features() {
  const features = [
    {
      title: "Smart Card Builder",
      desc: "Craft polished profiles with live preview, layout controls, and Silver-Blue Frost themes.",
    },
    {
      title: "Instant QR Sharing",
      desc: "Open your card anywhere with a single scan—no app, no friction.",
    },
    {
      title: "NFC Tap Support",
      desc: "Tap your phone to launch the card instantly on modern devices.",
    },
    {
      title: "Real-Time Analytics",
      desc: "Monitor views, taps, devices, and geolocation trends in one elegant dashboard.",
    },
    {
      title: "Custom Templates",
      desc: "Select minimal, bold, gradient, or glass layouts that stay perfectly on-brand.",
    },
    {
      title: "Public Profile URL",
      desc: "Secure your own digitalcardos.com/yourname link for effortless sharing.",
    },
  ];

  return (
    <section className="w-full py-24 bg-gradient-to-b from-white to-[#F5F7FA]">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-[#0B0F19] text-center mb-4">Frost-finished features for modern networking</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto">
          DigitalCardOS unifies premium design, instant sharing, and intelligence so every introduction feels effortless.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-black/5 rounded-2xl p-8 shadow-lg shadow-black/5 hover:-translate-y-1 hover:shadow-xl transition-all"
            >
              <h3 className="text-xl font-semibold text-[#1E3A8A]">{f.title}</h3>
              <p className="text-gray-600 mt-3">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

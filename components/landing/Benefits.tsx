const benefits = [
  "Instantly share via QR, NFC or link",
  "Track views, scans & saves",
  "Custom branding & themes",
  "Auto-save contacts to phone",
];

export default function Benefits() {
  return (
    <section className="py-16 px-6 bg-gradient-to-br from-[#f9fbff] to-[#eef3fb] text-center">
      <div className="max-w-5xl mx-auto space-y-3">
        <h2 className="text-3xl font-bold text-gray-900">Why People Choose DigitalCardOS</h2>
        <p className="text-gray-600">Smart. Shareable. Trackable.</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto mt-10">
        {benefits.map((b, i) => (
          <div
            key={i}
            className="p-6 bg-white/75 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg hover:shadow-xl transition"
          >
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}

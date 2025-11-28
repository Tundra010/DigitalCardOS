export default function Hero() {
  return (
    <section className="pt-32 pb-24 text-center px-6 bg-gradient-to-br from-[#eef3fb] via-[#f7f9ff] to-[#e4ebf5]">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-5xl font-bold leading-tight text-gray-900">
          The Smart Digital Business Card <br />
          <span className="text-blue-600">Built for the Modern World.</span>
        </h1>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Create. Customize. Share. Track. Replace paper cards with interactive QR, NFC & smart contact links.
        </p>

        <div className="flex justify-center gap-4">
          <a
            href="/dashboard"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-700 transition"
          >
            Build My Card →
          </a>
          <a
            href="#demo"
            className="px-6 py-3 rounded-xl border border-white/70 bg-white/70 backdrop-blur hover:bg-white/90 transition shadow-sm"
          >
            Watch Demo
          </a>
        </div>
      </div>
    </section>
  );
}

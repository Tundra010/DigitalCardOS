export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-white via-[#f4f7fd] to-[#e9eef9] text-center">
      <h2 className="text-3xl font-bold mb-10 text-gray-900">What Professionals Say</h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {["Real Estate Agent", "Consultant", "Designer"].map((role, i) => (
          <div
            key={i}
            className="p-6 bg-white/80 backdrop-blur-xl border border-white/60 rounded-2xl shadow-lg hover:shadow-xl transition"
          >
            <p className="text-gray-600 italic">“DigitalCardOS helped me connect with more clients instantly.”</p>
            <p className="mt-3 font-medium text-gray-900">{role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

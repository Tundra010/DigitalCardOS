export default function ContactForm() {
  return (
    <section className="py-28 px-6 bg-gradient-to-b from-white to-[#e8f2ff]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-semibold text-gray-900">Get in Touch</h2>
        <p className="text-gray-500 mt-3">We&apos;re here to help you get started.</p>

        <form className="mt-12 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.05)] rounded-2xl p-10 space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-white/60 border border-gray-200 focus:outline-blue-400"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full p-4 rounded-xl bg-white/60 border border-gray-200 focus:outline-blue-400"
          />

          <textarea
            rows="5"
            placeholder="How can we help?"
            className="w-full p-4 rounded-xl bg-white/60 border border-gray-200 focus:outline-blue-400"
          />

          <button className="w-full py-4 rounded-xl bg-blue-500 text-white font-semibold shadow hover:bg-blue-600">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

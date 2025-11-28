export default function ContactForm() {
  return (
    <section className="w-full py-24 bg-[#F5F7FA]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#0B0F19]">Talk with a DigitalCardOS specialist</h2>
        <p className="text-gray-600 mt-3">Share your goals and we’ll respond with tailored recommendations within 24 hours.</p>

        <form className="mt-10 grid gap-6 text-left">
          <input className="p-4 rounded-xl border border-gray-300 bg-white" placeholder="Full Name" />
          <input className="p-4 rounded-xl border border-gray-300 bg-white" placeholder="Email Address" />
          <input className="p-4 rounded-xl border border-gray-300 bg-white" placeholder="Company / Team Size" />
          <textarea className="p-4 rounded-xl border border-gray-300 h-32 bg-white" placeholder="How can we help?"></textarea>

          <button className="mt-4 py-4 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#0EA5E9] text-white font-semibold shadow-lg hover:opacity-95 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

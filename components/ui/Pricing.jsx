export default function Pricing() {
  const tiers = [
    {
      name: "Identity",
      price: "9",
      features: ["Digital Business Card", "QR + NFC Support", "Basic Templates", "Unlimited Sharing"],
    },
    {
      name: "Pro",
      price: "19",
      features: ["Everything in Identity", "Advanced Templates", "Analytics Dashboard", "Custom Theme Builder"],
    },
    {
      name: "CardOS",
      price: "29",
      features: ["Everything in Pro", "Team Accounts", "Auto-Sync Contacts", "Priority Support"],
    },
  ];

  return (
    <section className="py-28 px-6 bg-[#f7fbff]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-semibold text-gray-900">Simple, Transparent Pricing.</h2>
        <p className="text-gray-500 mt-3">Choose the plan that fits your business.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
          {tiers.map((t, i) => (
            <div
              key={i}
              className="rounded-3xl p-10 bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.05)]"
            >
              <h3 className="text-2xl font-semibold text-gray-900">{t.name}</h3>

              <p className="mt-6 text-5xl font-bold text-gray-900">
                ${t.price}
                <span className="text-lg font-normal text-gray-500">/mo</span>
              </p>

              <ul className="mt-8 text-gray-600 space-y-3 text-left">
                {t.features.map((f, j) => (
                  <li key={j}>• {f}</li>
                ))}
              </ul>

              <button className="w-full mt-10 py-4 rounded-xl bg-blue-500 text-white font-semibold shadow-lg shadow-blue-200 hover:bg-blue-600 transition">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

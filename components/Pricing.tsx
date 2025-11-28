export default function Pricing() {
  return (
    <section className="w-full py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#0B0F19]">Simple pricing designed for growth</h2>
        <p className="text-center text-gray-500 mt-3">Start free, then add premium styling, analytics, and team power as you scale.</p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
            <h3 className="text-xl font-semibold">Identity</h3>
            <p className="text-4xl font-bold mt-4">$0</p>
            <ul className="space-y-3 mt-6 text-gray-600">
              <li>1 Digital card</li>
              <li>Core Silver-Blue themes</li>
              <li>Standard QR sharing</li>
              <li>Public profile link</li>
              <li>Essential analytics</li>
            </ul>
            <button className="mt-8 w-full py-3 rounded-xl bg-[#3B82F6] text-white font-semibold shadow-md hover:bg-[#2563EB] transition">
              Create Free Card
            </button>
          </div>

          <div className="bg-gradient-to-br from-white to-[#F0F6FF] border border-blue-200 rounded-2xl p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-blue-600">Pro</h3>
            <p className="text-4xl font-bold mt-4">$9.99</p>
            <ul className="space-y-3 mt-6 text-gray-700">
              <li>Unlimited cards</li>
              <li>Premium Silver-Blue templates</li>
              <li>Advanced analytics & insights</li>
              <li>NFC tap-to-share</li>
              <li>Custom layouts & links</li>
              <li>Priority support</li>
            </ul>
            <button className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#0EA5E9] text-white font-semibold shadow-lg">
              Upgrade to Pro
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md">
            <h3 className="text-xl font-semibold">Business</h3>
            <p className="text-4xl font-bold mt-4">$19.99</p>
            <ul className="space-y-3 mt-6 text-gray-600">
              <li>Team dashboard</li>
              <li>Role-based access</li>
              <li>Shared template library</li>
              <li>Lead capture & CRM export</li>
              <li>Dedicated success partner</li>
            </ul>
            <button className="mt-8 w-full py-3 rounded-xl bg-[#0EA5E9] text-white font-semibold shadow-md hover:bg-[#0284C7] transition">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

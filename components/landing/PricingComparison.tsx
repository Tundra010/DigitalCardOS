"use client";

import { Check, X } from "lucide-react";

export default function PricingComparison() {
  const features = [
    { label: "Smart Digital Cards", free: "1 card", pro: "Unlimited", business: "Unlimited + Team Cards" },
    { label: "Custom QR & NFC Support", free: false, pro: true, business: true },
    { label: "Photo Gallery", free: false, pro: "10 images", business: "Unlimited + Albums" },
    { label: "Video Intro & Media Embed", free: false, pro: true, business: true },
    { label: "Google Maps Location", free: false, pro: true, business: "Multi-location" },
    { label: "Custom Branding & Themes", free: "Basic", pro: "Full Custom", business: "Brand Lock + Templates" },
    { label: "Analytics & Tracking", free: false, pro: true, business: "Team Analytics" },
    { label: "Custom URLs", free: "digitalcardos.com/username", pro: "yourname.digitalcardos.com", business: "whitelabel: card.yourcompany.com" },
    { label: "Lead Capture Form", free: false, pro: true, business: "CRM Export + Leads Dashboard" },
    { label: "Team Member Accounts", free: false, pro: false, business: "10 Included" },
    { label: "Admin Dashboard", free: false, pro: false, business: true },
    { label: "Apple Wallet Pass Support", free: false, pro: true, business: true },
    { label: "AI Card Designer", free: false, pro: "Basic AI Layout", business: "Advanced AI + Brand Clone" },
    { label: "Email Support", free: "Basic", pro: "Priority", business: "Priority + Onboarding" },
  ];

  const renderCheck = (available: boolean | string) => {
    if (typeof available === "string") {
      return <span className="text-gray-800 font-medium">{available}</span>;
    }
    return available ? <Check className="text-green-500 h-5 w-5" /> : <X className="text-red-400 h-5 w-5" />;
  };

  return (
    <section className="w-full py-20 bg-white/70 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-2">Compare Plans</h2>
        <p className="text-gray-600 text-center mb-10">See which plan fits your needs best.</p>

        <div className="overflow-x-auto border rounded-2xl shadow-sm">
          <table className="w-full text-center border-collapse">
            <thead className="bg-[#f7f9fc] text-gray-700">
              <tr>
                <th className="p-4 text-left">Features</th>
                <th className="p-4">
                  Free
                  <br />
                  <span className="text-sm text-gray-500">$0</span>
                </th>
                <th className="p-4">
                  Pro
                  <br />
                  <span className="text-sm text-blue-600">$15/mo</span>
                </th>
                <th className="p-4">
                  Business
                  <br />
                  <span className="text-sm text-purple-600">$30/mo</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {features.map((feature, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition">
                  <td className="p-4 text-left text-gray-800 font-medium">{feature.label}</td>
                  <td className="p-4">{renderCheck(feature.free)}</td>
                  <td className="p-4">{renderCheck(feature.pro)}</td>
                  <td className="p-4">{renderCheck(feature.business)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function Stats() {
  const items = [
    { label: "Card Views", value: "12,482" },
    { label: "QR Scans", value: "4,129" },
    { label: "Link Clicks", value: "2,971" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      {items.map((i) => (
        <div key={i.label} className="nm-box p-6">
          <h3 className="text-gray-600">{i.label}</h3>
          <p className="text-3xl font-bold text-gray-700 mt-2">{i.value}</p>
        </div>
      ))}
    </div>
  );
}

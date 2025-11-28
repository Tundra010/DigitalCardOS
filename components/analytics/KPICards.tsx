interface KPICardsProps {
  data: { views: number; clicks: number; qr: number; ctr: string };
}

export default function KPICards({ data }: KPICardsProps) {
  const stats = [
    { label: "Total Views", value: data.views },
    { label: "Total Clicks", value: data.clicks },
    { label: "QR Scans", value: data.qr },
    { label: "CTR", value: `${data.ctr}%` },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((s) => (
        <div key={s.label} className="bg-white shadow-md p-6 rounded-xl text-center">
          <p className="text-sm text-gray-500">{s.label}</p>
          <p className="text-2xl font-bold">{s.value}</p>
        </div>
      ))}
    </div>
  );
}

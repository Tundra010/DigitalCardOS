export default function Sidebar() {
  const menu = [
    { label: "Dashboard", icon: "📊", href: "/dashboard" },
    { label: "My Cards", icon: "💳", href: "/dashboard/cards" },
    { label: "Analytics", icon: "📈", href: "/dashboard/analytics" },
    { label: "Settings", icon: "⚙️", href: "/dashboard/settings" },
  ];

  return (
    <div className="w-60 h-screen p-6 nm-box flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-gray-700">DigitalCardOS</h1>

      {menu.map((item) => (
        <a key={item.label} href={item.href} className="flex gap-3 items-center nm-btn text-gray-700">
          <span>{item.icon}</span>
          {item.label}
        </a>
      ))}
    </div>
  );
}

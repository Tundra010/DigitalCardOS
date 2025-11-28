"use client";

import NavItem from "./NavItem";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/dashboard/cards", label: "My Cards" },
  { href: "/dashboard/templates", label: "Templates" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/dashboard/account", label: "Account" },
];

export default function Sidebar() {
  return (
    <aside
      className="w-64 hidden md:flex flex-col p-6 border-r border-white/30 bg-white/20 backdrop-blur-xl shadow-xl rounded-r-3xl"
    >
      <h1 className="text-2xl font-bold mb-10 tracking-tight text-gray-800">
        DigitalCard<span className="text-blue-600">OS</span>
      </h1>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavItem key={item.href} href={item.href} label={item.label} />
        ))}
      </nav>
    </aside>
  );
}

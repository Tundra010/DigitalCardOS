"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const navItems = [
  { id: "profile", label: "Profile" },
  { id: "actions", label: "Buttons" },
  { id: "services", label: "Services" },
  { id: "theme", label: "Theme" },
  { id: "leads", label: "Leads", path: "/dashboard/leads" },
  { id: "nfc", label: "NFC Card", path: "/dashboard/nfc-setup" },
  { id: "settings", label: "Settings" },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState("profile");

  function handleNav(item) {
    if (item.path) {
      router.push(item.path);
      return;
    }
    setActiveTab(item.id);
  }

  return (
    <div className="w-64 p-6 frost-card shadow-xl border border-white/20">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>

      <nav className="mt-8 space-y-3">
        {navItems.map((nav) => {
          const isRouteMatch = nav.path ? pathname === nav.path : false;
          const isActive = nav.path ? isRouteMatch : activeTab === nav.id && pathname === "/dashboard";

          return (
            <button
              key={nav.id}
              onClick={() => handleNav(nav)}
              className={`w-full text-left px-4 py-3 rounded-xl border transition ${
                isActive ? "bg-neon text-white glow" : "frost-card border-white/20 text-gray-900 dark:text-gray-200"
              }`}
            >
              {nav.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

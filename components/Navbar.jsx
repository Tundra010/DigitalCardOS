"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full py-4 px-8 flex justify-between items-center">
      <div className="text-2xl font-bold text-brand-dark">DigitalCardOS</div>

      <div className="flex items-center gap-8">
        <Link href="#features" className="text-gray-700 font-medium">
          Features
        </Link>
        <Link href="#pricing" className="text-gray-700 font-medium">
          Pricing
        </Link>
        <Link href="#templates" className="text-gray-700 font-medium">
          Templates
        </Link>

        <Link href="/login" className="px-5 py-2 rounded-xl font-semibold glass shadow">
          Login
        </Link>

        <Link href="/signup" className="btn-primary">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

type NavItemProps = {
  href: string;
  label: string;
  className?: string;
};

export default function NavItem({ href, label, className }: NavItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "block px-4 py-2 rounded-xl font-medium text-gray-700 hover:bg-white/60 hover:text-blue-600 transition",
        className
      )}
    >
      {label}
    </Link>
  );
}

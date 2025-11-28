"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Navbar() {
  return (
    <header
      className="h-16 bg-white/40 backdrop-blur-md border-b border-white/30 flex justify-between items-center px-6 shadow-sm"
    >
      <div className="md:hidden text-lg font-bold">DigitalCardOS</div>

      <div className="flex items-center gap-4">
        <span className="text-gray-700 font-medium">Hello, Armaan</span>
        <Avatar>
          <AvatarImage src="/default-avatar.png" />
          <AvatarFallback>AS</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

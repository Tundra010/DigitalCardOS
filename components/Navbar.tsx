"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`
    fixed top-0 w-full z-50 transition-all duration-500
    ${
      scrolled
        ? "bg-white/70 backdrop-blur-xl shadow-md"
        : "bg-transparent backdrop-blur-0 shadow-none"
    }
  `}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="text-xl font-bold text-[#0A1A2F]">
            DigitalCard<span className="text-blue-600">OS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-[#0A1A2F]">
            <Link href="#features" className="nav-link">
              Features
            </Link>
            <Link href="#pricing" className="nav-link">
              Pricing
            </Link>
            <Link href="/demo" className="nav-link">
              Demo
            </Link>
            <Link href="#faq" className="nav-link">
              FAQ
            </Link>
            <Link href="#contact" className="nav-link">
              Contact
            </Link>
            <SignedOut>
              <SignUpButton mode="modal">
                <button className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0061ff] to-[#3a7bff] text-white font-medium shadow-lg hover:shadow-[0_0_15px_rgba(0,97,255,0.5)] hover:scale-105 transition-all duration-300">
                  Get Started
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard">
                <button className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0061ff] to-[#3a7bff] text-white font-medium shadow-lg hover:shadow-[0_0_15px_rgba(0,97,255,0.5)] hover:scale-105 transition-all duration-300">
                  Get Started
                </button>
              </Link>
            </SignedIn>
          </div>

          <button onClick={() => setMenuOpen(true)} className="md:hidden p-2 text-[#0A1A2F] focus:outline-none">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

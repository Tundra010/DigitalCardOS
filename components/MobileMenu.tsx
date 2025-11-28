"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.35, ease: "easeInOut" }} className="fixed inset-0 bg-white/80 backdrop-blur-xl z-50 p-6 flex flex-col">
          <button onClick={onClose} className="self-end p-2">
            <X size={30} />
          </button>

          <div className="mt-12 flex flex-col gap-6 text-lg text-center text-[#0A1A2F]">
            <Link href="#features" onClick={onClose}>
              Features
            </Link>
            <Link href="#pricing" onClick={onClose}>
              Pricing
            </Link>
            <Link href="/demo" onClick={onClose}>
              Demo
            </Link>
            <Link href="#faq" onClick={onClose}>
              FAQ
            </Link>
            <Link href="#contact" onClick={onClose}>
              Contact
            </Link>
            <SignedOut>
              <SignUpButton mode="modal">
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0061ff] to-[#3a7bff] text-white font-medium shadow-lg hover:shadow-[0_0_15px_rgba(0,97,255,0.5)] hover:scale-105 transition-all duration-300 mt-4"
                >
                  Get Started
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link href="/dashboard" onClick={onClose}>
                <button className="px-6 py-3 rounded-full bg-gradient-to-r from-[#0061ff] to-[#3a7bff] text-white font-medium shadow-lg hover:shadow-[0_0_15px_rgba(0,97,255,0.5)] hover:scale-105 transition-all duration-300 mt-4 w-full">
                  Get Started
                </button>
              </Link>
            </SignedIn>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

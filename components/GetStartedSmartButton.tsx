"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";

export default function GetStartedSmartButton() {
  return (
    <>
      <SignedOut>
        <SignUpButton mode="modal">
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#0061ff] to-[#3a7bff] text-white font-medium shadow-lg hover:shadow-[0_0_20px_rgba(0,97,255,0.5)] hover:scale-105 transition-all duration-300">
            Get Started
          </button>
        </SignUpButton>
      </SignedOut>

      <SignedIn>
        <Link href="/dashboard">
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-[#0061ff] to-[#3a7bff] text-white font-medium shadow-lg hover:shadow-[0_0_20px_rgba(0,97,255,0.5)] hover:scale-105 transition-all duration-300">
            Get Started
          </button>
        </Link>
      </SignedIn>
    </>
  );
}

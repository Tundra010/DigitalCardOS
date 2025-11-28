import "./globals.css";
import { ClerkProvider, SignedIn, SignedOut, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import type { Metadata } from "next";
import Particles from "@/components/Particles";
import NoiseOverlay from "@/components/NoiseOverlay";
import NavbarWrapper from "@/components/NavbarWrapper";

export const metadata: Metadata = {
  title: "DigitalCardOS",
  description:
    "Create and share premium digital business cards with QR, NFC, analytics, and real-time engagement.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className="min-h-screen w-full bg-gradient-to-br from-[#EFF6FF] to-[#E2ECF9] text-[#0A1A2F] antialiased scroll-smooth">
          <Particles />
          <NoiseOverlay />
          <NavbarWrapper />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

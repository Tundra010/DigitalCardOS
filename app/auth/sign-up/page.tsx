"use client";

import AuthForm from "@/components/AuthForm";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF] p-6 relative">
      <div className="absolute top-6 left-6">
        <Link href="/" className="text-blue-600 text-sm">
          ← Back to Home
        </Link>
      </div>
      <AuthForm title="Sign Up" />
    </main>
  );
}

"use client";

import { useUser } from "@clerk/nextjs";

export default function VerifyEmailPage() {
  const { user } = useUser();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF]">
      <h1 className="text-3xl font-bold mb-3">Verify your email</h1>
      <p className="text-gray-600 max-w-md mb-4">
        We sent a verification link to <strong>{user?.primaryEmailAddress?.emailAddress ?? "your email"}</strong>
      </p>
      <p className="text-gray-500">Click the link to activate your account.</p>
    </div>
  );
}

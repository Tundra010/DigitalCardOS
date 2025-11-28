"use client";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-screen p-6 bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF]">
      <SignIn
        appearance={{
          elements: {
            card: "shadow-xl rounded-xl p-6",
            socialButtonsIconBox: "rounded-md",
            formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
          },
          layout: {
            socialButtonsVariant: "iconButton",
            showEmailCodeAlternative: true,
          },
        }}
        routing="path"
        signInUrl="/sign-in"
        afterSignInUrl="/dashboard"
        fallbackRedirectUrl="/dashboard"
      />
    </div>
  );
}

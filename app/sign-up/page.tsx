"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen p-6 bg-gradient-to-br from-[#EFF6FF] to-[#DAE6FF]">
      <SignUp
        appearance={{
          elements: {
            card: "shadow-xl rounded-xl p-6",
            formButtonPrimary: "bg-blue-600 text-white hover:bg-blue-700",
          },
          layout: {
            socialButtonsVariant: "iconButton",
            showOptionalFields: true,
          },
        }}
        signInUrl="/sign-in"
        afterSignUpUrl="/dashboard"
        verification={{
          captcha: {
            siteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
          },
        }}
      />
    </div>
  );
}

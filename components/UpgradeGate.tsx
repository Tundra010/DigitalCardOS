"use client";

import { ReactNode, useState } from "react";
import { useUser, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";
import UpgradeModal from "./UpgradeModal";

interface UpgradeGateProps {
  requiredTier?: "free" | "pro" | "business";
  children: ReactNode;
}

export default function UpgradeGate({ requiredTier = "pro", children }: UpgradeGateProps) {
  const { user } = useUser();
  const [showModal, setShowModal] = useState(false);

  const subscriptionTier = (user?.publicMetadata?.plan as "free" | "pro" | "business" | undefined) || "free";
  const isLocked = subscriptionTier === "free" && requiredTier !== "free";

  const handleAccess = () => {
    if (isLocked) {
      setShowModal(true);
    }
  };

  return (
    <>
      <div onClick={handleAccess} className={isLocked ? "cursor-pointer" : undefined}>
        {isLocked ? (
          <div className="relative opacity-60 hover:opacity-100">
            {children}
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-lg">
              <span className="text-sm font-medium text-blue-600">🔒 Upgrade to unlock</span>
            </div>
          </div>
        ) : (
          children
        )}
      </div>

      {showModal && (
        <UpgradeModal
          onClose={() => setShowModal(false)}
        />
      )}

      <SignedOut>
        {/* Optional: inline auth prompts for logged-out users */}
        <div className="hidden">
          <SignInButton />
          <SignUpButton />
        </div>
      </SignedOut>
    </>
  );
}

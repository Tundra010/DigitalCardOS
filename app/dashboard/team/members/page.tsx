"use client";

import { useUser } from "@clerk/nextjs";
import UpgradeGate from "@/components/UpgradeGate";

export default function TeamMembersPage() {
  const { user } = useUser();

  if (user?.publicMetadata?.plan !== "business") {
    return (
      <UpgradeGate requiredTier="business">
        <div className="p-10">Team members list is available on the Business plan.</div>
      </UpgradeGate>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-semibold mb-4">Members & Roles</h1>
      <p className="text-gray-600">Coming soon: manage member roles and permissions.</p>
    </div>
  );
}

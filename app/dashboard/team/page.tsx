"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import UpgradeGate from "@/components/UpgradeGate";

export default function TeamDashboard() {
  const { user } = useUser();
  const [team, setTeam] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetchTeam = async () => {
      const { data } = await supabase.from("team_members").select("*, profiles(*)").eq("org_id", user?.publicMetadata?.org_id);
      setTeam(data || []);
    };
    fetchTeam();
  }, [user]);

  if (user?.publicMetadata?.plan !== "business") {
    return (
      <UpgradeGate requiredTier="business">
        <div className="p-10">This area is for Business plan teams.</div>
      </UpgradeGate>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-semibold mb-4">Team Members</h1>
      <p className="text-gray-600 mb-6">Manage your Business team, roles, and cards.</p>

      <Link href="/dashboard/team/invite">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">+ Invite Member</button>
      </Link>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {team.map((member) => (
          <div key={member.id} className="p-4 border rounded-xl shadow-sm bg-white">
            <h3 className="font-semibold">{member.profiles?.name}</h3>
            <p className="text-gray-500 text-sm">{member.role}</p>
            <Link href={`/dashboard/member/${member.user_id}/cards`}>
              <button className="mt-4 w-full border rounded-lg py-2 text-blue-600">View Member Cards</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function InviteMember() {
  const [email, setEmail] = useState("");

  const sendInvite = async () => {
    if (!email) return;
    await supabase.from("invites").insert([{ email, org_id: "org_from_clerk_metadata" }]);
    alert("Invitation sent!");
  };

  return (
    <div className="p-10 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Invite Team Member</h2>
      <input className="border px-4 py-2 w-full rounded-md" placeholder="Enter email address" onChange={(e) => setEmail(e.target.value)} />
      <button onClick={sendInvite} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg">
        Send Invite
      </button>
    </div>
  );
}

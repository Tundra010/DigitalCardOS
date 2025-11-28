"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LeadList from "@/app/components/LeadList";
import LeadDetails from "@/app/components/LeadDetails";
import { supabase } from "@/lib/supabaseClient";

export default function LeadsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        router.push("/login");
        return;
      }
      setUser(data.user);
    }
    loadUser();
  }, [router]);

  useEffect(() => {
    if (user?.id) {
      fetchLeads(user.id);
    }
  }, [user]);

  async function fetchLeads(userId) {
    setLoading(true);
    const { data } = await supabase
      .from("leads")
      .select("*")
      .eq("user_id", userId)
      .order("timestamp", { ascending: false });
    setLeads(data ?? []);
    setSelectedLead((current) => (current ? data?.find((lead) => lead.id === current.id) ?? null : null));
    setLoading(false);
  }

  if (!user) return null;

  return (
    <div className="flex w-full gap-8 p-10">
      <LeadList leads={leads} loading={loading} setSelectedLead={setSelectedLead} refresh={() => fetchLeads(user.id)} />
      <LeadDetails lead={selectedLead} refresh={() => fetchLeads(user.id)} />
    </div>
  );
}

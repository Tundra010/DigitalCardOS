"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend, ResponsiveContainer } from "recharts";
import { useRouter } from "next/navigation";

interface CardAnalyticsProps {
  params: {
    cardId: string;
  };
}

export default function CardAnalytics({ params }: CardAnalyticsProps) {
  const [events, setEvents] = useState<any[]>([]);
  const [viewData, setViewData] = useState<any[]>([]);
  const [clickData, setClickData] = useState<any[]>([]);
  const [allowed, setAllowed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function checkAccessAndLoad() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login");
        return;
      }

      const { data: profile } = await supabase.from("profiles").select("plan").eq("id", user.id).single();
      const plan = profile?.plan?.toLowerCase();

      if (!plan || !["pro", "business"].includes(plan)) {
        router.push("/upgrade-required");
        return;
      }

      setAllowed(true);

      const { data } = await supabase.from("analytics").select("*").eq("card_id", params.cardId);
      const items = data || [];
      setEvents(items);
      processData(items);
    }

    checkAccessAndLoad();
  }, [params.cardId, router]);

  const processData = (analyticsEvents: any[]) => {
    const dailyViews: Record<string, number> = {};
    const clickCounts: Record<string, number> = { phone: 0, email: 0, website: 0, scan: 0 };

    analyticsEvents.forEach((event) => {
      const date = new Date(event.timestamp).toLocaleDateString();
      if (event.event_type === "view") {
        dailyViews[date] = (dailyViews[date] || 0) + 1;
      }
      if (["phone", "email", "website", "scan"].includes(event.event_type)) {
        clickCounts[event.event_type] += 1;
      }
    });

    setViewData(
      Object.keys(dailyViews).map((date) => ({
        date,
        views: dailyViews[date],
      }))
    );

    setClickData([
      { type: "Phone Clicks", count: clickCounts.phone },
      { type: "Email Opens", count: clickCounts.email },
      { type: "Website Taps", count: clickCounts.website },
      { type: "QR Scans", count: clickCounts.scan },
    ]);
  };

  if (!allowed) {
    return null;
  }

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold mb-6 text-[#0A1A2F]">Analytics Overview</h1>

      <section className="bg-white/70 backdrop-blur-xl p-6 rounded-xl shadow-xl mb-10">
        <h2 className="text-xl font-bold mb-4">📈 Daily Views Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={viewData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="views" stroke="#3B82F6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <section className="bg-white/70 backdrop-blur-xl p-6 rounded-xl shadow-xl">
        <h2 className="text-xl font-bold mb-4">🔍 Click Interaction Analysis</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={clickData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="type" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#60A5FA" />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className="mt-10 bg-white/70 backdrop-blur-xl p-6 rounded-xl shadow-xl">
        <h2 className="text-xl font-bold mb-4">🌍 Location & Device Insights</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-separate border-spacing-y-2">
            <thead className="text-left text-gray-600">
              <tr>
                <th>Date</th>
                <th>Event</th>
                <th>Device</th>
                <th>Browser</th>
                <th>Country</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id} className="bg-white/80 rounded-lg shadow-sm">
                  <td className="py-2 px-3">{new Date(event.timestamp).toLocaleDateString()}</td>
                  <td className="py-2 px-3 capitalize">{event.event_type}</td>
                  <td className="py-2 px-3">{event.device_type || "Unknown"}</td>
                  <td className="py-2 px-3">{event.browser || "Unknown"}</td>
                  <td className="py-2 px-3">{event.country || "Unknown"}</td>
                  <td className="py-2 px-3">{event.city || "Unknown"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

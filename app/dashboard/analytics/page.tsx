"use server";

import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import KPICards from "@/components/analytics/KPICards";
import TrendsChart from "@/components/analytics/TrendsChart";
import BestCTA from "@/components/analytics/BestCTA";
import DeviceBreakdown from "@/components/analytics/DeviceBreakdown";
import GeoMap from "@/components/analytics/GeoMap";
import Link from "next/link";

type AnalyticRow = {
  event: string;
  action_type: string | null;
  timestamp: string;
  device?: string | null;
  os?: string | null;
  browser?: string | null;
  city?: string | null;
  country?: string | null;
};

function buildDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export default async function AnalyticsDashboard() {
  const { userId } = auth();
  if (!userId) return <div className="p-10">Unauthorized</div>;

  const since = new Date();
  since.setDate(since.getDate() - 30);

  const { data: profile } = await supabaseAdmin.from("profiles").select("org_id").eq("clerk_id", userId).single();
  const orgId = profile?.org_id;

  const { data: rows } = await supabaseAdmin
    .from("analytics")
    .select("event, action_type, timestamp, device, os, browser, city, country")
    .or(`user_id.eq.${userId}${orgId ? `,org_id.eq.${orgId}` : ""}`)
    .gte("timestamp", since.toISOString());

  const analytics: AnalyticRow[] = rows || [];

  const views = analytics.filter((r) => r.event === "view").length;
  const clicks = analytics.filter((r) => r.event === "click").length;
  const qr = analytics.filter((r) => r.event === "qr_scan").length;
  const ctr = views ? ((clicks / views) * 100).toFixed(2) : "0.00";

  // timeline
  const timelineMap = new Map<string, { date: string; views: number; clicks: number; qr: number }>();
  for (let i = 0; i < 30; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    const key = buildDateKey(d);
    timelineMap.set(key, { date: key, views: 0, clicks: 0, qr: 0 });
  }
  analytics.forEach((row) => {
    const key = buildDateKey(new Date(row.timestamp));
    const bucket = timelineMap.get(key);
    if (!bucket) return;
    if (row.event === "view") bucket.views += 1;
    if (row.event === "click") bucket.clicks += 1;
    if (row.event === "qr_scan") bucket.qr += 1;
  });
  const timeline = Array.from(timelineMap.values());

  // best CTA
  const ctaMap = new Map<string, number>();
  analytics
    .filter((r) => r.event === "click" && r.action_type)
    .forEach((r) => ctaMap.set(r.action_type!, (ctaMap.get(r.action_type!) || 0) + 1));
  const bestCta = Array.from(ctaMap.entries()).map(([action_type, count]) => ({ action_type, count }));

  // device/browser breakdown
  const deviceCounts = new Map<string, number>();
  const browserCounts = new Map<string, number>();
  analytics.forEach((r) => {
    const device = r.device || "unknown";
    deviceCounts.set(device, (deviceCounts.get(device) || 0) + 1);
    const browser = r.browser || "unknown";
    browserCounts.set(browser, (browserCounts.get(browser) || 0) + 1);
  });
  const deviceData = Array.from(deviceCounts.entries()).map(([name, value]) => ({ name, value }));
  const browserData = Array.from(browserCounts.entries()).map(([name, value]) => ({ name, value }));

  // geo
  const geoCounts = new Map<string, { city?: string; country?: string; count: number }>();
  analytics.forEach((r) => {
    const key = `${r.city || "Unknown"}-${r.country || "Unknown"}`;
    const existing = geoCounts.get(key) || { city: r.city || "Unknown", country: r.country || "Unknown", count: 0 };
    existing.count += 1;
    geoCounts.set(key, existing);
  });
  const geoData = Array.from(geoCounts.values());

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#e4e9f2] p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Analytics Dashboard</h1>
          <p className="text-sm text-slate-600">Last 30 days</p>
        </div>
        <Link href="/api/analytics/export-report" className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700">
          Download Report (PDF)
        </Link>
      </div>

      <KPICards data={{ views, clicks, qr, ctr }} />

      <TrendsChart data={timeline} />

      <BestCTA data={bestCta} />

      <div className="grid md:grid-cols-2 gap-4">
        <DeviceBreakdown data={deviceData} title="Devices" />
        <DeviceBreakdown data={browserData} title="Browsers" />
      </div>

      <GeoMap data={geoData} />
    </div>
  );
}

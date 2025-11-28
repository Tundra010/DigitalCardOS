import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { auth } from "@clerk/nextjs/server";

export async function GET() {
  const { userId } = auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { data: profile } = await supabaseAdmin.from("profiles").select("org_id").eq("clerk_id", userId).single();
  const orgId = profile?.org_id;

  const since = new Date();
  since.setDate(since.getDate() - 30);

  const { data: rows } = await supabaseAdmin
    .from("analytics")
    .select("event, action_type, timestamp")
    .or(`user_id.eq.${userId}${orgId ? `,org_id.eq.${orgId}` : ""}`)
    .gte("timestamp", since.toISOString());

  const views = rows?.filter((r) => r.event === "view").length || 0;
  const clicks = rows?.filter((r) => r.event === "click").length || 0;
  const qr = rows?.filter((r) => r.event === "qr_scan").length || 0;
  const ctr = views ? ((clicks / views) * 100).toFixed(2) : "0.00";

  const doc = new jsPDF();
  doc.text("DigitalCardOS Analytics Report (30d)", 14, 20);

  autoTable(doc, {
    startY: 30,
    head: [["Metric", "Value"]],
    body: [
      ["Total Views", views],
      ["Total Clicks", clicks],
      ["QR Scans", qr],
      ["CTR", `${ctr}%`],
    ],
  });

  return new Response(doc.output("arraybuffer"), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=analytics-report.pdf",
    },
  });
}

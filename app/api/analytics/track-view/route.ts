import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import UAParser from "ua-parser-js";
import crypto from "crypto";

export async function POST(req: Request) {
  const { cardId, userId, orgId } = await req.json();
  const userAgent = req.headers.get("user-agent") || "";
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "0.0.0.0";
  const referrer = req.headers.get("referer") || "Direct";
  const hashedIP = crypto.createHash("sha256").update(ip).digest("hex");

  const ua = new UAParser(userAgent);
  const device = ua.getDevice().type || "desktop";
  const os = ua.getOS().name;
  const browser = ua.getBrowser().name;

  let country: string | undefined;
  let city: string | undefined;
  let lat: number | undefined;
  let lng: number | undefined;

  try {
    const geoRes = await fetch(`https://ipapi.co/${ip}/json`);
    if (geoRes.ok) {
      const geo = await geoRes.json();
      country = geo.country_name;
      city = geo.city;
      lat = geo.latitude;
      lng = geo.longitude;
    }
  } catch (err) {
    console.error("Geo lookup failed", err);
  }

  await supabaseAdmin.from("analytics").insert({
    card_id: cardId,
    user_id: userId || null,
    org_id: orgId || null,
    event: "view",
    referrer,
    ip_address: hashedIP,
    device,
    os,
    browser,
    country,
    city,
    lat,
    lng,
  });

  return NextResponse.json({ success: true });
}

import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  const body = await req.json();
  const { cardId, action, userId, orgId } = body;

  if (!cardId || !action) {
    return NextResponse.json({ error: "Missing cardId or action" }, { status: 400 });
  }

  await supabaseAdmin.from("analytics").insert({
    card_id: cardId,
    user_id: userId || null,
    org_id: orgId || null,
    event: "click",
    action_type: action,
  });

  return NextResponse.json({ success: true });
}

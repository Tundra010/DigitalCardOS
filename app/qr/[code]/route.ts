import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(req: Request, { params }: { params: { code: string } }) {
  const username = params.code;

  const { data: card } = await supabaseAdmin.from("cards").select("id, username").eq("username", username).single();

  if (!card) {
    return new Response("Not found", { status: 404 });
  }

  await supabaseAdmin.from("analytics").insert({
    card_id: card.id,
    event: "qr_scan",
    referrer: req.headers.get("user-agent"),
  });

  return Response.redirect(new URL(`/card/${card.username}`, req.url));
}

import { supabase } from "@/lib/supabaseClient";

export async function POST(req) {
  const body = await req.json();

  await supabase.from("users").insert({
    email: body.email,
    created_at: new Date(),
    plan: "free",
  });

  return Response.json({ ok: true });
}

import { supabase } from "@/lib/supabase";
import path from "path";
import Passkit from "passkit-generator";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cardId = searchParams.get("cardId");

  if (!cardId) {
    return new Response("Missing cardId", { status: 400 });
  }

  const { data: card, error } = await supabase.from("cards").select("*").eq("id", cardId).single();

  if (error || !card) {
    return new Response("Card not found", { status: 404 });
  }

  let usernameSlug = "";
  if (card.user_id) {
    const { data: profile } = await supabase.from("profiles").select("username").eq("id", card.user_id).single();
    usernameSlug = profile?.username || "";
  }

  const templateDir = path.join(process.cwd(), "public/passes/template");

  const pass = new Passkit.Pass();
  pass.setModel(templateDir);

  pass.headerFields.add({ label: "Name", value: card.full_name });
  pass.primaryFields.add({ label: "Title", value: card.title });
  pass.auxiliaryFields.add({ label: "Phone", value: card.phone });
  pass.auxiliaryFields.add({ label: "Email", value: card.email });

  pass.barcode(
    JSON.stringify({
      url: `https://digitalcardos.com/u/${usernameSlug || cardId}`,
    })
  );

  const stream = await pass.generate();

  return new Response(stream as BodyInit, {
    headers: {
      "Content-Type": "application/vnd.apple.pkpass",
      "Content-Disposition": `attachment; filename="${card.full_name || "card"}.pkpass"`,
    },
  });
}

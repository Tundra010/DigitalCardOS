import { supabase } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cardId = searchParams.get("cardId");

  if (!cardId) {
    return new Response("Missing cardId", { status: 400 });
  }

  const { data: card, error } = await supabase.from("cards").select("*").eq("id", cardId).single();

  if (error || !card) {
    return new Response("Not found", { status: 404 });
  }

  const vcf = `
BEGIN:VCARD
VERSION:3.0
N:${card.full_name || ""}
ORG:${card.company || ""}
TITLE:${card.title || ""}
TEL;TYPE=CELL:${card.phone || ""}
EMAIL;TYPE=WORK:${card.email || ""}
URL:${card.website || ""}
NOTE:${card.bio || ""}
END:VCARD
`;

  return new Response(vcf.trim(), {
    headers: {
      "Content-Type": "text/vcard",
      "Content-Disposition": `attachment; filename="${card.full_name || "contact"}.vcf"`,
    },
  });
}

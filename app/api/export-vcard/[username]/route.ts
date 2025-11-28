import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(_req: NextRequest, { params }: { params: { username: string } }) {
  const { data } = await supabase.from("cards").select("*").eq("username", params.username).single();

  if (!data) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${data.name || ""}
TITLE:${data.title || ""}
ORG:${data.company || ""}
TEL;TYPE=CELL:${data.phone || ""}
EMAIL;TYPE=WORK:${data.email || ""}
URL:${data.website || ""}
NOTE:${data.bio || ""}
END:VCARD
`;

  return new NextResponse(vcard, {
    headers: {
      "Content-Type": "text/vcard",
      "Content-Disposition": `attachment; filename="${data.username || "contact"}.vcf"`,
    },
  });
}

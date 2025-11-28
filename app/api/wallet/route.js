import { Buffer } from "node:buffer";

export async function POST() {
  const dummy = Buffer.from("Wallet pass not yet configured.", "utf-8");
  return new Response(dummy, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.apple.pkpass",
      "Content-Disposition": "attachment; filename=digitalcardos.pkpass",
    },
  });
}

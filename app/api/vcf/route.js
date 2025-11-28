export async function GET() {
  const vcard = `
BEGIN:VCARD
VERSION:3.0
FN:Demo User
TEL:+15551234567
EMAIL:demo@example.com
END:VCARD`;

  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard",
      "Content-Disposition": "attachment; filename=contact.vcf",
    },
  });
}

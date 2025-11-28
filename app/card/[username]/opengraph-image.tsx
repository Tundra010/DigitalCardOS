import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(req: Request, { params }: { params: { username: string } }) {
  const username = params.username;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    return new Response("Missing Supabase env", { status: 500 });
  }

  const res = await fetch(`${supabaseUrl}/rest/v1/cards?select=name,title,company,image_url&username=eq.${username}&limit=1`, {
    headers: {
      apiKey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
    },
    cache: "no-cache",
  });

  if (!res.ok) {
    return new Response("Card not found", { status: 404 });
  }

  const [card] = await res.json();

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 42,
          background: "#fff",
          padding: "50px",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "12px",
        }}
      >
        {card?.image_url ? (
          <img src={card.image_url} width={140} height={140} style={{ borderRadius: "50%" }} />
        ) : null}
        <div style={{ fontWeight: 700 }}>{card?.name ?? "Digital Card"}</div>
        <div style={{ color: "#475569" }}>
          {card?.title} · {card?.company}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

import CardPreview from "@/components/card/CardPreview";
import ShareMenu from "@/components/ShareMenu";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { notFound } from "next/navigation";
import TrackViewClient from "@/components/TrackViewClient";

export default async function PublicCardPage({ params }: { params: { username: string } }) {
  const { data: card } = await supabaseAdmin.from("cards").select("*").eq("username", params.username).single();

  if (!card) {
    return notFound();
  }

  const bg = card.theme?.bgColor || "#f7f9fc";
  const text = card.theme?.textColor || "#0f172a";

  const cardUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/card/${card.username}`;

  return (
    <div className="min-h-screen flex flex-col items-center p-10" style={{ backgroundColor: bg, color: text }}>
      <TrackViewClient cardId={card.id} userId={card.user_id} orgId={card.org_id} />
      <CardPreview data={card} />
      <div className="mt-8 w-full max-w-3xl">
        <ShareMenu cardUrl={cardUrl} username={card.username} />
      </div>
    </div>
  );
}

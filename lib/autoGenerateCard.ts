import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function autoGenerateCardForUser({
  orgId,
  userId,
  name,
  title,
  company,
  location,
}: {
  orgId: string;
  userId: string;
  name: string;
  title: string;
  company: string;
  location?: string;
}) {
  const username = name.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now().toString().slice(-4);

  const cardData = {
    name,
    title,
    company,
    bio: `Hi, I'm ${name} at ${company}.`,
    themeColor: "#0f6fff",
    socialLinks: [],
    locationAddress: location || "",
    videoUrl: "",
    gallery: [],
  };

  const { data, error } = await supabaseAdmin
    .from("cards")
    .insert({
      org_id: orgId,
      user_id: userId,
      username,
      data: cardData,
    })
    .select()
    .single();

  if (error) {
    console.error("Auto-generate card error:", error);
    return null;
  }

  return data;
}

"use client";

import { supabase } from "@/lib/supabase";

export async function getUserProfile() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase.from("profiles").select("full_name, username, avatar_url, plan").eq("id", user.id).single();

  return { ...(profile || {}), id: user.id };
}

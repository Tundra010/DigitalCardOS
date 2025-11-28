import Stripe from "stripe";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { auth } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  const { userId } = auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { plan, mode, seatCount = 1 } = body as {
    plan: "pro" | "business" | "nfc" | "custom_domain" | "add_seats";
    mode: "subscription" | "payment";
    seatCount?: number;
  };

  const { data: profile } = await supabaseAdmin
    .from("profiles")
    .select("email, org_id")
    .eq("clerk_id", userId)
    .single();

  const customerEmail = profile?.email;
  if (!customerEmail) {
    return NextResponse.json({ error: "Missing email" }, { status: 400 });
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  if (plan === "pro") {
    lineItems.push({
      price: process.env.STRIPE_PRO_MONTHLY_PRICE_ID!,
      quantity: 1,
    });
  } else if (plan === "business") {
    lineItems.push({
      price: process.env.STRIPE_BUSINESS_MONTHLY_PRICE_ID!,
      quantity: seatCount,
    });
  } else if (plan === "nfc") {
    lineItems.push({
      price: process.env.STRIPE_NFC_ADDON_PRICE_ID!,
      quantity: 1,
    });
  } else if (plan === "custom_domain") {
    lineItems.push({
      price: process.env.STRIPE_CUSTOM_DOMAIN_PRICE_ID!,
      quantity: 1,
    });
  } else if (plan === "add_seats") {
    lineItems.push({
      price: process.env.STRIPE_BUSINESS_MONTHLY_PRICE_ID!,
      quantity: seatCount,
    });
  }

  if (!lineItems.length) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode,
    customer_email: customerEmail,
    line_items: lineItems,
    subscription_data:
      mode === "subscription"
        ? {
            metadata: {
              plan,
              clerkUserId: userId,
              orgId: profile?.org_id ?? "",
            },
          }
        : undefined,
    metadata: {
      plan,
      clerkUserId: userId,
      orgId: profile?.org_id ?? "",
      addon: plan === "nfc" || plan === "custom_domain" ? "true" : "false",
    },
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/billing?success=1`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard/billing?canceled=1`,
  });

  return NextResponse.json({ url: session.url });
}

import Stripe from "stripe";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { clerkClient } from "@clerk/nextjs/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = await req.text();
  const sig = headers().get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err: any) {
    console.error("Webhook error:", err.message);
    return NextResponse.json({ error: "Webhook error" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const plan = session.metadata?.plan as
      | "pro"
      | "business"
      | "nfc"
      | "custom_domain"
      | "add_seats"
      | undefined;
    const clerkUserId = session.metadata?.clerkUserId;
    const orgId = session.metadata?.orgId;

    if (session.customer && clerkUserId) {
      await supabaseAdmin
        .from("profiles")
        .update({ stripe_customer_id: session.customer.toString() })
        .eq("clerk_id", clerkUserId);
    }

    if (plan === "pro" || plan === "business") {
      if (clerkUserId) {
        await clerkClient.users.updateUser(clerkUserId, {
          publicMetadata: { plan },
        });

        await supabaseAdmin
          .from("profiles")
          .update({ plan })
          .eq("clerk_id", clerkUserId);
      }

      if (plan === "business" && orgId) {
        await supabaseAdmin.from("organizations").update({ plan: "business" }).eq("id", orgId);
      }
    }

    if (plan === "nfc" && orgId) {
      await supabaseAdmin
        .from("org_addons")
        .insert({ org_id: orgId, type: "nfc_card", status: "purchased" });
    }

    if (plan === "custom_domain" && orgId) {
      await supabaseAdmin
        .from("org_addons")
        .insert({ org_id: orgId, type: "custom_domain", status: "purchased" });
    }
  }

  return NextResponse.json({ received: true });
}

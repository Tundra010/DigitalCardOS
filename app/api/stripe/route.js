import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const priceIds = {
  identity: "price_12345",
  funnel: "price_67890",
  cardos: "price_abcde",
  hybrid: "price_fghij",
};

export async function POST(req) {
  try {
    const { user_id, plan } = await req.json();

    if (!user_id || !plan) {
      return new Response("Missing parameters", { status: 400 });
    }

    const priceId = priceIds[plan];
    if (!priceId) {
      return new Response("Invalid plan", { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/pricing`,
      metadata: { user_id, plan },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Stripe error:", error);
    return new Response("Stripe session failed", { status: 500 });
  }
}

// Takes card payments with Stripe. The browser only says what is in the basket.
// The prices come from the product list here, and the card is typed on Stripe's
// own page, so this site never sees it.
import Stripe from "stripe";
import { cleanCart, getCount, getLines } from "../src/cart.js";

const reply = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// This is a demo that delivers nothing, so it must never take real money
const getKey = () => {
  const key = process.env.STRIPE_SECRET_KEY ?? "";
  return /^(sk|rk)_test_/.test(key) ? key : null;
};

/* Makes a payment page for a basket. Gives null if the basket isn't valid. */
export async function createPayment(stripe, cart, origin) {
  const items = cleanCart(cart);
  if (getCount(items) === 0 || getCount(items) !== getCount(cart)) return null;
  const { url } = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: getLines(items).map(({ product, quantity }) => ({
      quantity,
      price_data: {
        currency: "inr",
        unit_amount: product.price * 100, // in paise
        product_data: { name: product.name },
      },
    })),
    metadata: { items: JSON.stringify(items) },
    // Stripe puts the id of the payment in the address
    success_url: `${origin}/orders?payment={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout`,
  });
  return url;
}

/* What was bought with a payment, or null if it hasn't been paid */
export async function readPayment(stripe, id) {
  const session = await stripe.checkout.sessions.retrieve(id);
  if (session.payment_status !== "paid") return null;
  const items = cleanCart(JSON.parse(session.metadata?.items ?? "{}"));
  return { id, items, total: session.amount_total / 100 };
}

const run = async (work) => {
  try {
    return await work();
  } catch (error) {
    console.error("Stripe error:", error.type ?? "", error.message);
    return reply({ error: "The payment service didn't answer." }, 502);
  }
};

// /api/checkout says if payments are on, and ?payment=<id> looks one up
export function GET(request) {
  return run(async () => {
    const id = new URL(request.url, "http://localhost").searchParams.get(
      "payment"
    );
    const key = getKey();
    if (id === null) return reply({ payments: Boolean(key) });
    if (!key || !/^cs_test_\w+$/.test(id)) {
      return reply({ error: "We couldn't find that payment." }, 404);
    }
    const order = await readPayment(new Stripe(key), id);
    return order
      ? reply(order)
      : reply({ error: "That payment isn't finished." }, 409);
  });
}

export function POST(request) {
  return run(async () => {
    const key = getKey();
    if (!key) return reply({ error: "Card payments are turned off." }, 503);
    const body = await request.json().catch(() => null);
    const { origin } = new URL(request.url);
    const url = await createPayment(new Stripe(key), body?.cart ?? {}, origin);
    return url
      ? reply({ url })
      : reply({ error: "Something in the basket isn't for sale." }, 400);
  });
}

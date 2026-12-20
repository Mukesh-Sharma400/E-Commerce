import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { GET, POST, createPayment, readPayment } from "../api/checkout.js";
import { cleanCart, getCount, getTotal, setQuantity } from "../src/cart.js";
import { categories, products } from "../src/data/products.js";
import { findProducts } from "../src/search.js";

test("every product is complete", () => {
  const ids = new Set(products.map(({ id }) => id));
  assert.equal(ids.size, products.length);
  for (const { id, price, category } of products) {
    assert.ok(Number.isInteger(price) && price > 0, id);
    assert.ok(
      categories.some((item) => item.id === category),
      id
    );
  }
});

test("changes quantities, from nothing up to the limit", () => {
  let cart = setQuantity({}, "vada-12", 1);
  cart = setQuantity(cart, "sitar-wired", 2);
  cart = setQuantity(cart, "vada-12", 9);
  assert.deepEqual(Object.entries(cart), [
    ["vada-12", 5],
    ["sitar-wired", 2],
  ]);
  assert.equal(getCount(cart), 7);
  assert.equal(getTotal(cart), 5 * 24999 + 2 * 799);
  assert.deepEqual(setQuantity(cart, "vada-12", 0), { "sitar-wired": 2 });
});

test("ignores a saved basket that makes no sense", () => {
  for (const cart of [null, "x", [1], { nope: 1 }, { "vada-12": -1 }]) {
    assert.deepEqual(cleanCart(cart), {});
  }
  assert.deepEqual(
    cleanCart({ "vada-12": 1, "sitar-wired": 1.5, __proto__: {} }),
    {
      "vada-12": 1,
    }
  );
});

test("searches, filters and sorts", () => {
  const ids = (options) => findProducts(products, options).map(({ id }) => id);
  assert.deepEqual(ids({ q: "  PRO samosa" }), ["samosa-pro"]);
  assert.equal(ids({ category: "watches" }).length, 4);
  assert.equal(ids({ q: "zzz" }).length, 0);
  assert.equal(ids({ sort: "low" })[0], "sitar-wired");
  assert.equal(ids({ sort: "high" })[0], "dosa-fold");
  assert.equal(ids({})[0], products[0].id);
});

// Stands in for Stripe
const fakeStripe = (session) => {
  const asked = [];
  return {
    asked,
    checkout: {
      sessions: {
        create: async (options) => {
          asked.push(options);
          return { url: "https://checkout.stripe.com/x" };
        },
        retrieve: async () => session,
      },
    },
  };
};

test("charges the shop's own price, whatever the browser says", async () => {
  const stripe = fakeStripe();
  await createPayment(stripe, { "vada-12": 2 }, "https://shop.test");
  const [{ line_items, success_url }] = stripe.asked;
  assert.equal(line_items[0].price_data.unit_amount, 2499900);
  assert.equal(line_items[0].quantity, 2);
  assert.ok(success_url.startsWith("https://shop.test/orders"));
});

test("refuses a basket that isn't valid", async () => {
  const stripe = fakeStripe();
  for (const cart of [
    {},
    { nope: 1 },
    { "vada-12": 99 },
    { "vada-12": 1, x: 1 },
  ]) {
    assert.equal(await createPayment(stripe, cart, ""), null);
  }
  assert.equal(stripe.asked.length, 0);
});

test("only a paid payment becomes an order", async () => {
  const session = {
    payment_status: "unpaid",
    amount_total: 79900,
    metadata: { items: '{"sitar-wired":1}' },
  };
  assert.equal(await readPayment(fakeStripe(session), "a"), null);
  session.payment_status = "paid";
  assert.deepEqual(await readPayment(fakeStripe(session), "a"), {
    id: "a",
    items: { "sitar-wired": 1 },
    total: 799,
  });
});

const url = "http://localhost/api/checkout";
const post = (body) => POST(new Request(url, { method: "POST", body }));

beforeEach(() => delete process.env.STRIPE_SECRET_KEY);

test("payments are off without a key, or with one for real money", async () => {
  for (const key of [undefined, "", "sk_live_example"]) {
    if (key !== undefined) process.env.STRIPE_SECRET_KEY = key;
    assert.deepEqual(await (await GET(new Request(url))).json(), {
      payments: false,
    });
    assert.equal((await post('{"cart":{"vada-12":1}}')).status, 503);
  }
});

test("answers bad requests without asking Stripe", async () => {
  process.env.STRIPE_SECRET_KEY = "sk_test_example";
  assert.deepEqual(await (await GET(new Request(url))).json(), {
    payments: true,
  });
  for (const body of ["{", "null", '{"cart":null}', '{"cart":{"a":1}}']) {
    assert.equal((await post(body)).status, 400, body);
  }
  assert.equal((await GET(new Request(`${url}?payment=../x`))).status, 404);
});

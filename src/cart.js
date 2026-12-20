import { getProduct } from "./data/products.js";

// The basket is an object with how many of each product, such as
// { "samosa-pro": 2 }. These work without React, so the server uses them too.

export const MAX_EACH = 5;

/* The basket with another quantity of one product. 0 takes it out. */
export function setQuantity(cart, id, quantity) {
  const { [id]: _, ...others } = cart;
  const count = Math.min(Math.trunc(quantity), MAX_EACH);
  if (!(count > 0)) return others;
  // Keeps its place in the list
  return id in cart ? { ...cart, [id]: count } : { ...others, [id]: count };
}

/* Leaves out anything that isn't a real product with a real quantity */
export function cleanCart(cart) {
  if (!cart || typeof cart !== "object") return {};
  return Object.fromEntries(
    Object.entries(cart).filter(
      ([id, quantity]) =>
        getProduct(id) &&
        Number.isInteger(quantity) &&
        quantity > 0 &&
        quantity <= MAX_EACH
    )
  );
}

export const getLines = (cart) =>
  Object.entries(cart).map(([id, quantity]) => ({
    product: getProduct(id),
    quantity,
  }));

export const getCount = (cart) =>
  Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

export const getTotal = (cart) =>
  getLines(cart).reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );

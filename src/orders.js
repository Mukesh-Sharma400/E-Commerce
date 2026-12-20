import { read, save } from "./storage";

// Orders of visitors are kept in their browser. Those of members are kept in
// their account, or in the browser if the account can't be reached.

const keyOf = (user) => `orders:${user?.id ?? "guest"}`;
const readLocal = (user) => read(keyOf(user)) ?? [];

export async function addOrder(user, details) {
  const order = { ...details, createdAt: Date.now() };
  if (user) {
    try {
      const firebase = await import("./firebase");
      await firebase.addOrder(user.id, order);
      return;
    } catch (error) {
      console.error("The order is kept in this browser:", error.code);
    }
  }
  const others = readLocal(user).filter(({ id }) => id !== order.id);
  save(keyOf(user), [order, ...others]);
}

/* Newest first. isPartial is true if the account couldn't be reached. */
export async function getOrders(user) {
  const orders = new Map(readLocal(user).map((order) => [order.id, order]));
  let isPartial = false;
  if (user) {
    try {
      const firebase = await import("./firebase");
      for (const order of await firebase.getOrders(user.id)) {
        orders.set(order.id, order);
      }
    } catch {
      isPartial = true;
    }
  }
  const list = [...orders.values()].sort((a, b) => b.createdAt - a.createdAt);
  return { orders: list, isPartial };
}

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const date = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" });

export const formatPrice = (price) => money.format(price);
export const formatDate = (value) => date.format(new Date(value));
export const plural = (count, word) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

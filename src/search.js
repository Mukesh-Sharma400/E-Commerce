import { categories } from "./data/products.js";

export const sorts = {
  "": { name: "Featured" },
  low: { name: "Price: low to high", compare: (a, b) => a.price - b.price },
  high: { name: "Price: high to low", compare: (a, b) => b.price - a.price },
};

/* Products that contain every word, in any order */
export function findProducts(products, { q = "", category = "", sort = "" }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = products.filter((product) => {
    if (category && product.category !== category) return false;
    const { name } = categories.find(({ id }) => id === product.category);
    const text = [product.name, name, product.line, ...product.specs]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const compare = sorts[sort]?.compare;
  return compare ? found.sort(compare) : found;
}

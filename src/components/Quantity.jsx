import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { MAX_EACH } from "../cart";
import { useCart } from "../state/cart";

/* Adds a product to the basket, and then changes how many there are */
export default function Quantity({ product }) {
  const { cart, setQuantity } = useCart();
  const count = cart[product.id] ?? 0;
  const change = (quantity) => setQuantity(product.id, quantity);

  if (count === 0) {
    return (
      <button
        type="button"
        className="button"
        aria-label={`Add ${product.name} to basket`}
        onClick={() => change(1)}
      >
        <ShoppingBag size={18} aria-hidden="true" />
        Add to basket
      </button>
    );
  }

  return (
    <div
      className="quantity"
      role="group"
      aria-label={`Number of ${product.name}`}
    >
      <button
        type="button"
        aria-label={count === 1 ? "Remove from basket" : "One less"}
        onClick={() => change(count - 1)}
      >
        {count === 1 ? <Trash2 size={18} /> : <Minus size={18} />}
      </button>
      <output>{count}</output>
      <button
        type="button"
        aria-label="One more"
        disabled={count >= MAX_EACH}
        onClick={() => change(count + 1)}
      >
        <Plus size={18} />
      </button>
    </div>
  );
}

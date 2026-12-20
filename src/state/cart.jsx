import { createContext, use, useEffect, useState } from "react";
import { cleanCart, setQuantity } from "../cart";
import { read, save } from "../storage";

const CartContext = createContext(null);

export const useCart = () => use(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => cleanCart(read("cart")));

  useEffect(() => {
    save("cart", cart);
  }, [cart]);

  // Follows changes made in another tab
  useEffect(() => {
    const onStorage = ({ key }) => {
      if (key === "cart") setCart(cleanCart(read("cart")));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = {
    cart,
    setQuantity: (id, quantity) =>
      setCart((current) => setQuantity(current, id, quantity)),
    empty: () => setCart({}),
  };
  return <CartContext value={value}>{children}</CartContext>;
}

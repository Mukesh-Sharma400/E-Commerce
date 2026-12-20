import { Link } from "react-router";
import { getLines } from "../cart";
import { formatPrice } from "../format";
import Quantity from "./Quantity";
import Tile from "./Tile";

/* What is in a basket or an order */
export default function Lines({ cart, canChange = false }) {
  return (
    <ul className="lines">
      {getLines(cart).map(({ product, quantity }) => (
        <li key={product.id}>
          <Tile product={product} />
          <div>
            <h3>
              <Link to={`/product/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="soft">
              {canChange
                ? `${formatPrice(product.price)} each`
                : `Quantity ${quantity}`}
            </p>
            {canChange && <Quantity product={product} />}
          </div>
          <strong>{formatPrice(product.price * quantity)}</strong>
        </li>
      ))}
    </ul>
  );
}

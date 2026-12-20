import { Link } from "react-router";
import { formatPrice } from "../format";
import Quantity from "./Quantity";
import Tile from "./Tile";

export default function ProductList({ products }) {
  return (
    <ul className="products">
      {products.map((product) => (
        <li key={product.id} className="product">
          <Tile product={product} />
          <h3>
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="soft">{product.line}</p>
          <p className="price">{formatPrice(product.price)}</p>
          <Quantity product={product} />
        </li>
      ))}
    </ul>
  );
}

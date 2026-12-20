import { Check } from "lucide-react";
import { Link, useParams } from "react-router";
import Notice from "../components/Notice";
import ProductList from "../components/ProductList";
import Quantity from "../components/Quantity";
import Tile from "../components/Tile";
import { categories, getProduct, products } from "../data/products";
import { formatPrice } from "../format";
import { useCart } from "../state/cart";

export default function Product() {
  const product = getProduct(useParams().id);
  const { cart } = useCart();

  if (!product) {
    return (
      <Notice
        title="We don't sell that"
        text="The link may be wrong, or the product may be gone."
      />
    );
  }

  const category = categories.find(({ id }) => id === product.category);
  const others = products.filter(
    (other) => other.category === product.category && other !== product
  );

  return (
    <>
      <title>{`${product.name} | Gadget Gully`}</title>
      <article className="product-page">
        <Tile product={product} />
        <div>
          <Link to={`/?category=${category.id}`} className="back">
            {category.name}
          </Link>
          <h1>{product.name}</h1>
          <p className="line">{product.line}</p>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.about}</p>
          <ul className="specs">
            {product.specs.map((spec) => (
              <li key={spec}>
                <Check size={18} aria-hidden="true" />
                {spec}
              </li>
            ))}
          </ul>
          <div className="actions">
            <Quantity product={product} />
            {cart[product.id] && (
              <Link to="/basket" className="button quiet">
                Go to basket
              </Link>
            )}
          </div>
        </div>
      </article>
      <section>
        <h2>More {category.name.toLowerCase()}</h2>
        <ProductList products={others} />
      </section>
    </>
  );
}

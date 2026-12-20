import { Link } from "react-router";
import { getCount, getTotal } from "../cart";
import Lines from "../components/Lines";
import Notice from "../components/Notice";
import { formatPrice, plural } from "../format";
import { useCart } from "../state/cart";

export default function Basket() {
  const { cart } = useCart();
  const count = getCount(cart);

  if (count === 0) {
    return (
      <Notice
        title="Your basket is empty"
        text="Add something from the shop and it will wait for you here."
      />
    );
  }

  return (
    <>
      <title>Basket | Gadget Gully</title>
      <h1>Your basket</h1>
      <div className="split">
        <Lines cart={cart} canChange />
        <aside className="panel">
          <dl>
            <dt>{plural(count, "item")}</dt>
            <dd>{formatPrice(getTotal(cart))}</dd>
            <dt>Delivery</dt>
            <dd>Free</dd>
            <dt className="total">Total</dt>
            <dd className="total">{formatPrice(getTotal(cart))}</dd>
          </dl>
          <Link to="/checkout" className="button">
            Check out
          </Link>
          <Link to="/">Keep shopping</Link>
        </aside>
      </div>
    </>
  );
}

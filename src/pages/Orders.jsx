import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { cleanCart } from "../cart";
import Lines from "../components/Lines";
import Notice from "../components/Notice";
import { formatDate, formatPrice } from "../format";
import { addOrder, getOrders } from "../orders";
import { useCart } from "../state/cart";
import { useSession } from "../state/session";
import { read, save } from "../storage";

/* Stripe sends people back here with the id of their payment */
function Payment({ id }) {
  const { user } = useSession();
  const { empty } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    async function finish() {
      const response = await fetch(
        `/api/checkout?${new URLSearchParams({ payment: id })}`
      );
      const { error, ...payment } = await response.json();
      if (!isCurrent) return;
      if (!response.ok) return setError(error);
      await addOrder(user, {
        ...payment,
        address: read("address", "sessionStorage"),
        isPaid: true,
      });
      save("address", null, "sessionStorage");
      empty();
      navigate("/orders", { replace: true, state: { placed: id } });
    }

    finish().catch(() => {
      if (isCurrent)
        setError("We couldn't check your payment. Please refresh.");
    });
    return () => {
      isCurrent = false;
    };
    // Only once for each payment
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return error ? (
    <Notice
      title="Your order isn't finished"
      text={error}
      link="/checkout"
      action="Back to checkout"
    />
  ) : (
    <p className="notice" role="status">
      Checking your payment…
    </p>
  );
}

function OrderList({ user }) {
  const placed = useLocation().state?.placed;
  const [result, setResult] = useState(null);

  useEffect(() => {
    let isCurrent = true;
    getOrders(user).then((value) => isCurrent && setResult(value));
    return () => {
      isCurrent = false;
    };
  }, [user]);

  if (!result) {
    return (
      <p className="notice" role="status">
        Loading your orders…
      </p>
    );
  }

  const { orders, isPartial } = result;
  if (orders.length === 0 && !isPartial) {
    return (
      <Notice
        title="No orders yet"
        text="When you place one, it will be listed here."
      />
    );
  }

  return (
    <>
      <title>Orders | Gadget Gully</title>
      <h1>{placed ? "Thank you! Your order is in." : "Your orders"}</h1>
      {placed && (
        <p className="soft">
          It&rsquo;s a demo, so please don&rsquo;t wait by the door.
        </p>
      )}
      {isPartial && (
        <p className="error" role="alert">
          We couldn&rsquo;t reach your account, so some orders may be missing.
        </p>
      )}
      {!user && (
        <p className="soft">
          These are kept in this browser. <Link to="/account">Log in</Link>{" "}
          before you order to keep them in your account.
        </p>
      )}
      <ul className="orders">
        {orders.map((order) => (
          <li key={order.id} className="panel">
            <div className="order-head">
              <div>
                <h2>{formatDate(order.createdAt)}</h2>
                <p className="soft">
                  Order {order.id.slice(-6).toUpperCase()}
                  {order.address &&
                    `, to ${order.address.name} in ${order.address.city}`}
                </p>
              </div>
              <div>
                <strong>{formatPrice(order.total)}</strong>
                <p className="soft">
                  {order.isPaid ? "Paid with a test card" : "Demo, no payment"}
                </p>
              </div>
            </div>
            <Lines cart={cleanCart(order.items)} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Orders() {
  const { user } = useSession();
  const [params] = useSearchParams();
  const payment = params.get("payment");

  // Wait to know whose orders these are
  if (user === undefined) return null;
  if (payment) return <Payment key={payment} id={payment} />;
  return <OrderList key={user?.id} user={user} />;
}

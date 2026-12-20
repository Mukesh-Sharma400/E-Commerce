import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { getTotal } from "../cart";
import Lines from "../components/Lines";
import Notice from "../components/Notice";
import { formatPrice } from "../format";
import { addOrder } from "../orders";
import { useCart } from "../state/cart";
import { useSession } from "../state/session";
import { save } from "../storage";

const FIELDS = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "address", label: "Address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  {
    name: "pin",
    label: "PIN code",
    autoComplete: "postal-code",
    inputMode: "numeric",
    pattern: "[1-9][0-9]{5}",
    title: "Six digits, such as 400001",
  },
];
const SAMPLE = {
  name: "Asha Rao",
  address: "12 Lantern Lane",
  city: "Mumbai",
  pin: "400001",
};

export default function Checkout() {
  const { cart, empty } = useCart();
  const { user } = useSession();
  const navigate = useNavigate();
  const form = useRef(null);
  // Cards can be turned off on the server. Then orders are placed without one.
  const [hasPayments, setHasPayments] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const total = getTotal(cart);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/checkout", { signal: controller.signal })
      .then((response) => response.json())
      .then(({ payments }) => setHasPayments(payments === true))
      .catch(() => {
        if (!controller.signal.aborted) setHasPayments(false);
      });
    return () => controller.abort();
  }, []);

  if (total === 0) {
    return (
      <Notice
        title="Nothing to check out"
        text="Your basket is empty. Add something from the shop first."
      />
    );
  }

  const pay = async (address) => {
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart }),
    });
    const { url, error } = await response.json();
    if (!response.ok) throw new Error(error);
    // Read again on the orders page, after the payment
    save("address", address, "sessionStorage");
    window.location.assign(url);
  };

  const placeDemoOrder = async (address) => {
    const order = {
      id: crypto.randomUUID(),
      items: cart,
      total,
      address,
      isPaid: false,
    };
    await addOrder(user, order);
    await navigate("/orders", { state: { placed: order.id } });
    empty();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const address = Object.fromEntries(
      [...new FormData(event.target)].map(([name, value]) => [
        name,
        value.trim(),
      ])
    );
    setError("");
    setIsBusy(true);
    try {
      await (hasPayments ? pay(address) : placeDemoOrder(address));
    } catch {
      setError("The order didn't go through. Please try again.");
      setIsBusy(false);
    }
  };

  const fillSample = () => {
    for (const [name, value] of Object.entries(SAMPLE)) {
      form.current[name].value = value;
    }
  };

  return (
    <>
      <title>Check out | Gadget Gully</title>
      <h1>Check out</h1>
      <div className="split">
        <form ref={form} className="fields" onSubmit={handleSubmit}>
          <div className="form-head">
            <h2>Deliver to</h2>
            <button type="button" className="button quiet" onClick={fillSample}>
              Use a made-up address
            </button>
          </div>
          <p className="soft">
            This is a demo and nothing is delivered, so there&rsquo;s no need
            for your real address.
          </p>
          {FIELDS.map(({ name, label, ...rest }) => (
            <label key={name}>
              {label}
              <input name={name} maxLength={100} required {...rest} />
            </label>
          ))}
          {hasPayments && (
            <p className="panel">
              Next, you&rsquo;ll pay on Stripe&rsquo;s test page. Use card
              number <strong>4242 4242 4242 4242</strong> with any future date
              and any CVC. Never use a real card.
            </p>
          )}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="button" disabled={isBusy || hasPayments === null}>
            {isBusy
              ? "One moment…"
              : hasPayments
                ? `Pay ${formatPrice(total)} with a test card`
                : "Place demo order"}
          </button>
        </form>
        <aside className="panel">
          <h2>Your order</h2>
          <Lines cart={cart} />
          <dl>
            <dt className="total">Total</dt>
            <dd className="total">{formatPrice(total)}</dd>
          </dl>
        </aside>
      </div>
    </>
  );
}

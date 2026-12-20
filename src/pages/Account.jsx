import { useState } from "react";
import { Link } from "react-router";
import { useSession } from "../state/session";

const MESSAGES = {
  "auth/email-already-in-use":
    "There is already an account with this email. Log in instead.",
  "auth/invalid-credential": "That email or password isn't right.",
  "auth/wrong-password": "That email or password isn't right.",
  "auth/user-not-found": "That email or password isn't right.",
  "auth/user-disabled": "This account has been turned off.",
  "auth/invalid-email": "That doesn't look like an email address.",
  "auth/weak-password": "Choose a longer password.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes and try again.",
  "auth/network-request-failed":
    "We couldn't connect. Check your connection and try again.",
};
const getMessage = ({ code }) =>
  MESSAGES[code] ?? "Something went wrong. Please try again.";

function Member() {
  const { user, logOut } = useSession();
  return (
    <div className="card">
      <title>Your account | Gadget Gully</title>
      <h1>Your account</h1>
      <p>
        You&rsquo;re logged in as <strong>{user.email}</strong>.
      </p>
      <Link to="/orders" className="button">
        See your orders
      </Link>
      <button type="button" className="button quiet" onClick={logOut}>
        Log out
      </button>
    </div>
  );
}

function Visitor() {
  const { logIn, signUp, resetPassword } = useSession();
  const [isNew, setIsNew] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const title = isNew ? "Create your account" : "Log in";

  const run = async (work) => {
    setError("");
    setInfo("");
    setIsBusy(true);
    try {
      await work();
    } catch (problem) {
      setError(getMessage(problem));
    } finally {
      setIsBusy(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const details = [data.get("email").trim(), data.get("password")];
    run(() => (isNew ? signUp(...details) : logIn(...details)));
  };

  const handleForgotten = (event) => {
    const input = event.target.form.email;
    if (!input.reportValidity()) return;
    run(async () => {
      await resetPassword(input.value.trim());
      setInfo(
        "If there is an account with this email, a reset link is on its way."
      );
    });
  };

  return (
    <form className="card fields" onSubmit={handleSubmit}>
      <title>{`${title} | Gadget Gully`}</title>
      <h1>{title}</h1>
      <p className="soft">
        An account keeps your orders, on every device. You can also shop without
        one.
      </p>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input
          key={isNew ? "new" : "current"}
          name="password"
          type="password"
          autoComplete={isNew ? "new-password" : "current-password"}
          minLength={isNew ? 8 : undefined}
          required
        />
        {isNew && <span className="soft">At least 8 characters</span>}
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {info && <p role="status">{info}</p>}
      <button className="button" disabled={isBusy}>
        {isBusy ? "One moment…" : isNew ? "Sign up" : "Log in"}
      </button>
      {!isNew && (
        <button
          type="button"
          className="text-button"
          disabled={isBusy}
          onClick={handleForgotten}
        >
          I forgot my password
        </button>
      )}
      <p>
        {isNew ? "Already have an account?" : "New here?"}{" "}
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setIsNew(!isNew);
            setError("");
            setInfo("");
          }}
        >
          {isNew ? "Log in" : "Create an account"}
        </button>
      </p>
    </form>
  );
}

export default function Account() {
  const { user } = useSession();
  if (user === undefined) return null;
  return user ? <Member /> : <Visitor />;
}

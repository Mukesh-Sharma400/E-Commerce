import { Moon, Package, Search, ShoppingBag, Sun, User } from "lucide-react";
import { useState } from "react";
import {
  Link,
  Outlet,
  ScrollRestoration,
  useNavigate,
  useSearchParams,
} from "react-router";
import { getCount } from "../cart";
import { categories } from "../data/products";
import { plural } from "../format";
import { useCart } from "../state/cart";
import { useSession } from "../state/session";
import { read, save } from "../storage";

function ThemeButton() {
  const [theme, setTheme] = useState(
    () =>
      read("theme") ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  const other = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      className="icon-button"
      aria-label={`Use the ${other} theme`}
      title={`Use the ${other} theme`}
      onClick={() => {
        document.documentElement.style.colorScheme = other;
        save("theme", other);
        setTheme(other);
      }}
    >
      <Icon size={22} aria-hidden="true" />
    </button>
  );
}

function SearchBox() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const current = params.get("q") ?? "";

  return (
    <form
      className="search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const q = new FormData(event.target).get("q").trim();
        navigate(q ? `/?${new URLSearchParams({ q })}` : "/");
      }}
    >
      <Search size={20} aria-hidden="true" />
      {/* The key fills the box again after going back */}
      <input
        key={current}
        type="search"
        name="q"
        defaultValue={current}
        maxLength={60}
        placeholder="Search the shop"
        aria-label="Search the shop"
      />
    </form>
  );
}

function Header() {
  const { cart } = useCart();
  const { user } = useSession();
  const count = getCount(cart);

  return (
    <header className="header">
      <Link to="/" className="logo">
        <img src="/favicon.svg" alt="" width="36" height="36" />
        Gadget Gully
      </Link>
      <SearchBox />
      <nav aria-label="Your things">
        <ThemeButton />
        <Link
          to="/orders"
          className="icon-button"
          aria-label="Orders"
          title="Orders"
        >
          <Package size={22} aria-hidden="true" />
        </Link>
        <Link
          to="/account"
          className="icon-button"
          aria-label={user ? "Your account" : "Log in"}
          title={user ? "Your account" : "Log in"}
        >
          <User size={22} aria-hidden="true" />
        </Link>
        <Link
          to="/basket"
          className="icon-button"
          aria-label={`Basket, ${plural(count, "item")}`}
          title="Basket"
        >
          <ShoppingBag size={22} aria-hidden="true" />
          {count > 0 && <span className="count">{count}</span>}
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>Gadget Gully is a demo shop</strong>
        <p>
          The products are made up, nothing is delivered and no real money is
          taken.
        </p>
      </div>
      <nav aria-label="Shop">
        {categories.map(({ id, name }) => (
          <Link key={id} to={`/?category=${id}`}>
            {name}
          </Link>
        ))}
        <Link to="/orders">Orders</Link>
      </nav>
      <p>
        Made by <a href="https://mukesh-sharma.vercel.app/">Mukesh Sharma</a>
        <br />
        <a href="https://github.com/Mukesh-Sharma400/E-Commerce">
          Source code on GitHub
        </a>
      </p>
    </footer>
  );
}

export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
}

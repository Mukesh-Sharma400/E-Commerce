import { Link, useSearchParams } from "react-router";
import ProductArt from "../components/ProductArt";
import ProductList from "../components/ProductList";
import { categories, products } from "../data/products";
import { plural } from "../format";
import { findProducts, sorts } from "../search";

function Hero() {
  return (
    <section className="hero">
      <div>
        <h1>Shop like nobody&rsquo;s delivering.</h1>
        <p>
          Twelve gadgets that don&rsquo;t exist, at prices that don&rsquo;t
          matter. Fill a basket, check out and see how it all works.
        </p>
      </div>
      <div className="hero-art">
        <ProductArt id="dhol-headphones" />
        <ProductArt id="samosa-pro" />
        <ProductArt id="shaam-watch" />
      </div>
    </section>
  );
}

export default function Home() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "";
  const name = categories.find(({ id }) => id === category)?.name;
  const found = findProducts(products, { q, category, sort });

  const title = q ? `Results for “${q}”` : (name ?? "Everything in the gully");
  const isFiltered = Boolean(q || name);

  // The address without the empty parts, such as /?category=phones&sort=low
  const getParams = (changes) => {
    const all = Object.entries({ q, category, sort, ...changes });
    return new URLSearchParams(all.filter(([, value]) => value));
  };

  return (
    <>
      <title>{isFiltered ? `${title} | Gadget Gully` : "Gadget Gully"}</title>
      {!isFiltered && <Hero />}
      <div className="list-head">
        {isFiltered ? <h1>{title}</h1> : <h2>{title}</h2>}
        <p className="soft" role="status">
          {plural(found.length, "product")}
        </p>
      </div>
      <div className="filters">
        <nav aria-label="Categories">
          {[{ id: "", name: "All" }, ...categories].map(({ id, name }) => (
            <Link
              key={id}
              to={`/?${getParams({ category: id })}`}
              preventScrollReset
              aria-current={id === category || undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <label>
          Sort by
          <select
            value={sort}
            onChange={(event) =>
              setParams(getParams({ sort: event.target.value }), {
                preventScrollReset: true,
              })
            }
          >
            {Object.entries(sorts).map(([id, { name }]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {found.length > 0 ? (
        <ProductList products={found} />
      ) : (
        <div className="notice">
          <p>Nothing matches. Try another word, or look at everything.</p>
          <Link to="/" className="button">
            Show everything
          </Link>
        </div>
      )}
    </>
  );
}

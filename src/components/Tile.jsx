import ProductArt from "./ProductArt";

// A product on its own colour
export default function Tile({ product }) {
  return (
    <div className="tile" style={{ backgroundColor: product.colour }}>
      <ProductArt id={product.id} />
    </div>
  );
}

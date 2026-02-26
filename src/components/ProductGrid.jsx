import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="row g-3">
      {products.map((product) => (
        <div
          key={product.id}
          className="col-6 col-lg-3"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
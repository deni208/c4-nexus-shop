function StarRating({ value }) {
  const full = Math.round(value);

  return (
    <div className="d-flex align-items-center gap-2" style={{ lineHeight: 1 }}>
      <div style={{ fontSize: 13, letterSpacing: 1 }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ opacity: i < full ? 1 : 0.25 }}>
            ★
          </span>
        ))}
      </div>

      <div style={{ fontSize: 12, color: "#6b7280" }}>
        {value.toFixed(1)}
      </div>
    </div>
  );
}

export default function ProductCard({ product }) {
  const hasDiscount =
    product.discountPrice != null &&
    product.discountPrice < product.price;

  const handleAddToCart = () => {
    alert("Product added to cart");
  };

  return (
    <div className="product-tile h-100">
      <img
        src={product.image}
        className="w-100 product-img"
        alt={product.name}
      />

      <div className="p-3 d-flex flex-column" style={{ minHeight: 190 }}>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        {typeof product.rating === "number" && (
          <div className="mb-2">
            <StarRating value={product.rating} />
          </div>
        )}

        <div className="mt-auto">
          <div className="mb-3">
            {hasDiscount ? (
              <>
                <span className="price text-danger">
                  ${product.discountPrice.toFixed(2)}
                </span>
                <span className="old-price">
                  ${product.price.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="price">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          <button
            className="btn-min w-100"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
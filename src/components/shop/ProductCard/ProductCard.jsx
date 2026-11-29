import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <article className="product-card">

      {/* Product Image */}
      <div className="product-image-container">

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        {/* Product Badge */}
        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        {/* Quick Actions */}
        <div className="product-actions">
          <button className="quick-view">
            Quick View
          </button>

          <button className="add-to-cart">
            Add to Cart
          </button>
        </div>

      </div>

      {/* Product Colors */}
      <div className="product-colors">
        {product.colors.map((color, index) => (
          <span
            key={index}
            className="product-color"
            style={{ backgroundColor: color }}
          ></span>
        ))}
      </div>

      {/* Product Information */}
      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3 className="product-name">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="product-rating">
          <span className="rating-star">★</span>
          <span>{product.rating}</span>
          <span className="reviews-count">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="product-prices">
          <span className="current-price">
            ${product.price.toFixed(2)}
          </span>

          {product.oldPrice && (
            <span className="old-price">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>

      </div>

    </article>
  );
}

export default ProductCard;

import React from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();

  const navigate = useNavigate();

  // Check wishlist
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  // Calculate discount
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100,
        )
      : 0;

  // Check image URL
  const isImageUrl =
    typeof product.image === "string" &&
    (product.image.startsWith("http") ||
      product.image.startsWith("/") ||
      product.image.startsWith("data:"));

  // Open product details
  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  // Add to cart
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    navigate("/cart");
  };

  // Order now
  const handleOrderNow = (e) => {
    e.stopPropagation();
    addToCart(product);
    navigate("/cart");
  };

  // Wishlist
  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  // Image error handling
  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = "/images/product-not-found.png";
  };

  return (
    <div className="product-card">
      {/* PRODUCT IMAGE SECTION */}
      <div className="product-image-container">
        {/* DISCOUNT BADGE */}
        {discount > 0 && (
          <span className="discount-badge">{discount}% OFF</span>
        )}

        {/* WISHLIST BUTTON */}
        <button
          className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          <i className={isWishlisted ? "bi bi-heart-fill" : "bi bi-heart"}></i>
        </button>

        {/* PRODUCT IMAGE */}
        <div className="clickable-product-image" onClick={handleProductClick}>
          {isImageUrl ? (
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
              loading="lazy"
              onError={handleImageError}
            />
          ) : (
            <div className="product-emoji">{product.image}</div>
          )}
        </div>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="product-details">
        {/* PRODUCT NAME */}
        <h3 className="clickable-product-name" onClick={handleProductClick}>
          {product.name}
        </h3>

        {/* BRAND */}
        {product.brand && <p className="product-brand">{product.brand}</p>}

        {/* RATING */}
        <div className="product-rating">⭐ {product.rating || 4.5}</div>

        {/* PRICE */}
        <div className="product-price">
          <span className="current-price">₹{product.price}</span>

          {product.oldPrice > product.price && (
            <span className="old-price">₹{product.oldPrice}</span>
          )}

          {discount > 0 && <span className="save-text">Save {discount}%</span>}
        </div>

        {/* ACTION BUTTONS */}
        <div className="product-buttons">
          {/* ADD TO CART */}
          <button className="add-cart-btn" onClick={handleAddToCart}>
            <i className="bi bi-cart-plus"></i>
            Add to Cart
          </button>

          {/* ORDER NOW */}
          <button className="order-now-btn" onClick={handleOrderNow}>
            <i className="bi bi-lightning-fill"></i>
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

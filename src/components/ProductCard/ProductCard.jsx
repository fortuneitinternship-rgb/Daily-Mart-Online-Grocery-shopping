import React from "react";
import "./ProductCard.css";

function ProductCard({ product }) {
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");
  };

  const addToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

    const exists = wishlist.some((item) => item.id === product.id);

    if (!exists) {
      wishlist.push(product);

      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      alert("Added to wishlist!");
    } else {
      alert("Already in wishlist!");
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>

      <h5>{product.name}</h5>

      <p>₹{product.price}</p>

      <del>₹{product.oldPrice}</del>

      <p>⭐ {product.rating}</p>

      <span>{product.discount}</span>

      <button onClick={addToCart}>Add to Cart</button>

      <button onClick={addToWishlist}>❤️ Wishlist</button>
    </div>
  );
}

export default ProductCard;

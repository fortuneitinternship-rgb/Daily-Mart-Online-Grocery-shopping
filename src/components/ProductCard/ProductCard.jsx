import React from "react";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {

  const { addToCart, addToWishlist } = useCart();

  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount">
          {product.discount}
        </span>
      </div>

      <h5>{product.name}</h5>

      <h6>₹{product.price}</h6>

      <del>₹{product.oldPrice}</del>

      <p>⭐ {product.rating}</p>

      <div className="product-buttons">

        <button
          className="btn btn-success"
          onClick={() => addToCart(product)}
        >
          <i className="bi bi-cart-plus"></i> Add to Cart
        </button>

        <button
          className="btn btn-outline-danger"
          onClick={() => addToWishlist(product)}
        >
          <i className="bi bi-heart"></i> Wishlist
        </button>

      </div>

    </div>
  );
}

export default ProductCard;

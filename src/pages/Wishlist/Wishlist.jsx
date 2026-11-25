import React from "react";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useCart();

  return (
    <div className="container mt-5">
      <h2>My Wishlist ❤️</h2>

      {wishlist.length === 0 ? (
        <div className="text-center p-5">
          <h3>Your Wishlist is Empty</h3>
          <p>Add your favourite products to your wishlist.</p>

          <Link to="/products" className="btn btn-success">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="row mt-4">
          {wishlist.map((product) => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card p-3 h-100">
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    height: "180px",
                    width: "100%",
                    objectFit: "contain",
                  }}
                />

                <h5 className="mt-3">{product.name}</h5>

                <h6>₹{product.price}</h6>

                <button
                  className="btn btn-success mb-2"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>

                <button
                  className="btn btn-outline-danger"
                  onClick={() => removeFromWishlist(product.id)}
                >
                  Remove ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;

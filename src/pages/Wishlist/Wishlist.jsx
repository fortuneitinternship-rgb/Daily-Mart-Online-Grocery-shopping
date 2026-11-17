import React, { useState, useEffect } from "react";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");

    setWishlist(savedWishlist);
  }, []);

  const removeWishlist = (id) => {
    const updatedWishlist = wishlist.filter((item) => item.id !== id);

    setWishlist(updatedWishlist);

    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  };

  return (
    <div className="container mt-4">
      <h2>❤️ My Wishlist</h2>

      {wishlist.length === 0 ? (
        <h5 className="text-center mt-5">Your wishlist is empty!</h5>
      ) : (
        <div className="row">
          {wishlist.map((item) => (
            <div className="col-md-3 mb-4" key={item.id}>
              <div className="card p-3">
                <h1 className="text-center">{item.image}</h1>

                <h5>{item.name}</h5>

                <p>₹{item.price}</p>

                <button
                  className="btn btn-danger"
                  onClick={() => removeWishlist(item.id)}
                >
                  Remove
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

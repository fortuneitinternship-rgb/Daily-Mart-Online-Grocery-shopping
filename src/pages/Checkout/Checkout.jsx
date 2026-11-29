import React from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, placeOrder } = useCart();
  const navigate = useNavigate();

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  // Delivery fee
  const deliveryFee = subtotal === 0 || subtotal >= 700 ? 0 : 25;

  // Final total
  const total = subtotal + deliveryFee;

  // PLACE ORDER
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    const formData = new FormData(e.currentTarget);

    // Customer details
    const customerDetails = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      pincode: formData.get("pincode"),
      payment: formData.get("payment"),
      subtotal: subtotal,
      deliveryFee: deliveryFee,
      total: total,
    };

    // SAVE ORDER THROUGH CART CONTEXT
    const newOrder = placeOrder(customerDetails);

    if (!newOrder) {
      alert("Unable to place order. Please try again.");
      return;
    }

    alert("Your order has been placed successfully!");

    // Navigate to My Orders
    navigate("/orders");
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">Checkout</h2>

      <div className="row">
        {/* CUSTOMER DETAILS */}

        <div className="col-md-7">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-3">Delivery Details</h4>

            <form onSubmit={handlePlaceOrder}>
              <input
                type="text"
                name="name"
                className="form-control mb-3"
                placeholder="Full Name"
                required
              />

              <input
                type="email"
                name="email"
                className="form-control mb-3"
                placeholder="Email Address"
                required
              />

              <input
                type="tel"
                name="phone"
                className="form-control mb-3"
                placeholder="Phone Number"
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />

              <textarea
                name="address"
                className="form-control mb-3"
                placeholder="Delivery Address"
                rows="4"
                required
              />

              <input
                type="text"
                name="pincode"
                className="form-control mb-3"
                placeholder="Pincode"
                pattern="[0-9]{6}"
                title="Enter a valid 6-digit pincode"
                required
              />

              <h5 className="mt-3">Payment Method</h5>

              <select name="payment" className="form-select mb-3" required>
                <option value="">Select Payment Method</option>

                <option value="Cash on Delivery">Cash on Delivery</option>

                <option value="UPI">UPI</option>

                <option value="Credit / Debit Card">Credit / Debit Card</option>
              </select>

              <button
                type="submit"
                className="btn btn-success w-100"
                disabled={cart.length === 0}
              >
                <i className="bi bi-bag-check me-2"></i>
                Place Order
              </button>
            </form>
          </div>
        </div>

        {/* ORDER SUMMARY */}

        <div className="col-md-5">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-3">Order Summary</h4>

            {cart.length === 0 ? (
              <p className="text-muted">Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between my-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              ))
            )}

            <hr />

            <p className="d-flex justify-content-between">
              Subtotal:
              <strong>₹{subtotal}</strong>
            </p>

            <p className="d-flex justify-content-between">
              Delivery Fee:
              <strong>₹{deliveryFee}</strong>
            </p>

            <hr />

            <h4 className="d-flex justify-content-between">
              Total:
              <strong className="text-success">₹{total}</strong>
            </h4>

            <button
              type="button"
              className="btn btn-outline-success mt-3"
              onClick={() => navigate("/cart")}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;

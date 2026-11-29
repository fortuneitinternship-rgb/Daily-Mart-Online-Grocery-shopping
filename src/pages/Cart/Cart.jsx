import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  // Calculate total quantity
  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  // Delivery fee
  const deliveryFee = subtotal === 0 || subtotal >= 700 ? 0 : 25;

  // Final total
  const total = subtotal - discount + deliveryFee;

  // Apply coupon
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "DAILY5" && subtotal > 0) {
      const discountAmount = Math.round(subtotal * 0.05);

      setDiscount(discountAmount);
      setMessage("Coupon applied successfully! 5% discount.");
    } else {
      setDiscount(0);
      setMessage("Invalid coupon code!");
    }
  };

  // Increase quantity
  const handleIncrease = (item) => {
    updateQuantity(item.id, item.quantity + 1);
  };

  // Decrease quantity
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  // Remove product
  const handleRemove = (id) => {
    removeFromCart(id);
    setDiscount(0);
    setMessage("");
  };

  // Proceed to checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="cart-page">
      {/* CART HEADING */}

      <div className="cart-heading">
        <div>
          <small>STEP 01 // BASKET REVIEW</small>

          <h2>Your Shopping Cart ({totalItems} items)</h2>
        </div>

        <Link to="/products" className="continue-btn">
          ← Continue Shopping
        </Link>
      </div>

      {/* EMPTY CART */}

      {cart.length === 0 ? (
        <div className="empty-cart">
          <i className="bi bi-cart-x"></i>

          <h3>Your cart is empty!</h3>

          <p>Add some groceries to your shopping cart.</p>

          <Link to="/products" className="checkout-btn">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* LEFT SECTION */}

          <div className="cart-left">
            <div className="cart-table-heading">
              <span>PRODUCT DETAILS</span>
              <span>QUANTITY</span>
              <span>PRICE</span>
            </div>

            {/* CART PRODUCTS */}

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                {/* PRODUCT DETAILS */}

                <div className="cart-product">
                  <img src={item.image} alt={item.name} />

                  <div>
                    <h5>{item.name}</h5>

                    <p>Fresh quality product</p>

                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* QUANTITY CONTROLS */}

                <div className="quantity-control">
                  {/* DECREASE */}

                  <button
                    type="button"
                    onClick={() => handleDecrease(item)}
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  {/* CURRENT QUANTITY */}

                  <span>{item.quantity}</span>

                  {/* INCREASE */}

                  <button
                    type="button"
                    onClick={() => handleIncrease(item)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* PRODUCT PRICE */}

                <div className="cart-price">₹{item.price * item.quantity}</div>
              </div>
            ))}

            {/* COUPON SECTION */}

            <div className="coupon-box">
              <h6>🏷 PROMOTIONAL VOUCHER / COUPON</h6>

              <div className="coupon-input">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />

                <button type="button" onClick={applyCoupon}>
                  APPLY
                </button>
              </div>

              {message && <p className="coupon-message">{message}</p>}
            </div>

            {/* DELIVERY INFORMATION */}

            <div className="delivery-info">
              <h6>🛡 SAFE DELIVERY PROTOCOL GUARANTEED</h6>

              <p>
                Every parcel undergoes careful fulfilment, sanitized packaging
                and multi-point verification before dispatch.
              </p>
            </div>

            {/* DELIVERY FEATURES */}

            <div className="delivery-features">
              <div>
                <small>DISPATCH MODE</small>
                <strong>STANDARD AIR/ROAD</strong>
              </div>

              <div>
                <small>SLOT ALLOCATION</small>
                <strong>TODAY, 18:00 - 20:00</strong>
              </div>

              <div>
                <small>PINCODE SPEC</small>
                <strong>ACTIVE</strong>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}

          <div className="cart-right">
            {/* ORDER SUMMARY */}

            <div className="order-summary">
              <h5>ORDER SUMMARY</h5>

              <div className="summary-line">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>

              <div className="summary-line">
                <span>Promotional Discount</span>

                <strong className="discount">-₹{discount}</strong>
              </div>

              <div className="summary-line">
                <span>Delivery Fee</span>
                <strong>₹{deliveryFee}</strong>
              </div>

              <hr />

              <div className="total-box">
                <span>TOTAL AMOUNT</span>

                <h3>₹{total}</h3>
              </div>

              {/* CHECKOUT BUTTON */}

              <button
                type="button"
                className="checkout-btn"
                onClick={handleCheckout}
              >
                PROCEED TO CHECKOUT →
              </button>

              <p className="secure-text">🔒 Safe & Secure Encrypted Payment</p>
            </div>

            {/* PAYMENT INFORMATION */}

            <div className="payment-info">
              <h6>PAYMENT GATEWAYS ENABLED</h6>

              <p>UPI / QR PAYMENT</p>
              <p>Credit / Debit Cards</p>
              <p>Net Banking</p>
              <p>Cash on Delivery</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

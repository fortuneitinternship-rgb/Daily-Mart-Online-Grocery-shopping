import { Link } from "react-router-dom";
import { useState } from "react";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="daily-footer">
      <div className="footer-container">
        <div className="footer-row">
          {/* Column 1: Daily Mart */}
          <div className="footer-column">
            <h3>DAILY MART</h3>

            <p>
              Your trusted online grocery shopping destination. Get fresh
              fruits, vegetables, dairy products, snacks, and daily essentials
              delivered to your doorstep.
            </p>

            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" aria-label="Twitter">
                <i className="bi bi-twitter"></i>
              </a>

              <a href="#" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Customer Service */}
          <div className="footer-column">
            <h3>CUSTOMER SERVICE</h3>

            <ul>
              <li>
                <Link to="/orders">My Orders</Link>
              </li>

              <li>
                <Link to="/track-order">Track Your Order</Link>
              </li>

              <li>
                <Link to="/contact">Help & Support</Link>
              </li>

              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="footer-column">
            <h3>POPULAR CATEGORIES</h3>

            <ul>
              <li>
                <Link to="/categories">Fresh Fruits</Link>
              </li>

              <li>
                <Link to="/categories">Fresh Vegetables</Link>
              </li>

              <li>
                <Link to="/categories">Dairy Products</Link>
              </li>

              <li>
                <Link to="/categories">Snacks & Beverages</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-column newsletter">
            <h3>NEWSLETTER</h3>

            <p>
              Subscribe to receive the latest offers, discounts, and updates
              from Daily Mart.
            </p>

            <form onSubmit={handleSubscribe}>
              <div className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  required
                />

                <button type="submit">SUBSCRIBE</button>
              </div>
            </form>

            {message && (
              <p className="newsletter-message" role="status">
                {message}
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} DAILY MART. ALL RIGHTS RESERVED.</p>

          <div className="payment-section">
            <span>WE ACCEPT:</span>

            <span className="payment-box">VISA</span>
            <span className="payment-box">MC</span>
            <span className="payment-box">UPI</span>
            <span className="payment-box">COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const { addToCart, addToWishlist } = useCart();

  const handleLogin = (e) => {
    e.preventDefault();

    // Check empty fields
    if (!email || !password) {
      alert("Please enter all details");
      return;
    }

    // Password validation
    const passwordPattern = /^[A-Z](?=.*\d).{7,}$/;

    if (!passwordPattern.test(password)) {
      alert(
        "Password must be at least 8 characters, start with a capital letter, and contain at least one number.",
      );
      return;
    }

    // Get registered user name, if available
    const savedName = localStorage.getItem("userName");

    // Store login details
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    // Use saved name or email prefix
    if (!savedName) {
      localStorage.setItem("userName", email.split("@")[0]);
    }

    // Update Navbar immediately
    window.dispatchEvent(new Event("authChanged"));

    alert("Login successful!");

    // Get previous page and action
    const { from, action, product } = location.state || {};

    // Add product to cart after login
    if (action === "cart" && product) {
      addToCart(product);
      navigate("/cart");
      return;
    }

    // Add product to wishlist after login
    if (action === "wishlist" && product) {
      addToWishlist(product);
      navigate("/wishlist");
      return;
    }

    // Navigate to previous page
    navigate(from?.pathname || from || "/products");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🛒 Daily Mart</h1>

        <h2>Welcome Back!</h2>

        <p>Login to continue shopping</p>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <small>
            Password must be at least 8 characters, start with a capital letter,
            and contain at least one number.
          </small>

          {/* Forgot Password */}
          <div className="forgot-password">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          {/* Login Button */}
          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </div>
    </div>
  );
}

export default Login;

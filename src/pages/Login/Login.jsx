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

    // CHECK EMPTY FIELDS
    if (!email || !password) {
      alert("Please enter all details");
      return;
    }

    // PASSWORD VALIDATION
    const passwordPattern = /^[A-Z](?=.*\d).{7,}$/;

    if (!passwordPattern.test(password)) {
      alert(
        "Password must be at least 8 characters, start with a capital letter, and contain at least one number.",
      );
      return;
    }

    // GET REGISTERED USER NAME
    const savedName = localStorage.getItem("userName");

    // STORE LOGIN DETAILS
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);

    // SAVE USER NAME
    if (!savedName) {
      localStorage.setItem("userName", email.split("@")[0]);
    }

    // UPDATE NAVBAR
    window.dispatchEvent(new Event("authChanged"));

    alert("Login successful!");

    // GET PREVIOUS PAGE AND ACTION
    const { from, action, product } = location.state || {};

    // ADD PRODUCT TO CART AFTER LOGIN
    if (action === "cart" && product) {
      addToCart(product);
      navigate("/cart", { replace: true });
      return;
    }

    // ADD PRODUCT TO WISHLIST AFTER LOGIN
    if (action === "wishlist" && product) {
      addToWishlist(product);
      navigate("/wishlist", { replace: true });
      return;
    }

    // REDIRECT TO REQUESTED PAGE AFTER LOGIN
    const redirectPath = from?.pathname || from || "/products";

    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🛒 Daily Mart</h1>

        <h2>Welcome Back!</h2>

        <p>Login to continue shopping</p>

        <form onSubmit={handleLogin}>
          {/* EMAIL */}
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* PASSWORD */}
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

          {/* FORGOT PASSWORD */}
          <div className="forgot-password">
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          {/* LOGIN BUTTON */}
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

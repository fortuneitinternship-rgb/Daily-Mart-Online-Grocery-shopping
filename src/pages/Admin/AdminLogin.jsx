import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (
      username.trim().toLowerCase() === "hemalathadamuluri@gmail.com" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      localStorage.setItem("adminName", "Admin");

      navigate("/admin", { replace: true });
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-page">
        <div className="admin-login-background-circle circle-one"></div>
        <div className="admin-login-background-circle circle-two"></div>

        <div className="admin-login-container">
          {/* LEFT BRAND SECTION */}
          <div className="admin-login-brand">
            <div className="admin-brand-logo">
              <i className="bi bi-basket2-fill"></i>
            </div>

            <h1>Daily Mart</h1>

            <h2>Welcome Back!</h2>

            <p>
              Manage your grocery store with ease. Monitor orders, products,
              customers and sales from one place.
            </p>

            <div className="admin-brand-features">
              <div>
                <i className="bi bi-box-seam"></i>
                <span>Manage Products</span>
              </div>

              <div>
                <i className="bi bi-cart-check"></i>
                <span>Manage Orders</span>
              </div>

              <div>
                <i className="bi bi-graph-up-arrow"></i>
                <span>Track Your Sales</span>
              </div>
            </div>
          </div>

          {/* RIGHT LOGIN SECTION */}
          <div className="admin-login-form-section">
            <div className="admin-login-icon">
              <i className="bi bi-person-lock"></i>
            </div>

            <h2>Admin Login</h2>

            <p className="admin-login-subtitle">
              Sign in to access your dashboard
            </p>

            <form onSubmit={handleLogin}>
              {/* EMAIL */}
              <div className="admin-form-group">
                <label>Email Address</label>

                <div className="admin-input-wrapper">
                  <i className="bi bi-envelope"></i>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="admin-form-group">
                <label>Password</label>

                <div className="admin-input-wrapper">
                  <i className="bi bi-lock"></i>

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                  />

                  <i
                    className={`bi ${
                      showPassword ? "bi-eye-slash" : "bi-eye"
                    } password-toggle`}
                    onClick={() => setShowPassword(!showPassword)}
                  ></i>
                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="admin-login-error">
                  <i className="bi bi-exclamation-circle"></i>
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button type="submit" className="admin-login-button">
                Login to Dashboard
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>

            <div className="admin-login-security">
              <i className="bi bi-shield-lock-fill"></i>
              Secure Admin Access
            </div>

            <div className="admin-login-footer">
              © 2026 Daily Mart. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

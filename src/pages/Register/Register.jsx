import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check empty fields
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    // Email validation
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    // Phone number validation
    if (!/^\d{10}$/.test(formData.phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    // Password validation
    const passwordPattern = /^[A-Z](?=.*\d).{7,}$/;

    if (!passwordPattern.test(formData.password)) {
      setMessage(
        "Password must contain at least 8 characters, start with a capital letter, and include at least one number.",
      );
      return;
    }

    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Save registration details for this demo
    localStorage.setItem("userName", formData.name);
    localStorage.setItem("userEmail", formData.email);

    setMessage("Registration successful!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-logo">
          🛒 <span>Daily Mart</span>
        </div>

        <h2>Create Account</h2>
        <p className="register-subtitle">Register to start shopping with us</p>

        <form onSubmit={handleSubmit}>
          <div className="register-input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
              maxLength={10}
              required
            />
          </div>

          <div className="register-input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create your password"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            <small>
              Minimum 8 characters, starting with a capital letter and
              containing at least one number.
            </small>
          </div>

          <div className="register-input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {message && <p className="register-message">{message}</p>}

          <button type="submit" className="register-btn">
            Create Account
          </button>
        </form>

        <p className="login-link">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="home-link">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

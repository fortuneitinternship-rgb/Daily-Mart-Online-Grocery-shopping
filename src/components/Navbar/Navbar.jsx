import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  const [userName, setUserName] = useState(
    localStorage.getItem("userName") || "",
  );

  const [showMenu, setShowMenu] = useState(false);

  // Update login details
  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
      setUserName(localStorage.getItem("userName") || "");
    };

    window.addEventListener("authChanged", updateLoginStatus);

    return () => {
      window.removeEventListener("authChanged", updateLoginStatus);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");

    setIsLoggedIn(false);
    setUserName("");
    setShowMenu(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/");
  };

  // Add another account
  const handleAddAccount = () => {
    setShowMenu(false);
    navigate("/register");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold text-success fs-3" to="/">
          <i className="bi bi-basket2-fill me-2" />
          Daily Mart
        </Link>

        {/* Mobile Menu */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#dailyMartNav"
          aria-controls="dailyMartNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="dailyMartNav">
          {/* Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/categories">
                Categories
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/orders">
                Orders
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Search Bar */}
          <form
            className="d-flex nav-search me-lg-3 my-2 my-lg-0"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              className="form-control"
              type="search"
              placeholder="Search groceries"
              aria-label="Search groceries"
            />

            <button
              className="btn btn-outline-success"
              type="submit"
              aria-label="Search"
            >
              <i className="bi bi-search" aria-hidden="true" />
            </button>
          </form>

          {/* Wishlist, Cart and Profile */}
          <div className="d-flex align-items-center gap-3 py-2">
            {/* Wishlist */}
            <Link to="/wishlist" className="nav-link" aria-label="Wishlist">
              <i className="bi bi-heart fs-4" aria-hidden="true"></i>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="nav-link" aria-label="Cart">
              <i className="bi bi-cart3 fs-4" aria-hidden="true"></i>
            </Link>

            {/* Profile Section */}
            {isLoggedIn ? (
              <div className="profile-wrapper">
                {/* Profile Circle */}
                <button
                  className="profile-avatar"
                  onClick={() => setShowMenu(!showMenu)}
                  aria-label="Open profile menu"
                  aria-expanded={showMenu}
                  type="button"
                >
                  {userName.charAt(0).toUpperCase() || "U"}
                </button>

                {/* Dropdown Menu */}
                {showMenu && (
                  <div className="profile-dropdown">
                    {/* Profile Information */}
                    <div className="profile-header">
                      <div className="profile-avatar-small">
                        {userName.charAt(0).toUpperCase() || "U"}
                      </div>

                      <div>
                        <h6>{userName}</h6>
                        <small>{localStorage.getItem("userEmail")}</small>
                      </div>
                    </div>

                    <hr />

                    {/* My Profile */}
                    <Link to="/profile" onClick={() => setShowMenu(false)}>
                      <i className="bi bi-person me-2"></i>
                      My Profile
                    </Link>

                    {/* My Orders */}
                    <Link to="/orders" onClick={() => setShowMenu(false)}>
                      <i className="bi bi-box-seam me-2"></i>
                      My Orders
                    </Link>

                    <hr />

                    {/* Add Another Account */}
                    <button type="button" onClick={handleAddAccount}>
                      <i className="bi bi-person-plus me-2"></i>
                      Add Another Account
                    </button>

                    {/* Logout */}
                    <button
                      type="button"
                      className="logout-option"
                      onClick={handleLogout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Login */
              <Link to="/login" className="btn btn-success btn-sm px-3">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

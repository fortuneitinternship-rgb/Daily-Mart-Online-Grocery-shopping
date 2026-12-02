import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import Admin from "./pages/Admin/Admin";
import Categories from "./pages/Categories/Categories";
import Orders from "./pages/Orders/Orders";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";
import Wishlist from "./pages/Wishlist/Wishlist";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import OrderTracking from "./pages/OrderTracking/OrderTracking";

import AdminLogin from "./pages/Admin/AdminLogin";

import ProtectedAdminRoute from "./components/ProtectedAdminRoute";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Invoice from "./pages/Invoice/Invoice";

function App() {
  const location = useLocation();

  // HIDE NAVBAR AND FOOTER ON ADMIN AND INVOICE PAGES
  const hideLayout =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/invoice");

  return (
    <>
      {/* CUSTOMER NAVBAR */}
      {!hideLayout && <Navbar />}

      <Routes>
        {/* CUSTOMER HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* CUSTOMER SHOPPING PAGES */}
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* LOGIN AND REGISTER */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED CUSTOMER PAGES */}
        <Route element={<ProtectedRoute />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/invoice/:id" element={<Invoice />} />
        </Route>

        {/* PRODUCT DETAILS */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* ORDER TRACKING */}
        <Route path="/track-order/:id" element={<OrderTracking />} />

        {/* ADMIN LOGIN */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* PROTECTED ADMIN DASHBOARD */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>

      {/* CUSTOMER FOOTER */}
      {!hideLayout && <Footer />}
    </>
  );
}

export default App;
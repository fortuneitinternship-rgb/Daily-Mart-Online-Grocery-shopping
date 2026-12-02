import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import productsData from "../../data/products";
import "./Admin.css";

// WEEKLY SALES
const weeklySales = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 80 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 70 },
];

// MONTHLY SALES
const monthlySales = [
  { day: "Jan", value: 35 },
  { day: "Feb", value: 55 },
  { day: "Mar", value: 45 },
  { day: "Apr", value: 75 },
  { day: "May", value: 60 },
  { day: "Jun", value: 90 },
  { day: "Jul", value: 70 },
  { day: "Aug", value: 85 },
  { day: "Sep", value: 55 },
  { day: "Oct", value: 95 },
  { day: "Nov", value: 80 },
  { day: "Dec", value: 65 },
];

export default function Admin() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("Dashboard");
  // GET ORDERS FROM CART CONTEXT
  const { orders = [], updateOrderStatus } = useCart();

  // PRODUCTS
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("adminProducts");
      return saved ? JSON.parse(saved) : productsData;
    } catch (error) {
      console.error("Error loading products:", error);
      return productsData;
    }
  });

  // SEARCH AND CHART
  const [search, setSearch] = useState("");
  const [chartType, setChartType] = useState("weekly");

  // PRODUCT FORM
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // ADMIN NAME
  const [adminName, setAdminName] = useState(
    localStorage.getItem("adminName") || "Admin",
  );

  // PRODUCT FORM DATA
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    oldPrice: "",
    rating: "",
    discount: "",
    image: "",
  });

  // CUSTOMER DETAILS
  const customers = Object.values(
    orders.reduce((result, order) => {
      const customer =
        typeof order.customer === "object" && order.customer !== null
          ? order.customer
          : {};

      const name =
        customer.name ||
        order.customerName ||
        (typeof order.customer === "string" ? order.customer : "") ||
        "Guest";

      const email = customer.email || order.email || "";
      const phone = customer.phone || order.phone || "";

      const key = email || phone || name;

      if (!result[key]) {
        result[key] = {
          id: key,
          name,
          email,
          phone,
          orders: 0,
        };
      }

      result[key].orders += 1;

      return result;
    }, {}),
  );

  // FORMAT ORDER DATE
  const formatOrderDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // GET CUSTOMER NAME
  const getCustomerName = (order) => {
    if (typeof order.customer === "object" && order.customer !== null) {
      return order.customer.name || order.customerName || "Guest";
    }

    return order.customerName || order.customer || "Guest";
  };

  // SAVE PRODUCTS
  const saveProducts = (updated) => {
    setProducts(updated);
    localStorage.setItem("adminProducts", JSON.stringify(updated));
  };

  // HANDLE FORM CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // RESET PRODUCT FORM
  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      price: "",
      oldPrice: "",
      rating: "",
      discount: "",
      image: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  // ADD OR UPDATE PRODUCT
  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...formData,
      id: editingId || Date.now(),
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice),
      rating: Number(formData.rating),
    };

    let updated;

    if (editingId) {
      updated = products.map((product) =>
        product.id === editingId ? newProduct : product,
      );
    } else {
      updated = [...products, newProduct];
    }

    saveProducts(updated);
    resetForm();

    alert(editingId ? "Product updated!" : "Product added!");
  };

  // EDIT PRODUCT
  const editProduct = (product) => {
    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: product.price || "",
      oldPrice: product.oldPrice || "",
      rating: product.rating || "",
      discount: product.discount || "",
      image: product.image || "",
    });

    setEditingId(product.id);
    setShowForm(true);
  };

  // DELETE PRODUCT
  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      saveProducts(products.filter((product) => product.id !== id));
    }
  };

  // SEARCH PRODUCTS
  const filteredProducts = products.filter((product) =>
    (product.name || "").toLowerCase().includes(search.toLowerCase()),
  );

  // GET CATEGORIES
  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];

  // TOTAL REVENUE
  // COUNT ALL ORDERS EXCEPT CANCELLED ORDERS
  const totalRevenue = orders
    .filter(
      (order) => (order.status || "Pending").toLowerCase() !== "cancelled",
    )
    .reduce(
      (total, order) => total + Number(order.amount ?? order.total ?? 0),
      0,
    );

  // TOP PRODUCTS
  const topProducts = [...products]
    .sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0))
    .slice(0, 5);

  const salesData = chartType === "weekly" ? weeklySales : monthlySales;

  // SIDEBAR MENU
  const menuItems = [
    { name: "Dashboard", icon: "bi-speedometer2" },
    { name: "Products", icon: "bi-box-seam" },
    { name: "Categories", icon: "bi-grid" },
    { name: "Orders", icon: "bi-cart-check" },
    { name: "Customers", icon: "bi-people" },
    { name: "Settings", icon: "bi-gear" },
  ];

  // LOGOUT
  // LOGOUT
  const logout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("adminLoggedIn");
      localStorage.removeItem("adminName");
      navigate("/admin/login", { replace: true });
    }
  };
  // DASHBOARD
  const renderDashboard = () => (
    <>
      <div className="admin-welcome">
        <div>
          <h2>Welcome back, {adminName}! 👋</h2>
          <p>Here is what's happening with your store today.</p>
        </div>

        <button onClick={() => setActivePage("Products")}>
          <i className="bi bi-plus-lg"></i> Add Product
        </button>
      </div>

      {/* DASHBOARD CARDS */}
      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="stat-icon green">
            <i className="bi bi-box-seam"></i>
          </div>

          <p>Total Products</p>
          <h2>{products.length}</h2>
          <span>Products in store</span>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon blue">
            <i className="bi bi-cart-check"></i>
          </div>

          <p>Total Orders</p>
          <h2>{orders.length}</h2>
          <span>Customer orders</span>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon orange">
            <i className="bi bi-people"></i>
          </div>

          <p>Total Customers</p>
          <h2>{customers.length}</h2>
          <span>Registered customers</span>
        </div>

        <div className="admin-stat-card">
          <div className="stat-icon purple">
            <i className="bi bi-currency-rupee"></i>
          </div>

          <p>Total Revenue</p>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          <span>Revenue from placed orders</span>
        </div>
      </div>

      {/* SALES AND TOP PRODUCTS */}
      <div className="admin-content-grid">
        <div className="admin-panel sales-panel">
          <div className="panel-heading">
            <div>
              <h3>Sales Analytics</h3>
              <p>Sales performance overview</p>
            </div>

            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className="sales-chart">
            {salesData.map((item) => (
              <div className="chart-column" key={item.day}>
                <span>{item.value}%</span>

                <div className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{ height: `${item.value}%` }}
                  ></div>
                </div>

                <small>{item.day}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-panel">
          <h3>Top Selling Products</h3>
          <p className="panel-subtitle">Popular products in your catalog</p>

          {topProducts.map((product) => (
            <div className="top-product" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div>
                <h4>{product.name}</h4>
                <span>Rating: ⭐ {product.rating || 0}</span>
              </div>

              <strong>₹{product.price}</strong>
            </div>
          ))}

          {topProducts.length === 0 && <p>No products available.</p>}
        </div>
      </div>

      {/* RECENT ORDERS */}
      <div className="admin-panel recent-orders">
        <h3>Recent Orders</h3>
        <p className="panel-subtitle">Latest customer orders</p>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center">
                    No customer orders yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{getCustomerName(order)}</td>
                    <td>{formatOrderDate(order.date)}</td>
                    <td>₹{Number(order.amount ?? order.total ?? 0)}</td>
                    <td>
                      <span
                        className={`order-status ${(order.status || "Pending").toLowerCase()}`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  // PRODUCT MANAGEMENT
  const renderProducts = () => (
    <div className="admin-panel">
      <div className="panel-heading">
        <div>
          <h3>Product Management</h3>
          <p>Manage your grocery products</p>
        </div>

        <button
          className="admin-primary-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          + Add Product
        </button>
      </div>

      {/* ADD PRODUCT FORM */}
      {showForm && (
        <form className="admin-product-form" onSubmit={handleSubmit}>
          <h3>{editingId ? "Edit Product" : "Add New Product"}</h3>

          <div className="admin-form-grid">
            <input
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>

              {[
                "Snacks",
                "Rice & Dal",
                "Flours",
                "Personal Care",
                "Vegetables",
                "Fruits",
                "Dairy",
                "Coconut",
              ].map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <input
              name="price"
              type="number"
              placeholder="Selling Price"
              value={formData.price}
              onChange={handleChange}
              min="0"
              required
            />

            <input
              name="oldPrice"
              type="number"
              placeholder="Original Price"
              value={formData.oldPrice}
              onChange={handleChange}
              min="0"
            />

            <input
              name="rating"
              type="number"
              placeholder="Rating (0-5)"
              value={formData.rating}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
            />

            <input
              name="discount"
              placeholder="Discount (Example: 20% OFF)"
              value={formData.discount}
              onChange={handleChange}
            />

            <input
              name="image"
              placeholder="Product Image URL"
              value={formData.image}
              onChange={handleChange}
              required
            />
          </div>

          <button className="admin-primary-btn" type="submit">
            {editingId ? "Update Product" : "Save Product"}
          </button>

          <button
            type="button"
            className="admin-secondary-btn"
            onClick={resetForm}
          >
            Cancel
          </button>
        </form>
      )}

      {/* PRODUCT SEARCH */}
      <input
        className="admin-search"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* PRODUCT TABLE */}
      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>
                  <img
                    className="admin-product-image"
                    src={product.image}
                    alt={product.name}
                  />
                </td>

                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>⭐ {product.rating}</td>

                <td>
                  <button
                    className="admin-edit-btn"
                    onClick={() => editProduct(product)}
                  >
                    Edit
                  </button>

                  <button
                    className="admin-delete-btn"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="6">No products found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // CATEGORIES
  const renderCategories = () => (
    <div className="admin-panel">
      <h3>Product Categories</h3>
      <p className="panel-subtitle">Categories available in your store</p>

      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-card" key={category}>
            <i className="bi bi-grid"></i>

            <h3>{category}</h3>

            <p>
              {products.filter((p) => p.category === category).length} Products
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  // ORDER MANAGEMENT
  const renderOrders = () => (
    <div className="admin-panel">
      <h3>Order Management</h3>
      <p className="panel-subtitle">
        View customer orders and update their status
      </p>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  No customer orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>

                  <td>{getCustomerName(order)}</td>

                  <td>{formatOrderDate(order.date)}</td>

                  <td>₹{Number(order.amount ?? order.total ?? 0)}</td>

                  <td>{order.payment || "—"}</td>

                  <td>
                    <span
                      className={`order-status ${(order.status || "Pending").toLowerCase()}`}
                    >
                      {order.status || "Pending"}
                    </span>
                  </td>

                  <td>
                    <select
                      className="form-select"
                      value={order.status || "Pending"}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // CUSTOMER MANAGEMENT
  const renderCustomers = () => (
    <div className="admin-panel">
      <h3>Customer Management</h3>
      <p className="panel-subtitle">Customers who have placed orders</p>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Total Orders</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  No customers yet.
                </td>
              </tr>
            ) : (
              customers.map((customer, index) => (
                <tr key={customer.id}>
                  <td>{index + 1}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email || "—"}</td>
                  <td>{customer.orders}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // SETTINGS
  const renderSettings = () => (
    <div className="admin-panel">
      <h3>Admin Settings</h3>
      <p className="panel-subtitle">Update your admin profile</p>

      <form
        className="admin-settings-form"
        onSubmit={(e) => {
          e.preventDefault();

          localStorage.setItem("adminName", adminName);

          alert("Profile updated successfully!");
        }}
      >
        <label>Admin Name</label>

        <input
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
          required
        />

        <button className="admin-primary-btn" type="submit">
          Save Changes
        </button>
      </form>
    </div>
  );

  // RENDER ACTIVE PAGE
  const renderPage = () => {
    switch (activePage) {
      case "Products":
        return renderProducts();

      case "Categories":
        return renderCategories();

      case "Orders":
        return renderOrders();

      case "Customers":
        return renderCustomers();

      case "Settings":
        return renderSettings();

      default:
        return renderDashboard();
    }
  };

  // MAIN ADMIN LAYOUT
  return (
    <div className="daily-admin">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <i className="bi bi-basket2-fill"></i>
          <span>Daily Mart</span>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`sidebar-link ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item.name);
                setShowForm(false);
              }}
            >
              <i className={`bi ${item.icon}`}></i>
              {item.name}
            </button>
          ))}
        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="sidebar-bottom">
          <button
            className="sidebar-link"
            onClick={() => (window.location.href = "/")}
          >
            <i className="bi bi-house"></i>
            Visit Website
          </button>

          <button className="sidebar-link logout-link" onClick={logout}>
            <i className="bi bi-box-arrow-right"></i>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <div>
            <h2>{activePage}</h2>
            <p>Daily Mart / {activePage}</p>
          </div>

          <div className="admin-user">
            <div className="admin-avatar">
              <i className="bi bi-person-fill"></i>
            </div>

            <div>
              <h4>{adminName}</h4>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <section className="admin-page-content">{renderPage()}</section>
      </main>
    </div>
  );
}

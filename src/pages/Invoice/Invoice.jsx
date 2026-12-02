import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Invoice.css";

function Invoice() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { orders = [] } = useCart();

  // FIND ORDER
  const order = orders.find((item) => String(item.id) === String(id));

  if (!order) {
    return (
      <div className="invoice-not-found">
        <h2>Invoice Not Found!</h2>
        <p>We couldn't find this order.</p>

        <button onClick={() => navigate("/orders")}>Back to Orders</button>
      </div>
    );
  }

  // CUSTOMER DETAILS
  const customer =
    typeof order.customer === "object" && order.customer !== null
      ? order.customer
      : {};

  const customerName =
    customer.name ||
    order.customerName ||
    (typeof order.customer === "string" ? order.customer : "") ||
    "Guest";

  const email = customer.email || order.email || "";
  const phone = customer.phone || order.phone || "";
  const address = customer.address || order.address || "";

  // PRODUCTS
  const products = order.items || order.cart || order.products || [];

  // TOTALS
  const subtotal = Number(
    order.subtotal ??
      products.reduce(
        (total, product) =>
          total +
          Number(product.price || 0) *
            Number(product.quantity || product.qty || 1),
        0,
      ),
  );

  const discount = Number(order.discount || 0);
  const delivery = Number(order.deliveryFee ?? order.delivery ?? 0);

  const total = Number(
    order.amount ?? order.total ?? subtotal - discount + delivery,
  );

  const invoiceDate = order.date
    ? new Date(order.date).toLocaleDateString("en-IN")
    : new Date().toLocaleDateString("en-IN");

  // PRINT / SAVE PDF
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="invoice-page">
      <div className="invoice-actions">
        <button onClick={() => navigate("/orders")}>Back to Orders</button>

        <button onClick={handlePrint}>
          <i className="bi bi-download"></i>
          Download Invoice / Print
        </button>
      </div>

      <div className="invoice-container">
        {/* HEADER */}
        <div className="invoice-header">
          <div>
            <h1>🛒 Daily Mart</h1>
            <p>Fresh Groceries Delivered to Your Doorstep</p>
          </div>

          <div className="invoice-title">
            <h2>INVOICE</h2>
            <p>Invoice No: #{order.id}</p>
            <p>Date: {invoiceDate}</p>
          </div>
        </div>

        <hr />

        {/* CUSTOMER DETAILS */}
        <div className="invoice-details">
          <div>
            <h3>Bill To:</h3>
            <p>
              <strong>{customerName}</strong>
            </p>
            <p>{email}</p>
            <p>{phone}</p>
            <p>{address}</p>
          </div>

          <div>
            <h3>Order Details:</h3>
            <p>Order ID: #{order.id}</p>
            <p>Status: {order.status || "Pending"}</p>
            <p>Payment: {order.payment || "Not specified"}</p>
          </div>
        </div>

        {/* PRODUCT TABLE */}
        <h3 className="invoice-section-title">Purchased Products</h3>

        <div className="invoice-table-wrapper">
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product, index) => {
                const quantity = Number(product.quantity || product.qty || 1);

                const price = Number(product.price || 0);

                return (
                  <tr key={product.id || index}>
                    <td>{product.name || "Product"}</td>
                    <td>₹{price.toFixed(2)}</td>
                    <td>{quantity}</td>
                    <td>₹{(price * quantity).toFixed(2)}</td>
                  </tr>
                );
              })}

              {products.length === 0 && (
                <tr>
                  <td colSpan="4">No product details available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PRICE SUMMARY */}
        <div className="invoice-summary">
          <div>
            <span>Subtotal:</span>
            <strong>₹{subtotal.toFixed(2)}</strong>
          </div>

          <div>
            <span>Discount:</span>
            <strong>- ₹{discount.toFixed(2)}</strong>
          </div>

          <div>
            <span>Delivery Charge:</span>
            <strong>₹{delivery.toFixed(2)}</strong>
          </div>

          <hr />

          <div className="invoice-grand-total">
            <span>Grand Total:</span>
            <strong>₹{total.toFixed(2)}</strong>
          </div>
        </div>

        {/* FOOTER */}
        <div className="invoice-footer">
          <h3>Thank You for Shopping with Daily Mart!</h3>
          <p>We appreciate your purchase.</p>
          <p>For any queries, please contact Daily Mart support.</p>
          <strong>Happy Shopping!</strong>
        </div>
      </div>
    </div>
  );
}

export default Invoice;

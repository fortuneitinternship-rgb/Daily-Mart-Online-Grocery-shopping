import React from "react";
import { useNavigate } from "react-router-dom";
import "./Orders.css";

export default function Orders() {
  const navigate = useNavigate();

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      <p>View and manage your grocery orders.</p>

      {orders.length === 0 ? (
        <div className="no-orders">
          <i className="bi bi-bag-x"></i>
          <h3>No Orders Yet!</h3>
          <p>Your orders will appear here.</p>

          <button onClick={() => navigate("/products")}>Shop Now</button>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-header">
              <div>
                <h5>Order #{order.id}</h5>
                <small>{order.date}</small>
              </div>

              <span className="order-status">{order.status}</span>
            </div>

            <hr />

            {order.items.map((item) => (
              <div className="order-product" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h6>{item.name}</h6>
                  <p>Quantity: {item.quantity}</p>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              </div>
            ))}

            <hr />

            <div className="order-footer">
              <h5>Total: ₹{order.total}</h5>

              <button onClick={() => navigate(`/track-order/${order.id}`)}>
                Track Order
              </button>

              <button
                onClick={() => navigate(`/invoice/${order.id}`)}
                className="invoice-btn"
              >
                <i className="bi bi-receipt"></i> View Invoice
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
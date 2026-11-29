import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./OrderTracking.css";

export default function OrderTracking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const order = orders.find((item) => String(item.id) === String(id));

  const steps = [
    "Order Placed",
    "Order Confirmed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  if (!order) {
    return <h2>Order Not Found</h2>;
  }

  return (
    <div className="tracking-page">
      <h2>Track Your Order</h2>

      <p>Order ID: #{order.id}</p>

      <div className="tracking-card">
        <h4>Delivery Progress</h4>

        <div className="tracking-timeline">
          {steps.map((step, index) => (
            <div
              className={`tracking-step ${
                index <= order.trackingStep ? "completed" : ""
              }`}
              key={step}
            >
              <div className="tracking-circle">
                {index <= order.trackingStep ? "✓" : index + 1}
              </div>

              <div>
                <h5>{step}</h5>

                {index === order.trackingStep && <small>Current Status</small>}
              </div>
            </div>
          ))}
        </div>

        <div className="tracking-info">
          <h5>Order Total: ₹{order.total}</h5>

          <p>Payment Method: {order.payment}</p>

          <p>
            Status: <strong>{order.status}</strong>
          </p>
        </div>

        <button onClick={() => navigate("/orders")}>Back to My Orders</button>
      </div>
    </div>
  );
}

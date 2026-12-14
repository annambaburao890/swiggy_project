import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    api.get("/orders/mine").then(({ data }) => setOrders(data.orders))
      .catch(() => toast.error("Could not load your orders."));
  }, []);

  return <main className="page"><h1>My orders</h1>
    {orders.length ? orders.map((order) => <article className="panel order-card" key={order._id}>
      <div className="section-heading"><strong>Order #{order._id.slice(-6)}</strong><span className="status">{order.status}</span></div>
      {order.items.map((item, index) => <p key={index}>{item.name} × {item.quantity} — ₹{item.price * item.quantity}</p>)}
      <div className="total-row"><span>{order.paymentMethod}</span><strong>₹{order.totalAmount}</strong></div>
    </article>) : <div className="empty-state">You have not placed any orders yet.</div>}
  </main>;
}

export function OrderSuccess() {
  return <main className="page success-page"><div className="success-icon">✓</div><h1>Order placed successfully!</h1><p>Your order has been saved. You can check its status in My Orders.</p><a className="primary-button inline-button" href="/my-orders">View my orders</a></main>;
}

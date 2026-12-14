import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ customerName: "", phone: "", address: "", paymentMethod: "COD" });

  async function submit(e) {
    e.preventDefault();
    try {
      const items = cart.map((item) => ({ productId: item._id, quantity: item.quantity }));
      const { data } = await api.post("/orders", { ...form, items });
      clearCart();
      toast.success("Your order has been placed!");
      navigate("/order-success", { state: { order: data.order } });
    } catch (error) { toast.error(error.response?.data?.message || "Could not place order."); }
  }

  if (!cart.length) return <main className="page empty-state"><h2>Your cart is empty</h2></main>;

  return <main className="page form-page"><form className="form-card wide" onSubmit={submit}>
    <h1>Checkout</h1><p className="muted">Order total: ₹{total}</p>
    <label>Customer name<input required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} /></label>
    <label>Phone number<input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
    <label>Delivery address<textarea required rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
    <label>Payment option<select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}><option value="COD">Cash on Delivery</option><option value="UPI">UPI (selection only – no online payment)</option></select></label>
    <button className="primary-button">Place order · ₹{total}</button>
  </form></main>;
}

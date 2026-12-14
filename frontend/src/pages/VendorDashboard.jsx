import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api, { imageUrl } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function VendorDashboard() {
  const { user } = useAuth();
  const [firms, setFirms] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [firmForm, setFirmForm] = useState({ name: "", location: "", description: "" });
  const [productForm, setProductForm] = useState({ name: "", price: "", category: "Biryani", foodType: "non-veg", description: "", firmId: "" });
  const [firmImage, setFirmImage] = useState(null);
  const [foodImage, setFoodImage] = useState(null);

  async function loadData() {
    try {
      const [firmData, productData, orderData] = await Promise.all([
        api.get("/firms/mine"),
        api.get("/products"),
        api.get("/orders/vendor")
      ]);
      setFirms(firmData.data.firms);
      setProducts(productData.data.products.filter((item) => item.vendor === user.id || item.vendor?._id === user.id));
      setOrders(orderData.data.orders);
    } catch (error) { toast.error(error.response?.data?.message || "Could not load vendor dashboard."); }
  }

  useEffect(() => { loadData(); }, []);

  async function createFirm(e) {
    e.preventDefault();
    try {
      const body = new FormData();
      Object.entries(firmForm).forEach(([key, value]) => body.append(key, value));
      if (firmImage) body.append("image", firmImage);
      await api.post("/firms", body);
      toast.success("Firm submitted. Admin approval is required before it is public.");
      setFirmForm({ name: "", location: "", description: "" }); setFirmImage(null); loadData();
    } catch (error) { toast.error(error.response?.data?.message || "Could not create firm."); }
  }

  async function createProduct(e) {
    e.preventDefault();
    try {
      const body = new FormData();
      Object.entries(productForm).forEach(([key, value]) => body.append(key, value));
      if (foodImage) body.append("image", foodImage);
      await api.post("/products", body);
      toast.success("Product added.");
      setProductForm({ name: "", price: "", category: "Biryani", foodType: "non-veg", description: "", firmId: "" });
      setFoodImage(null); loadData();
    } catch (error) { toast.error(error.response?.data?.message || "Could not add product."); }
  }

  async function updateStatus(orderId, status) {
    try { await api.patch(`/orders/${orderId}/status`, { status }); toast.success("Order status updated."); loadData(); }
    catch (error) { toast.error(error.response?.data?.message || "Could not update order."); }
  }

  if (user.vendorStatus !== "approved") return <main className="page"><div className="panel"><h1>Vendor account under review</h1><p>Your account status is <strong>{user.vendorStatus}</strong>. Admin must approve your vendor account before you can create firms and products.</p></div></main>;

  return <main className="page">
    <h1>Vendor dashboard</h1><p className="muted">Manage your restaurants, menu and incoming orders.</p>
    <div className="dashboard-grid">
      <form className="panel form-card" onSubmit={createFirm}>
        <h2>Add a firm</h2>
        <label>Firm / restaurant name<input required value={firmForm.name} onChange={(e) => setFirmForm({ ...firmForm, name: e.target.value })} /></label>
        <label>Location<input required value={firmForm.location} onChange={(e) => setFirmForm({ ...firmForm, location: e.target.value })} /></label>
        <label>Description<textarea value={firmForm.description} onChange={(e) => setFirmForm({ ...firmForm, description: e.target.value })} /></label>
        <label>Firm image<input type="file" accept="image/*" onChange={(e) => setFirmImage(e.target.files[0])} /></label>
        <button className="primary-button">Create firm</button>
      </form>
      <form className="panel form-card" onSubmit={createProduct}>
        <h2>Add food product</h2>
        <label>Choose firm<select required value={productForm.firmId} onChange={(e) => setProductForm({ ...productForm, firmId: e.target.value })}><option value="">Select firm</option>{firms.map((firm) => <option key={firm._id} value={firm._id}>{firm.name}</option>)}</select></label>
        <label>Food name<input required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} /></label>
        <label>Price<input type="number" min="0" required value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} /></label>
        <label>Category<input required value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} /></label>
        <label>Food type<select value={productForm.foodType} onChange={(e) => setProductForm({ ...productForm, foodType: e.target.value })}><option value="veg">Veg</option><option value="non-veg">Non-veg</option></select></label>
        <label>Description<textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} /></label>
        <label>Food image<input type="file" accept="image/*" onChange={(e) => setFoodImage(e.target.files[0])} /></label>
        <button className="primary-button" disabled={!firms.length}>Add product</button>
      </form>
    </div>
    <section className="section"><h2>Your firms</h2><div className="simple-list">{firms.map((firm) => <div className="list-row" key={firm._id}>{firm.image && <img src={imageUrl(firm.image)} alt="" />}<strong>{firm.name}</strong><span>{firm.isApproved ? "Approved" : "Waiting for admin approval"}</span></div>)}</div></section>
    <section className="section"><h2>Your products</h2><div className="simple-list">{products.map((product) => <div className="list-row" key={product._id}><strong>{product.name}</strong><span>₹{product.price}</span><span>{product.category}</span></div>)}</div></section>
    <section className="section"><h2>Incoming orders</h2>{orders.map((order) => <div className="panel order-card" key={order._id}><strong>Order #{order._id.slice(-6)} · ₹{order.totalAmount}</strong><p>{order.items.filter((item) => String(item.vendor) === user.id || item.vendor?._id === user.id).map((item) => `${item.name} × ${item.quantity}`).join(", ")}</p><select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>{["Placed","Accepted","Preparing","Ready","Completed","Cancelled"].map((status) => <option key={status}>{status}</option>)}</select></div>)}</section>
  </main>;
}

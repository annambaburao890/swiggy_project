import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({});
  const [vendors, setVendors] = useState([]);
  const [firms, setFirms] = useState([]);
  const [orders, setOrders] = useState([]);

  async function loadData() {
    try {
      const [dashboard, vendorData, firmData, orderData] = await Promise.all([
        api.get("/admin/dashboard"), api.get("/admin/vendors"), api.get("/admin/firms"), api.get("/admin/orders")
      ]);
      setCounts(dashboard.data.counts); setVendors(vendorData.data.vendors);
      setFirms(firmData.data.firms); setOrders(orderData.data.orders);
    } catch (error) { toast.error(error.response?.data?.message || "Could not load admin dashboard."); }
  }
  useEffect(() => { loadData(); }, []);

  async function vendorStatus(id, status) {
    try { await api.patch(`/admin/vendors/${id}/status`, { status }); toast.success(`Vendor ${status}.`); loadData(); }
    catch (error) { toast.error(error.response?.data?.message || "Could not update vendor."); }
  }
  async function firmStatus(id, isApproved, isActive) {
    try { await api.patch(`/admin/firms/${id}/status`, { isApproved, isActive }); toast.success("Firm status updated."); loadData(); }
    catch (error) { toast.error(error.response?.data?.message || "Could not update firm."); }
  }

  return <main className="page"><h1>Admin dashboard</h1><p className="muted">Manage platform access and review partner listings. Vendors manage their own menus.</p>
    <div className="stats-grid">{Object.entries(counts).map(([name, value]) => <div className="stat-card" key={name}><strong>{value}</strong><span>{name}</span></div>)}</div>
    <section className="section"><h2>Vendor applications</h2><div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Action</th></tr></thead><tbody>
      {vendors.map((vendor) => <tr key={vendor._id}><td>{vendor.name}</td><td>{vendor.email}</td><td>{vendor.vendorStatus}</td><td><button className="small-button" onClick={() => vendorStatus(vendor._id, "approved")}>Approve</button> <button className="small-button secondary" onClick={() => vendorStatus(vendor._id, "rejected")}>Reject</button></td></tr>)}
    </tbody></table></div></section>
    <section className="section"><h2>Restaurant / firm listings</h2><div className="table-wrap"><table><thead><tr><th>Firm</th><th>Vendor</th><th>Approval</th><th>Active</th><th>Actions</th></tr></thead><tbody>
      {firms.map((firm) => <tr key={firm._id}><td>{firm.name}</td><td>{firm.vendor?.name}</td><td>{firm.isApproved ? "Approved" : "Pending"}</td><td>{firm.isActive ? "Yes" : "No"}</td><td><button className="small-button" onClick={() => firmStatus(firm._id, true, true)}>Approve</button> <button className="small-button secondary" onClick={() => firmStatus(firm._id, firm.isApproved, !firm.isActive)}>{firm.isActive ? "Deactivate" : "Activate"}</button></td></tr>)}
    </tbody></table></div></section>
    <section className="section"><h2>All orders</h2>{orders.map((order) => <div className="panel order-card" key={order._id}><strong>Order #{order._id.slice(-6)} · {order.customer?.name || order.customerName}</strong><p>{order.status} · ₹{order.totalAmount} · {order.paymentMethod}</p></div>)}</section>
  </main>;
}

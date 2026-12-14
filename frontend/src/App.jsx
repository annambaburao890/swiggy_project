import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import FoodDetails from "./pages/FoodDetails";
import { Login, Register } from "./pages/AuthPages";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import MyOrders, { OrderSuccess } from "./pages/Orders";
import VendorDashboard from "./pages/VendorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import "./styles.css";

function App() {
  return <BrowserRouter><Navbar /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/food/:id" element={<FoodDetails />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<ProtectedRoute roles={["customer"]}><Checkout /></ProtectedRoute>} />
    <Route path="/order-success" element={<ProtectedRoute roles={["customer"]}><OrderSuccess /></ProtectedRoute>} />
    <Route path="/my-orders" element={<ProtectedRoute roles={["customer"]}><MyOrders /></ProtectedRoute>} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    <Route path="/vendor" element={<ProtectedRoute roles={["vendor"]}><VendorDashboard /></ProtectedRoute>} />
    <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
  </Routes><ToastContainer position="top-right" autoClose={2500} /></BrowserRouter>;
}
export default App;

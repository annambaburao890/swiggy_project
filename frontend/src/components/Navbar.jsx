import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">Orange<span>Plate</span></Link>
      <nav>
        <Link to="/">Home</Link>
        {user?.role === "vendor" && <Link to="/vendor">Vendor</Link>}
        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        {user?.role === "customer" && <Link to="/my-orders">My Orders</Link>}
        <Link to="/cart">Cart ({count})</Link>
        {user ? <button className="link-button" onClick={handleLogout}>Logout</button> : <Link to="/login">Login</Link>}
      </nav>
    </header>
  );
}

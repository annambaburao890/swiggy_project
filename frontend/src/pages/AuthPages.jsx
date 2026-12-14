import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

export function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const user = await login(form.email, form.password);
      toast.success("Welcome back!");
      navigate(user.role === "admin" ? "/admin" : user.role === "vendor" ? "/vendor" : "/");
    } catch (error) { toast.error(error.response?.data?.message || "Login failed."); }
  }

  return <main className="form-page"><form className="form-card" onSubmit={submit}>
    <h1>Welcome back</h1><p className="muted">Log in to your account.</p>
    <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
    <label>Password<input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
    <button className="primary-button">Login</button><p>New here? <Link to="/register">Create an account</Link></p>
  </form></main>;
}

export function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });
  const { register } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const user = await register(form);
      toast.success(user.role === "vendor" ? "Account created. Wait for admin approval." : "Account created!");
      navigate("/");
    } catch (error) { toast.error(error.response?.data?.message || "Registration failed."); }
  }

  return <main className="form-page"><form className="form-card" onSubmit={submit}>
    <h1>Create account</h1>
    <label>Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
    <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
    <label>Password<input type="password" minLength="6" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
    <label>Account type<select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="customer">Customer</option><option value="vendor">Vendor / Restaurant partner</option></select></label>
    <button className="primary-button">Register</button><p>Already registered? <Link to="/login">Login</Link></p>
  </form></main>;
}

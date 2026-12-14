import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { imageUrl } from "../services/api";

export default function Cart() {
  const { cart, total, changeQuantity, removeFromCart } = useCart();
  if (!cart.length) return <main className="page empty-state"><h2>Your cart is empty</h2><p>Add something delicious to get started.</p><Link className="primary-button inline-button" to="/">Browse food</Link></main>;

  return <main className="page narrow-page"><h1>Your cart</h1>
    {cart.map((item) => <div className="cart-row" key={item._id}>
      {item.image ? <img src={imageUrl(item.image)} alt={item.name} /> : <div className="cart-thumb">🍽️</div>}
      <div className="cart-main"><strong>{item.name}</strong><span>₹{item.price} each</span>
        <div className="quantity-control small"><button onClick={() => changeQuantity(item._id, -1)}>−</button><strong>{item.quantity}</strong><button onClick={() => changeQuantity(item._id, 1)}>+</button></div>
      </div>
      <strong>₹{item.price * item.quantity}</strong>
      <button className="text-button danger" onClick={() => removeFromCart(item._id)}>Remove</button>
    </div>)}
    <div className="total-row"><strong>Grand total</strong><strong>₹{total}</strong></div>
    <Link className="primary-button inline-button" to="/checkout">Continue to checkout</Link>
  </main>;
}

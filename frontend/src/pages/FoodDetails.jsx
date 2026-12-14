import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api, { imageUrl } from "../services/api";
import { useCart } from "../context/CartContext";

export default function FoodDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data.product))
      .catch(() => toast.error("Food item could not be found."));
  }, [id]);

  if (!product) return <main className="page"><p>Loading food details...</p></main>;

  return (
    <main className="page details-layout">
      {product.image ? <img className="details-image" src={imageUrl(product.image)} alt={product.name} /> : <div className="details-image food-placeholder">🍽️</div>}
      <section className="details-info">
        <span className="food-type">{product.foodType === "veg" ? "🟢 Vegetarian" : "🔴 Non-vegetarian"}</span>
        <h1>{product.name}</h1><p className="muted">{product.firm?.name} · {product.firm?.location}</p>
        <h2>₹{product.price}</h2><p>{product.description || "Freshly prepared and made with care."}</p>
        <div className="quantity-control">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><strong>{quantity}</strong>
          <button onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
        <button className="primary-button" onClick={() => { addToCart(product, quantity); toast.success("Added to cart!"); }}>Add {quantity} to Cart · ₹{product.price * quantity}</button>
      </section>
    </main>
  );
}

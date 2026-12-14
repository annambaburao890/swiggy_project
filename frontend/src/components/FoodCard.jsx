import { Link } from "react-router-dom";
import { imageUrl } from "../services/api";

export default function FoodCard({ product }) {
  return (
    <article className="food-card">
      <Link to={`/food/${product._id}`}>
        {product.image
          ? <img src={imageUrl(product.image)} alt={product.name} />
          : <div className="food-placeholder">🍽️</div>}
        <div className="food-card-body">
          <span className="food-type">{product.foodType === "veg" ? "🟢 Veg" : "🔴 Non-veg"}</span>
          <h3>{product.name}</h3>
          <p>{product.firm?.name || "Restaurant"}</p>
          <strong>₹{product.price}</strong>
        </div>
      </Link>
    </article>
  );
}

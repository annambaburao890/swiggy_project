import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import FoodCard from "../components/FoodCard";
import CategoryList from "../components/CategoryList";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [foodType, setFoodType] = useState("");
  const [sort, setSort] = useState("az");

  useEffect(() => {
    async function loadProducts() {
      try {
        const params = { search, category, foodType, sort };
        const { data } = await api.get("/products", { params });
        setProducts(data.products);
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load food items.");
      }
    }
    loadProducts();
  }, [search, category, foodType, sort]);

  return (
    <main className="page">
      <section className="hero">
        <div><p className="eyebrow">GOOD FOOD, GOOD MOOD</p><h1>Find your next<br /><span>favourite meal.</span></h1>
          <p>Fresh choices from restaurants around you.</p></div>
        <div className="hero-art">🍲</div>
      </section>

      <section className="section">
        <div className="section-heading"><h2>Explore categories</h2><button className="text-button" onClick={() => setCategory("")}>Clear</button></div>
        <CategoryList onSelect={setCategory} />
      </section>

      <section className="section">
        <div className="section-heading"><h2>{category || "Discover food"}</h2><span>{products.length} items</span></div>
        <div className="filters">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search food..." />
          <select value={foodType} onChange={(e) => setFoodType(e.target.value)}>
            <option value="">All food</option><option value="veg">Veg</option><option value="non-veg">Non-veg</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="az">Name: A to Z</option><option value="za">Name: Z to A</option>
          </select>
        </div>
        {products.length ? <div className="food-grid">{products.map((product) => <FoodCard key={product._id} product={product} />)}</div>
          : <div className="empty-state">No food items found. Approved vendors' products will appear here.</div>}
      </section>
    </main>
  );
}

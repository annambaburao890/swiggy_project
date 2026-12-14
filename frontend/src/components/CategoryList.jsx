const categories = [
  ["Biryani", "🍛"], ["Pizza", "🍕"], ["Burger", "🍔"], ["Dosa", "🥞"],
  ["Chinese", "🥡"], ["Desserts", "🍰"], ["Rolls", "🌯"], ["South Indian", "🥘"],
  ["North Indian", "🍲"], ["Drinks", "🥤"]
];

export default function CategoryList({ onSelect }) {
  return (
    <div className="category-row">
      {categories.map(([name, emoji]) => (
        <button className="category-item" key={name} onClick={() => onSelect(name)}>
          <span>{emoji}</span><small>{name}</small>
        </button>
      ))}
    </div>
  );
}

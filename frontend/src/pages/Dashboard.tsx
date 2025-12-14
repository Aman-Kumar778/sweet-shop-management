import { useEffect, useState } from "react";
import api from "../api/axios";
import SweetCard from "../components/SweetCard";

export default function Dashboard() {
  const [sweets, setSweets] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const purchase = async (id: number) => {
    await api.post(`/sweets/${id}/purchase`, { amount: 1 });
    setSweets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, quantity: s.quantity - 1 } : s))
    );
  };

  const searchSweets = async () => {
    const params = new URLSearchParams();

    if (name) params.append("name", name);
    if (category) params.append("category", category);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);

    const res = await api.get(`/sweets/search?${params.toString()}`);
    setSweets(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🍬 Available Sweets</h2>

      {/* Search & Filters */}
      <div style={styles.search}>
        <input
          placeholder="Search by name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <button onClick={searchSweets}>Search</button>
        <button onClick={fetchSweets}>Reset</button>
      </div>

      {/* Cards */}
      <div style={styles.grid}>
        {sweets.length === 0 && <p>No sweets found.</p>}
        {sweets.map((sweet) => (
          <SweetCard key={sweet.id} sweet={sweet} onPurchase={purchase} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  search: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap" as const,
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap" as const,
  },
};

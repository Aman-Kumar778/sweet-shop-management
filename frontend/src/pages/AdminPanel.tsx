import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminPanel() {
  const [sweets, setSweets] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const createSweet = async () => {
    try {
      await api.post("/sweets", {
        name,
        category,
        price: Number(price),
        quantity: Number(quantity),
      });

      alert("Sweet added successfully");
      setName("");
      setCategory("");
      setPrice("");
      setQuantity("");
      fetchSweets();
    } catch (error: any) {
      alert(error?.response?.data?.message || "Failed to add sweet");
    }
  };

  const deleteSweet = async (id: number) => {
    await api.delete(`/sweets/${id}`);
    fetchSweets();
  };

  const restockSweet = async (id: number) => {
    await api.post(`/sweets/${id}/restock`, { amount: 10 });
    fetchSweets();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧑‍💼 Admin Panel</h2>

      {/* Add Sweet Form */}
      <div style={styles.form}>
        <h3>Add New Sweet</h3>
        <input
          placeholder="Name"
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
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button type="button" onClick={createSweet}>
          Add Sweet
        </button>
      </div>

      {/* Sweet List */}
      <h3>Manage Sweets</h3>
      {sweets.map((s) => (
        <div key={s.id} style={styles.card}>
          <strong>{s.name}</strong> ({s.category})
          <p>
            ₹{s.price} | Stock: {s.quantity}
          </p>
          <button onClick={() => restockSweet(s.id)}>+10 Stock</button>
          <button onClick={() => deleteSweet(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  form: {
    maxWidth: "400px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "30px",
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    borderRadius: "6px",
    marginBottom: "10px",
  },
};

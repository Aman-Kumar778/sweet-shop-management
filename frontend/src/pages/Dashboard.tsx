import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [sweets, setSweets] = useState<any[]>([]);

  useEffect(() => {
    api.get("/sweets").then((res) => setSweets(res.data));
  }, []);

  const purchase = async (id: number) => {
    await api.post(`/sweets/${id}/purchase`, { amount: 1 });
    setSweets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, quantity: s.quantity - 1 } : s))
    );
  };

  return (
    <div>
      <h2>Sweets</h2>
      {sweets.map((s) => (
        <div key={s.id}>
          <h4>{s.name}</h4>
          <p>
            ₹{s.price} | Stock: {s.quantity}
          </p>
          <button disabled={s.quantity === 0} onClick={() => purchase(s.id)}>
            Purchase
          </button>
        </div>
      ))}
    </div>
  );
}

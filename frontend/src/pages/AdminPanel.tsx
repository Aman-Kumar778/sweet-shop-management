import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AdminPanel() {
  const [sweets, setSweets] = useState<any[]>([]);

  useEffect(() => {
    api.get("/sweets").then((res) => setSweets(res.data));
  }, []);

  const deleteSweet = async (id: number) => {
    await api.delete(`/sweets/${id}`);
    setSweets(sweets.filter((s) => s.id !== id));
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      {sweets.map((s) => (
        <div key={s.id}>
          <h4>{s.name}</h4>
          <button onClick={() => deleteSweet(s.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

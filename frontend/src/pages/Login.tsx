import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });

      // Decode role from JWT
      const payload = JSON.parse(atob(res.data.token.split(".")[1]));

      login(res.data.token, payload.role);
      navigate("/");
    } catch (error) {
      alert("Invalid credentials");
      console.error(error);
    }
  };

  return (
    <div style={styles.form}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* IMPORTANT: type="button" */}
      <button type="button" onClick={handleSubmit}>
        Login
      </button>
    </div>
  );
}

const styles = {
  form: {
    maxWidth: "350px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#fff",
  },
};

import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { role, logout } = useAuth();

  return (
    <nav style={styles.nav}>
      <h3>🍬 Sweet Shop</h3>

      <div style={styles.links}>
        <Link to="/">Home</Link>
        {!role && <Link to="/login">Login</Link>}
        {!role && <Link to="/register">Register</Link>}
        {role === "admin" && <Link to="/admin">Admin</Link>}
        {role && <button onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 20px",
    background: "#222",
    color: "#fff",
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
};

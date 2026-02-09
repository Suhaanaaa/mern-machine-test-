import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("123456");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("/api/auth/login", { email, password });
      
      // Save token & user to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      // Redirect to dashboard/upload
      navigate("/upload");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Admin Login</h1>
        <p style={styles.sub}>Sign in to manage agents & uploads</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleLogin}>
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            required
          />

          <label style={styles.label}>Password</label>
          <div style={styles.passRow}>
            <input
              style={{ ...styles.input, marginBottom: 0, flex: 1 }}
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              required
            />
            <button
              type="button"
              style={styles.smallBtn}
              onClick={() => setShowPass((s) => !s)}
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>

          <button
            style={{
              ...styles.btn,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div style={styles.hint}>
          ✓ Demo: admin@example.com / 123456
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    background: "white",
    border: "1px solid #e7e9ef",
    borderRadius: 16,
    padding: 32,
    boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
  },
  title: { margin: 0, fontSize: 28, fontWeight: 700, color: "#1a202c" },
  sub: { marginTop: 6, color: "#718096", fontSize: 14 },
  error: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
    background: "#fed7d7",
    color: "#c53030",
    fontSize: 14,
    fontWeight: 500,
  },
  label: { display: "block", marginTop: 18, marginBottom: 8, fontWeight: 600, color: "#2d3748" },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 12,
    border: "1px solid #cbd5e0",
    outline: "none",
    marginBottom: 6,
    fontSize: 14,
    transition: "border 0.2s",
  },
  passRow: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
  smallBtn: {
    padding: "12px 14px",
    borderRadius: 12,
    border: "1px solid #cbd5e0",
    background: "white",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 500,
    transition: "all 0.2s",
  },
  btn: {
    width: "100%",
    padding: "14px 16px",
    marginTop: 24,
    borderRadius: 12,
    border: "none",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    transition: "all 0.3s",
  },
  hint: {
    marginTop: 16,
    fontSize: 13,
    color: "#718096",
    textAlign: "center",
    fontStyle: "italic",
  },
};

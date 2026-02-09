import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) {
    navigate("/login");
    return null;
  }

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f && [".csv", ".xlsx", ".xls"].some(ext => f.name.toLowerCase().endsWith(ext))) {
      setFile(f);
      setError("");
    } else {
      setError("Only CSV, XLSX, XLS files allowed");
      setFile(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("/api/upload", formData, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setSuccess(`✅ ${res.data.message} — ${res.data.totalTasks} tasks distributed!`);
      setFile(null);
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>Upload & Distribute</h1>
          <div style={styles.userInfo}>
            <span>{user.name}</span>
            <button
              style={styles.logoutBtn}
              onClick={() => {
                localStorage.clear();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={{ margin: "0 0 8px 0", color: "#2d3748" }}>Lead File</h2>
          <p style={{ color: "#718096", marginTop: 4, marginBottom: 20 }}>
            Upload CSV/XLSX with FirstName, Phone, Notes
          </p>

          {error && <div style={styles.error}>{error}</div>}
          {success && <div style={styles.success}>{success}</div>}

          <form onSubmit={handleUpload}>
            <label style={styles.fileLabel}>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
              <div style={styles.dropZone}>
                📁 {file ? file.name : "Click or drop CSV/XLSX here"}
              </div>
            </label>

            <button
              style={{
                ...styles.btn,
                opacity: !file || loading ? 0.5 : 1,
                cursor: !file || loading ? "not-allowed" : "pointer",
              }}
              type="submit"
              disabled={!file || loading}
            >
              {loading ? "Uploading..." : "Upload & Distribute"}
            </button>
          </form>

          <div style={styles.note}>
            📌 Distributes to 5 agents (1 lead per agent, or round-robin)
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={{ margin: "0 0 12px 0", color: "#2d3748" }}>Quick Links</h2>
          <button
            style={styles.linkBtn}
            onClick={() => navigate("/tasks")}
          >
            → View All Agent Tasks
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f7fafc",
    padding: 20,
  },
  container: {
    maxWidth: 600,
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  title: { margin: 0, fontSize: 32, fontWeight: 700, color: "#1a202c" },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    fontSize: 14,
    color: "#4a5568",
  },
  logoutBtn: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "1px solid #cbd5e0",
    background: "white",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    transition: "all 0.2s",
  },
  card: {
    background: "white",
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  error: {
    padding: 12,
    borderRadius: 8,
    background: "#fed7d7",
    color: "#c53030",
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 16,
  },
  success: {
    padding: 12,
    borderRadius: 8,
    background: "#c6f6d5",
    color: "#22543d",
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 16,
  },
  fileLabel: { cursor: "pointer" },
  dropZone: {
    padding: 28,
    borderRadius: 12,
    border: "2px dashed #cbd5e0",
    textAlign: "center",
    background: "#f7fafc",
    fontSize: 15,
    color: "#4a5568",
    fontWeight: 500,
    marginBottom: 16,
    transition: "all 0.2s",
  },
  btn: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: 12,
    border: "none",
    background: "#667eea",
    color: "white",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    transition: "all 0.3s",
  },
  note: {
    marginTop: 16,
    fontSize: 13,
    color: "#718096",
    textAlign: "center",
  },
  linkBtn: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: 8,
    border: "1px solid #cbd5e0",
    background: "white",
    color: "#667eea",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    transition: "all 0.2s",
  },
};

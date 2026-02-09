import { useState, useEffect } from "react";
import axios from "axios";

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/agents", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAgents(res.data.agents);
    } catch (err) {
      setError("Failed to fetch agents.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/agents", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess("Agent added successfully.");
      setForm({ name: "", email: "", mobile: "", password: "" });
      fetchAgents();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add agent.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto" }}>
      <h2>Add Agent</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <input name="mobile" value={form.mobile} onChange={handleChange} placeholder="Mobile (e.g. +91 9123456789)" required pattern="^\+[0-9]{1,3} [0-9]{10}$" title="Include country code (e.g. +91 9123456789)" />
        <input name="password" value={form.password} onChange={handleChange} placeholder="Password" required type="password" />
        <button type="submit" disabled={loading}>{loading ? "Adding..." : "Add Agent"}</button>
      </form>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div style={{ color: "green" }}>{success}</div>}
      <h3>Agents List</h3>
      <ul>
        {agents.map(agent => (
          <li key={agent._id}>{agent.name} ({agent.email}) - {agent.mobile}</li>
        ))}
      </ul>
    </div>
  );
}

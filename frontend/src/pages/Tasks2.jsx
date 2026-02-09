import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("/api/tasks", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  if (loading) return <div>Loading tasks...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!tasks.length) return <div>No tasks found.</div>;

  // Group tasks by agent
  const grouped = {};
  tasks.forEach((task) => {
    const agentName = task.agent?.name || task.agent?.email || "Unknown Agent";
    if (!grouped[agentName]) grouped[agentName] = [];
    grouped[agentName].push(task);
  });

  // Assign agent numbers sequentially for display
  const agentNumberMap = {};
  let agentCounter = 1;
  Object.keys(grouped).forEach((agentName) => {
    agentNumberMap[agentName] = `Agent ${agentCounter++}`;
  });

  return (
    <div style={{ padding: 24 }}>
      <h2>Tasks Page</h2>
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          maxWidth: 700,
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Agent</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>First Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Phone</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Notes</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(grouped).map(([agent, agentTasks]) =>
            agentTasks.map((task, idx) => (
              <tr key={task._id} style={{ background: idx % 2 ? "#fafafa" : "#fff" }}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {agentNumberMap[agent]}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{task.firstName}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{task.phone}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{task.notes}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
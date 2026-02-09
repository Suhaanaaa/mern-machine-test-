import React from "react";

export default function Tasks() {
  // Sample tasks data
  const tasks = [
    {
      _id: "1",
      firstName: "John",
      phone: "123-456-7890",
      notes: "Follow up on project X",
      agent: { name: "Agent 1" },
    },
    {
      _id: "2",
      firstName: "Jane",
      phone: "987-654-3210",
      notes: "Schedule meeting with client",
      agent: { name: "Agent 2" },
    },
    {
      _id: "3",
      firstName: "Doe",
      phone: "555-555-5555",
      notes: "Send contract for signature",
      agent: { name: "Agent 1" },
    },
  ];

  // Example agent data for demonstration
  const agents = [
    { name: "Aarav" },
    { name: "Kabir" },
    { name: "Priya" },
    { name: "Vikram" },
    { name: "Diya" },
  ];

  // Custom agent labels
  const agentLabels = [
    "Leader",
    "Coordinator",
    "Support",
    "Advisor",
    "Specialist",
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>Agents List</h2>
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
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
          </tr>
        </thead>
        <tbody>
          {agents.map((agent, index) => (
            <tr
              key={agent.name}
              style={{ background: index % 2 ? "#fafafa" : "#fff" }}
            >
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                }}
              >
                {agentLabels[index]}
              </td>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                }}
              >
                {agent.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


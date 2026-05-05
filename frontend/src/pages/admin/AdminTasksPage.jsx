import { useEffect, useState } from "react";
import { apiFetch } from "../../api/client";

export default function AdminTasksPage({ user }) {
  const [households,  setHouseholds]  = useState([]);
  const [doorknockers, setDoorknockers] = useState([]);
  const [tasks,       setTasks]       = useState([]);
  const [form, setForm] = useState({ household_id: "", assigned_to: "", date: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    apiFetch("/households").then(setHouseholds);
    apiFetch("/users").then((u) => setDoorknockers(u.filter((x) => x.role === "doorknocker")));
    // Load all tasks for all doorknockers to show in the table
    Promise.all([
      apiFetch("/tasks/my?userId=3"),
      apiFetch("/tasks/my?userId=4"),
    ]).then(([t3, t4]) => setTasks([...t3, ...t4]));
  }, []);

  async function handleAssign(e) {
    e.preventDefault();
    if (!form.household_id || !form.assigned_to || !form.date) {
      return setMessage("⚠️ All fields are required");
    }
    try {
      const newTask = await apiFetch("/tasks", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setTasks((prev) => [
        ...prev,
        {
          ...newTask,
          household: households.find((h) => h.id === parseInt(form.household_id)),
        },
      ]);
      setForm({ household_id: "", assigned_to: "", date: "" });
      setMessage("✅ Task assigned!");
    } catch {
      setMessage("❌ Failed to assign task");
    }
  }

  return (
    <div>
      <h1>Assign Tasks</h1>

      {/* Assignment Form */}
      <form onSubmit={handleAssign} style={{ border: "1px solid #ccc", padding: "16px", marginBottom: "24px" }}>
        <h2>New Task</h2>

        <div style={{ marginBottom: "10px" }}>
          <label>Household: </label>
          <select value={form.household_id} onChange={(e) => setForm({ ...form, household_id: e.target.value })}>
            <option value="">— select —</option>
            {households.map((h) => (
              <option key={h.id} value={h.id}>{h.address}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Assign to: </label>
          <select value={form.assigned_to} onChange={(e) => setForm({ ...form, assigned_to: e.target.value })}>
            <option value="">— select —</option>
            {doorknockers.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Date: </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>

        <button type="submit">Assign Task</button>
        {message && <span style={{ marginLeft: "12px" }}>{message}</span>}
      </form>

      {/* Task Table */}
      <h2>All Tasks</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Address</th>
            <th>Assigned To (ID)</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.household?.address || `Household #${t.household_id}`}</td>
              <td>{t.assigned_to}</td>
              <td>{t.date}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

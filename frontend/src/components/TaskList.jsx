import { useNavigate } from "react-router-dom";

export default function TaskList({ tasks }) {
  const navigate = useNavigate();

  if (!tasks.length) return <p>No tasks assigned.</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li key={task.id} style={{ border: "1px solid #ccc", padding: "12px", marginBottom: "10px" }}>
          <div><strong>{task.household?.address || "Unknown address"}</strong></div>
          <div>Date: {task.date}</div>
          <div>Status: <strong>{task.status}</strong></div>
          <div style={{ marginTop: "8px" }}>
            <button onClick={() => navigate(`/household/${task.household_id}`)}>
              View Household
            </button>
            {" "}
            {task.status !== "done" && (
              <button onClick={() => navigate(`/visit/${task.id}/${task.household_id}`)}>
                Log Visit
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

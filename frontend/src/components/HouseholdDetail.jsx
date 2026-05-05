import { useNavigate } from "react-router-dom";

export default function HouseholdDetail({ household, taskId }) {
  const navigate = useNavigate();

  return (
    <div style={{ border: "1px solid #ccc", padding: "16px" }}>
      <h2>{household.address}</h2>
      <p>Status: <strong>{household.status}</strong></p>
      <p>Notes: {household.notes || "—"}</p>
      {taskId && (
        <button onClick={() => navigate(`/visit/${taskId}/${household.id}`)}>
          Log a Visit
        </button>
      )}
    </div>
  );
}

import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiFetch } from "../../api/client";
import { addToQueue } from "../../offline/offlineQueue";
import VisitForm from "../../components/VisitForm";

export default function VisitFormPage({ user }) {
  const { taskId, householdId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading]   = useState(false);
  const [message, setMessage]   = useState("");

  async function handleSubmit({ result, notes }) {
    setLoading(true);
    const visitData = {
      task_id:    parseInt(taskId),
      result,
      notes,
      submitted_by: user.id,
    };

    if (!navigator.onLine) {
      // Save offline
      addToQueue({ path: "/visits", method: "POST", body: visitData });
      setMessage("📴 Saved offline. Will sync when you're back online.");
      setLoading(false);
      return;
    }

    try {
      await apiFetch("/visits", {
        method: "POST",
        body: JSON.stringify(visitData),
      });
      setMessage("✅ Visit submitted!");
      setTimeout(() => navigate("/"), 1500);
    } catch (e) {
      // Fallback to offline queue
      addToQueue({ path: "/visits", method: "POST", body: visitData });
      setMessage("⚠️ Submit failed. Saved offline — will sync later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Log Visit</h1>
      <p>Task #{taskId} · Household #{householdId}</p>

      {message ? (
        <div style={{ padding: "16px", border: "1px solid #ccc" }}>
          <p>{message}</p>
          <button onClick={() => navigate("/")}>Back to Tasks</button>
        </div>
      ) : (
        <VisitForm onSubmit={handleSubmit} loading={loading} />
      )}
    </div>
  );
}

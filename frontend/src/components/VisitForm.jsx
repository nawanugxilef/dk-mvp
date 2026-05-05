import { useState } from "react";

const RESULTS = ["contacted", "not_home", "follow_up", "refused"];

export default function VisitForm({ onSubmit, loading }) {
  const [result, setResult] = useState("");
  const [notes, setNotes]   = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!result) return alert("Please select a result");
    onSubmit({ result, notes });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: "12px" }}>
        <label><strong>Visit Result:</strong></label><br />
        {RESULTS.map((r) => (
          <label key={r} style={{ marginRight: "16px" }}>
            <input
              type="radio"
              name="result"
              value={r}
              checked={result === r}
              onChange={() => setResult(r)}
            />
            {" "}{r.replace("_", " ")}
          </label>
        ))}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label><strong>Notes:</strong></label><br />
        <textarea
          rows={4}
          cols={40}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any notes from this visit..."
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Visit"}
      </button>
    </form>
  );
}

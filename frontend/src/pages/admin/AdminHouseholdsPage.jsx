import { useEffect, useState } from "react";
import { apiFetch } from "../../api/client";

const STATUS_LABELS = {
  not_visited: "Not Visited",
  contacted:   "Contacted",
  not_home:    "Not Home",
  follow_up:   "Follow Up",
  refused:     "Refused",
};

export default function AdminHouseholdsPage() {
  const [households, setHouseholds] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    apiFetch("/households")
      .then(setHouseholds)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1>All Households</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>Address</th>
            <th>Status</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {households.map((h) => (
            <tr key={h.id}>
              <td>{h.id}</td>
              <td>{h.address}</td>
              <td>{STATUS_LABELS[h.status] || h.status}</td>
              <td>{h.notes || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

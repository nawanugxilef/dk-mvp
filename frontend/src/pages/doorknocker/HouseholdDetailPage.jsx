import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { apiFetch } from "../../api/client";
import HouseholdDetail from "../../components/HouseholdDetail";

export default function HouseholdDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get("taskId");

  const [household, setHousehold] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState("");

  useEffect(() => {
    apiFetch(`/households/${id}`)
      .then(setHousehold)
      .catch(() => {
        // try cache
        const cached = localStorage.getItem(`dk_household_${id}`);
        if (cached) setHousehold(JSON.parse(cached));
        else setError("Could not load household. Are you offline?");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error)   return <p style={{ color: "red" }}>{error}</p>;
  if (!household) return <p>Household not found.</p>;

  return (
    <div>
      <h1>Household Detail</h1>
      <HouseholdDetail household={household} taskId={taskId} />
    </div>
  );
}

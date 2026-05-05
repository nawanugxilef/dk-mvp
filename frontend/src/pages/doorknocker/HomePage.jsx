import { useEffect, useState } from "react";
import { apiFetch } from "../../api/client";
import { getQueue, syncQueue } from "../../offline/offlineQueue";
import TaskList from "../../components/TaskList";

export default function HomePage({ user }) {
  const [tasks, setTasks]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [offline, setOffline]   = useState(!navigator.onLine);
  const [pending, setPending]   = useState(getQueue().length);
  const [syncMsg, setSyncMsg]   = useState("");

  useEffect(() => {
    const onOnline  = () => setOffline(false);
    const onOffline = () => setOffline(true);
    window.addEventListener("online",  onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online",  onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const data = await apiFetch(`/tasks/my?userId=${user.id}`);
      setTasks(data);
      localStorage.setItem("dk_cached_tasks", JSON.stringify(data));
    } catch {
      // offline — load from cache
      const cached = localStorage.getItem("dk_cached_tasks");
      if (cached) setTasks(JSON.parse(cached));
    } finally {
      setLoading(false);
    }
  }

  async function handleSync() {
    setSyncMsg("Syncing...");
    const result = await syncQueue();
    setPending(getQueue().length);
    setSyncMsg(`✅ Synced ${result.synced} item(s). Failed: ${result.failed}`);
    await loadTasks();
  }

  return (
    <div>
      <h1>My Tasks</h1>

      <div style={{ marginBottom: "16px", padding: "10px", background: offline ? "#fee" : "#efe" }}>
        {offline ? "📴 You are OFFLINE" : "🟢 Online"}
        {" · "}
        Pending sync: <strong>{pending}</strong>
        {" "}
        {pending > 0 && !offline && (
          <button onClick={handleSync}>Sync Now</button>
        )}
        {syncMsg && <span style={{ marginLeft: "10px" }}>{syncMsg}</span>}
      </div>

      {loading ? <p>Loading...</p> : <TaskList tasks={tasks} />}
    </div>
  );
}

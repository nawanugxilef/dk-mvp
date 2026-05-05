const QUEUE_KEY = "dk_offline_queue";

export function getQueue() {
  return JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
}

export function addToQueue(item) {
  const queue = getQueue();
  queue.push({ ...item, queued_at: new Date().toISOString() });
  localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
}

export function clearQueue() {
  localStorage.setItem(QUEUE_KEY, "[]");
}

export async function syncQueue() {
  const queue = getQueue();
  if (queue.length === 0) return { synced: 0 };

  const results = [];
  for (const item of queue) {
    try {
      const res = await fetch(`http://localhost:3001${item.path}`, {
        method: item.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item.body),
      });
      results.push({ ok: res.ok, item });
    } catch (e) {
      results.push({ ok: false, item, error: e.message });
    }
  }

  // Only clear successfully synced items
  const failed = results.filter((r) => !r.ok).map((r) => r.item);
  localStorage.setItem(QUEUE_KEY, JSON.stringify(failed));

  return { synced: results.filter((r) => r.ok).length, failed: failed.length };
}

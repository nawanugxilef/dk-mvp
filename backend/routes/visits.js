const express = require("express");
const router = express.Router();
const { visits, tasks, households } = require("../data/mockData");

// POST /visits
router.post("/", (req, res) => {
  const { task_id, result, notes } = req.body;
  if (!task_id || !result) {
    return res.status(400).json({ error: "task_id and result required" });
  }

  const newVisit = {
    id: visits.length + 1,
    task_id: parseInt(task_id),
    result,
    notes: notes || "",
    created_at: new Date().toISOString(),
  };
  visits.push(newVisit);

  // update task status
  const task = tasks.find((t) => t.id === parseInt(task_id));
  if (task) task.status = "done";

  // update household status
  if (task) {
    const household = households.find((h) => h.id === task.household_id);
    if (household) household.status = result;
  }

  res.status(201).json(newVisit);
});

// GET /visits  — for admin to see all
router.get("/", (req, res) => {
  res.json(visits);
});

module.exports = router;

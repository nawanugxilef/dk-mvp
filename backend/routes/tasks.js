const express = require("express");
const router = express.Router();
const { tasks, households, users } = require("../data/mockData");

// GET /tasks/my?userId=3
router.get("/my", (req, res) => {
  const userId = parseInt(req.query.userId);
  if (!userId) return res.status(400).json({ error: "userId required" });

  const myTasks = tasks
    .filter((t) => t.assigned_to === userId)
    .map((t) => ({
      ...t,
      household: households.find((h) => h.id === t.household_id),
    }));

  res.json(myTasks);
});

// POST /tasks  — admin assigns a task
router.post("/", (req, res) => {
  const { household_id, assigned_to, date } = req.body;
  if (!household_id || !assigned_to || !date) {
    return res.status(400).json({ error: "household_id, assigned_to, date required" });
  }

  const newTask = {
    id: tasks.length + 1,
    household_id: parseInt(household_id),
    assigned_to: parseInt(assigned_to),
    date,
    status: "pending",
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

module.exports = router;

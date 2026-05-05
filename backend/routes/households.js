const express = require("express");
const router = express.Router();
const { households } = require("../data/mockData");

// GET /households
router.get("/", (req, res) => {
  res.json(households);
});

// GET /households/:id
router.get("/:id", (req, res) => {
  const household = households.find((h) => h.id === parseInt(req.params.id));
  if (!household) return res.status(404).json({ error: "Household not found" });
  res.json(household);
});

module.exports = router;

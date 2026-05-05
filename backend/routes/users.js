const express = require("express");
const router = express.Router();
const { users } = require("../data/mockData");

// GET /users  — for admin dropdowns
router.get("/", (req, res) => {
  res.json(users);
});

module.exports = router;

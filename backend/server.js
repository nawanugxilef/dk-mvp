const express = require("express");
const cors = require("cors");

const tasksRouter      = require("./routes/tasks");
const householdsRouter = require("./routes/households");
const visitsRouter     = require("./routes/visits");
const usersRouter      = require("./routes/users");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/tasks",      tasksRouter);
app.use("/households", householdsRouter);
app.use("/visits",     visitsRouter);
app.use("/users",      usersRouter);

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Doorknock MVP API running" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
  console.log(`   GET  /tasks/my?userId=3`);
  console.log(`   GET  /households`);
  console.log(`   GET  /households/:id`);
  console.log(`   POST /visits`);
  console.log(`   POST /tasks`);
});

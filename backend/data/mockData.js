const users = [
  { id: 1, name: "Felix",   role: "admin" },
  { id: 2, name: "Martin",  role: "coordinator" },
  { id: 3, name: "William", role: "doorknocker" },
  { id: 4, name: "Linh",    role: "doorknocker" },
];

const households = [
  { id: 1, address: "12 Maple St, Toowoomba",    status: "not_visited",  notes: "" },
  { id: 2, address: "34 Oak Ave, Toowoomba",      status: "contacted",    notes: "Very interested" },
  { id: 3, address: "56 River Rd, Toowoomba",     status: "not_visited",  notes: "" },
  { id: 4, address: "78 Hill Cres, Toowoomba",    status: "not_home",     notes: "Try again Saturday" },
  { id: 5, address: "90 Valley Dr, Toowoomba",    status: "follow_up",    notes: "Wants more info" },
];

const tasks = [
  { id: 1, household_id: 1, assigned_to: 3, date: "2026-05-06", status: "pending" },
  { id: 2, household_id: 3, assigned_to: 3, date: "2026-05-06", status: "pending" },
  { id: 3, household_id: 5, assigned_to: 4, date: "2026-05-07", status: "pending" },
  { id: 4, household_id: 2, assigned_to: 3, date: "2026-05-07", status: "done" },
];

const visits = [];

module.exports = { users, households, tasks, visits };

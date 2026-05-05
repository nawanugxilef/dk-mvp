# Doorknock MVP — Developer Notes

## What This Is
A working skeleton app to validate the core flow before building the real production app.
No database, no auth — just mock data and localStorage for offline.

## How to Run

### Backend
```bash
cd backend
npm install
npm run dev      # runs on http://localhost:3001
```

### Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev      # runs on http://localhost:5173
```

## Test Accounts (Login Page)
| Name    | Role         |
|---------|--------------|
| Felix   | admin        |
| Martin  | coordinator  |
| William | doorknocker  |
| Linh    | doorknocker  |

## How to Test Offline
1. Login as William (doorknocker)
2. Open DevTools → Network tab → set to "Offline"
3. Try submitting a visit → it saves to localStorage
4. Switch back to "Online"
5. Click "Sync Now" on the home page

## API Endpoints
| Method | Path               | Description              |
|--------|--------------------|--------------------------|
| GET    | /tasks/my?userId=3 | Tasks for a doorknocker  |
| GET    | /households        | All households           |
| GET    | /households/:id    | Single household         |
| POST   | /visits            | Submit a visit           |
| POST   | /tasks             | Assign a task (admin)    |
| GET    | /users             | All users (for dropdowns)|

## Folder Structure
```
dk-mvp/
├── backend/
│   ├── data/mockData.js     ← all mock data lives here
│   ├── routes/              ← one file per resource
│   └── server.js            ← Express app entry
├── frontend/
│   └── src/
│       ├── api/client.js         ← fetch wrapper
│       ├── offline/offlineQueue.js ← localStorage queue + sync
│       ├── components/           ← TaskList, HouseholdDetail, VisitForm
│       └── pages/
│           ├── LoginPage.jsx
│           ├── doorknocker/      ← Home, HouseholdDetail, VisitForm
│           └── admin/            ← Households table, Task assignment
└── docs/
    └── README.md
```
